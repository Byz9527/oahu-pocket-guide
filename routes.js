'use strict';
// Use one reference point for activities sharing an entrance.
const routeAnchor=id=>({hula:'royal',vintage:'royal',shave:'royal',shrimp:'royal',snorkel:'kailua',missouri:'pearl'})[id]||id;
const routeLabels={
 walking:['步行','Walk'],transit:['公交','Bus'],driving:['打车','Ride'],
 onsite:['场内步行','On site'],shuttle:['接驳','Shuttle']
};
const travelClock=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const travelRange=([low,high])=>(low===high?low:low+'–'+high)+tr(' 分',' min');
const directionsBetween=(a,b,mode)=>'https://www.google.com/maps/dir/?'+new URLSearchParams({
 api:1,...(a.q?{origin:a.q}:{}),destination:b.q,travelmode:mode
});
const shuttleUrl='https://ussmissouri.org/visit/directions';
function legOptions(a,b,date,depart=''){
 const from=routeAnchor(a.id),to=routeAnchor(b.id);
 const i=routeNodes.indexOf(from),j=routeNodes.indexOf(to);
 const here=a.id==='here';
 if((!here&&i<0)||j<0)return {rows:[],note:tr('先确定具体店铺或码头，才能估算路程。','Choose a specific shop or pier first.')};
 const shuttle=a.id==='missouri'||b.id==='missouri';
 if(i===j)return {rows:shuttle?[['shuttle',[20,40]]]:[['onsite',[5,10]]],note:shuttle?
  tr('在游客中心换乘，另查末班接驳。','Transfer at the visitor center. Check the last shuttle.'):
  tr('在同一地点，预留步行时间。','Allow time to walk within the same site.')};
 const day=new Date(date+'T12:00:00Z').getUTCDay();
 const cell=here?localCell(b,day):routeMatrix[i][j];
 if(!cell)return {rows:[],note:originStatus()};
 const [walk,drive]=cell;
 const bus=cell[day===0?4:day===6?3:2];
 const rows=[],notes=[];
 const five=n=>5*Math.ceil(n/5);
 // Round up for crossing streets, finding the pickup and waiting for a ride.
 if(walk&&walk<=60)rows.push(['walking',[five(walk),five(walk*1.25+3)]]);
 if(bus&&(!here||!walk||walk>10)&&date>='2026-12-06'&&date<='2027-03-06'&&(!depart||(depart>='08:30'&&depart<='16:05'))&&
  !['2026-12-25','2027-01-01','2027-01-18','2027-02-15'].includes(date))rows.push(['transit',bus]);
 if(drive)rows.push(['driving',[five(drive+5),five(drive*1.4+12)]]);
 if(shuttle){
  notes.push(tr('经珍珠港游客中心，已预留接驳 20–40 分。','Includes 20–40 min for the shuttle via Pearl Harbor Visitor Center.'));
  for(const [,span] of rows){span[0]+=20;span[1]+=40}
 }
 if([from,to].includes('kayak'))notes.push(tr('仅算到公园的路程，不含取还艇。请确认集合点和运艇方式。','Park access only. Confirm where to meet and how to transport and return gear.'));
 if([from,to].includes('utv')&&[from,to].includes('kayak'))notes.push(tr('过公路前先确认人行通道。','Check pedestrian access before crossing the highway.'));
 if(!rows.length)notes.push(tr('请用地图查路线。','Check routes in Maps.'));
 return {rows,note:notes.join(' ')}
}
const legTimes=rows=>`<span class="legTimes">${rows.map(([mode,t])=>`<span>${L(routeLabels[mode])} <b>${travelRange(t)}</b></span>`).join('')}</span>`;
function legLine(day,idx){
 const prev=day.stops[idx-1],next=day.stops[idx],a=byId(prev.place),b=byId(next.place);
 if(!a||!b)return '';
 const {rows,note}=legOptions(a,b,day.date);
 let hint='';
 if(prev.time&&next.time&&rows.length){
  const available=minuteOfDay(next.time)-minuteOfDay(prev.time)-a.d[0];
  const fastest=Math.min(...rows.map(([,range])=>range[0]));
  if(available<fastest)hint=tr('按上一站停留 '+a.d[0]+' 分钟估算，时间可能偏紧。','May be tight with '+a.d[0]+' min at the previous stop.')
 }
 return `<button type="button" class="leg" data-compare="${esc(day.id)}" data-from="${a.id}" data-to="${b.id}">
  <span class="legTop"><b>${tr('路程估算','Travel estimate')}</b><span>${tr('比较下一站','Compare stops')} ›</span></span>
  ${legTimes(rows)}
  ${note?`<small>${note}</small>`:''}${hint?`<strong>${hint}</strong>`:''}
 </button>`
}
function compareStops(data){
 const day=dayById(data.compare);
 if(!day)return;
 const first=data.from||(fromHere||day.stops.length===1?'here':day.stops[0]?.place)||places[0].id;
 const second=data.to||day.stops[first==='here'?0:1]?.place||'';
 const options=id=>[...new Set([...day.stops.map(x=>x.place),...saved,...places.map(x=>x.id)])].map(byId).filter(Boolean).map(p=>
  `<option value="${p.id}" ${id===p.id?'selected':''}>${esc(title(p))}${saved.has(p.id)?' ♥':''}</option>`).join('');
 modal(tr('比较下一站','Compare stops'),`<p class="small">${tr('这里可以随便试，不会修改计划。时间按夏威夷当地计算。','Try any combination without changing the plan. Times are local to Hawaiʻi.')}</p>
 <div class="stack" id="legCheck">
  <label class="field">${tr('从哪里走','From')}<select id="legFrom"><option value="here" ${first==='here'?'selected':''}>${tr('起点 · ','Start · ')}${esc(originName())}</option>${options(first)}</select></label>
  <label class="field">${tr('下一站','To')}<select id="legTo"><option value="">${tr('选择地点','Choose a stop')}</option>${options(second)}</select></label>
  <div class="legFields"><label class="field">${tr('日期','Date')}<input type="date" id="legDate" value="${esc(day.date)}"></label>
  <label class="field">${tr('几点出发（可选）','Leave (optional)')}<input type="time" id="legTime"></label></div>
  <button class="text" data-now>${tr('按现在出发试算','Try leaving now')} · HST</button>
  <div id="legResult" aria-live="polite"></div>
 </div>
 <p class="small">${tr('按入口附近估算。打车已留候车时间，偏远处可能更久。公交按工作日、周六或周日的白天班表抽样，含步行、候车及换乘。夜间、节假日和实时路况请另查。','Approximate access points. Ride estimates include a pickup buffer. Rural waits can be longer. Daytime weekday, Saturday or Sunday bus samples include walking, waiting and transfers. Check evening, holiday and live service separately.')}</p>
 ${routeSources()}`);
 showComparison()
}
function showComparison(){
 const a=$('#legFrom').value==='here'?currentOrigin():byId($('#legFrom').value),b=byId($('#legTo').value),date=$('#legDate').value,time=$('#legTime').value;
 const box=$('#legResult');
 if(!a||!b||!date||a.id===b.id){box.textContent=a&&b&&a.id===b.id?tr('请选择不同的地点','Choose a different stop'):'';return}
 const {rows,note}=legOptions(a,b,date,time);
 const same=routeAnchor(a.id)===routeAnchor(b.id);
 const shuttle=a.id==='missouri'||b.id==='missouri';
 const mapLink=mode=>link(directionsBetween(a,b,mode),L(routeLabels[mode])+I('out'),'text');
 box.innerHTML=`<b>${esc(title(b))}</b>${hoursLine(b,date)}
 ${note?`<p class="small">${note}</p>`:''}
 ${rows.map(([mode,span])=>{
  let arrival='',issue='';
  if(time){
   const times=span.map(m=>minuteOfDay(time)+m);
   if(times[1]>=1440)issue=tr('可能跨日，请查次日时间','May cross midnight. Check the next day.');
   else{
    arrival=tr('预计到达 ','Arrive ')+times.map(travelClock).join('–');
    const checks=times.map(m=>hourCheck(b,date,travelClock(m)));
    const opening=hourCheck(b,date);
    if(!opening.warning){
     const before=checks[0].message,after=checks[1].message;
     issue=after||before||'';
     if(issue&&before!==after){
      issue=tr('若 '+travelClock(times[after?1:0])+' 到达，','At '+travelClock(times[after?1:0])+' · ')+issue
     }
    }
   }
  }
  return `<div class="legResultRow"><div>${same?L(routeLabels[mode]):mapLink(mode)}<b>${travelRange(span)}</b></div>
   ${arrival?`<span>${arrival}</span>`:''}${issue?`<strong>${esc(issue)}</strong>`:''}</div>`
 }).join('')}
  ${!same&&(rows.length||a.id==='here'&&routeNodes.includes(routeAnchor(b.id)))?`<div class="row wrap">${['walking','transit','driving'].filter(k=>!rows.some(([mode])=>mode===k)).map(k=>link(directionsBetween(a,b,k),tr('查','Check ')+L(routeLabels[k])+I('out'),'text')).join('')}</div><small>${tr('点出行方式打开 Google 地图，按实际出发时间查路线。','Tap a mode for Google Maps. Check the actual departure time there.')}</small>`:''}
 ${shuttle?link(shuttleUrl,tr('接驳说明','Shuttle details')+I('out'),'text'):''}
 ${b.id==='kayak'?kayakLinks():''}`
}
function routeSources(){
 return `<small class="routeSources">${link('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors','')} · ${link('https://routing.openstreetmap.de/about.html','OSRM / FOSSGIS','')} · ${link('https://www.openstreetmap.org/fixthemap',tr('地图纠错','Fix the map'),'')} · ${link('https://www2.census.gov/geo/tiger/TIGER2025/ADDRFEAT/','US Census TIGER/Line','')} · ${link('https://hea.thebus.org/api_info.asp','TheBus GTFS 2026.11','')}</small>`
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-now]')){
  $('#legDate').value=hawaiiDay();$('#legTime').value=timeHST();showComparison();return
 }
 const btn=e.target.closest('[data-compare]');
 if(btn)compareStops(btn.dataset)
});
document.addEventListener('input',e=>{if(e.target.closest('#legCheck'))showComparison()});
