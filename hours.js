'use strict';

// Sunday = 0. All schedules are local wall times in Hawaiʻi.
const parkHoursUrl='https://www.honolulu.gov/dpr/park-closure-hours/';
const guardUrl='https://oceansafety.hawaii.gov/list-of-lifeguarded-beaches/';
const regularHolidays=['2026-11-26','2026-12-25','2027-01-01'];
const winterHolidays=['2026-12-25','2027-01-01'];
const hoursByPlace={
 waikiki:{
  daily:'08:00–18:30',kind:'guard',source:guardUrl,
  note:['Dukes、Kūhiō、Queens 等站点的值班时间。请看现场旗帜。','Staffed hours at Dukes, Kūhiō and Queens. Check posted flags.']
 },
 utv:{
  daily:'07:30–18:00',kind:'ranch',closed:winterHolidays,
  source:'https://cn.kualoa.com/article/faq-cn?lng=zh-CN',
  note:['UTV 按预约场次出发，提前 45 分钟到售票处报到。','UTVs depart by reservation. Check in at the ticket office 45 minutes before your tour.']
 },
 lanikai:{hint:['无救生员 · 建议仅白天到访','Unguarded · visit in daylight'],source:guardUrl},
 udon:{daily:'10:00–23:00'},
 diamond:{
  daily:'06:00–18:00',last:'16:30',closed:winterHolidays,
  note:['最后预约场次 16:00，须按预约时段进园。','Last reservation starts at 16:00. Enter within your booked window.']
 },
 kayak:{
  hint:['Active Oahu 周一至周六 08:00–17:00 · 另约取艇','Active Oahu Mon–Sat 08:00–17:00 · book pickup separately'],
  note:['以上是租艇店营业时间。Active Oahu 周日休息。Kailua Beach Adventures 周日去 Kualoa 要用车运艇，12:00 前须从 Kailua 店出发，开到公园约 30 分钟。不租车请先确认能否送艇、回收或安排向导。12 月公园救生员通常仅周末和假日 08:00–18:30 值班。','Shop hours only. Active Oahu closes Sundays. On Sundays, Kailua Beach Adventures requires a vehicle and departure from its Kailua shop before noon for Kualoa, about a 30-minute drive. Without a car, arrange gear delivery and return or confirm a guide. December park lifeguards usually work weekends and holidays 08:00–18:30.'],
  source:'https://activeoahutours.com/faq/'
 },
 pillbox:{hint:['建议白天徒步 · 先查步道公告','Daylight hike · check trail notices']},
 snorkel:{daily:'08:00–18:30',kind:'guard',source:guardUrl,
  note:['仅指凯卢阿海滩救生员值班，拉尼凯没有救生员。','Lifeguard hours apply to Kailua Beach only. Lanikai is unguarded.']},
 hula:{daily:'17:30–18:30',week:'6',kind:'show',season:['2026-11-21','2026-12-26'],
  source:'https://www.royalhawaiiancenter.com/events/hula-kahiko-july'},
 malasada:{daily:'05:30–19:00',source:'https://leonardshawaii.com/locations/'},
 bishop:{daily:'09:00–17:00',last:'16:00',closed:[...regularHolidays,'2026-12-24']},
 hanauma:{daily:'06:45–16:00',week:'34560',last:'13:30',closed:winterHolidays,
  note:['15:30 清场离开海滩，16:00 前离开保护区。','Leave the beach at 15:30 and the preserve by 16:00.']},
 royal:{daily:'10:00–21:00',kind:'mall',source:'https://www.royalhawaiiancenter.com/visit'},
 market:{daily:'10:00–21:00',kind:'mall',source:'https://www.simon.com/mall/international-market-place/hours'},
 fort:{hint:['建议白天到访 · 开放时间看公园告示','Visit in daylight · check posted park hours']},
 ala:{daily:'10:00–21:00',byDay:{0:'10:00–20:00'},kind:'mall',source:'https://www.alamoanacenter.com/en/visit/',
  note:['节日延长营业时间请以商场当周日历为准。','Check the mall calendar for holiday extensions.']},
 alaBeach:{daily:'04:00–22:00',kind:'park',source:parkHoursUrl,guards:true},
 aquarium:{daily:'09:00–17:00',last:'16:30',source:'https://www.waikikiaquarium.org/visit/hours/',
  closed:['2026-12-13','2026-12-25'],
  special:{'2026-11-26':{hours:'09:00–15:00',last:'14:30'},'2027-01-01':{hours:'11:00–17:00'}}},
 zoo:{daily:'10:00–16:00',last:'15:00',source:'https://www.honoluluzoo.org/visit/plan-your-visit/'},
 lights:{daily:'08:00–22:00',season:['2026-12-05','2026-12-30'],kind:'lights',
  special:{'2026-12-05':{hours:'18:30–22:00'}},
  source:'https://honolulu.gov/mayor/42nd-annual-honolulu-city-lights-brings-christmas-in-the-country-to-honolulu-hale-on-saturday-december-5',
  note:['12 月 5 日约 18:30 点灯。圣诞老人村 12 月 6–23 日 17:30–20:00，7 日及 14 日休息。','Tree lighting around 18:30 on Dec 5. Santa’s Village runs Dec 6–23, 17:30–20:00, except Dec 7 and 14.']},
 palace:{daily:'09:00–15:30',week:'23456',byDay:{3:'13:00–15:00',4:'13:00–14:00'},kind:'audio',
  closed:['2026-11-26','2026-11-30','2026-12-25'],
  note:['这是语音导览可预约的开始时间，须预约。其他导览另有场次。','These are start times for the self-led audio tour. Reservation required. Guided tours have separate slots.']},
 pearl:{daily:'07:00–17:00',closed:regularHolidays,source:'https://www.nps.gov/perl/planyourvisit/hours.htm',
  note:['游客中心开放时间。纪念馆船班按预约时间。','Visitor center only. Memorial boats run by timed ticket.']},
 missouri:{daily:'08:00–16:00',last:'15:00',closed:regularHolidays},
 kailua:{daily:'04:00–24:00',kind:'park',source:parkHoursUrl,guards:true},
 vintage:{daily:'05:00–22:00',kitchen:'21:30'},
 shave:{daily:'10:00–22:00'},
 heavenly:{daily:'07:00–21:30',kitchen:'20:30',estimate:true,
  note:['早午餐至 14:00，晚餐 16:00 起。官网另有 20:00 打烊的公告，晚餐请先确认。','Brunch until 14:00, dinner from 16:00. The venue also lists a 20:00 close in some notices. Confirm dinner service.']},
 ando:{daily:'18:00–22:00',week:'456012',estimate:true,source:'https://www.restaurantji.com/hi/honolulu/yakitori-ando-/',
  note:['第三方列出的时段，建议先订位并核对时间。','Directory hours. Confirm with the restaurant when reserving.']},
 poke:{daily:'10:00–20:30',source:'https://magurospot.com/',estimate:true},
 shrimp:{daily:'11:30–21:00',estimate:true,
  source:'https://www.tripadvisor.com/Restaurant_Review-g60982-d23900758-Reviews-Five_Star_Shrimp-Honolulu_Oahu_Hawaii.html',
  note:['Waikiki Food Hall 店，第三方时段，出发前确认。','Waikiki Food Hall location. Verify these directory hours before visiting.']},
 bagel:{hint:['先选定面包店，再查营业时间','Choose a bakery to check hours']},
 skewer:{hint:['先选定串烧店，再查营业时间','Choose a restaurant to check hours']},
 whale:{hint:['按船班预约 · 确认码头报到时间','By sailing · confirm pier check-in']},
 movie:{hint:['按当日电影场次','Check showtimes for your date'],source:'https://consolidatedtheatres.com/ward/'},
 armymuseum:{daily:'10:00–17:00',week:'23456',closed:['2026-11-11',...regularHolidays,'2027-01-19']},
 kapiolani:{daily:'05:00–24:00',kind:'park',source:parkHoursUrl},
 art:{daily:'10:00–18:00',week:'34560',byDay:{5:'10:00–21:00'},
  closed:[...regularHolidays,'2026-12-11','2026-12-12','2026-12-13'],
  special:{'2026-12-24':{hours:'10:00–15:00'},'2026-12-31':{hours:'10:00–15:00'}}},
 falls:{hint:['日出至日落 · 先查步道公告','Sunrise to sunset · check trail notices']}
};

