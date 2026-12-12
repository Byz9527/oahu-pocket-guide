'use strict';
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog'), sheet=$('#sheet');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=id=>places.find(p=>p.id===id);
let pref={},temporary=false;
try{pref=JSON.parse(localStorage.getItem('oahu-explorer-v1'))||{}}catch{}
let en=pref.lang==='en', saved=new Set((pref.saved||[]).filter(byId)), originText=String(pref.origin||'').slice(0,230);
const personalSaved=saved;
let budget={people:1,days:4,food:65,bus:3,uber:0,other:0,...pref.budget};
const tr=(z,e)=>en?e:z, L=a=>tr(...a), title=p=>tr(p.z,p.n), alt=p=>tr(p.n,p.z);
function persist(){
 try{localStorage.setItem('oahu-explorer-v1',JSON.stringify({lang:tr('zh','en'),saved:[...personalSaved],budget,origin:originText}));temporary=false}
 catch{temporary=true}
}
const fragment=new URLSearchParams(location.hash.slice(1));
if(fragment.has('start')||fragment.has('group')){
 const value=(fragment.get('start')||'').trim().slice(0,230);
 history.replaceState(null,'',location.pathname);
 if(value){originText=value;persist()}
}
const icons={
 now:'M3 17h18M6 21h12M6 14a6 6 0 0 1 12 0M12 2v2M3.5 5.5 5 7M20.5 5.5 19 7M1 13h2M21 13h2',
 navigate:'M21 3 3 10.5 11 13l2.5 8L21 3Z',
 car:'M3 12 5 6q.4-1 2-1h10q1.5 0 2 1l2 6v6H3v-6Zm0 0h18M5 18v2M19 18v2M7 15h.5M17 15h.5',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7.5v.4',
 plan:'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 14h2M14 14h2M8 17h2',
 logo:'M2 15Q5 12 9 15T16 15T22 15M2 20Q5 17 9 20T16 20T22 20M6 11a6 6 0 0 1 12 0M12 1v1M3.5 4l1 1M20.5 4l-1 1M1 10h1M22 10h1',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
 explore:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16.5 7.5l-3 6-6 3 3-6z',
 saved:'M20.4 5.6a5.5 5.5 0 0 0-7.8 0l-.6.6-.6-.6a5.5 5.5 0 0 0-7.8 7.8L12 21l8.4-7.6a5.5 5.5 0 0 0 0-7.8Z',
 live:'M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 3 3.6 3.6 0 1 1 0 7zM5 4l-1-1M10 4V2M2 7h1',
 more:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 filter:'M3 6h4m4 0h10M3 18h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 arrow:'M9 6l6 6-6 6',out:'M6 18 18 6M6 6h12v12',close:'M6 6l12 12M6 18 18 6',
 all:'M5 4h14v16H5zM8 8h8M8 12h8M8 16h4',
 beach:'M2 12a10 10 0 0 1 20 0H2M8 12c0-6 4-10 4-10s4 4 4 10M12 12v9M6 21h12',
 food:'M4 3v6q3 4 6 0V3M7 3v18M19 21V3c-4 3-5 7-5 10h5',
 hike:'M2 20 10 4l5 10 3-6 5 12zM7 10l3 2 3-2',
 water:'M2 6q3-3 6 0t6 0 7 0M2 12q3-3 6 0t6 0 7 0M2 18q3-3 6 0t6 0 7 0',
 culture:'M2 8 12 3l10 5H2M5 11v7M10 11v7M15 11v7M19 11v7M2 21h20',
 activity:'M12 2l2.8 7L22 12l-7.2 3L12 22l-2.8-7L2 12l7.2-3z',
 event:'M12 2l3 7 7 .6-5.3 5 1.6 7L12 18l-6.3 3.6 1.6-7-5.3-5L9 9z',
 shop:'M5 7h14l2 14H3zM8 9V6a4 4 0 0 1 8 0v3',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 bus:'M5 18V5q0-2 7-2t7 2v13zM5 12h14M8 15h.5M16 15h-.5M7 18v3M17 18v3',
 walk:'M15 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M5 13l2-4 5-2 4 5 4 1M12 7l-2 7 5 3 1 5M10 14l-2 5-4 2',
 sort:'M7 20V4L3 8M7 4l4 4M17 4v16l-4-4M17 20l4-4'
};
const I=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const link=(url,label,cls='btn')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const cats={all:['全部','All'],beach:['海滩公园','Beaches'],food:['美食','Food'],hike:['徒步','Hikes'],water:['水上','Ocean'],activity:['体验','Tours'],culture:['文化室内','Culture'],shop:['购物','Shops'],event:['活动','Events']};
const areas={near:['威基基','Waikīkī'],city:['檀香山','Honolulu'],east:['东岸及东北','East coast'],kailua:['凯卢阿','Kailua'],far:['珍珠港','Pearl Harbor']};
const pages={now:['现在','Now'],explore:['探索','Explore'],plan:['计划','Plan'],saved:['收藏','Saved'],more:['工具','Tools']};
let page='now',zone=0,toastTimer,installPrompt;
const toolsOpen=()=>['bus','live','more'].includes(page);
function toolLinks(){
 return `<div class="toolTabs">${[['live','天气与海况','Weather'],['bus','交通','Transit'],['more','旅行工具','Tools']].map(([k,z,e])=>`<button data-page="${k}" aria-pressed="${k===page}">${I(k)}${tr(z,e)}</button>`).join('')}</div>`
}
const defaults={cat:'all',q:'',a:'',weather:'',mode:'',time:'',cost:'',sort:''};
let f={...defaults};
const money=x=>'$'+Number(x).toLocaleString('en-US',{maximumFractionDigits:2});
const price=p=>!p.p?tr('待确认','TBD'):!p.p[1]?tr('免费','Free'):(p.verified?'':'≈')+money(p.p[0])+(p.p[1]===p.p[0]?'':'–'+money(p.p[1]));
const mins=a=>a?a.join('–').replace(/^(\d+)–\1$/,'$1')+tr(' 分钟',' min'):'—';
const visitorGuide='https://www.thebus.org/Updates/WaikikiVisitorGuide.asp';
const busHints={utv:'42 / E / W → Ala Moana Center → 60',kailua:'42 / E / W → Ala Moana Center → 67 → Kailua/Hahani → 671',aquarium:'14 / 200',zoo:'2 / 8 / 42 / E / W → Diamond Head',art:'2',bishop:'2',palace:'2 / 13 / E → Hotel/Alakea',alaBeach:'42 / E / W → Ala Moana Center',ala:'42 / E / W → Ala Moana Center'};
const map=(p,mode)=>'https://www.google.com/maps/'+(mode?'dir/?'+new URLSearchParams({api:1,...(navigationStart()?{origin:navigationStart()}:{}),destination:p.q,travelmode:mode}):'search/?'+new URLSearchParams({api:1,query:p.q}));
const timeHST=(d=new Date())=>d.toLocaleTimeString('en-GB',{timeZone:'Pacific/Honolulu',hour:'2-digit',minute:'2-digit'});
function toast(s){const t=$('#toast');(dialog.open?sheet:document.body).append(t);t.textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.textContent='',2400)}
function modal(name,body){
 if($('#toast'))document.body.append($('#toast'));
 sheet.innerHTML=`<div class="bar"><h2 id="sheetTitle">${esc(name)}</h2><button class="round" data-close aria-label="${tr('关闭','Close')}">${I('close')}</button></div>`+body;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
dialog.onclose=()=>{if($('#toast'))document.body.append($('#toast'))};
function nav(){
 $('nav').innerHTML=Object.entries(pages).map(([k,v])=>`<button data-page="${k}" ${(k===page||k==='more'&&toolsOpen())?'class="active" aria-current="page"':''}><span>${I(k)}${k==='saved'&&saved.size?`<i>${saved.size}</i>`:''}</span>${L(v)}</button>`).join('')
}
function header(){
 document.documentElement.lang=tr('zh-CN','en');
 document.title='Oʻahu · '+tr('欧胡岛漫游','Island Guide');
 $('header').innerHTML=`<div class="row"><button class="brand" data-page="now">${I('logo')}Oʻahu</button><span class="clock">${timeHST()} HST</span></div><div class="row"><button class="headSearch" data-searchhome aria-label="${tr('搜索地点','Search places')}">${I('search')}</button><button class="pill" data-lang>${I('globe')}${tr('EN','中文')}</button></div>`
}
function render(){
 document.body.dataset.page=page;
 header();nav();
 $('#banner').innerHTML=page==='now'?`<section class="hero"><div class="kicker">OʻAHU &nbsp; / &nbsp; <span id="nowDate"></span></div><h1>${tr('现在去哪儿？','Where to next?')}</h1><button data-page="live" class="weather" id="summary"></button></section>`:'';
 paintOrigin();
 main.innerHTML=(toolsOpen()?toolLinks():'')+({now:nowPage,explore,plan:planPage,bus:transportPage,saved:savedPage,live:weatherPage,more:toolsPage})[page]();
 if(page==='explore'||page==='saved')drawCards();
 if(page==='more')drawBudget();
 paintLive();syncLabel();updateNow();
 if(page==='explore'){const el=$('.chips .active');$('.chips').scrollLeft=Math.max(0,el.offsetLeft-100)}
}
function go(k){dialog.close();if(k==='now')showMoreNow=false;page=k;render();window.scrollTo(0,0);if(k==='live')refresh()}
function heart(p){return `<button class="fav round" data-save="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="${tr('收藏','Save')} ${esc(title(p))}">${I('saved')}</button>`}
function card(p){
 const [mode,range]=cardTime(p,page==='explore'&&f.mode==='walk');
 return `<article class="card"><button class="openCard" data-place="${p.id}"><span class="picture"><img src="img/${p.img}.webp" alt="" loading="lazy"><span class="badge">${I('pin')}${L(areas[p.a])}</span>${chatBadge(p.id)}</span><span class="copy"><span class="bar"><span class="name">${title(p)}</span><span class="price">${price(p)}</span></span><span class="sub">${alt(p)}</span>${hoursLine(p,browseDate())}<span class="metrics"><span>${range?I(mode==='walking'?'walk':mode==='transit'?'bus':'pin')+L(routeLabels[mode])+' '+mins(range):tr('查路线','Check route')}</span><span>${I('time')}${tr('停留','Visit')} ${mins(p.d)}</span><span class="end">${I('arrow')}</span></span></span></button>${heart(p)}</article>`
}
const norm=s=>s.normalize('NFD').toLowerCase().replace(/[\u0300-\u036fʻ’']/g,'');
function selected(){
 if(page==='saved')return [...saved].map(byId);
 const durations=new Map(places.map(p=>[p.id,cardTime(p,f.mode==='walk')[1]]));
 const travel=p=>durations.get(p.id);
 let list=places.filter(p=>(!chatOnly||isChat(p.id))&&(f.cat==='all'||p.c===f.cat)&&(!f.a||p.a===f.a)&&(!f.q||norm([p.z,p.n,p.zh,p.en,p.q,...areas[p.a],...cats[p.c]].join(' ')).includes(norm(f.q.trim())))&&(!f.weather||f.weather==='rain'&&p.r==='rain'||f.weather==='sun'&&p.r!=='rain'||f.weather==='mixed'&&p.r!=='sun')&&(!f.mode||travel(p))&&(!f.time||travel(p)?.[1]<=+f.time)&&(!f.cost||p.p?.[1]<=+f.cost));
 const key=p=>(f.sort==='near'?travel(p):p.p)?.[1]??9999;
 if(f.sort)list.sort((a,b)=>key(a)-key(b));
 return list
}
function drawCards(){
 const list=selected(),emptySaved=page==='saved';
 $('#count').textContent=list.length;
 $('#cards').innerHTML=list.length?list.map(card).join(''):`<div class="wide panel empty">${I(emptySaved?'saved':'search')}<h3>${emptySaved?tr('点爱心，把想去的地方放在一起','Tap a heart to save a place'):tr('没有匹配的地点','No matching places')}</h3><button class="text" data-reset>${tr('查看全部地点','Explore all places')}</button></div>`
}
const activeFilters=()=>['a','weather','mode','time','cost','sort'].filter(k=>f[k]).length;
function explore(){
 return `<div class="libraryTitle"><h1>${tr('探索欧胡岛','Explore Oʻahu')}</h1><button class="text" data-page="now">${I('now')}${tr('现在推荐','Picks now')}</button></div>
 <div class="search">${I('search')}<input type="search" aria-label="${tr('搜索','Search')}" id="q" value="${esc(f.q)}" placeholder="${tr('搜索景点、美食或区域','Search places')}"><button class="pill tint" data-filter>${I('filter')}${tr('筛选','Filter')} ${activeFilters()||''}</button></div>
 ${groupMode?`<div class="groupStrip"><button data-page="plan">${I('plan')} ${tr('同行计划','Group plan')} · <span data-sync></span></button><button class="text" data-chatonly>${chatOnly?tr('全部地点','All places'):tr('只看群聊','Group picks')}</button></div>`:''}
 <div class="chips">${Object.entries(cats).map(([k,v])=>`<button data-cat="${k}" aria-pressed="${f.cat===k}" class="${f.cat===k?'active':''}">${I(k)}${L(v)}</button>`).join('')}</div>
 <div class="bar section"><h2>${tr('地点','Places')}<span id="count"></span></h2><button class="text" data-filter>${I('sort')}${f.sort==='near'?tr('路程最短','Shortest trip'):f.sort==='cheap'?tr('价格最低','Lowest price'):tr('推荐顺序','Recommended')}</button></div>
 ${browseHours()}<div id="cards" class="cards"></div>${foot()}`
}
function foot(){return `<div class="small foot">${tr('路程按附近路网和白天班表估算，非实时。≈ 表示预估人均费用。菜品、活动和周边照片仅作参考。','Nearby road and daytime schedule estimates, not live traffic. ≈ marks estimated costs per person. Food, activity and area images are illustrative.')} <button class="text" data-credits>${tr('图片来源与许可','Photos & licenses')}</button>${routeSources()}</div>`}
function filters(){
 const options=[['a','区域','Area',Object.entries(areas).map(([k,v])=>[k,...v])],['weather','天气偏好','Weather',[['sun','户外优先','Outdoors'],['mixed','有遮蔽','Sheltered'],['rain','雨天室内','Indoors']]],['mode','交通方式','Transport',[['walk','有步行估算','Walkable']]],['time','单程上限','Travel limit',[15,30,60,90].map(v=>[v,v+' 分钟',v+' min'])],['cost','人均上限','Max cost',[[0,'免费','Free'],...[25,50,100,160].map(v=>[v,money(v),money(v)])]],['sort','排序','Sort by',[['near','交通时间短','Travel time'],['cheap','价格低','Price']]]];
 modal(tr('筛选和排序','Filters & sorting'),`<form id="filters" class="fields">${options.map(([k,z,e,opts])=>`<label>${tr(z,e)}<select name="${k}">${[['',k==='sort'?'推荐顺序':'不限',k==='sort'?'Recommended':'Any'],...opts].map(([v,zh,eng])=>`<option value="${v}" ${f[k]===String(v)?'selected':''}>${tr(zh,eng)}</option>`).join('')}</select></label>`).join('')}<p class="small wide">${tr('按卡片所示路程的上限筛选。优先步行、公交，无合适样本时显示打车估算。','Uses the upper estimate on each card. Walking and transit first, ride estimates when unavailable.')}</p><button type="button" class="btn" data-reset>${tr('重置全部','Reset all')}</button><button class="btn primary">${tr('查看结果','Apply')}</button></form>`)
}
function directions(p){
 return `<div class="bar"><button class="text" data-origin="${p.id||'airport'}">${I('pin')}<span class="originLong">${tr('起点 · ','From · ')}${esc(originName())}</span>${I('arrow')}</button></div><div class="way">${link(map(p,'walking'),I('walk')+tr('步行','Walk'),'btn tint')}${link(map(p,'transit'),I('bus')+tr('公交','Bus'),'btn primary')}${link(map(p,'driving'),'Uber '+I('arrow'),'btn tint').replace('href=',`data-ride="${p.id||'airport'}" href=`)}</div>`
}
const airport={q:'Daniel K. Inouye International Airport, Honolulu, HI'};
function ride(k){
 const p=byId(k)||airport;
 modal('Uber',`<p>${tr('上车地点','Pickup')} · ${esc(originName())}</p><p>${tr('目的地','Destination')} · ${esc(p.q)}</p><div class="stack">${link(map(p,'driving'),tr('先看行车路线和路况','View route and traffic')+I('out'))}<button class="btn" data-copy="${esc(p.q)}">${tr('复制目的地','Copy destination')}</button>${link('https://m.uber.com/ul/?'+new URLSearchParams({action:'setPickup',...(navigationStart()?{'pickup[formatted_address]':navigationStart()}:{pickup:'my_location'}),'dropoff[formatted_address]':p.q}),tr('打开 Uber 核价','Check fare in Uber')+I('out'),'btn primary')}</div><p class="small">${tr('请在 Uber 核对或手动填写上下车点和价格。此处不会叫车。','Confirm or enter both addresses and the price in Uber. This page does not book a ride.')}</p>`)
}
function details(p,date=browseDate()){
 const searchOnly=['skewer','bagel','whale'].includes(p.id);
 modal(title(p),`<div class="detail"><img class="cover" src="img/${p.img}.webp" alt=""><div class="bar"><div><b>${alt(p)}</b><div class="small">${L(areas[p.a])} · ${L(cats[p.c])} · ${L({sun:['晴天优先','Fair weather'],mixed:['视天气而定','Weather dependent'],rain:['雨天备选','Rainy day']}[p.r])}</div></div><button class="round ${saved.has(p.id)?'loved':''}" data-save="${p.id}" aria-label="${tr('收藏','Save')}" aria-pressed="${saved.has(p.id)}">${I('saved')}</button></div>
 <div class="split"><div class="metric"><small>${tr('人均参考','Per person')}</small><b class="price">${price(p)}</b></div><div class="metric"><small>${tr('建议停留','Visit time')}</small><b>${mins(p.d)}</b></div></div>
 ${hoursDetails(p,date)}<div class="planButtons">${chatBadge(p.id)}<button class="btn tint" data-addstop="${p.id}" data-arrivaldate="${esc(date)}">${I('plan')}${tr('加入计划','Add to plan')}</button></div>
 <p>${tr(p.zh,p.en)}</p><div class="small" data-startinfo="${p.id}" data-date="${esc(date)}">${originTravel(p,date)}</div>
 ${busHints[p.id]?link(visitorGuide,tr('威基基公交参考 · ','Waikīkī bus guide · ')+busHints[p.id]+I('out'),'text'):''}
 ${searchOnly?'':directions(p)}
 <div class="split">${link(map(p),tr('地图与人流','Map & crowds')+I('out'))}${p.url?link(p.url,tr('官网与详情','Visitor info')+I('out')):''}${p.book?link(p.book,tr('预约入口','Reservations')+I('out'),'btn wide primary'):''}</div>
 <p class="small">${tr('常规时段核对日期为 2026-12-11。节假日及临时调整以现场或官网为准。≈ 为预算估算，税费与小费另计。营业时间、价格和余位请出发前复核。地图仅部分地点显示热门时段。','Regular hours checked Dec 11, 2026. Holiday and temporary changes may apply. ≈ is an estimate before taxes and tips. Recheck hours, prices and availability. Popular times appear only for some places.')}</p>${credit(p.img)}</div>`)
}

function originModal(back){
 const visitDate=$('#sheet [data-arrivaldate]')?.dataset.arrivaldate||'';
 modal(tr('导航起点','Route origin'),`<form class="stack" id="originForm" data-visitdate="${esc(visitDate)}" data-back="${esc(back)}">
 <div><button type="button" class="btn tint full" data-gps>${I('pin')}${follow?tr('停止定位，返回原起点','Stop GPS and restore start'):tr('跟随手机定位','Follow phone location')}</button>
 <small id="gpsStatus">${esc(originStatus())}</small>
 ${follow?`<button type="button" class="text" data-trygps>${tr('重新定位','Retry location')}</button>`:''}</div>
 <label class="field">${tr('固定起点','Fixed start')}<input name="address" maxlength="230" autocomplete="off" value="${esc(originText)}" placeholder="${tr('门牌号和街道名，或纬度,经度','Street address or latitude,longitude')}"></label>
 <small>${tr('估时支持岛内部分街道地址、地点库中的名称和坐标。仅输入店名可能只能用于地图导航。','Estimates support local street numbers, guide place names and coordinates. Other names may only work in Maps.')}</small>
 <button class="btn primary">${tr('使用这个起点','Use this start')}</button>
 ${defaultStart&&defaultStart!==originText?`<button type="button" class="text" data-restorestart>${tr('恢复邀请中的住宿起点','Restore invited stay')}</button>`:''}
 ${originText?`<button type="button" class="text" data-clear>${tr('清除固定起点','Clear fixed start')}</button>`:''}
 <small>${tr('定位仅在本页面打开并可见时使用，不保存或共享。固定地址保存在本机。打开外部导航或叫车时，该服务会使用设定地址或请求你的位置。','GPS runs while this page is visible and is never saved or shared. Fixed addresses stay on this device. Maps and ride services use the selected address or request your location when opened.')}</small></form>`)
}
const intro=(name,desc)=>`<div class="intro"><h1>${name}</h1><p>${desc}</p></div>`;
function transportPage(){
 return intro(tr('出行','Getting around'),tr('查公交到站和路况，或从地点详情打开步行、公交和 Uber 路线。','Check arrivals and traffic here. Open a place for walking, bus and Uber directions.'))+`
 <div class="grid">
  <section class="panel"><h2>${tr('公交与交通卡','Bus & fares')}</h2>${links([transit[1],transit[0],transit[2],transit[6],transit[7]])}
   ${link(busUrl,tr('官方票价','Official fares')+I('out'),'text')}</section>
  <div class="stack">
   <section class="panel"><h2>${tr('路况、人流与叫车','Traffic, crowds & rides')}</h2>${links(transit.slice(3,6))}</section>
   <section class="panel"><h2>${tr('机场路线','Airport directions')}</h2><p>Daniel K. Inouye International Airport · HNL</p><p>${tr('威基基可查 W 线，出发前核对当天班次和行李规定。','Check route W from Waikīkī. Verify departures and bag rules before leaving.')}</p><div class="bar">${link(visitorGuide,tr('公交指南','Bus guide')+I('out'),'text')}${link('https://www.thebus.org/howtoride/TemporaryBaggageRules.htm',tr('行李规定','Bag rules')+I('out'),'text')}</div>${directions(airport)}</section>
  </div>
 </div>`
}
function savedPage(){
 return intro(groupMode?tr('同行收藏','Group favorites'):tr('我的收藏','Saved places'),groupMode?tr('这里的爱心和同行者同步。分享清单只含地点和地图。','Hearts sync with your group. Shared lists include only places and maps.'):tr('仅保存在当前浏览器。分享只包含地点名称和地图链接。','Saved in this browser. Only names and map links are shared.'))+teamBar()+`<div class="split"><button class="btn primary" data-share>${tr('分享清单','Share list')}</button><button class="btn" data-list>${tr('复制清单','Copy list')}</button></div><div class="bar section"><h2>${tr('想去的地方','Shortlist')}<span id="count"></span></h2><button class="text" data-page="more">${tr('查看预算','See budget')}${I('arrow')}</button></div>${browseHours()}<div class="cards" id="cards"></div>${foot()}`
}
async function copy(s){
 try{await navigator.clipboard.writeText(s);toast(tr('已复制','Copied'))}
 catch{modal(tr('长按复制','Select and copy'),`<textarea readonly style="width:100%;height:200px;font-size:16px">${esc(s)}</textarea>`);$('textarea').select()}
}
function credit(k){
 const [,name,author,lic,url,lu]=credits.find(c=>c[0]===k);
 return `<div class="credit"><img loading="lazy" src="img/${k}.webp" alt=""><div>${link(url,esc(name),'')}<br>${esc(author)} ${lu?link(lu.replace('http:','https:'),lic,''):lic}<br><small>${tr('缩放、转码及裁切展示，保留原许可','Resized, converted and cropped for display. Same license.')}</small></div></div>`
}
const busUrl='https://thebus.org/Fare/TheBusFares20260701.asp';
const transit=[
 [visitorGuide,'威基基出发的公交路线','Bus routes from Waikīkī','机场 W 线、牧场和凯卢阿换乘指南','Airport W line, Kualoa and Kailua connections'],
 ['https://hea.thebus.org/','公交到站 · TheBus HEA','Bus arrivals · HEA','输入站牌编号，留意 GPS 与计划时刻的区别','Enter stop number. Distinguish GPS from scheduled times.'],
 ['https://www.thebus.org/','线路和临时绕行','Routes & detours','TheBus 服务公告','TheBus rider alerts'],
 ['https://goakamai.org/','道路拥堵与摄像头','Traffic & cameras','GoAkamai 道路地图','GoAkamai traffic map'],
 ['https://www.google.com/maps/search/?api=1&query=Waikiki+Honolulu','人流与热门时段','Crowds & popular times','搜索具体地点，部分商家有实时繁忙程度','Search for a venue. Live busyness is available at some places.'],
 ['https://www.uber.com/global/en/price-estimate/','Uber 估价','Uber fare estimate','以上车时应用内报价为准','Check the in-app quote before riding'],
 ['https://www.holocard.net/for-visitors/','HOLO 交通卡','HOLO card','售卡地点与使用说明','Where to buy and how to ride'],
 ['https://waikikitrolley.com/','威基基观光巴士','Waikiki Trolley','独立购票，不能用 HOLO','Separate tickets, no HOLO']
];
const links=items=>`<div class="tools">${items.map(([u,z,e,zh,eng])=>link(u,`<span>${tr(z,e)}<small>${tr(zh,eng)}</small></span>${I('out')}`,'')).join('')}</div>`;
function toolsPage(){
 return intro(tr('旅行工具','Travel tools'),tr('设置起点、估算花费和检查离线状态。','Set your origin, estimate costs and check offline access.'))+`<div class="grid"><div class="stack"><section class="panel"><h2>${tr('从哪里出发？','Starting point')}</h2><button class="btn tint" data-origin>${I('pin')}<span class="originLong">${esc(originName())} · ${tr('修改','Edit')}</span></button><p class="small">${tr('未设置时，地图使用当前位置。更改起点不会重算卡片上的预估时间。','Maps defaults to your location. Changing this does not change card estimates.')}</p>${temporary?tr('浏览器存储受限，关闭页面后设置可能丢失。','Storage unavailable. Settings may be lost.'):''}</section>
 <button class="btn tint" data-page="bus">${I('bus')}${tr('公交、路况与机场路线','Transit, traffic & airport')}${I('arrow')}</button></div>
 <div class="stack"><section class="panel"><h2>${tr('旅行预算','Trip budget')}</h2><div class="fields">${[['people','人数','People',1,20],['days','用餐天数','Food days',0,30],['food','每人每日餐费 $','Food / day each $',0,1000],['bus','每人公交天数','Bus days each',0,30],['uber','全组 Uber $','Group Uber $',0,10000],['other','全组其他开销 $','Group extras $',0,10000]].map(([k,z,e,min,max])=>`<label>${tr(z,e)}<input type="number" min="${min}" max="${max}" step="${max<=30?1:0.01}" inputmode="${max<=30?'numeric':'decimal'}" data-budget="${k}" value="${+budget[k]}"></label>`).join('')}</div><div id="totals"></div>
 <p class="small">${tr('成人 HOLO 两小时 $3，日封顶 $7.50，新卡 $2。现金每次上车 $3.25，无免费换乘。按日封顶加新卡估算。','Adult HOLO $3 for two hours, $7.50 daily cap, $2 new card. Cash $3.25 per boarding without transfers. Estimate uses the cap plus a new card.')}</p>${link(busUrl,tr('核对公交票价','Official fares')+I('out'),'text')}</section>
 <section class="panel"><h2>${tr('主屏幕与离线','Install & offline')}</h2><p>${tr('iPhone 用 Safari 的分享菜单，选择「添加到主屏幕」。Android 用 Chrome 菜单中的「安装应用」或「添加到主屏幕」。','On iPhone use Safari → Share → Add to Home Screen. On Android open the Chrome menu → Install app or Add to Home screen.')}</p>${installPrompt?`<button class="btn tint" data-install>${tr('安装','Install')}</button>`:''}<p class="notice" id="cacheStatus"></p><p class="small">${tr('路线、天气、预订和外部查询需要联网。主屏幕应用与浏览器的本机数据可能分开保存。','Routes, weather, bookings and external links need internet. Installed apps may have separate local storage.')}</p><button class="text" data-credits>${tr('查看全部图片授权','Photo credits & licenses')}${I('arrow')}</button></section></div></div>`
}
function drawBudget(){
 const {people:n,days,food,bus,uber,other}=budget;
 const picks=[...saved].map(byId).filter(p=>p.c!=='food'),known=picks.filter(p=>p.p),unknown=picks.filter(p=>!p.p);
 const meals=n*food*days,rides=n*(bus*7.5+(bus?2:0)),base=meals+rides+uber+other;
 const total=i=>base+n*known.reduce((v,p)=>v+p.p[i],0),range=m=>money(total(0)/m)+(total(0)===total(1)?'':' – '+money(total(1)/m));
 $('#totals').innerHTML=`<hr><small>${tr('全组预算 · 不含机酒','Group · excluding flights & stay')}</small><div class="big"><b>${range(1)}</b></div>${tr('每人','Each')} ${range(n)}<p class="small">${tr('餐饮','Food')} ${money(meals)} · ${tr('公交','Transit')} ${money(rides)} · Uber ${money(uber)} · ${tr('其他','Extras')} ${money(other)}</p>
 <b>${tr('收藏中的活动','Saved activities')} · ${known.length}</b>${known.map(p=>`<div class="statline"><span>${title(p)}</span><span>${price(p)} × ${n}</span></div>`).join('')}${unknown.length?`<p class="warn notice">${tr('未计入','Excluded')} · ${unknown.map(title).join(', ')}</p>`:''}
 <p class="small">${tr('收藏的餐厅不重复计费。按相同成人单价计算，税费、小费另计。','Saved food stops are covered by daily meals. Same adult rate assumed for everyone. Taxes and tips extra.')}</p>`
}
function cacheState(){
 const el=$('#cacheStatus');if(!el)return;
 el.textContent=offlineReady?tr('基础页面、地点和图片已可离线使用。','Guide, places and photos ready offline.'):tr('离线包尚未就绪，请保持联网完成首次加载。','Offline files not ready yet. Stay online for the first load.')
}
let offlineReady=false;
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offlineReady=true;cacheState()}).catch(()=>cacheState())
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(page==='more')render()});
document.addEventListener('submit',e=>{
 e.preventDefault();const form=e.target,values=Object.fromEntries(new FormData(form));
 if(form.id==='filters'){Object.assign(f,values);dialog.close();render()}
 if(form.id==='originForm'){
  pauseWatch();follow=false;originText=values.address.trim();persist();
  const p=byId(form.dataset.back);
  if(p)details(p,form.dataset.visitdate||browseDate());else dialog.close();
  render();toast(temporary?tr('仅本次使用','Session only'):tr('导航起点已更新','Origin updated'))
 }
});
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.budget;
 if(el.id==='q'){f.q=el.value;drawCards()}
 if(k){let v=Math.min(+el.max,Math.max(+el.min,+el.value||0));budget[k]=el.step==='1'?Math.round(v):v;persist();drawBudget()}
});
document.addEventListener('change',e=>{const k=e.target.dataset.budget;if(k)e.target.value=budget[k];if(e.target.id==='zone'){zone=+e.target.value;paintLive();refresh()}});
document.addEventListener('click',async e=>{
 if(e.target===dialog){dialog.close();return}
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if('ride'in d){e.preventDefault();ride(d.ride)}
 else if('close'in d)dialog.close();
 else if(d.page)go(d.page);
 else if('lang'in d){en=!en;persist();render()}
 else if('searchhome'in d){go('explore');$('#q').focus();$('#q').select()}
 else if('origin'in d)originModal(d.origin);
 else if('clear'in d){$('#originForm input').value='';$('#originForm').requestSubmit()}
 else if('reset'in d){f={...defaults};chatOnly=false;go('explore')}
 else if('filter'in d)filters();
 else if(d.cat){f.cat=d.cat;document.querySelectorAll('[data-cat]').forEach(el=>{el.classList.toggle('active',el===b);el.setAttribute('aria-pressed',String(el===b))});drawCards()}
 else if(d.place)details(byId(d.place),d.visitdate);
 else if(d.save){
  const k=d.save;
  if(groupMode){if(!canEdit())return;updateTrip({type:'heart',place:k,value:!saved.has(k)})}
  else{saved.has(k)?saved.delete(k):saved.add(k);persist()}
  nav();updateNow();
  document.querySelectorAll('[data-save="'+k+'"]').forEach(el=>{el.setAttribute('aria-pressed',String(saved.has(k)));el.classList.toggle('loved',saved.has(k))});
  if(page==='saved')drawCards();if(page==='more')drawBudget();
  if(temporary)toast(tr('存储受限，仅当前页面有效','Storage unavailable. Session only.'))
 }
 else if('credits'in d)modal(tr('图片来源与许可','Photo credits'),`<p class="small">Wikimedia Commons · ${tr('点击标题查看原图与署名，改动沿用各图许可。','Open each title for the original file and attribution. Modifications retain the indicated license.')}</p>`+credits.map(c=>credit(c[0])).join(''));
 else if('copy'in d)copy(d.copy);
 else if('share'in d||'list'in d){
  if(!saved.size)return toast(tr('先收藏几个地点','Save a place first'));
  const text='Oʻahu\n'+[...saved].map(id=>{const p=byId(id);return p.n+' / '+p.z+'\n'+map(p)}).join('\n\n');
  if('share'in d&&navigator.share){try{await navigator.share({title:'Oʻahu',text});return}catch(err){if(err.name==='AbortError')return}}
  copy(text)
 }
 else if('refresh'in d)refresh(true);
 else if('install'in d&&installPrompt){await installPrompt.prompt();installPrompt=null;b.remove()}
});
