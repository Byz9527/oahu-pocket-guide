'use strict';
// Recommendations are local to the active personal or group view. Never edit the draft.
let nowMode='',showMoreNow=false;
function nowOrigin(){
 if(!follow&&!originText)return byId('waikiki');
 return localStart().roads.length?currentOrigin():null
}
function interests(date){
 const trip=currentTrip(),marks=new Map();
 for(const p of places){
  const days=(trip?.days||[]).filter(d=>d.stops.some(s=>s.place===p.id));
  const today=days.some(d=>d.date===date),planned=days.length>0,liked=saved.has(p.id),chat=isChat(p.id);
  const label=today?tr('今天计划','Today’s plan'):planned?tr('计划内','Planned'):liked?tr('已收藏','Saved'):chat?tr('群聊计划','Group pick'):'';
  marks.set(p.id,{label,bonus:(today?55:planned?38:chat?22:0)+(liked?32:0)})
 }
 return marks
}
function eligibleWindow(p,date){
 const rule=hoursByPlace[p.id],slot=scheduleFor(p.id,date);
 if(slot.closed)return {skip:slot.label};
 if(p.id==='kayak')return {skip:hourCheck(p,date).title+tr(' · 先确认取艇和运送',' · confirm pickup and transport')};
 if(slot.hint)return {skip:slot.hint};
 if(['utv','diamond','palace','hanauma','ando','missouri'].includes(p.id))
  return {skip:tr('先核对预约、场次或接驳','Confirm booking, timed entry or shuttle')};
 if(p.id==='snorkel')return {skip:tr('先确认海况和装备','Check conditions and equipment')};
 let start=minuteOfDay(slot.start),end=minuteOfDay(slot.end);
 let tag=tr('营业至 ','Open until ');
 if(rule.kind==='guard'||rule.guards){
  start=Math.max(start,510);end=Math.min(end,1110);
  tag=tr('救生员至 ','Lifeguards until ')
 }else if(rule.kind==='park')tag=tr('公园至 ','Park until ');
 else if(rule.kind==='lights'){start=Math.max(1050,start);tag=tr('展区至 ','Grounds until ')}
 else if(rule.kind==='show')tag=tr('开演 ','Starts ');
 else if(p.id==='pearl')tag=tr('游客中心至 ','Visitor center until ');
 if(p.c==='beach')end=Math.min(end,1110);
 if(p.id==='heavenly')end=Math.min(end,1200);
 const last=slot.last?minuteOfDay(slot.last):rule.kitchen?minuteOfDay(rule.kitchen):null;
 if(last!==null)tag=rule.kitchen?tr('厨房至 ','Kitchen until '):tr('最晚入场 ','Last entry ');
 const cutoff=last!==null?last:rule.kind==='show'?start:p.c==='beach'&&rule.kind==='park'&&!rule.guards?minuteOfDay(slot.end):end;
 return {start,end,last,show:rule.kind==='show',limit:(rule.estimate?'≈ ':'')+tag+(cutoff===1440?'24:00':travelClock(cutoff))}
}
function scoreStop(p,date,time,origin,mode,mark){
 if(p.id===origin.id)return {skip:tr('这里是预览起点','This is the preview start')};
 const window=eligibleWindow(p,date);
 if(window.skip)return window;
 const {start,end,last,show,limit}=window;
 const leave=minuteOfDay(time);
 const rows=legOptions(origin,p,date,time).rows.filter(([k])=>!mode||k===mode||k==='onsite'&&mode==='walking');
 if(!rows.length)return {skip:tr('该时段缺少所选路线的估时','No estimate for this mode and time')};
 let best,skip;
 for(const [way,range] of rows){
  const early=leave+range[0],late=leave+range[1],visit=Math.max(late,start);
  if(early<start-(show?40:15)){skip=tr('建议稍后出发，','Try later · ')+(hoursByPlace[p.id].kind==='guard'||hoursByPlace[p.id].guards?tr('按救生员值班时间估算','based on lifeguard hours'):tr('从 ','from ')+travelClock(start));continue}
  if(show&&late>start-5){skip=tr('可能赶不上开演','May miss the start');continue}
  if(last!==null&&late+5>last){skip=limit;continue}
  if(!show&&visit+p.d[0]+5>end){skip=tr('到达后时间不足 · ','Too little time · ')+limit;continue}
  if(p.id==='heavenly'&&early<960&&late+p.d[0]>840){skip=tr('午晚餐之间需确认供餐','Check between meal services');continue}
  const wait=Math.max(0,start-early);
  const cost=range[1]+wait+(way==='driving'?15:way==='transit'?5:0);
  const score=mark.bonus-cost-(hoursByPlace[p.id].estimate?7:0)+(show?14:0);
  if(!best||score>best.score)best={p,way,range,early,late,limit,score,label:mark.label,wait,start}
 }
 return best||{skip}
}
function choices(date,time,origin,mode){
 const marks=interests(date),good=[],skips=[];
 for(const p of places){
  const mark=marks.get(p.id);
  const r=scoreStop(p,date,time,origin,mode,mark);
  if(!r.skip)good.push(r);
  else if(mark.label)skips.push({p,reason:r.skip})
 }
 // Prefer variety when options are close. Avoid filling all three slots with one building.
 const result=[];
 while(good.length){
  const rank=r=>r.score-result.filter(x=>x.p.c===r.p.c).length*8-(result.some(x=>routeAnchor(x.p.id)===routeAnchor(r.p.id))?32:0);
  good.sort((a,b)=>rank(b)-rank(a));
  result.push(good.shift())
 }
 return {result,skips}
}
function nowCard(r,origin,date){
 const {p,way,range,early,late,limit,label,wait,start}=r;
 const row=`${L(routeLabels[way])} ${travelRange(range)}`;
 const time=travelClock(early)+(early===late?'':'–'+travelClock(late));
 const route=way==='onsite'?'walking':way;
 const labelText=label||L(cats[p.c]);
 const target=directionsBetween(origin,p,route);
 return `<article class="pickCard" data-pick="${p.id}">
 <button class="pickBody" data-place="${p.id}" data-visitdate="${date}">
  <img src="img/${p.img}.webp" alt="">
  <span class="pickCopy"><span class="pickLabel${label?' priority':''}">${label?I('activity'):I('pin')}${labelText}</span>
  <b>${esc(title(p))}</b><span class="pickTravel">${row}</span></span>
 </button>${heart(p)}
 <div class="pickBottom"><div><b>${tr('预计 ','Arrive ')}${time}${tr(' 到','')}</b>
 <small>${limit}${wait&&hoursByPlace[p.id].kind!=='show'?' · '+tr('开门 ','Opens ')+travelClock(start):''}</small></div>
 ${link(target,I('navigate')+tr('路线','Route'),'btn pickRoute')}</div>
 </article>`
}
function nowPage(){
 return `<div class="nowHeading"><h2>${tr('现在出发','Leave now')}</h2><button class="text" data-ranking>${tr('推荐依据','How we rank')} ${I('info')}</button></div>
 <div class="modeTabs" aria-label="${tr('交通偏好','Travel mode')}">${['','walking','transit','driving'].map(k=>`<button data-travel="${k}" aria-pressed="${k===nowMode}">${I(({walking:'walk',transit:'bus',driving:'car'})[k]||'activity')}${k?L(routeLabels[k]):tr('综合','Best')}</button>`).join('')}</div>
 <div id="suggestions"></div>
 <div class="homeLinks">${[['plan',groupMode?tr('同行计划','Group plan'):tr('我的计划','My plan')],['bus',tr('公交与路况','Transport')],['live',tr('天气与海况','Weather')]].map(([k,t])=>`<button data-page="${k}">${I(k)}${t}</button>`).join('')}</div>
 ${groupMode?`<button class="syncHome text" data-syncnow><span data-sync></span> · ${tr('点按同步','Tap to sync')}</button>`:''}
 <p class="small foot">${tr('时间为当地估算。请核对实时路况、预约和海况。','Estimates in local time. Check traffic, reservations and ocean conditions.')}</p>${routeSources()}`
}
function updateNow(){
 const box=$('#suggestions');if(!box)return;
 const origin=nowOrigin(),date=hawaiiDay(),time=timeHST();
 const dateLabel=$('#nowDate');if(dateLabel)dateLabel.textContent=fmtDay({date});
 if(!origin){
  box._last=null;
  box.innerHTML=`<div class="noPick">${I('pin')}<h3>${esc(originStatus())}</h3><button class="btn tint" data-origin>${tr('选择起点','Choose a start')}</button>
  ${follow&&originText?`<button class="text" data-gps>${tr('改用已存起点','Use saved start')}</button>`:''}</div>`;return
 }
 const {result,skips}=choices(date,time,origin,nowMode);
 const summary=origin.id!=='here'?tr('从威基基海滩预览','Preview from Waikīkī Beach'):
  tr('优先考虑','Prioritizing ')+(groupMode?tr('同行计划和收藏','group plans & saves'):tr('计划和收藏','plans & saves'));
 const visible=showMoreNow?result:result.slice(0,3);
 const empty=nowMode==='transit'?tr('当前没有合适的公交估时，请查班次或换种方式。','No suitable bus estimates. Check schedules or switch modes.'):tr('暂时没有能留足游览时间的选择。','No option leaves enough time for a visit.');
 const html=`<div class="pickContext"><span>${summary}</span><span>${time} HST</span></div>
 ${visible.length?`<div class="pickGrid">${visible.map(r=>nowCard(r,origin,date)).join('')}</div>`:
 `<div class="noPick">${I('time')}<h3>${empty}</h3><button class="text" data-page="${nowMode==='transit'?'bus':'explore'}">${nowMode==='transit'?tr('查询公交','Bus schedules'):tr('查看营业时间','View hours')} ${I('arrow')}</button></div>`}
 <div class="pickActions">${result.length>3?`<button class="text" data-expandnow>${showMoreNow?tr('收起','Show less'):tr('更多选择','More options')+' ('+(result.length-3)+')'} ${I('arrow')}</button>`:''}
 ${skips.length?`<button class="text" data-skipped>${tr('暂不推荐','Skipped')} · ${skips.length} ${I('info')}</button>`:''}</div>`;
 if(box._last!==html){box.innerHTML=html;box._last=html}
}
function recommendationGuide(){
 modal(tr('为什么推荐这些地方？','How picks work'),`<div class="stack explanation">
 <p>${tr('先按夏威夷现在的时间估算到达区间。按较晚到达时间，至少留出建议的最短停留时间，再多留 5 分钟。演出需提前 5 分钟到达。','We use the later estimated arrival and allow the minimum visit plus five minutes. Shows require arriving five minutes early.')}</p>
 <p>${tr('优先今天的计划、其他计划和收藏，再考虑群聊提过的地点。路程越短、等待越少越靠前，尽量避免重复推荐同一栋楼。综合模式会优先步行和公交。','Today’s stops, other plans and favorites get priority, followed by group picks. Shorter trips and less waiting help. Best mode favors walking and transit and varies venues.')}</p>
 <p>${tr('只用当前视图的计划和收藏。需要核实预约、海况或场次的项目单列。救生员值班不代表海况安全。公交使用白天班表抽样，打车时间包括候车估算。','Only the active plan and saves are used. Booking, ocean and showtime checks are listed separately. Lifeguard hours cannot guarantee safe conditions. Bus samples are daytime only. Ride estimates include pickup.')}</p>
 <button class="btn tint" data-page="plan">${tr('查看计划','View plan')}</button></div>`)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button)return;
 const d=button.dataset;
 if('travel'in d){
  nowMode=d.travel;showMoreNow=false;
  document.querySelectorAll('[data-travel]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.travel===nowMode)));updateNow()
 }else if('expandnow'in d){
  showMoreNow=!showMoreNow;updateNow();
  if(!showMoreNow)$('.nowHeading').scrollIntoView()
 }else if('ranking'in d)recommendationGuide();
 else if('skipped'in d&&nowOrigin()){
  const date=hawaiiDay(),{skips}=choices(date,timeHST(),nowOrigin(),nowMode);
  modal(tr('暂不推荐的计划与收藏','Skipped plans & favorites'),skips.map(({p,reason})=>
   `<button class="mini" data-place="${p.id}" data-visitdate="${date}"><img src="img/${p.img}.webp" alt=""><span>${esc(title(p))}<small>${esc(reason)}</small></span>${I('arrow')}</button>`).join(''))
 }
});