const hourKinds={
 guard:['救生员值班','Lifeguards'],park:['公园','Park'],mall:['商场','Mall'],
 ranch:['牧场','Ranch'],audio:['语音导览场次','Audio starts'],show:['演出','Show'],lights:['展区','Grounds']
};
const weekdays=['日','一','二','三','四','五','六'];
const dayName=i=>tr('周'+weekdays[i],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][i]);
const hawaiiDay=()=>new Date(Date.now()-36000000).toISOString().slice(0,10);
let chosenHoursDay='';
const browseDate=()=>chosenHoursDay||hawaiiDay();
function scheduleFor(id,date){
 const rule=hoursByPlace[id];
 if(rule.hint)return {hint:L(rule.hint)};
 const dow=new Date(date+'T12:00:00Z').getUTCDay();
 if(rule.season&&(date<rule.season[0]||date>rule.season[1]))
  return {closed:true,label:tr('不在公布的活动日期内','Outside published event dates')};
 if(rule.closed?.includes(date))return {closed:true,label:tr('当天特别休息','Special closure')};
 const special=rule.special?.[date];
 if(!special&&rule.week&&!rule.week.includes(String(dow))){
  const label=rule.kind==='show'?tr('当天无演出','No show this day'):tr('当天休息','Closed this day');
  return {closed:true,label}
 }
 const hours=special?.hours||rule.byDay?.[dow]||rule.daily;
 const last=special?.last||rule.last;
 const [start,end]=hours.split('–');
 return {start,end,hours,last}
}
function kayakLinks(){
 return `<div class="kayakLinks">${link(hoursByPlace.kayak.source,tr('Active Oahu 营业时间','Active Oahu hours')+I('out'),'text')}
 ${link('https://www.kailuabeachadventures.com/sunday-funday',tr('Kailua Beach Adventures 周日规则','Kailua Beach Adventures Sunday rules')+I('out'),'text')}
 ${link('https://www.kailuabeachadventures.com/kayaking-chinamans-hat-mokolii-kualoa',tr('取艇与运送要求','Pickup and transport')+I('out'),'text')}</div>`
}
function hourCheck(place,date,time=''){
 const rule=hoursByPlace[place.id],slot=scheduleFor(place.id,date);
 const prefix=rule.estimate?tr('参考 · ','Approx. · '):'';
 if(place.id==='kayak'){
  if(new Date(date+'T12:00:00Z').getUTCDay()===0)return {
   title:tr('Active Oahu 周日休息','Active Oahu closed Sundays'),warning:true,
   message:tr('Kailua Beach Adventures 须用车运艇，12:00 前从店里出发。','Kailua Beach Adventures requires a vehicle. Leave the shop before noon.')
  };
  if(time&&(time<'08:00'||time>='17:00'))return {title:slot.hint,message:tr('超出租艇店营业时间，请确认取还艇安排。','Outside shop hours. Confirm pickup and return.'),warning:true}
 }
 if(slot.hint)return {title:slot.hint};
 if(slot.closed)return {title:prefix+slot.label,warning:true};
 const {start,end,hours,last}=slot;
 const kind=hourKinds[rule.kind];
 const tags=[prefix+(kind?L(kind)+' ':'')+hours];
 if(last)tags.push(tr('最晚入场 ','Last entry ')+last);
 if(rule.kitchen)tags.push(tr('厨房至 ','Kitchen until ')+rule.kitchen);
 if(rule.guards)tags.push(tr('救生员 ','Guarded ')+'08:00–18:30');
 if(rule.kind==='ranch')tags.push(tr('提前 45 分钟报到','Check in 45 min early'));
 if(rule.kind==='lights'&&date>='2026-12-06'&&date<='2026-12-23'&&!['2026-12-07','2026-12-14'].includes(date))
  tags.push(tr('圣诞老人村 ','Santa’s Village ')+'17:30–20:00');
 let message='';
 if(time){
  const outside=time<start||time>=end;
  if(rule.kind==='guard'&&outside)message=tr('超出救生员值班时段','Outside lifeguard hours');
  else if(rule.kind==='audio'&&(time<start||time>end))message=tr('超出语音导览场次','Outside audio tour start times');
  else if(rule.kind==='show'&&time>start)message=tr('晚于演出开始时间','After show start');
  else if(time<start&&rule.kind!=='show')message=tr('早于开放时间','Before opening');
  else if(time>=end&&rule.kind!=='audio')message=tr('到达时已结束营业','After closing');
  else if(last&&time>last)message=tr('已过最后入场时间','Past last entry');
  else if(rule.kitchen&&time>rule.kitchen)message=tr('已过厨房供餐时间','After kitchen hours');
  else if(rule.guards&&(time<'08:00'||time>='18:30'))message=tr('到达时救生员未值班','Outside lifeguard hours');
  else if(!['audio','guard','ranch','show','lights'].includes(rule.kind)){
   const remaining=minuteOfDay(end)-minuteOfDay(time);
   if(remaining<place.d[0])message=tr('距关闭仅剩 '+remaining+' 分钟','Only '+remaining+' min before closing')
  }
 }
 return {title:tags.join(' · '),message,warning:!!message}
}
function minuteOfDay(t){
 const [h,m]=t.split(':').map(Number);
 return h*60+m
}
function hoursLine(p,date,time=''){
 const result=hourCheck(p,date,time);
 return `<span class="hourLine${result.warning?' conflict':''}">${I('time')}<span>${esc(result.title)}${result.message?`<strong>${esc(result.message)}</strong>`:''}</span></span>`
}
function weeklyHours(rule){
 if(!rule.daily)return '';
 const groups=new Map();
 for(const i of [1,2,3,4,5,6,0]){
  const active=!rule.week||rule.week.includes(String(i));
  const text=active?(rule.byDay?.[i]||rule.daily):rule.kind==='show'?tr('无演出','No show'):tr('休息','Closed');
  if(!groups.has(text))groups.set(text,[]);
  groups.get(text).push(i)
 }
 return [...groups].map(([hours,days])=>{
  const label=days.length===7?tr('每日','Daily'):days.map(dayName).join(tr('、',', '));
  return `<div class="weekRow"><span>${label}</span><b>${hours}</b></div>`
 }).join('')
}
function hoursDetails(p,date){
 const rule=hoursByPlace[p.id];
 const url=rule.source||p.url||map(p);
 const note=rule.kind==='mall'?tr('店铺和餐厅可能另有时段。','Individual store and dining hours vary.'):'';
 const closed=scheduleFor(p.id,date).closed;
 const cutoff=closed&&rule.last?tr('常规最后入场 ','Regular last entry ')+rule.last:'';
 const scheduleLabel=rule.kind&&hourKinds[rule.kind]?L(hourKinds[rule.kind]):'';
 return `<section class="hoursBox">
 <div class="bar"><b>${tr('开放时间','Hours')} · HST</b>${link(url,tr('核对时间','Verify hours')+I('out'),'text')}</div>
 <small>${esc(fmtDay({date}))}${closed&&scheduleLabel?' · '+scheduleLabel:''}</small>${hoursLine(p,date)}
 ${rule.season?`<small>${rule.season.join(' — ')}</small>`:''}
 ${weeklyHours(rule)}
 ${cutoff?`<p>${cutoff}</p>`:''}
 ${rule.note||note?`<p>${note} ${rule.note?L(rule.note):''}</p>`:''}
 ${p.id==='kayak'?kayakLinks():''}
 ${rule.guards||p.id==='kayak'?link(guardUrl,tr('救生员值班表','Lifeguard schedule')+I('out'),'text'):''}
 </section>`
}

