'use strict';
const storage={
 read(k,fallback){try{return JSON.parse(localStorage.getItem('oa3:'+k))??fallback}catch{return fallback}},
 write(k,v){try{localStorage.setItem('oa3:'+k,JSON.stringify(v));return true}catch{temporary=true;return false}}
};
const emptyTrip=()=>({days:[],picks:[],hearts:[]});
let localTrip=storage.read('personal',emptyTrip()),groupTrip=null,groupMode=false,chatOnly=false;
let syncText=['本机计划','Personal plan'],syncWarning=false;
const currentTrip=()=>groupMode?groupTrip:localTrip;
const dayById=id=>currentTrip()?.days.find(d=>d.id===id);
const isChat=id=>groupMode&&groupTrip?.picks.includes(id);
const chatBadge=id=>isChat(id)?`<span class="chatTag">${tr('群聊计划','Group pick')}</span>`:'';
function syncLabel(){
 document.querySelectorAll('[data-sync]').forEach(e=>{
  e.textContent=L(syncText);e.classList.toggle('pending',syncWarning)
 })
}
function canEdit(){
 if(!currentTrip()){toast(tr('请先联网获取计划','Connect to load the plan first'));return false}
 return true
}
function teamBar(){
 if(!hasGroup())return '';
 return `<div class="teamToggle"><button data-mode="mine" aria-pressed="${!groupMode}">${tr('仅自己','Personal')}</button><button data-mode="group" aria-pressed="${groupMode}">${tr('同行共享','Group')}</button></div>
 ${groupMode?`<div class="bar syncbar"><button class="text" data-syncnow><span data-sync></span></button><button class="text" data-invite>${tr('邀请同行者','Invite')}</button></div>`:''}`
}
function doChange(doc,op){
 const d=doc.days.find(x=>x.id===op.day);
 if(op.type==='heart'){
  const h=new Set(doc.hearts);if(op.value)h.add(op.place);else h.delete(op.place);doc.hearts=[...h]
 }else if(op.type==='day'){
  if(!d&&!op.create)return false;
  let day=d||{id:op.day,stops:[]};
  if(!d)doc.days.push(day);
  Object.assign(day,op.changes);doc.days.sort((a,b)=>a.date.localeCompare(b.date))
 }else if(op.type==='deleteDay')doc.days=doc.days.filter(x=>x.id!==op.day);
 else if(!d)return false;
 else if(op.type==='stop'){
  if(op.original&&op.original!==op.day){
   const source=doc.days.find(day=>day.id===op.original);
   if(!source?.stops.some(s=>s.place===op.place)||d.stops.some(s=>s.place===op.place))return false;
   source.stops=source.stops.filter(s=>s.place!==op.place)
  }
  const stop=d.stops.find(x=>x.place===op.place);
  if(stop)stop.time=op.time;else d.stops.push({place:op.place,time:op.time});
  if(op.time)d.stops.sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'))
 }else if(op.type==='remove')d.stops=d.stops.filter(x=>x.place!==op.place);
 else if(op.type==='move'){
  let i=d.stops.findIndex(x=>x.place===op.place),j=d.stops.findIndex(x=>x.place===op.target);
  if(i>=0&&j>=0){const x=d.stops.splice(i,1)[0];d.stops.splice(d.stops.findIndex(s=>s.place===op.target)+(op.after?1:0),0,x)}
 }
 return true
}
function updateTrip(op){
 if(!canEdit())return false;
 if(!doChange(currentTrip(),op)){toast(tr('计划有更新，请重新选择日期','Plan changed. Choose a day again.'));return false}
 if(groupMode){saved=new Set(groupTrip.hearts.filter(byId));queueChange(op)}
 else if(!storage.write('personal',localTrip))toast(tr('本机存储不可用，仅本次有效','Storage unavailable. Session only.'));
 return true
}
const fmtDay=d=>new Date(d.date+'T12:00:00-10:00').toLocaleDateString(tr('zh-CN','en-US'),{timeZone:'Pacific/Honolulu',month:'short',day:'numeric',weekday:'short'});
const dayTitle=d=>d.title??tr(d.z,d.e)??'';
const dayNote=d=>d.note??tr(d.nz,d.ne)??'';
function dayCard(d,idxDay){
 return `<section class="panel dayPanel" id="draft-${idxDay}">
 <div class="bar"><b class="dayDate">${esc(fmtDay(d))}</b><button class="text" data-day="${esc(d.id)}">${tr('编辑','Edit')}</button></div>
 <h2>${esc(dayTitle(d))}</h2>
 ${dayNote(d)?`<p class="dayNote">${esc(dayNote(d))}</p>`:''}
 ${d.stops.map(({place,time},idx)=>{
  const p=byId(place);if(!p)return '';
  return `${fromHere||!idx&&(follow||originText)?originLeg(d,p):idx?legLine(d,idx):''}<div class="stopRow"><button class="mini" data-place="${p.id}" data-visitdate="${esc(d.date)}"><img loading="lazy" src="img/${p.img}.webp" alt=""><span>${time?`<b class="stopTime">${esc(time)}</b> `:''}${esc(title(p))}<small>${isChat(place)?tr('群聊计划 · ','Group pick · '):''}${price(p)} · ${mins(p.d)}</small>${hoursLine(p,d.date,time)}</span></button><button class="round editStop" data-editstop="${place}" data-which="${esc(d.id)}" aria-label="${tr('修改','Edit')} ${esc(title(p))}">•••</button></div>`
 }).join('')}
 ${d.stops.length?`<button class="text compareDay" data-compare="${esc(d.id)}">${tr('比较任意两站','Compare any two stops')} ›</button>`:''}
 <button class="btn tint full" data-choosestop="${esc(d.id)}">＋ ${tr('添加地点','Add place')}</button></section>`
}
function planPage(){
 const doc=currentTrip(),days=doc?.days||[];
 const heading=groupMode?tr('同行计划','Group plan'):tr('我的计划','My plan');
 return intro(heading,groupMode?tr('同行草稿 · 夏威夷时间。时间和顺序暂定，按当天情况调整。群聊标记仅供参考。','Group draft · Hawaiʻi time. Times, order and group picks are tentative.'):tr('个人草稿 · 夏威夷时间。可以随时调整，只保存在本机。','Personal draft · Hawaiʻi time. Edit freely on this device.'))+teamBar()+`<div id="days">
 ${!doc?`<div class="panel empty">${tr('等待加载同行计划','Waiting for the group plan')}<p><button class="text" data-syncnow>${tr('重试','Retry')}</button></p></div>`:`
 <div class="bar section"><b>${days.length?esc(days[0].date.slice(0,4))+' · HST':tr('还没有安排','No dates yet')}</b><button class="pill primary" data-day="">＋ ${tr('添加日期','Add day')}</button></div>
 ${groupMode&&doc.picks.length?`<details class="picks"><summary>${tr('原群聊计划','Original group picks')} · ${doc.picks.length}</summary><div class="row wrap">${doc.picks.map(byId).filter(Boolean).map(p=>`<button class="pill" data-place="${p.id}">${esc(title(p))}</button>`).join('')}</div><button data-allpicks class="text">${tr('查看地点','See places')} ${I('arrow')}</button></details>`:''}
 ${days.length>1?`<div class="dateRail">${days.map((d,i)=>`<a href="#draft-${i}" data-jump="${i}"><b>${esc(fmtDay(d))}</b><small>${d.stops.length}${tr(' 站',' stops')}</small></a>`).join('')}</div>`:''}
 ${days.some(d=>d.stops.length)?startSwitch():''}
 <div class="grid daysGrid">${days.map(dayCard).join('')}</div>
 ${days.some(d=>d.stops.length)?`<p class="small">${tr('公交为白天班表抽样，路程均为估算。点两站之间的时间可试算到达时间。','Travel estimates use daytime bus samples. Tap between stops to try a departure time.')}</p>${routeSources()}`:''}
 ${!days.length?`<div class="panel empty">${I('plan')}<h3>${tr('从想去的地方开始','Start with a place')}</h3><p class="small">${tr('在地点详情里点「加入计划」，也可以先在这里添加日期。','Choose “Add to plan” on any place or add a day above.')}</p><button class="text" data-page="explore">${tr('浏览地点','Explore')}</button></div>`:''}`}
 </div>${!hasGroup()?`<div class="notice foot">${tr('收到同行邀请？请用私人链接或二维码在此浏览器打开。','Invited to a group? Open its private link or QR code in this browser.')}</div>`:''}`
}
function newDayDate(){
 const last=currentTrip().days.at(-1);
 const date=last?new Date(last.date+'T12:00:00Z'):new Date(Date.now()-36000000);
 if(last)date.setUTCDate(date.getUTCDate()+1);
 return date.toISOString().slice(0,10)
}
function dayForm(id,next=''){
 if(!canEdit())return;
 const d=dayById(id);
 modal(d?tr('编辑日期','Edit day'):tr('添加日期','Add day'),`<form id="dayForm" class="stack" data-id="${esc(id)}" data-next="${esc(next)}">
 <label class="field">${tr('日期 · 夏威夷时间','Date · Hawaiʻi')}<input required type="date" min="2000-01-01" max="2100-12-31" name="date" value="${esc(d?.date||(next&&chosenHoursDay&&!currentTrip().days.some(day=>day.date===chosenHoursDay)?chosenHoursDay:newDayDate()))}"></label>
 <label class="field">${tr('标题','Title')}<input type="text" maxlength="60" name="title" value="${esc(d?dayTitle(d):'')}" placeholder="${tr('可选','Optional')}"></label>
 <label class="field">${tr('备注','Notes')}<textarea rows="4" maxlength="600" name="note" placeholder="${tr('不要填写证件或预订号码','Leave out private booking details')}">${esc(d?dayNote(d):'')}</textarea></label>
 <button class="btn primary">${tr('保存','Save')}</button>${d?`<button class="btn danger" type="button" data-deleteday="${esc(id)}">${tr('移除这一天','Remove this day')}</button>`:''}</form>`)
}
function stopForm(place,day,edit=false){
 if(!canEdit())return;
 const days=currentTrip().days;
 if(!days.length){dayForm('',place);return}
 const d=dayById(day)||days[0],idx=d.stops.findIndex(x=>x.place===place),item=d.stops[idx];
 modal(edit?tr('修改地点安排','Edit visit'):tr('加入计划','Add to plan'),`<form class="stack" id="stopForm" data-edit="${edit}" data-original="${esc(d.id)}">
 <b>${groupMode?tr('同行共享','Group'):tr('仅自己','Personal')}</b>
 <label class="field">${tr('日期','Day')}<select name="day">${days.map(v=>`<option value="${esc(v.id)}" ${d.id===v.id?'selected':''}>${esc(fmtDay(v)+' '+dayTitle(v))}</option>`).join('')}</select></label>
 <label class="field">${tr('地点','Place')}<select name="place" ${place?'disabled':''}>${places.map(p=>`<option value="${p.id}" ${p.id===place?'selected':''}>${esc(title(p))}${saved.has(p.id)?' ♥':''}</option>`).join('')}</select></label>
 <label class="field">${tr('暂定时间 · 可留空','Tentative time · optional')}<input type="time" name="time" value="${esc(item?.time||'')}"></label>
 <div id="hoursPreview" aria-live="polite"></div>
 <button class="btn primary">${tr('保存到计划','Save to plan')}</button>
 ${edit?`<div class="split"><button type="button" class="btn" data-move="-1" ${idx<1?'disabled':''}>${tr('上移','Move up')}</button><button type="button" class="btn" data-move="1" ${idx>=d.stops.length-1?'disabled':''}>${tr('下移','Move down')}</button></div><button class="btn danger" type="button" data-removestop>${tr('从当天移除','Remove from day')}</button>`:`<button type="button" class="btn" data-newday>${tr('另选新日期','Add another day')}</button>`}
 </form>`);
 previewHours()
}
function afterEdit(op){
 if(!updateTrip(op))return false;
 dialog.close();if(page==='plan')render();
 toast(groupMode?tr('已修改，等待同步','Change queued'):tr('已保存到本机','Saved on device'));return true
}
document.addEventListener('submit',e=>{
 const form=e.target,fields=form.elements;
 if(form.id==='dayForm'){
  const {id,next}=form.dataset,d=dayById(id),date=fields.date.value;
  if(id&&!d)return toast(tr('该日期已被移除','Day was removed'));
  const other=currentTrip().days.find(x=>x.id!==id&&x.date===date);
  if(other)return toast(tr('已有这一天，请直接编辑','That day already exists'));
  const day=id||crypto.randomUUID(),changes={};
  if(!d||fields.date.defaultValue!==date)changes.date=date;
  if(!d||fields.title.defaultValue!==fields.title.value)changes.title=fields.title.value.trim();
  if(!d||fields.note.defaultValue!==fields.note.value)changes.note=fields.note.value.trim();
  const op={type:'day',day,changes,create:!d};
  if(next){if(updateTrip(op))stopForm(next,day)}
  else afterEdit(op)
 }
 if(form.id==='stopForm'){
  const day=fields.day.value,place=fields.place.value;
  const original=form.dataset.edit==='true'?form.dataset.original:'';
  if(original!==day&&dayById(day)?.stops.some(s=>s.place===place))return toast(tr('这一天已经有该地点','Already on this day'));
  afterEdit({type:'stop',day,place,time:fields.time.value,original})
 }
});
document.addEventListener('click',e=>{
 const anchor=e.target.closest('[data-jump]');
 if(anchor){e.preventDefault();$('#draft-'+anchor.dataset.jump)?.scrollIntoView();return}
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('day'in d)dayForm(d.day);
 else if(d.addstop)stopForm(d.addstop,currentTrip()?.days.find(day=>day.date===d.arrivaldate)?.id);
 else if(d.choosestop)stopForm('',d.choosestop);
 else if(d.editstop)stopForm(d.editstop,d.which,true);
 else if('newday'in d)dayForm('',$('#stopForm').elements.place.value);
 else if(d.deleteday){
  if(confirm(tr('确定移除这一天和其中的所有地点？','Remove this day and all of its stops?')))afterEdit({type:'deleteDay',day:d.deleteday})
 }else if('removestop'in d||d.move){
  const fields=$('#stopForm').elements,day=fields.day.value,place=fields.place.value;
  if(d.move){
   const stops=dayById(day)?.stops||[],idx=stops.findIndex(s=>s.place===place),target=stops[idx+Number(d.move)];
   if(idx>=0&&target)afterEdit({type:'move',day,place,target:target.place,after:d.move==='1'})
  }else afterEdit({type:'remove',day,place})
 }else if('chatonly'in d||'allpicks'in d){chatOnly='allpicks'in d||!chatOnly;f={...defaults};go('explore')}
 else if(d.mode)setMode(d.mode==='group');
 else if('syncnow'in d)syncGroup();
 else if('invite'in d)inviteGroup()
});

