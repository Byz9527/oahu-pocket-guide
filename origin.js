'use strict';
// Raw GPS fixes stay in this tab. Only a chosen address is saved.
let follow=false,fix=null,watch=null,fixState='',generation=0,lastUpdate=0,fromHere=false;
const navigationStart=()=>follow?'':originText;
const currentOrigin=()=>({id:'here',q:navigationStart()});
const originName=()=>follow?tr('手机定位','Phone location'):originText||tr('当前位置','Current location');
const meters=(p,q)=>Math.hypot((p[0]-q[0])*111200,(p[1]-q[1])*103700);
const roadData=atob(islandRoads),stopData=atob(islandStops);
function localAddress(raw){
 const coords=raw.trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
 if(coords)return [+coords[1],+coords[2]];
 const exact=places.find(p=>[p.n,p.z,p.q].some(v=>norm(v)===norm(raw)));
 if(exact)return placePoints[routeAnchor(exact.id)];
 const suffix={street:'st',avenue:'ave',drive:'dr',lane:'ln',boulevard:'blvd',road:'rd',highway:'hwy',place:'pl',court:'ct',circle:'cir',way:'way',north:'n',south:'s',east:'e',west:'w'};
 const clean=norm(raw).replace(/(\d)-(?=\d)/g,'$1').replace(/[^a-z0-9 ,]/g,'').replace(/\b[a-z]+\b/g,x=>suffix[x]||x);
 for(const match of clean.matchAll(/\b(\d+)\s+([a-z][^,]*)/g)){
  const words=match[2].trim().split(/\s+/),n=+match[1];
  while(words.length){
   const segments=streetRanges[words.join(' ')];
   if(Array.isArray(segments)){
    const found=[];
    for(const [lo,hi,a,b,c,d] of segments){
     if(n<Math.min(lo,hi)||n>Math.max(lo,hi))continue;
     const k=lo===hi?0.5:(n-lo)/(hi-lo);
     found.push([21.2+(a+(c-a)*k)/100000,-158.3+(b+(d-b)*k)/90000])
    }
    if(found.length)return found.some(p=>meters(p,found[0])>450)?null:found[0]
   }
   words.pop()
  }
 }
 return null
}
function nearbySamples(data,stride,pt,radius){
 const hits=[];
 for(let i=0;i<data.length;i+=stride){
  const lat=21.2+(data.charCodeAt(i)+256*data.charCodeAt(i+1))/100000;
  if(Math.abs(pt[0]-lat)*111200>radius)continue;
  const lon=-158.3+(data.charCodeAt(i+2)+256*data.charCodeAt(i+3))/90000;
  const dist=meters(pt,[lat,lon]);
  if(dist<radius)hits.push({i:i+4,dist})
 }
 return hits.sort((a,b)=>a.dist-b.dist)
}
let cachedLocation;
function localStart(){
 const key=follow?fix:originText;
 if(cachedLocation?.key===key)return cachedLocation;
 const point=follow?fix?.pt:localAddress(originText);
 const roads=point?nearbySamples(roadData,4+routeNodes.length*2,point,380):[];
 const stops=point?nearbySamples(stopData,4+routeNodes.length*6,point,625):[];
 return cachedLocation={key,point,roads,stops}
}
const gpsStates={
 pending:['正在定位…','Locating…'],denied:['未获定位权限，请允许定位或用地址。','Location blocked. Allow access or use an address.'],
 poor:['定位误差较大，等待更准的位置。','Waiting for better accuracy.'],
 missing:['暂时无法定位，可重试或使用地址。','Location unavailable. Retry or use an address.'],
 unsupported:['此浏览器不支持定位，请使用地址。','Location unavailable in this browser. Use an address.']
};
function originStatus(){
 if(follow&&!fix)return L(gpsStates[fixState]||gpsStates.pending);
 const {point,roads}=localStart();
 if(!point)return originText?tr('未识别地址，试试门牌号和街道名。','Address unknown. Try a street number and name.'):tr('未开启定位，卡片按威基基中心估算。','Location off. Cards use central Waikīkī.');
 if(!roads.length)return tr('附近没有欧胡岛路网样本，请查地图。','Outside local road coverage. Check Maps.');
 if(follow)return tr('定位中 · ±','Tracking · ±')+Math.ceil(fix.accuracy)+' m · '+timeHST(new Date(lastUpdate))+' HST';
 return tr('按起点附近路网估算','Estimates from nearby roads')
}
function paintOrigin(){
 const preview=!follow&&!originText;
 $('#routeStart').innerHTML=`<div class="originTray">
 <button class="originLine" data-origin aria-label="${tr('更改起点','Edit start')}"><span class="pinDisc">${I('pin')}</span>
 <span class="originWords"><small>${preview?tr('参考起点','Preview start'):tr('出发地','Starting from')} · ${tr('更改','Edit')}</small>
 <b>${preview?tr('威基基海滩','Waikīkī Beach'):esc(originName())}</b></span></button>
 <div class="locationInfo"><button class="text" data-gps>${I('navigate')}${follow?tr('停止定位','Stop GPS'):tr('跟随定位','Use GPS')}</button></div></div>
 ${follow||originText&&!localStart().roads.length?`<div class="locNote">${esc(originStatus())}</div>`:''}`
}
function gpsRefresh(){
 paintOrigin();
 if(page==='plan'){main.innerHTML=planPage();syncLabel()}
 if(page==='bus')main.innerHTML=toolLinks()+transportPage();
 if(page==='now')updateNow();
 if(page==='explore'||page==='saved')drawCards();
 if(dialog.open&&$('#legFrom')?.value==='here')showComparison();
 const box=$('[data-startinfo]');
 if(box)box.innerHTML=originTravel(byId(box.dataset.startinfo),box.dataset.date);
 const status=$('#gpsStatus');if(status)status.textContent=originStatus()
}
function pauseWatch(){
 generation++;
 if(watch!==null)navigator.geolocation?.clearWatch(watch);
 watch=null;fix=null;cachedLocation=null
}
function startWatch(){
 pauseWatch();
 const token=generation;
 fixState='pending';gpsRefresh();
 const fail=state=>{if(token!==generation)return;fixState=state;fix=null;gpsRefresh()};
 if(!navigator.geolocation){fail('unsupported');return}
 try{
  watch=navigator.geolocation.watchPosition(({coords,timestamp})=>{
   if(token!==generation||document.hidden)return;
   if(coords.accuracy>250){fail('poor');return}
   const pt=[coords.latitude,coords.longitude];
   if(fix&&meters(fix.pt,pt)<40&&Date.now()-lastUpdate<60000&&coords.accuracy>fix.accuracy/2)return;
   fix={pt,accuracy:coords.accuracy};lastUpdate=timestamp||Date.now();fixState='';gpsRefresh()
  },err=>fail(err.code===1?'denied':'missing'),{enableHighAccuracy:true,maximumAge:15000,timeout:20000})
 }catch{fail('missing')}
}
function setFollow(on){
 pauseWatch();follow=on;fromHere=on;
 if(on)startWatch();else gpsRefresh()
}
document.addEventListener('visibilitychange',()=>{
 if(!follow)return;
 if(document.hidden)pauseWatch();else startWatch()
});
window.addEventListener('pagehide',pauseWatch);
window.addEventListener('pageshow',()=>{if(follow&&!document.hidden&&watch===null)startWatch()});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const d=btn.dataset;
 if('gps'in d){
  const form=dialog.open&&$('#originForm'),back=form&&byId(form.dataset.back);
  if(form)dialog.close();
  setFollow(!follow);
  if(back)details(back,form.dataset.visitdate||browseDate())
 }else if('trygps'in d)startWatch();
 else if('viewstart'in d){
  fromHere=d.viewstart==='here';render();
  if(fromHere&&!follow&&!originText)originModal('')
 }
 else if('restorestart'in d&&defaultStart){
  $('#originForm input').value=defaultStart;$('#originForm').requestSubmit()
 }
});
// Use a nearby road-network sample, plus a short access allowance.
// Transit samples already include waiting, transfers and walking at the destination.
function localCell(b,day){
 const {point,roads,stops}=localStart(),dest=routeAnchor(b.id),col=routeNodes.indexOf(dest);
 if(col<0||!point||!roads.length)return null;
 const n=routeNodes.length,at=roads[0],values=[null,null,null,null,null];
 const distance=meters(point,placePoints[dest]);
 for(let mode=0;mode<2;mode++){
  const v=roadData.charCodeAt(at.i+mode*n+col);
  if(v<255)values[mode]=Math.max(1,Math.round(v+at.dist/(mode?180:76)));
 }
 if(distance<90)values[0]=3;
 if(distance<280&&values[0]&&values[0]<=12)values[1]=null;
 const type=day===0?2:day===6?1:0;
 for(const stop of stops){
  const i=stop.i+2*(type*n+col),low=stopData.charCodeAt(i),high=stopData.charCodeAt(i+1);
  if(low===255)continue;
  const access=2+Math.ceil(stop.dist/55);
  const span=[Math.max(5,Math.floor((low+access)/5)*5),Math.ceil((high+access)/5)*5+5];
  if(!values[type+2]||values[type+2][1]>span[1])values[type+2]=span
 }
 return values
}
function cardTime(p,walkOnly=false){
 if(!follow&&!originText){
  const walk=p.w&&(walkOnly||p.w[1]<=p.t?.[1]);
  return [walk?'walking':'transit',walkOnly||walk?p.w:p.t]
 }
 const rows=legOptions(currentOrigin(),p,browseDate()).rows;
 const get=k=>rows.find(r=>r[0]===k);
 const w=get('walking'),bus=get('transit');
 if(walkOnly)return w||[];
 return w&&(!bus||w[1][1]<=bus[1][1])?w:bus||get('driving')||[]
}
function originTravel(p,date){
 const {rows,note}=legOptions(currentOrigin(),p,date);
 return `<b>${tr('从起点出发','From your start')}</b> · ${esc(originStatus())}
 ${rows.length?legTimes(rows):''}${note&&note!==originStatus()?`<small>${esc(note)}</small>`:''}`
}
function originLeg(d,p){
 const {rows,note}=legOptions(currentOrigin(),p,d.date);
 return `<button class="leg startLeg" data-compare="${esc(d.id)}" data-from="here" data-to="${p.id}">
 <span class="legTop"><b>${follow?tr('从我的位置','From my location'):tr('从设定起点','From my start')}</b><span>${tr('比较路线','Compare routes')} ›</span></span>
 ${legTimes(rows)}${note?`<small>${esc(note)}</small>`:''}</button>`
}
function startSwitch(){
 return `<div class="teamToggle startSwitch"><button data-viewstart="order" aria-pressed="${!fromHere}">${tr('按草稿顺序','In draft order')}</button><button data-viewstart="here" aria-pressed="${fromHere}">${tr('都从起点算','All from start')}</button></div>
 <small class="startHelp">${fromHere?tr('独立比较每一站，不改变草稿。','Compare each stop independently. The draft stays intact.'):follow||originText?tr('首站从当前起点估算，后续从上一站算。','First stop from your start, then from the previous stop.'):tr('设定起点或开启定位后，可查看到第一站的路程。','Set a start or enable GPS to see travel to the first stop.')}</small>`
}