function browseHours(){
 return `<div class="hoursToolbar"><button class="text" data-hoursdate>${I('plan')}${tr('营业时间','Hours')} · ${esc(fmtDay({date:browseDate()}))} HST</button>
 ${chosenHoursDay?`<button class="text" data-today>${tr('回到今天','Today')}</button>`:`<button class="text" data-hoursdate>${tr('换日期','Change date')}</button>`}</div>`
}
function pickHoursDate(){
 const days=currentTrip()?.days||[];
 modal(tr('查看哪天的营业时间？','Check hours for a day'),`<div class="row wrap">
 <button class="pill" data-today>${tr('今天','Today')}</button>
 ${days.map(d=>`<button class="pill ${d.date===browseDate()?'tint':''}" data-pickdate="${esc(d.date)}">${esc(fmtDay(d))}</button>`).join('')}</div>
 <form id="hoursDateForm" class="stack"><label class="field">${tr('其他日期 · 夏威夷时间','Other date · Hawaiʻi time')}<input required type="date" name="date" min="2000-01-01" max="2100-12-31" value="${esc(browseDate())}"></label>
 <button class="btn primary">${tr('查看时间','View hours')}</button></form>`)
}
function applyHoursDate(date){
 chosenHoursDay=date;
 dialog.close();
 render()
}
function previewHours(){
 const form=$('#stopForm');
 if(!form)return;
 const fields=form.elements,day=dayById(fields.day.value),p=byId(fields.place.value);
 const moving=form.dataset.edit==='true'&&fields.day.value!==form.dataset.original;
 form.querySelectorAll('[data-move],[data-removestop]').forEach(b=>b.hidden=moving);
 if(!p||!day)return;
 const line=hoursLine(p,day.date,fields.time.value);
 const result=hourCheck(p,day.date,fields.time.value);
 const alternatives=currentTrip().days.filter(d=>d.id!==day.id&&!hourCheck(p,d.date,fields.time.value).warning&&
  ((form.dataset.edit==='true'&&d.id===form.dataset.original)||!d.stops.some(s=>s.place===p.id)));
 $('#hoursPreview').innerHTML=line+(result.warning&&alternatives.length?
  `<small>${tr('其他可考虑的日期，需另查余位','Dates to check for availability')}</small><div class="row wrap">${alternatives.map(d=>`<button type="button" class="pill" data-switchdate="${esc(d.id)}">${esc(fmtDay(d))}</button>`).join('')}</div>`:'')
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if('hoursdate'in d)pickHoursDate();
 else if('today'in d)applyHoursDate('');
 else if(d.pickdate)applyHoursDate(d.pickdate);
 else if(d.switchdate){$('#stopForm').elements.day.value=d.switchdate;previewHours()}
});
document.addEventListener('submit',event=>{
 if(event.target.id==='hoursDateForm'){
  event.preventDefault();
  applyHoursDate(event.target.elements.date.value)
 }
});
for(const type of ['change','input'])document.addEventListener(type,event=>{
 if(event.target.form?.id==='stopForm')previewHours()
});
