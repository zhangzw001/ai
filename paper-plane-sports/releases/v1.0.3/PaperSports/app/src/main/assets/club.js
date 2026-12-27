'use strict';
// One pilot trait and at most one learned technique. Percentages alter coefficients, never the landing score.
const traits=[
 ['稳稳出手','出手倾斜误差 −25%','error',-.25],
 ['纸翼轻盈','基础阻力 −4%','profile',-.04],
 ['挥臂爆发','出手速度 +5%','throw',.05],
 ['折翼定型','滚转阻尼 +20%','roll',.20],
 ['长翼滑翔','诱导阻力 −9%','induced',-.09],
 ['侧风修正','阵风滚转力矩 −28%','gust',-.28]
];
const techniques=[
 ['顺势投出','出手速度',4,'throw','power'],
 ['细磨前缘','基础阻力',-7,'profile','plane'],
 ['定翼','滚转阻尼',18,'roll','roll'],
 ['顺风滑翔','诱导阻力',-10,'induced','leaf'],
 ['迎角控制','临界失速角',9,'stall','up'],
 ['稳住机头','俯仰阻尼',15,'pitch','target'],
 ['侧风平衡','阵风滚转力矩',-25,'gust','wind'],
 ['指尖配平','出手倾斜误差',-40,'error','stack'],
 ['翼尖回正','横滚回正力矩',17,'stability','wave']
].map(([name,stat,percent,key,icon],id)=>({id,name,stat,percent,key,icon}));
const badgeSkill=[7,2,2,8,4,5,0,3,1,3,5,7,8,4,1,5,6,3,0,7,6,8,1,3,0];
const weatherTypes=[
 ['轻风','风速小，适合试折和对比配重。'],
 ['自然风','风向随地形、高度和时间改变。'],
 ['阵风','间歇横风掠过机翼，注意侧向偏移。'],
 ['上升气流','抬升区随风移动，适合挑战留空。']
];
function aeroBonus(pilot,id=-1,boost=false,active=0){
 const gain={error:1,profile:1,throw:1,roll:1,induced:1,gust:1,stall:1,pitch:1,stability:1};
 const trait=traits[pilot],tech=techniques[id];
 gain[trait[2]]*=1+trait[3];
 if(tech)gain[tech.key]*=1+tech.percent*.01*(boost?1.25:1);
 if(active>0)for(const [key,pct] of activeModifiers(pilot,active))gain[key]*=1+pct/100;
 return gain
}
function localDay(d=new Date()){
 return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)
}
function schedule(day=localDay()){
 const r=rng(Math.imul(day,13007)+33271),cy=day%6;
 const items=[
  ['热身起飞','完成一次投掷',1,'次',0],['放学路上','累计飞过 25 米',25,'米',1],['迎着风','单次留空 3 秒',3,'秒',2],
  ['追风里程','累计飞过 75 米',75,'米',3],['云下漫步','累计留空 12 秒',12,'秒',4],['再来一次','完成 3 次投掷',3,'次',5],
  ['今天的风','今日挑战飞过 18 米',18,'米',6],['同场再会','完成 2 次今日挑战',2,'次',7],['乘风而起','今日挑战留空 4 秒',4,'秒',8]
 ];
 let jobs=[day%3,3+(day+Math.floor(day/3))%3,6+(day+1)%3].map((i,n)=>{
   const [name,goal,target,unit,skill]=items[i];return {name,goal,target,unit,skill,coins:[3,5,7][n],id:i}
 });
 const weather=[1,3,2,0,2,3][(cy+Math.floor(day/6))%6];
 return {day,jobs,scene:cy,weather,seed:1+Math.floor(r()*99990)}
}
function refreshClub(day=localDay()){
 if(!save.learned)save.learned={};
 if(!save.daily||save.daily.day!==day)save.daily={day,progress:[0,0,0],completed:[false,false,false],best:0,bestTime:0,attempts:0};
 return save.daily
}
function setupClub(){
 initProgress();
 if(save.mode===4&&!readCode(save.rivalCode))save.mode=0;
 refreshClub();
 for(const i of Object.keys(save.badges))if(techniques[badgeSkill[i]])save.learned[badgeSkill[i]]=true;
 if(save.tech==null)save.tech=-1;
 if(save.directorVersion!==1){if(!save.camera||save.camera===4)save.camera=4;save.directorVersion=1}
 if(save.tech>=0&&!save.learned[save.tech])save.tech=-1;
 if(!weatherTypes[save.weather])save.weather=1
}
function boosted(i,day=save.daily?.day??localDay()){
 if(i<0||!save.daily)return false;
 return save.daily.day===day&&schedule(day).jobs.some((q,k)=>q.skill===i&&save.daily.completed[k])
}
function skillEffect(i,enhanced=boosted(i)){
 const s=techniques[i];if(!s)return '只使用选手专长';
 const pct=+(s.percent*(enhanced?1.25:1)).toFixed(2);
 return s.stat+' '+(pct>0?'+':'')+pct+'%'
}
function loadout(){
 if(session?.pair)return {tech:session.pair.tech,boost:session.pair.boost};
 if(session?.mode===2)return {tech:session.tech,boost:session.boost};
 return {tech:save.tech,boost:boosted(save.tech)}
}
function weatherChoice(){
 return session?.pair?.weather??session?.weather??(save.mode===4?readCode(save.rivalCode).weather:save.mode===3?schedule().weather:save.weather)
}
function courseChoice(){
 const slot=session?.mode??save.mode;
 return courses[slot===4?(session?.rival||readCode(save.rivalCode)).scene:slot===3?(session?.daily?.scene??schedule().scene):slot===1?(session?.turn||0):save.scene]
}
function awardFlight(f,fresh,ss){
 const data=refreshClub(),dayPlan=schedule(data.day),isToday=ss.mode===3&&ss.daily.day===data.day;
 const previous=data.best,record=isToday?data.path:null,learned=[],cleared=[];
 const progress=[1,f.dist,f.t,f.dist,f.t,1,isToday?f.dist:0,isToday?1:0,isToday?f.t:0];
 function grant(i){if(!save.learned[i]){save.learned[i]=true;learned.push(i)}}
 dayPlan.jobs.forEach((j,i)=>{
   if(data.completed[i])return;
   const qty=progress[j.id];
   data.progress[i]=Math.min(j.target,[2,6,8].includes(j.id)?Math.max(data.progress[i],qty):data.progress[i]+qty);
   if(data.progress[i]+1e-7>=j.target){data.completed[i]=true;cleared.push(j);grant(j.skill)}
 });
 for(const k of fresh)grant(badgeSkill[k]);
 if(save.tech<0&&learned.length&&!save.pickedSkill)save.tech=learned[0];
 if(isToday){
   if((!data.path||f.dist>data.best)&&tracks.length){
     const stride=Math.max(1,Math.ceil(tracks.length/140));
     data.path={dist:f.dist,t:f.t,peak:f.peak,track:tracks.filter((_,i)=>i%stride===0||i===tracks.length-1).map(({t,y,drift})=>({t,y,drift}))}
   }
   data.attempts++;data.best=Math.max(data.best,f.dist);data.bestTime=Math.max(data.bestTime,f.t);
   if(data.attempts===1)save.challengeDays=(save.challengeDays||0)+1
 }
 return {record,cleared,learned,bonus:cleared.reduce((a,j)=>a+j.coins,0),previous,personal:isToday&&f.dist>previous,best:data.best,attempts:data.attempts,isToday}
}
const clubArt=()=>`<svg viewBox="0 0 64 64" class="art" aria-hidden="true" stroke="#664527" stroke-width="2.7" stroke-linejoin="round"><rect x="12" y="9" width="40" height="48" rx="6" fill="#e8873e"/><rect x="16" y="13" width="32" height="40" rx="3" fill="#fffcec"/><rect x="23" y="5" width="18" height="12" rx="4" fill="#ffce38"/><path d="M21 27l3 3 5-7m-8 17 3 3 5-7" stroke="#0e977e" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M34 27h9M34 40h9" stroke="#497597" stroke-linecap="round"/></svg>`;
let clubReturn='home';
function missionScreen(tab='jobs'){
 const day=refreshClub(),daily=schedule(day.day),count=day.completed.filter(Boolean).length,total=Object.keys(save.learned).length;
 const inPrep=clubReturn==='prepare',inResults=clubReturn==='results';
 const pick=tab==='skills',date=new Date();
 const intro=`<div class="clubTabs"><button data-do="jobs" class="${pick?'':'chosen'}">每日任务 ${count}/3</button><button data-do="skills" class="${pick?'chosen':''}">飞行技能 ${total}/9</button></div>`;
 const choose=techniques.map((s,i)=>{
   const owned=save.learned[i],isBoost=boosted(i),active=i===save.tech;
   const get=awards.filter((a,k)=>badgeSkill[k]===i).map(a=>a[0]).slice(0,2).join('、');
   const task=daily.jobs.find(j=>j.skill===i);
   return `<button class="techCard ${active?'active':''} ${owned?'':'unlearned'}" ${owned?'data-do="equip:'+i+'"':'disabled'}>
   <span class="perkIcon">${icon(s.icon,24)}</span><span><b>${s.name}${isBoost?' · 今日强化':''}</b><small>${skillEffect(i)}</small>${owned?'':`<small>${task?'今日任务「'+task.name+'」或':''}成就「${get.split('、')[0]}」</small>`}</span>
   <i>${owned?(active?icon('check',18):'装备'):icon('lock',17)}</i></button>`
 }).join('');
 const jobs=daily.jobs.map((j,i)=>{
   let done=day.completed[i],p=day.progress[i],s=techniques[j.skill];
   return `<div class="jobLine ${done?'met':''}">
    <div class="jobHead"><b>${icon(s.icon,18)}${j.name}</b><strong>${done?icon('check',17)+' 已领取':coin+' +'+j.coins}</strong></div>
    <div class="jobGoal">${j.goal}<span>${Math.floor(p*10)/10} / ${j.target} ${j.unit}</span></div><div class="progressLine"><i style="width:${100*p/j.target}%"></i></div>
    <div class="jobGift">${done?'已强化':save.learned[j.skill]?'强化':'学会并强化'} · ${s.name}　${skillEffect(j.skill,true)}</div></div>`
 }).join('');
 const panel=pick?`<div class="clubText">装备一项，投出后自动生效。选手自带的专长可同时生效。今日强化让该项加成提高 25%，午夜恢复常规效果。</div>
 <div class="techList">${choose}</div><div class="actions">${btn('不装备','equip:-1','small')}${btn(inPrep?'返回准备':'完成','clubBack','gold small','check')}</div>`:
 `<div class="dailyTile" style="--cover:url('art/s${daily.scene}.webp')"><span>${date.getMonth()+1} 月 ${date.getDate()} 日 · 今日挑战</span><h2>${courses[daily.scene].name} · ${weatherTypes[daily.weather][0]}</h2>
 <div>${day.best?'今日最远 '+day.best.toFixed(2)+' m':'同一天，同一阵风'} · 已挑战 ${save.challengeDays||0} 天</div>${!inPrep&&!inResults?btn(day.attempts?'再挑战':'去挑战','dailyGo','gold small','plane'):''}</div>
 ${showStampBanner()}<div class="jobList">${jobs}</div><p class="clubText">本机每天零点更新。达标自动发币并永久学会技能，当天额外强化。新成就也能解锁技能。</p>`;
 show('club','飞行任务',intro+panel,false,-1,'clubBack',true)
}
function equipTech(i){
 if(i!==-1&&!save.learned[i])return;
 save.tech=i;save.pickedSkill=true;if(session?.mode===2&&session.turn===0){session.tech=i;session.boost=boosted(i)}persist();missionScreen('skills');note(784,.18);
 toast(i===-1?'已卸下技能':'已装备 · '+techniques[i].name+(session?.mode===2&&session.turn?' · 下场比赛生效':' · 下次起飞生效'))
}
function weatherPanel(){
 const c=courseChoice(),seed=session?roundSeed():plannedWind??(plannedWind=Math.floor(Math.random()*99991)+1);
 show('weather','选择风况',`<p class="clubText">${c.name} · ${c.inside?'室内模拟通风口气流，风力较弱。':'风随高度、地形和时间变化。'}</p>${weatherTypes.map(([title,desc],i)=>{
 const w=windAt(c,seed,0,c.h,0,0,i);
 return `<button class="modeCard ${i===weatherChoice()?'active':''}" data-do="weatherSet:${i}">${icon(['leaf','wind','flash','up'][i],25)}<div><h3>${title}</h3><small>${desc}</small><small>起点 · ${windSummary(w)}</small></div>${i===weatherChoice()?icon('check',20):''}</button>`
 }).join('')}`,true,-1,'clubBack')
}
function flightBenefits(ss){
 const perk=loadout(),s=techniques[perk.tech],a=traits[videoRewards.selected()];
 return `<div class="perkRow">
 <button data-do="weather" ${ss.mode>=3||ss.mode===2&&ss.turn>0?'disabled':''}>${icon('wind',18)}${weatherTypes[weatherChoice()][0]}${ss.mode>=3||ss.mode===2&&ss.turn>0?' · 固定':''}</button>
 <button data-do="cameras">${icon('camera',18)}${cams[save.camera]}</button>
 </div>
 <button class="equipRow" data-do="skills" ${ss.mode===2&&ss.turn>0?'disabled':''}><b>${a[0]}</b>${a[1]}<span>${s?(perk.boost?'强化 · ':'')+s.name:'选技能'}</span></button>`
}
function resultGifts(r){
 const a=r.club;
 const reward=a.cleared.map(j=>`<span>${icon('check',14)}${j.name} +${j.coins} · ${techniques[j.skill].name}</span>`).join('');
 const skills=a.learned.map(k=>techniques[k].name).join('、');
 const daily=session.mode===4?matchReport(flight):session.mode===3?`<div class="dayRank">${a.isToday?(a.personal?'今日新纪录！':'今日最佳 '+a.best.toFixed(2)+' 米')+' · 第 '+a.attempts+' 飞'+(a.previous?' · 比纪录 '+(flight.dist>=a.previous?'+':'')+(flight.dist-a.previous).toFixed(2)+' m':''):'本次挑战已跨日'}</div>`:'';
 const toGo=schedule(save.daily.day).jobs.map((j,i)=>[j,i]).find(([j,i])=>!save.daily.completed[i]);
 const lead=toGo?toGo[0].name+' · '+Math.floor(save.daily.progress[toGo[1]]*10)/10+' / '+toGo[0].target+' '+toGo[0].unit:'今日任务全部达成';
 return daily+`<button class="newGifts ${reward||skills?'lit':''}" data-do="${reward||skills?'skills':'jobs'}"><span>${reward}${skills?'新技能 · '+skills:reward?'今日强化':lead}</span>${icon('right',16)}</button>`
}

