'use strict';
const regions=[
 ['Waikīkī',21.28,-157.83,21.24,-157.85],
 ['Kailua / Lanikai',21.39,-157.72,21.41,-157.67],
 ['Kualoa',21.52,-157.84,21.53,-157.79]
];
const feeds=regions.map(()=>({})),ttl=10*60*1000;
const fmt=(x,u='',n=0)=>Number.isFinite(x)?x.toFixed(n)+u:'—';
function desc(x){
 if(!Number.isFinite(x))return '—';
 return x===0?tr('晴','Clear'):x<=2?tr('晴间多云','Partly cloudy'):x===3?tr('阴','Overcast'):x<50?tr('雾','Fog'):x<60?tr('细雨','Drizzle'):x<70?tr('有雨','Rain'):x<80?tr('降雪','Snow'):x<90?tr('阵雨','Showers'):tr('雷暴','Thunderstorms')
}
function weatherPage(){
 return intro(tr('天气与海况','Weather & ocean'),tr('夏威夷当地时间 · 每 10 分钟自动刷新','Hawaiʻi time · Refreshes every 10 min'))+`<div class="bar"><select id="zone" aria-label="${tr('预报区域','Forecast area')}">${regions.map(([n],i)=>`<option value="${i}" ${zone===i?'selected':''}>${n}</option>`).join('')}</select><button class="pill" style="flex:none" data-refresh>${tr('刷新','Refresh')}</button></div><div id="conditions"></div>`
}
function urls(i){
 const [,lat,lon,y,x]=regions[i];
 return {wx:`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&timezone=Pacific%2FHonolulu&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m,wind_gusts_10m,weather_code&hourly=precipitation_probability,precipitation,temperature_2m&forecast_days=2`,
 sea:`https://marine-api.open-meteo.com/v1/marine?latitude=${y}&longitude=${x}&timezone=Pacific%2FHonolulu&current=wave_height,wave_period,wave_direction,swell_wave_height&forecast_days=1`,
 alerts:`https://api.weather.gov/alerts/active?point=${lat},${lon}`}
}
const outdated=r=>!r?.at||!navigator.onLine||Date.now()-r.at>ttl*1.5;
const usable=r=>!outdated(r)&&r.data&&!r.error;
function modelAge(r){return Math.abs(Date.now()-Date.parse(r?.data?.current?.time+'-10:00'))>90*60000}
async function loadFeed(i,key,url){
 const r=feeds[i][key]={loading:true};
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12500);
 try{
  const res=await fetch(url,{signal:controller.signal,cache:'no-store',credentials:'omit'});
  if(!res.ok)throw Error();
  const data=await res.json();
  if(key==='alerts'){
   if(!Array.isArray(data.features))throw Error();
   const updated=Date.parse(data.updated);
   if(updated>Date.now()+600000)throw Error();
   data.features=data.features.filter(f=>f.properties?.status==='Actual'&&!(Date.parse(f.properties.expires)<Date.now()))
  }else if(!data.current?.time||!Number.isFinite(data.current[key==='wx'?'temperature_2m':'wave_height']))throw Error();
  r.data=data;r.at=Date.now()
 }catch{r.error=true}finally{clearTimeout(timer);r.loading=false;paintLive()}
}
function refresh(force=false){
 if(!navigator.onLine){paintLive();return}
 const i=page==='live'?zone:0;
 for(const [k,u] of Object.entries(urls(i))){
  const r=feeds[i][k];
  if(!r?.loading&&(force||!r?.at||Date.now()-r.at>=ttl))loadFeed(i,k,u)
 }
 paintLive()
}
function issue(r){return !navigator.onLine?tr('已离线，请联网查询。','Offline. Reconnect to check.'):r?.loading?tr('正在查询…','Checking…'):tr('暂不可用，请查下方官方入口。','Unavailable. Check the official links below.')}
function modelStamp(r){return `<p class="small">${tr('模型时间','Model time')} · ${esc(r.data.current.time.replace('T',' '))} HST</p>${modelAge(r)?`<p class="notice warn">${tr('数据时间与现在相差超过 90 分钟，请复核。','More than 90 min from current time. Recheck before use.')}</p>`:''}`}
const metric=(label,value)=>`<div class="metric"><small>${label}</small><b>${value}</b></div>`;
function forecast(r){
 if(!usable(r))return `<p class="notice">${issue(r)}</p>`;
 const {current:c,hourly:h}=r.data;
 const slots=(h?.time||[]).map((s,i)=>[s,i]).filter(([s])=>s>c.time).slice(0,6);
 return `<h2>${fmt(c.temperature_2m,'°C')} · ${desc(c.weather_code)}</h2>${modelStamp(r)}
 <div class="split">${metric(tr('体感','Feels like'),fmt(c.apparent_temperature,'°C'))}${metric(tr('近 15 分钟降水','Last 15 min'),fmt(c.precipitation,' mm',2))}${metric(tr('风速','Wind'),fmt(c.wind_speed_10m,' km/h'))}${metric(tr('阵风','Gusts'),fmt(c.wind_gusts_10m,' km/h'))}</div>
 <h3>${tr('未来 6 小时','Next 6 hours')}</h3><p class="small">${tr('截至各整点的小时降水概率与降水量','Hourly precipitation chance and amount ending at each time')}</p><div class="hours">${slots.map(([s,i])=>`<div><small>${esc(s.slice(-5))}</small><b>${fmt(h.precipitation_probability?.[i],'%')}</b><small>${fmt(h.precipitation?.[i],' mm',1)}</small></div>`).join('')||'—'}</div>`
}
function ocean(r){
 if(!usable(r))return `<p class="notice">${issue(r)}</p>`;
 const c=r.data.current;
 return modelStamp(r)+`<div class="split">${metric(tr('有效波高','Significant waves'),fmt(c.wave_height,' m',2))}${metric(tr('波周期','Period'),fmt(c.wave_period,' s',1))}${metric(tr('来波方向','Waves from'),fmt(c.wave_direction,'°'))}${metric(tr('涌浪高度','Swell'),fmt(c.swell_wave_height,' m',2))}</div>`
}
function alerts(r){
 if(!usable(r))return `<p class="notice warn">${issue(r)}</p>`;
 const a=r.data.features;
 return `<small>${tr('查询于','Checked')} ${timeHST(new Date(r.at))} HST · ${tr('所选陆地点位','Selected land point')}</small>`+(a.length?a.map(({properties:p})=>`<div class="notice alert"><b>${esc(p.headline||p.event)}</b><details><summary>${tr('查看警报原文','Alert details')}</summary><p style="white-space:pre-line">${esc([p.description,p.instruction].filter(Boolean).join('\n'))}</p></details></div>`).join(''):`<p class="notice">${tr('NWS 未返回该点的有效警报。近岸和外海请另查海浪预报。','No active NWS alerts returned for this point. Check surf and marine warnings separately.')}</p>`)
}
function paintLive(){
 cacheState();
 const bar=$('#summary'),r=feeds[0].wx,alert=feeds[0].alerts;
 if(bar){
  const c=r?.data?.current;
  const text=usable(r)&&!modelAge(r)?fmt(c.temperature_2m,'°C')+' · '+desc(c.weather_code):navigator.onLine?tr('天气与海况','Weather & surf'):tr('已离线','Offline');
  bar.innerHTML=I('live')+' Waikīkī · '+text+(usable(alert)&&alert.data.features.length?' · '+tr('有警报','Alert'):'')+I('arrow')
 }
 const panel=$('#conditions');if(!panel)return;
 const {wx,sea,alerts:a}=feeds[zone],[,lat,lon]=regions[zone];
 $('[data-refresh]').disabled=[wx,sea,a].some(o=>o?.loading);
 panel.innerHTML=`<section class="panel"><h3>${tr('气象警报','Weather alerts')} · NWS</h3>${alerts(a)}</section><div class="grid" style="margin-top:15px"><section class="panel">${forecast(wx)}</section><section class="panel"><h2>${tr('外海模型','Offshore model')}</h2>${ocean(sea)}<p class="notice warn">${tr('外海波高不能反映岸边碎浪、离岸流或下水安全。以现场警示和救生员意见为准。','Offshore waves do not describe shore break, rip currents or swimming safety. Follow posted signs and lifeguards.')}</p>${links([['https://oceansafety.hawaii.gov/','海滩与救生员','Beach conditions','夏威夷州海洋安全','Hawaiʻi Ocean Safety'],['https://marine.weather.gov/product.php?issuedby=HFO&product=SRF&site=MQT','分海岸浪况','Surf by shore','NWS Honolulu','NWS Honolulu'],[`https://forecast.weather.gov/MapClick.php?lat=${lat}&lon=${lon}`,'当地预报与警报','Local forecast & alerts','美国国家气象局','National Weather Service'],['https://www.weather.gov/hfo/','区域与海洋警报','Regional & marine warnings','NWS Honolulu','NWS Honolulu']])}</section></div><p class="small foot">${tr('天气及海况为数值模型估计，非现场观测。数据来自','Weather and sea data are model estimates. Sources')} ${link('https://open-meteo.com/','Open-Meteo','inline')} · ${link('https://open-meteo.com/en/docs/marine-weather-api','Marine · DWD / NOAA / Copernicus Marine','inline')} · ${link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0','inline')} · NWS</p>`
}
setInterval(()=>{const clock=$('.clock');if(clock)clock.textContent=timeHST()+' HST';if(!document.hidden){refresh();paintLive()}},60000);
function tickNow(){if(!document.hidden){const clock=$('.clock');if(clock)clock.textContent=timeHST()+' HST';if(page==='now')updateNow()}}
setInterval(tickNow,15000);
window.addEventListener('online',()=>refresh(true));
window.addEventListener('offline',paintLive);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tickNow();refresh()}});
render();refresh();