const endpoint='https://oahu-travel-sync-n83k.byz9527.chatgpt.site/sync';
const groupId=fragment.get('group');
const inviteKey=/^[a-f0-9]{64}$/.test(groupId)?groupId:storage.read('invite','');
const hasGroup=()=>Boolean(inviteKey);
const utf=new TextEncoder(), decode=new TextDecoder();
const toHex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const fromHex=s=>Uint8Array.from(s.match(/../g)||[],h=>parseInt(h,16));
const digest=async s=>toHex(await crypto.subtle.digest('SHA-256',utf.encode(s)));
const groupCache='group:'+inviteKey;
const defaultStart=fragment.get('start')?.trim().slice(0,230)||storage.read('start:'+inviteKey,'');
if(inviteKey&&defaultStart)storage.write('start:'+inviteKey,defaultStart);
let cached=storage.read(groupCache,{}),queue=cached.queue||[],version=cached.version||'',working=false,rawKey,proof;
function remember(){
 storage.write(groupCache,{doc:groupTrip,queue,version})
}
function setMode(shared){
 if(shared&&!hasGroup())return;
 groupMode=shared;chatOnly=false;saved=shared?new Set((groupTrip?.hearts||[]).filter(byId)):personalSaved;
 storage.write('mode',shared);render()
}
function refreshView(){
 if(!groupMode)return;
 saved=new Set((groupTrip?.hearts||[]).filter(byId));nav();
 if(dialog.open&&$('#stopForm'))previewHours();
 if(page==='plan'){main.innerHTML=planPage();syncLabel()}
 else if(page==='saved'||page==='explore')drawCards();
 else if(page==='more')drawBudget();
 else if(page==='now'){updateNow();syncLabel()}
 const btn=$('#sheet [data-save]');if(btn){const on=saved.has(btn.dataset.save);btn.classList.toggle('loved',on);btn.setAttribute('aria-pressed',String(on))}
}
function report(z,e,warn=false){syncText=[z,e];syncWarning=warn;syncLabel()}
function queueChange(op){
 queue.push({...op,uid:crypto.randomUUID()});remember();report('等待同步','Sync pending',true);syncGroup()
}
async function inviteGroup(){
 if(!inviteKey)return;
 const url=new URL('./join.html',location.href).href+'#group='+inviteKey+(defaultStart?'&start='+encodeURIComponent(defaultStart):'');
 modal(tr('邀请同行者','Invite travelers'),`<p>${tr('持此链接的人都能查看和修改同行计划与收藏。请只私发给同行者。私人邀请可带上宾馆起点。','Anyone with this link can view and edit the group plan and favorites. Send it privately. Invites can include the hotel starting point.')}</p><button class="btn primary full" id="copyInvite">${tr('复制私人邀请链接','Copy private invite link')}</button>`);
 $('#copyInvite').onclick=()=>copy(url)
}
async function encryptTrip(doc){
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},rawKey,utf.encode(JSON.stringify(doc)));
 return toHex(iv)+toHex(encrypted)
}
async function decryptTrip(blob){
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromHex(blob.slice(0,24))},rawKey,fromHex(blob.slice(24)));
 const doc=JSON.parse(decode.decode(plain));
 if(!Array.isArray(doc.days)||!Array.isArray(doc.hearts)||!Array.isArray(doc.picks))throw Error();
 return doc
}
async function requestSync(args){
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),10000);
 try{
  const r=await fetch(endpoint,{method:'POST',mode:'cors',cache:'no-store',redirect:'error',credentials:'omit',signal:c.signal,headers:{'Content-Type':'text/plain'},body:JSON.stringify({proof,...args})});
  if(r.status===409)return {retry:true};
  if(!r.ok)throw Error(String(r.status));
  return await r.json()
 }finally{clearTimeout(timer)}
}
async function syncGroup(){
 if(!hasGroup()||working)return;
 if(!navigator.onLine)return report(queue.length?'离线 · 待同步':'已离线',queue.length?'Offline · pending':'Offline',true);
 working=true;
 try{
  if(!rawKey){
   proof=await digest('readwrite:'+inviteKey);
   rawKey=await crypto.subtle.importKey('raw',fromHex(inviteKey),'AES-GCM',false,['encrypt','decrypt'])
  }
  for(let i=0;i<5;i++){
   const remote=await requestSync({version:queue.length?'':version});
   if(!remote.version)throw Error('Unavailable');
   if(!remote.blob){if(queue.length)continue;break}
   const doc=await decryptTrip(remote.blob);
   const batch=queue.slice();
   for(const op of batch){
    if(doc.seen?.includes(op.uid))continue;
    doChange(doc,op);doc.seen=[...(doc.seen||[]),op.uid].slice(-90)
   }
   if(batch.length){
    const result=await requestSync({version:remote.version,blob:await encryptTrip(doc)});
    if(result.retry)continue;
    if(!result.version)throw Error();
    version=result.version;queue.splice(0,batch.length)
   }else version=remote.version;
   groupTrip=doc;
   for(const op of queue)doChange(groupTrip,op);
   remember();refreshView();if(!queue.length)break
  }
  if(queue.length)report('等待同步','Pending',true);
  else report('已同步 · '+timeHST(),'Synced · '+timeHST())
 }catch(err){
  report(err.message==='403'?'无效邀请':queue.length?'网络异常 · 待同步':'同步暂不可用',err.message==='403'?'Invalid invite':queue.length?'Offline · pending':'Sync unavailable',true)
 }finally{working=false}
}
if(hasGroup()){
 if(groupId)page='now';
 groupMode=!!groupId||storage.read('mode',true);
 storage.write('invite',inviteKey);storage.write('mode',groupMode);
 groupTrip=cached.doc||null;
 if(groupMode)saved=new Set((groupTrip?.hearts||[]).filter(byId));
 report('正在同步','Connecting…');
 window.addEventListener('online',syncGroup);window.addEventListener('offline',syncGroup);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncGroup()});
 setInterval(()=>{if(!document.hidden&&(groupMode||queue.length))syncGroup()},5000);
 setTimeout(syncGroup,0)
}
window.addEventListener('hashchange',()=>{if(/^#(group|start)=/.test(location.hash))location.reload()});