// Portable friendly match. No user data is included, and the check digit only detects typing errors.
const codeChars='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function packDigits(n,len){
 let str='';for(let i=0;i<len;i++){str=codeChars[n%32]+str;n=Math.floor(n/32)}return str
}
function checkChar(s){
 return codeChars[Array.from(s).reduce((a,c)=>(a*5+codeChars.indexOf(c))%32,4)]
}
function makeCode(scene,weather,seed,dist){
 const s=codeChars[scene*4+weather]+packDigits(seed,4)+packDigits(Math.round(dist*100),4);
 return 'P4-'+s.slice(0,5)+'-'+s.slice(5)+checkChar(s)
}
function readCode(str){
 const s=String(str).replace(/[\s-]/g,'').toUpperCase();
 if(!s.startsWith('P4')||s.length!==12||[...s.slice(2)].some(c=>!codeChars.includes(c)))return null;
 if(checkChar(s.slice(2,-1))!==s.at(-1))return null;
 const take=s=>[...s].reduce((v,c)=>v*32+codeChars.indexOf(c),0);
 const loc=take(s[2]),scene=Math.floor(loc/4),weather=loc%4,seed=take(s.slice(3,7)),dist=take(s.slice(7,11))/100;
 if(!courses[scene]||seed>=100003)return null;
 return {scene,weather,seed,dist,code:makeCode(scene,weather,seed,dist)}
}
function friendPanel(){
 const prev=readCode(save.rivalCode);
 show('invite','好友挑战',`<p class="clubText">输入好友的挑战码，在相同的场地和风况里，比一比谁飞得远。你可以自选飞机、选手和技能。</p>
 <input id="inviteCode" class="passcode" spellcheck="false" autocomplete="off" autocapitalize="characters" aria-label="输入挑战码" placeholder="P4-XXXXX-XXXXX" maxlength="32" value="${prev?prev.code:''}">
 <p class="clubText" id="inviteInfo" role="status"></p>
 <div class="actions">${btn('进入挑战','accept','gold','plane')}</div>
 <p class="sub">要出题给朋友，在任意一场飞行的结算页点「挑战码」。双方都可以离线玩。</p>`,true,-1,'mode');
 describeCode();$('inviteCode').addEventListener('input',describeCode)
}
function describeCode(){
 const value=$('inviteCode').value,op=readCode(value);
 $('inviteInfo').textContent=op?courses[op.scene].name+' · '+weatherTypes[op.weather][0]+' · 目标 '+op.dist.toFixed(2)+' 米':value?'请检查挑战码是否完整。':'首次完成可解锁技能「顺势投出」。'
}
function acceptCode(){
 const match=readCode($('inviteCode').value);if(!match){toast('挑战码有误，请核对后再试');return}
 save.mode=4;save.rivalCode=match.code;plannedWind=null;persist();
 if(currentAir()){newSession();prepare()}else{session=null;paperShop()}
}
function codePanel(){
 const f=flight,code=makeCode(f.c.i,f.weather,f.seed,f.dist);
 show('passcode','我的挑战码',`<div class="dailyTile" style="--cover:url('art/s${f.c.i}.webp')">
 <span>${f.c.name} · ${weatherTypes[f.weather][0]}</span><h2>${f.dist.toFixed(2)} 米</h2><span>同一风场，看谁飞得远</span></div>
 <input class="passcode" id="outCode" aria-label="本次挑战码" readonly value="${code}">
 <div class="actions">${btn('复制挑战码','copyCode','gold','stack')}</div>
 <p class="clubText">把这串码发给朋友，让对方在「比赛」里选「好友挑战」。码中只记录场地、风况和距离，不含个人信息。</p>`,true,-1,'backScore')
}
async function copyCode(){
 const field=$('outCode');
 try{await navigator.clipboard.writeText(field.value);toast('已复制挑战码')}
 catch{field.focus();field.select();toast('已选中，长按复制挑战码')}
}
function friendDelta(f){
 return Math.round(f.dist*100)-Math.round(session.rival.dist*100)
}
function matchReport(f){
 const cm=friendDelta(f),d=session.rival.dist;
 return `<div class="dayRank">好友 ${d.toFixed(2)} 米 · ${cm===0?'打成平手':(cm>0?'领先 ':'还差 ')+(Math.abs(cm)/100).toFixed(2)+' 米'}</div>`
}
