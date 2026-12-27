'use strict';
const localBridge=typeof PaperDevice==='object'?PaperDevice:null;
const key='paper-sports-v1';
const blank=()=>({rules:3,next:1,hangar:[],active:0,coins:0,owned:[0,1],pilot:0,scene:0,mode:0,players:2,rounds:3,flights:0,total:0,best:0,records:[],badges:{},fleet:[],sound:true,weather:1,tech:-1,learned:{},camera:4,bestTour:0,quality:0});
let save=blank(),storageOkay=true;
try{const raw=localBridge?localBridge.load():localStorage.getItem(key);if(raw){
 const prev=JSON.parse(raw);save={...blank(),...prev};
 if(prev.rules!==3){
   save.pastAwards={...prev.pastAwards};
   for(let i of [11,12,13]){if(save.badges[i])save.pastAwards[i]=save.badges[i];delete save.badges[i]}
   save.quality=2;save.rules=3
 }
}}catch{storageOkay=false}
const compatibilityStart=!!(localBridge&&localBridge.safeQuality());
if(compatibilityStart)save.quality=0;
function persist(){
 try{
  const value=JSON.stringify(save);
  if(localBridge){if(!localBridge.save(value))throw Error('storage')}
  else localStorage.setItem(key,value);
  storageOkay=true;return true;
 }catch{storageOkay=false;toast('保存未完成，请到机库导出备份');return false}
}
let holdAt=0,holdBase=0;
let state='home',dialog='',session=null,recap=null,chosen=null,scene,model,flight;
let breath=0,hold='',charge=0,el=17,yaw=0,stick=null,keys={},paused=false,view=0,slow=0,landing=0,flash=0,across=0,replayTime=0,tracks=[],replaySpeed=1;
let lastFrame=performance.now(),simRest=0,party=[],flyText='',flyUntil=0,heldId=null;
const coinCount=()=>`<span class="coin" aria-label="飞行币 ${save.coins}">${coin}${save.coins}</span>`;
const currentAir=()=>save.hangar.find(a=>a.id===save.active)||save.hangar[0];
function goto(next){
 hide();state=next;const game=$('game');game.dataset.view=next;game.dataset.clean='no';
 game.className=['templates','folding','tailor'].includes(next)?'desk':['explore','breath','aim','flight','replay','land','results'].includes(next)?'flying':'';
 stick=null;hold='';heldId=null;keys={};paused=false;
 if(!['land','results'].includes(next))party=[]; if(next!=='flight'&&next!=='replay')windSound(0);
}
function home(){
 session=null;recap=null;tracks=[];goto('home');setupClub();
 const a=pilots[videoRewards.selected()];let c=courseChoice();
 ui.innerHTML=`<div class="top"><button class="profile" data-do="pilots" aria-label="更换选手，当前${a.name}"><img src="art/p${a.i}.webp" alt=""><span><b>${a.name}</b><small>${videoRewards.trial()?'试飞 1 次':a.job}</small></span>${icon('swap',17)}</button>
 <div class="tools">${coinCount()}<button class="circle quality" data-do="quality" aria-label="画质设置">${qualityNames[save.quality]}</button>${circle(save.sound?'sound':'mute','sound','声音开关')}${circle('help','help','玩法说明')}${(!localBridge&&document.fullscreenEnabled)?circle('expand','full','全屏','fullBtn'):''}</div></div>
 <div class="logoBox"><img src="art/title.webp" alt="纸飞机运动会"><div class="takePaper">${btn('自由折纸','blankPage','gold start','plane')}${btn('选模板','begin','choosePaper','stack')}</div></div>
 <button class="homeScene" data-do="scenes">${icon('pin',18)}${save.mode===1?'春夏秋冬':c.tag+' · '+c.name}<i></i>${modes[save.mode]}</button>
 <nav class="homeMenu">${['赛场','比赛','机库','成就','任务','签到'].map((n,i)=>`<button data-do="${['scenes','mode','hangar','album','jobs','stamps'][i]}"><span class="soft">${i===5?calendarArt():i===4?clubArt():art(i)}</span>${i===5&&!stampDue()?'已签':n}${i===5&&stampDue()?'<em class="stampDot"></em>':i===4?`<em class="dayCount">${save.daily.completed.filter(Boolean).length}/3</em>`:i===2&&save.hangar.length?`<em>${save.hangar.length}</em>`:''}</button>`).join('')}</nav>`;
 if(!storageOkay)toast('本机存储不可用，请在机库导出备份')
}
function hide(){overlay.hidden=true;overlay.innerHTML='';dialog=''}
function show(id,title,body,thin=false,idx=-1,back='close',coins=false){
 dialog=id;overlay.hidden=false;overlay.innerHTML=`<section class="modal ${thin?'thin':''}" role="dialog" aria-modal="true" aria-label="${title}"><div class="dlgHead"><h2>${idx>=0?art(idx):''}${title}</h2>${coins?coinCount():''}${circle('close',back,'关闭')}</div><div class="dlgBody">${body}</div></section>`
}
let pickSeats=2,pickRounds=3,pickMode=0,pickTier=1;
function pop(which,arg){
 if(which==='scenes'){
   return show(which,'选择赛场',`<div class="grid">${courses.map((v,i)=>`<div class="venue"><button class="sceneCard ${i===courseChoice().i&&save.mode!==1?'active':''}" data-do="scene:${i}"><img src="art/s${i}.webp" alt=""><div><strong>${v.tag} · ${v.name}</strong><p>${v.info}</p></div>${i===courseChoice().i&&save.mode!==1?`<em>${icon('check',18)}</em>`:''}</button><button class="inspect" data-do="visit:${i}" aria-label="3D 看场 · ${v.name}">${icon('camera',16)}3D 看场</button></div>`).join('')}</div>${[1,3,4].includes(save.mode)?'<p class="sub" style="margin-top:14px">本模式有固定赛场。单独选场地会切换到自由飞行。</p>':''}`,false,0)
 }
 if(which==='pilots')return pilotRoster();
 if(which==='mode'){
   if(arg==null){pickSeats=save.players;pickRounds=save.rounds;pickMode=save.mode;pickTier=save.tier}
   let text=['随心选择场地，挑战你的最远纪录。','四站比综合分，三名对手同场同风。可选难度。','2–4 人共用这台设备，轮流选机投掷，累计积分。','每天一处赛场，重复挑战同一风场，刷新本机当日纪录。','输入好友的挑战码，在相同的风里比距离。'];
   let select=(a,n,value)=>`<div class="opts">${a.map(x=>`<button class="${value===x?'active':''}" data-do="${n}:${x}">${x} ${n==='seats'?'人':'轮'}</button>`).join('')}</div>`;
   show(which,'选择比赛',`${modes.map((v,i)=>`<button class="modeCard ${pickMode===i?'active':''}" data-do="choose:${i}">${icon(['plane','cup','users','flag','target'][i],30)}<div><h3>${v}</h3><small>${text[i]}</small></div>${pickMode===i?icon('check',19):''}</button>`).join('')}
   ${pickMode===2?select([2,3,4],'seats',pickSeats)+select([1,3,5],'rounds',pickRounds):pickMode===1?tierControls(pickTier):''}
   ${pickMode===4?'<p class="sub">进入挑战可继续上次的比试，或换一串挑战码。</p>':pickMode===3?'<p class="sub">每天零点刷新。完成每日任务，还能解锁飞行技能。</p>':pickMode!==0?'<p class="sub">每飞最高 1000 分<br>距离 400 · 留空 300 · 爬升 200 · 技巧 100</p>':''}
   <div class="actions" style="margin-top:15px">${btn(pickMode===4?'输入挑战码':pickMode===1&&currentAir()?'用机库飞机参赛':'确定模式','modeDone','gold','check')}</div>`,true,1);
   if(pickMode===2||pickMode===1&&arg!=null){const pane=overlay.querySelector?.('.dlgBody');if(pane)pane.scrollTop=pane.scrollHeight}
   return
 }
 if(which==='hangar'){
   const list=save.hangar.map(a=>`<article class="planeCard ${a.id===save.active?'active':''}">${planeImage(a)}<div><h3>${safe(a.name)}</h3><small>${a.outline?'照片机型':planes[a.p].name}${a.print?' · 印图':''} · 第 ${a.version} 版 · ${(a.folds||Origami.recipes[a.p]).length} 折 · ${a.gsm||80} g/m² · ${Origami.raisedStep(a.folds?.at(-1))?'立体折 '+a.folds.at(-1)[4]+'°':a.tips>0?'上反翼':a.tips<0?'下反翼':'平翼'}</small><small>已飞 ${a.flights} 次 · 最远 ${a.best.toFixed(1)} 米</small></div><div class="row">${btn('改造','edit:'+a.id,'small','edit')}${btn('选用','use:'+a.id,'gold small','plane')}</div></article>`).join('');
   return show(which,'我的机库',`${list?`<p class="sub hangarintro">已收藏 ${save.hangar.length} 架 · ${storageOkay?'已保存在这台设备':'当前未成功保存，请导出备份'}</p>${list}`:`<div class="empty">${art(2)}<h2>第一架，等你来折</h2><p class="sub">折好的纸飞机可以反复试飞，或改造后另存。</p>${btn('折一架','begin','gold','stack')}</div>`}
   <div class="actions">${list?btn('再折一架','begin','small','plus'):''}${btn('导入图片','photoOpen','small','image')}${list?btn('导出机库','export','small','save'):''}${btn('导入机库','import','small','box')}</div>
   <input type="file" id="file" accept=".json,application/json" hidden><small class="sub">备份含图片、折痕、纸张、配重和单机纪录。导入只会新增飞机。</small>`,false,2)
 }
 if(which==='album'){
   return show(which,'成就册',`<div class="stats"><div><b>${Object.keys(save.badges).length} / ${awards.length}</b><span>已解锁</span></div><div><b>${save.best.toFixed(1)} m</b><span>个人最远</span></div><div><b>${save.flights}</b><span>总飞行次数</span></div></div>${recordPanel()}<div class="grid badges">${awards.map(([n,d],i)=>`<div class="badgeItem ${save.badges[i]?'earned':''}" style="--delay:${i*.045}s">${medal(i,!save.badges[i])}<strong>${n}</strong><small>${d}</small><small class="talent">技能 · ${techniques[badgeSkill[i]].name}</small></div>`).join('')}</div>`,false,3)
 }
 if(which==='help'){
   const lines=[['stack','点黄点再点落点，或拖动纸角。点蓝圈可选建议位置。确认前可微调、镜像、换边或改折角。立体折为最后一步。'],['image','自由折纸或机库中点「导入图片」，用俯拍照做机型，或印上喜欢的图案。图片在本机处理，轮廓按一张纸估算，无法推断隐藏折痕。'],['wind','每次投掷前长按哈气，不用麦克风。拖动画面瞄准，长按投掷蓄力，松手放飞。'],['plane','红点是重心，蓝圈是估算升力中心。重心靠前容易低头，靠后容易抬头失速，偏向一侧容易转弯。选配重后直接在纸上拖动。'],['leaf','离手后由折法、重量分布和沿途气流决定航迹。可切换镜头看滑翔，落地后可回放或同风改造。'],['camera','默认动态跟拍。点右上角切换镜头，拖动画面可自由环绕。准备和暂停时可直接选机位。'],['wind','起飞前可选风况。箭头显示相对机头的风向，橙色表示阵风，向上的气流能让飞机飞得更久。'],['target','每天 3 项任务，完成后获得飞行币和技能，技能当日额外强化。每位选手自带专长，还能搭配一项技能。'],['users','落地后点「挑战码」，把代码发给朋友。对方在「比赛」里选「好友挑战」即可同风比距离。'],['flash','点首页头像升级专属主动技能。哈气后，在瞄准界面点亮技能，再投掷。每飞可用一次，不消耗飞行币。'],['check','每天签到领飞行币，漏签不清零。每位飞行员的主动技能单独升级，最高 5 级。'],['flag','巡回赛和同机赛比综合分。距离 400 分、留空 300 分、相对出手点的爬升 200 分、平飞与滚转技巧 100 分。点结算积分条查看明细。'],['cup','每次完飞 1 币，每 15 米加 1 币（最多 4），每 4 秒加 1 币（最多 3），每爬升 2 米加 1 币（最多 3），每个新成就加 1 币（最多 2）。同机赛完赛另得 3 币，巡回赛完赛 5 币，夺冠 8 币。']];
   return show(which,'飞行指南',lines.map(([i,d])=>`<div class="helpRow">${icon(i,26)}<p>${d}</p></div>`).join('')+(localBridge?'<div class="actions"><button class="btn small" data-do="policy">隐私与本机数据</button>'+(localBridge.tapEnabled?.()?'<button class="btn small" data-do="tapAccount">退出登录</button>':'')+'</div>':''),true)
 }
}
function exportHangar(){
 if(localBridge){localBridge.exportFleet(JSON.stringify({game:'paper-sports',format:4,hangar:save.hangar}));return}
 const blob=new Blob([JSON.stringify({game:'paper-sports',format:4,hangar:save.hangar},null,2)],{type:'application/json'});
 const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='纸飞机机库.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
function importHangar(){
 const inp=$('file');inp.value='';
 inp.onchange=async()=>{
   const file=inp.files[0];if(!file)return;
   try{
     if(file.size>18000000)throw 1;
     const raw=JSON.parse(await file.text());
     if(raw.game!=='paper-sports'||![1,2,3,4].includes(raw.format)||!Array.isArray(raw.hangar)||!raw.hangar.length)throw 1;
     let src=raw.hangar.map(a=>{
       if(![a.p,a.k,a.trim,a.version,a.flights].every(Number.isInteger)||!planes[a.p]||!colors[a.k]||Math.abs(a.trim)>3||typeof a.name!=='string'||!Number.isFinite(a.best))throw 1;
       return {...Origami.validate(a),name:a.name.trim().slice(0,14)||planes[a.p].name,p:a.p,k:a.k===5&&!save.galaxy?0:a.k,trim:a.trim,tips:[-1,1].includes(a.tips)?a.tips:0,version:clamp(a.version,1,100000),flights:clamp(a.flights,0,10000000),best:clamp(a.best,0,5000)}
     });
     const before=[save.next,save.hangar,save.active];
     src.forEach(a=>a.id=save.next++);save.hangar=src.concat(save.hangar);save.active=src[0].id;
     if(!persist()){[save.next,save.hangar,save.active]=before;toast('机库容量不足，导入已取消');return}pop('hangar');toast('已导入 '+src.length+' 架飞机')
   }catch{toast('文件无法识别，请选择机库导出的 JSON 文件')}
 };inp.click()
}
function whoNext(){
 if(!session)return modes[save.mode];
 if(session.mode===1)return '巡回赛 · 第 '+(session.turn+1)+' 站';
 if(session.mode===2)return '第 '+(1+Math.floor(session.turn/session.count))+' 轮 · 玩家 '+(1+session.turn%session.count);
 return modes[session.mode]
}
function newSession(){
 setupClub();const daily=schedule(),rival=save.mode===4?readCode(save.rivalCode):null;let m=save.mode,n=m===2?save.players:m===1?4:1;
 session={daily,rival,tier:save.tier,levels:save.pilotLevels.slice(),weather:rival?rival.weather:m===3?daily.weather:save.weather,tech:save.tech,boost:boosted(save.tech),seed:rival?rival.seed:m===3?daily.seed:plannedWind??(Math.floor(Math.random()*99991)+1),mode:m,count:n,turn:0,total:m===2?save.rounds*n:m===1?4:1,names:Array.from({length:n},(_,i)=>m===1?Tour.names[i]:'玩家 '+(i+1)),scores:Array(n).fill(0),last:Array(n).fill(0),history:[],aircraft:[],people:[]};plannedWind=null
}
const qualityNames=['自动','高清','4K'];
function roundSeed(ss=session){return (ss.seed+7717*(ss.mode===2?Math.floor(ss.turn/ss.count):ss.mode===1?ss.turn:0))%100003}
function windSummary(w,yaw=0){
 const z=w.wz*Math.cos(yaw)+w.wx*Math.sin(yaw),x=w.wx*Math.cos(yaw)-w.wz*Math.sin(yaw);
 return (z<0?'逆风 ':'顺风 ')+Math.abs(z).toFixed(1)+' · '+(x<0?'左偏 ':'右偏 ')+Math.abs(x).toFixed(1)+' m/s'
}
function qualityMenu(){
 const live=paused&&World.supported()?'当前渲染 '+$('world').width+' × '+$('world').height:'';
 show('quality','画质设置',`<div class="qualityPanel">${['跟随设备性能调节分辨率，适合低功耗试玩。','1080p 渲染，保留立体树木、真实建筑和水面倒影。','细节最高，横屏 3840 × 2160，竖屏 2160 × 3840。'].map((t,i)=>`<button class="modeCard ${save.quality===i?'active':''}" data-do="setQuality:${i}"><div><h3>${['自动','高清 3D','4K 写实 3D'][i]}</h3><small>${t}</small></div>${i===save.quality?icon('check',20):''}</button>`).join('')}<p class="sub">${live} 4K 对显卡要求较高，发热或卡顿时可在暂停菜单切换。设备不支持时会降低分辨率。</p></div>`,true,-1,paused?'pause':'close')
}
function prepare(){
 if(!currentAir()){paperShop();return}
 if(!session)newSession();
 chosen=currentAir();scene=courseChoice();PhotoPaper.get(chosen.print);World.preload?.(scene);
 let mode=session.mode,seat=session.turn%session.count;
 if(mode===1)Tour.prepareRound(session,scene.i,roundSeed(),weatherChoice());
 show('prepare',whoNext(),`<div class="ticket"><img src="art/s${scene.i}.webp" alt=""><button class="inspect" data-do="visit:${scene.i}">${icon("camera",16)}3D 看场</button><div><h2>${scene.tag} · ${scene.name}</h2><span>${windSummary(windAt(scene,roundSeed(),0,scene.h,0,0,weatherChoice()))}</span></div></div>
 <div class="prepRow"><button data-do="hangar">${planeImage(chosen)}<span>${safe(chosen.name)}<small>换飞机</small></span></button><button data-do="pilots"><img src="art/p${videoRewards.selected()}.webp" alt=""><span>${pilots[videoRewards.selected()].name}<small>${videoRewards.trial()?'试飞 1 次':'换选手'}</small></span></button></div>
 <div class="prepBenefits">${flightBenefits(session)}${prepSkill()}</div>
 <div class="prepNote">${mode===1&&!session.turn?tierControls(session.tier,true):''}<p class="sub">${mode===4?'好友纪录 '+session.rival.dist.toFixed(2)+' m · 同场同风，比最远距离':mode===3?'今日最远 '+save.daily.best.toFixed(2)+' m · 相同风况，可反复挑战':mode===2?'请把设备交给玩家 '+(seat+1)+'，本轮每人投掷一次。':mode===1?Tour.tiers[session.tier]+'赛 · 红翼凌云，同风比综合分。':'哈气后可点亮主动技能，再长按蓄力投出。'}</p></div>
 <div class="actions" style="margin-top:12px">${![1,3,4].includes(mode)&&!session.turn?btn('换赛场','scenes','','pin'):btn('新折一架','begin','','stack')}${btn('准备起飞','launchPrep','gold','plane')}</div>`,true,-1,'exit')
}
function afterChange(){
 persist();
 if(session)prepare();else home()
}
function leave(){
 if(session?.turn>0&&session.turn<session.total)show('quit','离开比赛？',`<p>已获得的飞行币和成就会保留，本次比赛的积分将清空。</p><div class="actions" style="margin-top:18px">${btn('返回比赛','backMatch')}${btn('离开比赛','quit','gold')}</div>`,true,-1,'backMatch');
 else home()
}
let inspection=null;
function visitScene(index){
 const course=courses[index],prev=inspection;
 World.setup(course,{p:0,k:1});
 if(!World.supported()){toast('3D 看场需要 WebGL，请更新系统 WebView');return}
 inspection={index,back:prev?.back||dialog,angle:0,time:0,pitch:course.inside?.045:.115,spin:true,zoom:1};
 goto('explore');
 ui.innerHTML=`<div class="flightpad" id="lookPad"></div>
 <div class="hudTop"><span class="skyLabel">${icon('pin',19)}${course.name}</span><div class="tools">${circle('pause','visitSpin','暂停环绕')+circle('close','visitEnd','退出看场')}</div></div>
 <div class="tourBar"><div class="hint">拖动环绕 · 上下滑动调高度</div><div class="row">
 ${circle('left','visit:'+((index+5)%6),'上一场地')}
 ${btn('拉近','visitNear','small','camera')}
 ${btn(session&&(session.mode!==0||session.turn)?'返回赛前':'选用场地',session&&(session.mode!==0||session.turn)?'visitReturn':'visitChoose','gold small','pin')}
 ${circle('right','visit:'+((index+1)%6),'下一场地')}</div></div>`;
 const pad=$('lookPad');
 pad.onpointerdown=e=>{
   pad.setPointerCapture(e.pointerId);
   inspection.gesture=[e.clientX,e.clientY,inspection.angle,inspection.pitch];sceneSpin(false)
 };
 pad.onpointermove=e=>{
   if(!pad.hasPointerCapture(e.pointerId))return;
   const [x,y,a,b]=inspection.gesture;
   inspection.angle=a-5*(e.clientX-x)/innerWidth;
   inspection.pitch=clamp(b+2.4*(e.clientY-y)/innerHeight,-.25,1.43)
 };
 pad.onpointerup=()=>{inspection.gesture=null};
 lastFrame=performance.now()
}
function sceneSpin(enabled){
 inspection.spin=enabled;
 const b=ui.querySelector('[data-do="visitSpin"]');b.innerHTML=icon(enabled?'pause':'play');
 b.title=enabled?'暂停环绕':'自动环绕';b.setAttribute('aria-label',b.title)
}
function leaveVisit(choose){
 const {index,back}=inspection;
 inspection=null;
 // A fixed-course match can inspect the other venues without changing the ongoing round.
 if(session){goto('templates');ui.innerHTML=''}
 else home();
 if(choose)act('scene:'+index);
 else if(back==='prepare')prepare();else pop('scenes')
}
function act(cmd){
 if(videoRewards.busy())return;
 const [op,value]=cmd.split(':'),v=Number(value);
 if(op.startsWith('photo')){PhotoPaper.command(op);return}
 switch(op){
 case 'visit':visitScene(v);break;
 case 'visitSpin':sceneSpin(!inspection.spin);break;
 case 'visitNear':inspection.zoom=inspection.zoom===1?.68:1;ui.querySelector('[data-do="visitNear"]').innerHTML=icon('camera',19)+(inspection.zoom===1?'拉近':'拉远');break;
 case 'visitReturn':inspection.back='prepare';leaveVisit(false);break;
 case 'visitEnd':case 'visitChoose':leaveVisit(op==='visitChoose');break;
 case 'suggest':suggest(v);break;
 case 'foldMenu':foldMenu();break;
 case 'foldResume':hide();break;
 case 'snap':editFold(op);break;
 case 'home':if(session)prepare();else home();break;
 case 'exit':leave();break;
 case 'quit':home();break;
 case 'backMatch':if(state==='results'&&recap&&session.turn===recap.turn)hide();else if(state==='flight'||state==='replay')pauseMenu();else prepare();break;
 case 'close':if(state==='tailor'&&!session){home();break}if(paused)pauseMenu();else if(session)prepare();else hide();break;
 case 'quality':qualityMenu();break;
 case 'points':if(state==='results')detailScore();break;
 case 'stamps':openStamps(dialog==='club'?'jobs':'home');break;
 case 'stampGet':claimToday();break;
 case 'stampBack':if(stampReturn==='jobs')missionScreen('jobs');else home();break;
 case 'trainPanel':trainingFrom=dialog==='prepare'?'prepare':'pilots';showTraining(v);break;
 case 'trainBack':if(trainingFrom==='prepare')prepare();else pilotRoster();break;
 case 'trainUp':{
   const [i,lv]=value.split(',').map(Number);
   if(dialog==='practice'&&train(i,lv)){
     if(state==='home'&&!session)home();
     showTraining(i,true);chime([523,659,784,1047]);toast(specials[i].name+' 已升至 Lv.'+(lv+1))
   }
   break
 }
 case 'arm':toggleSpecial();break;
 case 'tier':if(Tour.tiers[v]){pickTier=v;pop('mode',1)}break;
 case 'tierPrep':
   if(dialog==='prepare'&&session?.mode===1&&!session.turn&&Tour.tiers[v]){
     session.tier=save.tier=v;persist();prepare()
   }break;
 case 'jobs':case 'skills':
   if(dialog!=='club')clubReturn=dialog==='prepare'?'prepare':state==='results'?'results':'home';
   missionScreen(op);break;
 case 'clubBack':if(clubReturn==='prepare')prepare();else if(clubReturn==='results')hide();else home();break;
 case 'dailyGo':save.mode=3;plannedWind=null;persist();if(currentAir()){newSession();prepare()}else{session=null;paperShop()}break;
 case 'equip':equipTech(v);break;
 case 'weather':clubReturn='prepare';weatherPanel();break;
 case 'weatherSet':if(session.mode<3&&!(session.mode===2&&session.turn>0)){session.weather=save.weather=v;persist()}prepare();break;
 case 'cameras':cameraPanel();break;
 case 'selectCam':view=save.camera=v;persist();if($('camera'))$('camera').innerHTML=icon('camera',20)+cams[view];
 case 'camBack':if(paused)pauseMenu();else prepare();break;
 case 'setQuality':save.quality=v;persist();fit();if(paused)pauseMenu();else home();break;
 case 'full':if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>toast('当前浏览器不支持全屏'));break;
 case 'sound':save.sound=!save.sound;persist();initSound();if(state==='home')home();else if(paused)pauseMenu();if(save.sound)chime([523,784]);else windSound(0);break;
 case 'scenes':case 'pilots':case 'mode':case 'hangar':case 'help':case 'album':pop(op);break;
 case 'scene':save.scene=v;if([1,3,4].includes(save.mode)){save.mode=0;if(session)newSession()}afterChange();break;
 case 'bonusCoins':videoRewards.ask('coins');break;
 case 'bonusPilot':videoRewards.ask('pilot',v);break;
 case 'bonusSkin':videoRewards.ask('skin');break;
 case 'useTrial':videoRewards.toggle(v);break;
 case 'pilot':if(save.owned.includes(v)){save.useVideoPilot=false;save.pilot=v;afterChange()}else{
   const a=pilots[v];if(save.coins<a.price){toast('还差 '+(a.price-save.coins)+' 枚飞行币，再飞几次吧');return}
   show('unlock','解锁'+a.name,`<p>花费 ${a.price} 枚飞行币解锁${a.job}「${a.name}」？</p><div class="actions" style="margin-top:12px">${btn('取消','pilots')}${btn('解锁并出场','unlock:'+v,'gold','check')}</div>`,true,-1,'pilots',true)
 } break;
 case 'unlock':if(save.coins>=pilots[v].price&&!save.owned.includes(v)){save.coins-=pilots[v].price;save.owned.push(v);save.useVideoPilot=false;save.pilot=v;chime([523,659,784,1047]);afterChange();toast(pilots[v].name+' 加入了飞行队！')}break;
 case 'challenge':codePanel();break;
 case 'backScore':hide();break;
 case 'copyCode':copyCode();break;
 case 'accept':acceptCode();break;
 case 'choose':if(v===4){friendPanel();break}pickMode=v;pop('mode',1);break;
 case 'seats':pickSeats=v;pop('mode',1);break;
 case 'rounds':pickRounds=v;pop('mode',1);break;
 case 'modeDone':if(pickMode===4){friendPanel();break}save.mode=pickMode;if(pickMode===1)save.tier=pickTier;save.players=pickSeats;save.rounds=pickRounds;persist();home();if(save.mode===1&&currentAir()){newSession();prepare();break}toast(modes[save.mode]+(save.mode===2?' · '+save.players+' 人 '+save.rounds+' 轮':''));break;
 case 'blankPage':paperShop(5);foldPage(true);break;
 case 'begin':paperShop();break;
 case 'template':paperShop(v);break;
 case 'fold':foldPage();break;
 case 'crease':crease();break;
 case 'undo':case 'redo':case 'mirror':case 'freeFold':case 'wide':case 'resetSheet':case 'finishFold':case 'backFold':editFold(op);break;
 case 'adjustFolds':openEditor();break;
 case 'forecast':forecastFlight();break;
 case 'dismissForecast':hide();break;
 case 'bend':case 'applyLine':case 'cancelLine':case 'pickFold':case 'foldDown':case 'otherSide':setPlan(op,v);break;
 case 'tips':case 'paint':case 'clipG':case 'gsm':changeDraft(op,v);break;
 case 'store':storePlane(value);break;
 case 'use':save.active=v;persist();prepare();break;
 case 'compare':if(state==='results'&&session?.mode===0){testingEdit=true;origId=chosen.id;autoId=null;draft=Origami.copy(chosen);redoPile=[];tailor(true)}break;
 case 'cancelTrial':testingEdit=false;origId=null;showResults(false);break;
 case 'chart':if(state==='results'&&(session?.pair||recap?.club?.record))$('trackChart').innerHTML=trackChart(v);break;
 case 'edit':{testingEdit=false;let item=save.hangar.find(t=>t.id===v);origId=v;autoId=null;draft=Origami.copy(item);redoPile=[];tailor();break}
 case 'tapAccount':localBridge?.account?.();break;
 case 'policy':localBridge?.policy();break;
 case 'export':exportHangar();break;
 case 'import':importHangar();break;
 case 'launchPrep':ready();break;
 case 'again':if(session.turn>=session.total)newSession();ready();break;
 case 'next':advance();break;
 case 'change':newSession();prepare();break;
 case 'pause':pauseMenu();break;
 case 'resume':hide();paused=false;lastFrame=performance.now();break;
 case 'rethrow':ready();break;
 case 'view':switchCam();break;
 case 'replay':replay();break;
 case 'watchAce':if(state==='results'&&session?.mode===1)replay(true);break;
 case 'keepAce':if(state==='results'&&session?.mode===1){
   const rival=session.grid.team[3].item;
   let same=save.hangar.find(t=>t.p===3&&t.k===0&&t.wide&&t.name===rival.name&&t.gsm===rival.gsm&&!t.print&&!t.clipG&&!t.tips&&!t.trim&&JSON.stringify(t.folds)===JSON.stringify(rival.folds));
   if(!same){same={...Origami.copy(rival),id:save.next++,version:1,best:0,flights:0};save.hangar.unshift(same);persist()}
   if(storageOkay)toast('「'+rival.name+'」已入库，可在赛前点「换飞机」选用')
 }break;
 case 'replayEnd':showResults(false);break;
 case 'speed':replaySpeed=replaySpeed===1?.5:replaySpeed===.5?.25:replaySpeed===.25?2:1;$('rate').textContent=replaySpeed+'×';break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled||(!overlay.hidden&&!overlay.contains(b)))return;
 initSound(); if(b.dataset.do!=='sound')note(599,.075,.042);act(b.dataset.do)
});
document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});

const cams=['追尾','机头','侧翼','俯瞰','动态跟拍','迎面','环绕','掠地','自由镜头'];
let orbitYaw=.7,orbitPitch=.34;
function cameraPanel(){
 const active=paused?view:save.camera;
 show('cameras','跟拍机位',`<div class="camGrid">${cams.map((n,i)=>`<button data-do="selectCam:${i}" class="${active===i?'active':''}">${icon(['plane','target','wind','map','camera','dive','refresh','wave','swap'][i],24)}${n}</button>`).join('')}</div><p class="clubText">动态跟拍会随着起飞、爬升和落地切换角度。飞行或回放时，拖动屏幕就能自由环绕，不影响飞机轨迹。轻点空白处可隐藏或恢复仪表。</p>`,true,-1,'camBack')
}
function hudTop(live=false,replaying=false){
 return `<div class="hudTop"><div class="skyLabel">${replaying?icon('refresh',19)+(watchingAce?'凌云视角':'飞行回放'):icon('pin',18)+scene.name}<small>${replaying?watchingAce?'信天翁·赤霞':safe(chosen.name):whoNext()}</small></div><div class="tools">
 ${live?`<button class="skyLabel" data-do="view" id="camera">${icon('camera',20)}${cams[view]}</button>`:''}
 ${replaying?btn(replaySpeed+'×','speed','small','','id="rate"')+circle('close','replayEnd','退出回放'):live?circle('pause','pause','暂停'):circle('close','exit','退出')}</div></div>`
}
function startTrial(){
 const prior={name:chosen.name,track:tracks,active:flight.opt.active,tech:flight.opt.tech,boost:flight.opt.boost,weather:flight.weather,seed:flight.seed,dist:flight.dist,drift:flight.drift,t:flight.t,peak:flight.peak,power:flight.opt.power,el:flight.opt.el,yaw:flight.opt.yaw};
 testingEdit=false;newSession();session.seed=prior.seed;session.pair=prior;ready()
}
let watchingAce=false;
function ready(){
 watchingAce=false;
 if(!session)newSession();
 chosen=currentAir();scene=courseChoice();model=glider(chosen);armedLevel=session.pair?.active||0;
 el=session.pair?.el??10;yaw=session.pair?.yaw??0;charge=breath=0;slow=landing=flash=across=0;view=save.camera;tracks=[];recap=null;
 flight=newThrow({c:scene.i,p:chosen.p,a:videoRewards.selected(),body:model,seed:roundSeed(),...loadout(),weather:weatherChoice(),el,yaw,power:1});
 if(session.mode===1)Tour.prepareRound(session,scene.i,roundSeed(),weatherChoice()).finish();
 goto('breath');World.setup(scene,chosen,session.grid?.team?.[3].item);
 ui.innerHTML=hudTop()+`<div class="breathName"><h2>${safe(chosen.name)}</h2><p>对着机头，哈一口气</p></div>
 <div class="breathCtrl"><button id="blow" data-hold="blow" aria-label="长按哈气"><span>${icon('wind',33)}哈气</span></button><div class="hint">按住哈气，直到出现准星</div></div>`;
 if(!World.supported())toast('当前使用简化画面，更新系统 WebView 可改善 3D 兼容性');
 else if(save.quality===2&&$('world').width*$('world').height<8294400)toast('设备限制，已调整渲染分辨率')
 lastFrame=performance.now()
}
function aiming(){
 goto('aim');chime([523,659,784]);flash=.16;
 ui.innerHTML=hudTop()+`<div class="flightpad" id="pad"></div>
 <div class="windLabel">${icon('wind',18)}<span id="aimWind"></span></div>
 <div class="reticle"><i></i><span></span><b id="axis"></b></div>
 <div class="aimFoot"><div class="hint" id="aimHint">${session.pair?'同风试飞 · 角度、力度与技能锁定':'拖动瞄准 · 长按蓄力，松手投掷'}</div><div class="launchKeys">
 ${session.pair?'':`<button id="special" data-do="arm" aria-pressed="false">${armBadge()}</button>`}<button id="throw" class="btn gold" data-hold="toss">${icon('plane',27)}<span id="strength">长按投掷</span></button></div></div>`;
 updateAim()
}
function updateAim(){
 $('aimWind').textContent=windSummary(flight,yaw*RAD);
 const verticalFov=innerWidth<innerHeight?68:53;
 $('axis').parentNode.style.top=(50-50*Math.tan(6*RAD)/Math.tan(verticalFov*RAD/2))+'%';
 $('axis').textContent='仰角 '+Math.round(el)+'°  ·  '+(Math.abs(yaw)<.6?'正前方':(yaw>0?'右 ':'左 ')+Math.abs(Math.round(yaw))+'°');
 if($('strength'))$('strength').textContent=session.pair?'投出 · '+Math.round(session.pair.power*100)+'%':hold==='toss'?'蓄力 '+Math.round(charge*100)+'%':'长按投掷';
 $('throw').style.setProperty('--percent',Math.round(charge*100)+'%')
}
function startHold(type,id){
 if(hold||paused||!overlay.hidden)return;
 initSound();
 if(state==='breath'&&type==='blow'){hold=type;hiss(1700,1.25,.4)}
 if(state==='aim'&&type==='toss'){hold=type;charge=.28;note(344,.2)}
 if(hold){heldId=id;holdAt=performance.now();holdBase=breath}
}
function release(id,cancel=false){
 if(heldId===id){
   const action=hold;hold='';heldId=null;
   if(!cancel&&action==='blow'&&state==='breath'&&holdBase+(performance.now()-holdAt)*.00122>=1){breath=1;aiming();return}
   if(action==='toss')charge=clamp(.28+.00077*(performance.now()-holdAt),.28,1);
   if(action==='toss'&&state==='aim'&&!cancel&&!paused)takeoff();
   else if(action==='blow'&&state==='breath'&&!cancel)toast('继续按住，等哈气完成')
 }
 if(stick?.id===id){
   if(stick.free&&!stick.moved&&!paused&&!cancel&&(state==='flight'||state==='replay')){
     const root=$('game');root.dataset.clean=root.dataset.clean==='yes'?'no':'yes'
   }
   stick=null
 }
}
document.addEventListener('pointerdown',e=>{
 if(e.button!==0||paused||!overlay.hidden)return;
 const b=e.target.closest('[data-hold]');
 if(b){e.preventDefault();b.setPointerCapture(e.pointerId);startHold(b.dataset.hold,e.pointerId);return}
 if(e.target.id==='orbitpad'&&(state==='flight'||state==='replay')&&!stick){
   e.preventDefault();e.target.setPointerCapture(e.pointerId);
   stick={id:e.pointerId,free:true,x:e.clientX,y:e.clientY,base:orbitYaw,tilt:orbitPitch};return
 }
 if(e.target.id!=='pad'||state!=='aim'||stick||session?.pair)return;
 e.preventDefault();e.target.setPointerCapture(e.pointerId);
 let x=e.clientX,y=e.clientY;
 stick={id:e.pointerId,x,y,yaw,el};move(e)
});
function move(e){
 if(stick?.id!==e.pointerId)return;
 const dx=e.clientX-stick.x,dy=e.clientY-stick.y;
 if(stick.free&&Math.abs(dx)+Math.abs(dy)>4){
   stick.moved=true;
   if(view!==8){view=8;$('camera').innerHTML=icon('camera',20)+cams[view]}
   orbitYaw=stick.base-5*dx/innerWidth;orbitPitch=clamp(stick.tilt+2.65*dy/innerHeight,-.41,1.42);return
 }
 if(state==='aim'){yaw=clamp(stick.yaw+dx*74/innerWidth,-62,62);el=clamp(stick.el-dy*83/innerHeight,-7,52);updateAim()}

}
document.addEventListener('pointermove',move);
document.addEventListener('pointerup',e=>release(e.pointerId));
document.addEventListener('pointercancel',e=>release(e.pointerId,true));
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT')return;
 const k=e.code;
 if(!overlay.hidden){if(k==='Escape')act(overlay.querySelector('.dlgHead button').dataset.do);return}
 if(k==='Space'&&['aim','breath','flight','replay'].includes(state))e.preventDefault();
 if(e.repeat)return;keys[k]=true;
 if(state==='explore'&&k==='Escape'){leaveVisit(false);return}
 if(state==='folding'&&e.target.tagName!=='BUTTON'){
   if(k==='Escape')act('backFold');
   if(k==='Enter'&&plan?.parts)act('applyLine');
   if(k==='KeyZ'&&(e.metaKey||e.ctrlKey)&&!plan){e.preventDefault();act(e.shiftKey?'redo':'undo')}
   return
 }
 if(k==='Space'&&state==='breath')startHold('blow','key');
 else if(k==='Space'&&state==='aim')startHold('toss','key');
 else if(k==='KeyE'&&state==='aim')toggleSpecial();
 else if(k==='KeyC'&&['flight','replay'].includes(state))switchCam();
 else if(['KeyP','Escape'].includes(k)&&['flight','replay'].includes(state))pauseMenu()
});
document.addEventListener('keyup',e=>{delete keys[e.code];if(e.code==='Space')release('key')});
document.addEventListener('visibilitychange',()=>{if(document.hidden){release(heldId,true);if(state==='flight'||state==='replay')pauseMenu();if(audio)audio.suspend().catch(()=>{})}else {lastFrame=performance.now();if(audio&&save.sound)audio.resume().catch(()=>{})}});
function flightHud(replaying=false){
 ui.innerHTML=`<div class="flightpad" id="orbitpad"></div>${hudTop(true,replaying)}
 <div class="telemetry"><b><span id="metres">0.0</span><small> m</small></b><div><span id="velocity"></span><i></i><span id="altitude"></span><i></i><span id="elapsed"></span></div></div>
 <div id="flightCaption"></div>
 <div class="windRead" id="windBox"><span id="windArrow"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 1 22 22 12 17 2 22Z" fill="currentColor"/></svg></span><div><strong id="windNow"></strong><span id="liftNow"></span></div></div>
 ${replaying?'<div class="playline"><b id="replayBar"></b></div>':'<div class="flightMark" id="viewTip">轻点净屏 · 拖动环绕</div>'}`
}
function pauseMenu(){
 paused=true;keys={};stick=null;windSound(0);
 show('pause','暂停飞行',`<p class="sub">飞机已离手，折痕、配重和风场决定这趟航迹。切换镜头只改变观看角度。</p><div class="actions" style="margin:18px auto">${btn('继续飞行','resume','gold','play')}${btn(save.sound?'关闭声音':'开启声音','sound','',save.sound?'sound':'mute')}</div><div class="actions">${state==='replay'?btn('结束回放','replayEnd','','close'):btn('重新投掷','rethrow','','refresh')+btn('返回首页','exit','','home')}</div><div class="actions">${btn('机位 · '+cams[view],'cameras','small','camera')}${btn('画质 · '+qualityNames[save.quality],'quality','small','expand')}</div>`,true,-1,'resume')
}
function switchCam(){
 view=(view+1)%cams.length;save.camera=view;persist();
 $('camera').innerHTML=icon('camera',20)+cams[view];note(470);
}
function takeoff(){
 if(breath<1||state!=='aim')return;
 if(session.pair)charge=session.pair.power;
 const launcher=videoRewards.selected();
 if(!videoRewards.consume(launcher))return;
 goto('flight');hiss(1700,.78,.36);note(312,.32);
 flight=newThrow({c:scene.i,p:chosen.p,a:launcher,body:model,seed:roundSeed(),...loadout(),active:armedLevel,weather:weatherChoice(),el,yaw,power:clamp(charge,.28,1)});
 flash=.24;simRest=0;flyUntil=0;tracks=[record(flight)];party=[];
 World.reset();flightHud();lastFrame=performance.now();
 if(armedLevel){caption(specials[flight.a.i].name+'  Lv.'+armedLevel,1.15);chime([494,659,988])}
}
function record(f){
 let a={seed:f.seed};for(let k of ['x','y','z','pitch','yaw','angle','bank','speed','t','dist','rolls','vy','up','glide','spin','stall','reason','wx','wy','wz','gust','drift'])a[k]=f[k];return a
}
function replay(ace=false){
 watchingAce=ace;
 goto('replay');replayTime=0;replaySpeed=1;flightHud(true);World.reset();flyUntil=0;lastFrame=performance.now()
}
function frameAt(t){return sampleRun(tracks,t,scene,model)}
function sampleRun(tracks,t,scene,model){
 const idx=clamp(Math.floor(t*30),0,tracks.length-1),one=tracks[idx],two=tracks[idx+1]||one,r=clamp((t-one.t)/(two.t-one.t||1),0,1),o={...one,c:scene,p:model};
 for(let k of ['x','y','z','pitch','yaw','angle','bank','speed','t','dist','vy','wx','wy','wz','gust','drift']){
    let delta=two[k]-one[k];if(k==='yaw'||k==='angle'||k==='bank')delta=Math.atan2(Math.sin(delta),Math.cos(delta));o[k]=one[k]+r*delta
 }return o
}
function caption(s,d=1){flyText=s;flyUntil=performance.now()+d*1000}
function station(){
 const f=flight;
 switch(f.ev.shift()){
 case 'apex':slow=.68;caption('最高点  '+f.peak.toFixed(1)+' m',1.08);note(1047,.9,.057);flash=.23;break;
 case 'roll':caption('滚转  × '+f.rolls);chime([659,880]);break;
 case 'roof':caption('擦到屋顶');hiss(830,.18,.34);break
 }
}
function updateHUD(f,now){
 if(!$('metres'))return;
 $('metres').textContent=f.dist.toFixed(1);$('velocity').textContent=(f.speed*3.6).toFixed(0)+' km/h';$('altitude').textContent='离地 '+Math.max(0,f.y-floorLevel(f)).toFixed(1)+' m';$('elapsed').textContent=f.t.toFixed(1)+' s';
 const msg=now<flyUntil?flyText:f.spin?'空中滚转':f.stall?'失速':f.vy< -4?'极速俯冲':f.t<.92?'破风起飞':f.gust>1.02?'阵风掠过':f.wy>.86?'乘上气流':f.glide>1.2?'平稳滑行':f.vy>2.5?'向上爬升':'';
 if($('flightCaption').textContent!==msg){$('flightCaption').textContent=msg;$('flightCaption').classList.toggle('activeFX',!!msg)}
 $('windArrow').style.transform='rotate('+(Math.atan2(f.wx,f.wz)-f.yaw)+'rad)';
 $('windBox').classList.toggle('gusty',f.gust>1.02);
 $('windBox').classList.toggle('rising',f.wy>.86);
 if($('viewTip')&&state==='flight'&&session.mode===1){
   const opponent=Tour.at(session.grid.team,f.t,scene),gap=f.dist-opponent.dist;
   $('viewTip').classList.add('versus');
   $('viewTip').textContent='凌云 '+opponent.dist.toFixed(1)+' m · 我'+(Math.abs(gap)<.05?'并行':(gap>0?'领先':'落后')+Math.abs(gap).toFixed(1)+' m');
 }else if($('viewTip'))$('viewTip').textContent=f.t<2.4?(innerWidth<380?'轻点净屏':'轻点净屏 · 拖动环绕'):'自由滑翔';
 $('windNow').textContent=windSummary(f,f.yaw);
 $('liftNow').textContent=(f.wy>=0?'上升 ':'下沉 ')+Math.abs(f.wy).toFixed(1)+' m/s  ·  '+(f.drift>=0?'右偏 ':'左偏 ')+Math.abs(f.drift).toFixed(1)+' m'
}
function step(dt,now){
 const keysX=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),keysY=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0);
 if((state==='breath'||state==='aim')&&overlay.hidden){
   if(state==='breath'){
     breath=clamp(hold==='blow'?holdBase+(performance.now()-holdAt)*.00122:breath-dt*1.86,0,1);
     $('blow').style.setProperty('--breath',breath*360+'deg');
     if(breath>=1)aiming()
   }else{
     if(!session.pair&&(keysX||keysY)){yaw=clamp(yaw+keysX*dt*32,-62,62);el=clamp(el+keysY*dt*26,-7,52)}
     if(session.pair)charge=session.pair.power;else if(hold==='toss'){let old=charge;charge=Math.min(1,.28+.00077*(performance.now()-holdAt));if(old<1&&charge===1)note(910,.35)}else charge=0;
     updateAim()
   }
   World.draw(flight,0,dt,state==='breath'?1:2,el,yaw,state==='breath'?breath:charge,0);return
 }
 if(state==='replay'){
   replayTime+=dt*replaySpeed;
   const team=session.grid?.team,duration=watchingAce?team[3].t:flight.t;
   if(replayTime>duration+.55){showResults(false);return}
   let own=frameAt(replayTime),ace=Tour.at(team,replayTime,scene),f=watchingAce?ace:own;
   World.draw(f,view,dt,0,0,0,0,0,watchingAce?own:ace,watchingAce);updateHUD(f,now);speedLines(f,now);windSound((f.speed+1.6*f.gust)*.73);
   $('replayBar').style.width=clamp(replayTime/duration*100,0,100)+'%';return
 }
 if(state==='flight'){
   const f=flight;
   simRest+=dt*(slow>0?.38:1);slow=Math.max(0,slow-dt);
   while(simRest>=1/120&&!f.done){
     integrate(f,1/120);simRest-=1/120;
     while(f.ev.length)station();
     if(f.t+.00001>=tracks.length/30||f.done)tracks.push(record(f))
   }
   updateHUD(f,now);speedLines(f,now);windSound(f.speed+1.6*f.gust);
   World.draw(f,view,dt,0,0,0,0,0,Tour.at(session.grid?.team,f.t,scene));
   if(f.done){goto('land');landing=0;ui.innerHTML='';hiss(f.reason==='落水'?1700:480,.36,.38);note(262,.3)}
   return
 }
 if(state==='land'){
   landing+=dt;World.draw(flight,view===1?0:view,dt,0,0,0,0,Math.min(1,landing*1.52));
   if(landing>.71)settle()
 }
}

function settle(){
 const f=flight,ss=session,seat=ss.mode===2?ss.turn%ss.count:0;
 const isPB=f.dist>save.best;save.best=Math.max(f.dist,save.best);save.total+=f.dist;save.flights++;
 save.records[scene.i]=Math.max(save.records[scene.i]||0,f.dist);save.fleet[chosen.p]=true;
 chosen.best=Math.max(chosen.best,f.dist);chosen.flights++;
 ss.aircraft[seat]=chosen.id;ss.people[seat]=f.a.i;
 const pts=score(f),newHigh=pts>(save.bestPoints||0);if(newHigh)save.bestPoints=pts;ss.last[seat]=pts;ss.scores[seat]+=pts;
 if(ss.mode===1){
   const team=ss.grid.team;
   ss.distances=[f.dist,...team.slice(1).map(q=>q.dist)];
   for(let i=1;i<4;i++){let pc=team[i].pts;ss.last[i]=pc;ss.scores[i]+=pc}
 }
 ss.history.push({scene:scene.name,dist:f.dist,pts,seat});ss.turn++;
 const final=ss.turn===ss.total,tour=ss.mode===1&&final,champion=tour&&ss.scores[0]===Math.max(...ss.scores);
 if(tour)save.tourByTier[ss.tier]=Math.max(save.tourByTier[ss.tier],ss.scores[0]);
 const ids=prizes(f,save,tour,champion,ss.mode===2&&final,ss.mode===4);
 let fresh=ids.filter(i=>!save.badges[i]);ids.forEach(i=>save.badges[i]=(save.badges[i]||0)+1);
 const amounts=rewards(f,fresh,tour,champion,ss.mode===2&&final);
 const club=awardFlight(f,fresh,ss);amounts.push(club.bonus);
 const money=amounts.reduce((a,b)=>a+b);save.coins+=money;persist();
 recap={club,flightNo:save.flights,turn:ss.turn,isPB,newHigh,pts,ids,fresh,money,amounts,seat,final,champion};showResults(true)
}
function advance(){
 const ss=session;if(ss.turn>=ss.total){newSession();prepare();return}
 if(ss.mode===2){
   let i=ss.turn%ss.count;
   if(ss.aircraft[i])save.active=ss.aircraft[i];save.pilot=ss.people[i]??(i%2);persist();
 }
 prepare()
}
function balanceHint(f){
 const m=f.p.m;
 if(Math.abs(m.lat)>.014)return '重心偏'+(m.lat>0?'右':'左')+'，可将配重往'+(m.lat>0?'左':'右')+'移，减小转弯。';
 if(f.alphaMax>.235*f.effects.stall)return '出现失速，可减小仰角，或把配重向机头移动。';
 if(m.lon<-.048)return '重心靠前，试着给机尾增加少量配重。';
 if(Math.abs(f.drift)>3)return '侧向偏移明显，试着向'+(f.drift>0?'左':'右')+'修正出手方向。';
 return '配平良好 · 试着换一种风况，看看航迹怎么变。';
}
function trackChart(side=0){
 const old=session.pair||recap.club.record,live=flight,day=!session.pair;
 const pick=side?'drift':'y',len=Math.max(old.t,live.t),max=side?Math.max(1,...old.track.map(q=>Math.abs(q.drift)),...tracks.map(q=>Math.abs(q.drift))):Math.max(old.peak,live.peak);
 const project=q=>[6+q.t/len*348,side?49-41*q.drift/max:90-82*q.y/max].map(n=>n.toFixed(2));
 function path(ar,ink,dash){
   const pts=ar.filter((q,i)=>!(i%Math.max(1,Math.floor(ar.length/240)))||i===ar.length-1).map(project);
   const end=pts[pts.length-1];
   return `<polyline points="${pts.join(' ')}" stroke="${ink}" ${dash?'stroke-dasharray="5 4"':''} fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.8"/><circle fill="${ink}" cx="${end[0]}" cy="${end[1]}" r="4"/>`
 }
 const del=live.dist-old.dist,tm=live.t-old.t;
 return `<div class="trialTitle"><b>${day?'挑战今日最佳':'同风对照'}</b><div><button data-do="chart:0" class="${side?'':'on'}">高度</button><button data-do="chart:1" class="${side?'on':''}">横向偏移</button></div></div>
 <svg viewBox="0 0 360 98" aria-label="${side?'横向偏移':'高度'}随时间变化"><path d="M6 8V90H354M6 49H354M93 8V90M180 8V90M267 8V90M354 8V90" fill="none" stroke="#96afbd66"/><path stroke="#5c889d" d="M6 ${side?49:90}H354"/>${path(old.track,'#c77921',true)}${path(tracks,'#057f9e',false)}</svg>
 <div class="chartAxis"><span>0 s</span><span>${side?'上方右偏，下方左偏 · ±':'最高 '}${max.toFixed(1)} m</span><span>${len.toFixed(1)} s</span></div>
 <div class="chartKey"><span>${day?'此前最佳':'原机'} ${old.dist.toFixed(2)} m</span><b>${day?'本次':'改后'} ${live.dist.toFixed(2)} m</b></div>
 <strong>距离 ${del>0?'+':''}${del.toFixed(2)} m　留空 ${tm>0?'+':''}${tm.toFixed(2)} s</strong>`
}
function showResults(celebrate){
 watchingAce=false;goto('results');let f=flight,r=recap,ss=session;
 const ace=ss.mode===1?ss.grid.team[3]:null;
 let title=ss.mode===4?(friendDelta(f)>0?'超越好友！':friendDelta(f)===0?'不分上下！':'再追一阵风'):r.champion?'巡回赛冠军！':ace&&r.final?'巡回赛 · 第 '+(1+ss.scores.filter(b=>b>ss.scores[0]).length)+' 名':ace&&r.pts>ace.pts?'本站超越凌云！':r.club.personal?'今日新纪录！':r.final&&ss.mode===2?'本场比赛结束':r.isPB?'新的个人纪录！':r.ids.includes(3)?'漂亮的滚转！':f.thermal>1.5?'乘风而上！':'又一次乘风而行';
 const order=ss.scores.map((s,i)=>i).sort((a,b)=>ss.scores[b]-ss.scores[a]);
 const gap=ace?r.pts-ace.pts:0;
 const race=ace?`<section class="aceStats">
 <div><img src="art/p${ace.opts.a}.webp" alt=""><span><b>王牌 · 凌云</b>　${ace.dist.toFixed(2)} m · ${ace.t.toFixed(1)} s<br>信天翁·赤霞 · ${ace.item.gsm} g/m²${ace.opts.tech>=0?' · '+techniques[ace.opts.tech].name:''}<br>仰角 ${ace.opts.el}° · ${ace.opts.yaw===0?'正前方':(ace.opts.yaw>0?'右':'左')+Math.abs(ace.opts.yaw)+'°'} · ${Math.round(ace.opts.power*100)}% 力度</span></div>
 <div><strong>${gap===0?'本站同分':'本站'+(gap>0?'领先':'落后')+Math.abs(gap)+' 分'}</strong>${btn('看他飞','watchAce','small','camera')}${btn('存同款','keepAce','small','box')}</div></section>`:'';
 const rank=ss.mode===1||ss.mode===2?`<section class="ranking"><strong>${ss.mode===1?Tour.tiers[ss.tier]+'巡回 · 第 '+ss.turn+' / 4 站':'同机对赛 · 第 '+Math.ceil(ss.turn/ss.count)+' / '+save.rounds+' 轮'}${r.final?' · 最终排名':''}</strong>
 ${order.map((i,j)=>`<div class="rank ${ace&&i===3?'champ ':''}${i===r.seat?'me':''}"><b>${order.findIndex(q=>ss.scores[q]===ss.scores[i])+1}</b><span>${ss.names[i]}</span>${ace?`<small>${ss.distances[i].toFixed(2)} m</small>`:''}<em>${ss.last[i]?'+'+ss.last[i]:''}</em><strong>${ss.scores[i]} 分</strong></div>`).join('')}</section>`:'';
 const prize=r.ids.map((i,idx)=>`<div class="badgeItem" style="--delay:${idx*.075}s">${medal(i)}<strong>${awards[i][0]}${i===3?' ×'+f.rolls:''}</strong>${r.fresh.includes(i)?'<small>新解锁</small>':''}</div>`).join('');
 let next=ss.mode===0?'再飞一次':ss.mode>=3?'再挑战':r.final?'再比一场':ss.mode===1?'下一站':'下一位';
 ui.innerHTML=`<div class="results"><div class="scorePanel ${celebrate?'celebrate':''}"><div class="ribbon">${art(3)}<h1>${title}</h1></div>
 <div class="scroller">
 <p class="scoreName">${ss.mode===2?'玩家 '+(r.seat+1)+' · ':''}${safe(chosen.name)} · ${scene.name} · ${f.reason}<button class="challengeBtn" data-do="challenge">${icon('users',15)}挑战码</button></p>
 <div class="distance"><strong id="count">${f.dist.toFixed(2)}</strong> 米</div>
 <div class="stats">${[[f.t.toFixed(1)+' s','留空时间'],[f.peak.toFixed(1)+' m','最高点'],[(f.vmax*3.6).toFixed(0)+' km/h','最高速度'],[climb(f).toFixed(1)+' m','爬升高度']].map(a=>`<div><b>${a[0]}</b><span>${a[1]}</span></div>`).join('')}</div>
 ${scoreSummary(f,r.pts)}
 <div class="tally"><div>${coin}<b>+${r.doubled?r.money*2:r.money}</b></div><span>${['完飞','距离','留空','爬升','新成就',r.champion?'冠军':'完赛','任务'].map((s,i)=>r.amounts[i]?'<i>'+s+' +'+r.amounts[i]+'</i>':'').join('')}</span></div>
 ${videoRewards.coins(r)}
 ${race}${ace?rank:''}
 ${resultGifts(r)}
 <div class="glideReport"><b>${f.p.m.mass.toFixed(2)} g</b> · 实飞航程 ${f.length.toFixed(1)} m · ${f.drift<0?'左偏':'右偏'} ${Math.abs(f.drift).toFixed(1)} m<br>${weatherTypes[f.weather][0]} · 最大风速 ${f.windMax.toFixed(1)} m/s · 上升峰值 ${f.peakUp.toFixed(1)} m/s<br>${balanceHint(f)}${ss.mode===0?`<button class="compare" data-do="compare">${icon('edit',15)}同风改造试飞</button>`:''}</div>
 ${ss.pair||r.club.record?`<div id="trackChart">${trackChart()}</div>`:''}
 ${prize?`<div class="prizeList">${prize}</div>`:''}
 ${ace?'':rank}
 </div>
 <div class="scoreActions">${circle('home','exit','返回首页')}${btn('回放','replay','','camera')}${ss.mode===0?btn('换机','change','','box'):''}${btn(next,ss.mode===0?'again':'next','gold','plane')}</div></div></div>`;
 if(celebrate){if(r.champion||r.fresh.length||r.isPB||ss.mode===4&&friendDelta(f)>0||r.club.cleared.length||r.club.personal){chime([392,523,659,784,1047,1319]);confetti()}else chime([523,659,784]);const begin=performance.now();const label=$('count');function count(now){let x=clamp((now-begin)/790,0,1);label.textContent=(f.dist*(1-(1-x)**3)).toFixed(2);if(x<1&&state==='results')requestAnimationFrame(count)}requestAnimationFrame(count)}
}
function confetti(){
 party=Array.from({length:148},(_,i)=>({x:innerWidth*(i%2?.03:.97),y:innerHeight*.76,dx:(i%2?1:-1)*(.02+Math.random()*.63)*innerWidth,dy:-(.55+Math.random()*.66)*innerHeight,col:['#fff5bf','#ff6371','#ffb525','#4ccede','#ffe34b'][i%5],t:0,a:Math.random()*6}))
}
function speedLines(f,now){
 const v=Math.max(0,(f.speed-9)*.07,(Math.abs(f.vy)-2)*.135,slow*.29);
 if(v<.02)return;
 const w=innerWidth,h=innerHeight;
 ctx.save();ctx.translate(w/2,h/2);ctx.lineCap='round';
 for(let i=0;i<58;i++){
   let t=(i*.619+now*.0022)%1,a=i*2.4,r=.26+.33*t,len=(i%7*.015+.018)*v;
   ctx.beginPath();ctx.moveTo(Math.sin(a)*w*r,Math.cos(a)*h*r);ctx.lineTo(Math.sin(a)*w*(r+len),Math.cos(a)*h*(r+len));ctx.strokeStyle='white';ctx.globalAlpha=Math.sin(t*PI)*clamp(v,0,.82);ctx.lineWidth=1+i%3;ctx.stroke()
 }ctx.restore()
}
function effects(dt,now){
 const w=innerWidth,h=innerHeight;
 if(state==='home'){
   ctx.save();for(let i=0;i<24;i++){
     let s=i%4+1,t=now*.0001*(.65+i%5*.16),x=((i*.346+t)%1.2-.1)*w,y=((i*.217+t*.39)%1.04-.02)*h+Math.sin(t*12+i)*21;
     ctx.fillStyle=i%3?'#fff8e1bb':'#ffc8c9df';ctx.beginPath();ctx.ellipse(x,y,s*1.58,s*.63,t*9+i,0,7);ctx.fill()
   }ctx.restore()
 }
 if(state==='breath'&&breath>.03){
   for(let i=0;i<24;i++){
     let a=(i*.643+now*.0015)%1,r=(.055+.085*a)*Math.min(w,h);
     let x=w/2+Math.sin(i*35+now*.001)*a*w*.28, y=h*(.75-.37*a);
     let grad=ctx.createRadialGradient(x,y,1,x,y,r);grad.addColorStop(0,'rgba(255,255,255,'+(.28*Math.sin(a*PI)*Math.min(1,breath*3))+')');grad.addColorStop(1,'#ffffff00');
     ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2)
   }
 }
 if(state==='results'&&party.length){
   for(const o of party){
     o.t+=dt;o.x+=o.dx*dt;o.y+=o.dy*dt;o.dy+=h*.84*dt;o.dx*=Math.exp(-dt*.3);
     ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a+o.t*5);ctx.fillStyle=o.col;ctx.fillRect(-4,-5,8*Math.sin(o.t*6+o.a),11);ctx.restore()
   }
   if(party[0].t>3.6)party=[]
 }
 if(flash>.01){ctx.fillStyle='rgba(255,251,217,'+flash+')';ctx.fillRect(0,0,w,h)}
 flash=Math.max(0,flash-dt*.68);across=Math.max(0,across-dt)
}
function fit(){
 const d=save.quality===2?Math.min(3,Math.max(devicePixelRatio,1.5),Math.sqrt(8294400/(innerWidth*innerHeight))):Math.min(1.65,devicePixelRatio);fx.width=innerWidth*d;fx.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);World.resize();if(state==='results'&&flight)World.draw(flight,0,.1,0,0,0,0,1)
}
let dayRefreshAt=0;
function tick(now){
 if(now>dayRefreshAt){dayRefreshAt=now+12500;refreshForDay()}
 const dt=clamp((now-lastFrame)/1000,0,.25);lastFrame=now;
 if(!paused){
   ctx.clearRect(0,0,innerWidth,innerHeight);
   if(state==='folding'&&overlay.hidden)renderFold(now);
   if(['flight','aim','land','breath','replay'].includes(state))step(dt,now);
   if(state==='explore'){
     const a=inspection;a.time+=dt;if(a.spin)a.angle+=dt*.16;
     World.explore(courses[a.index],a.angle,a.pitch,a.time,a.zoom)
   }
   effects(dt,now)
 }
 requestAnimationFrame(tick)
}
window.addEventListener('resize',fit);fit();home();requestAnimationFrame(tick);
if(localBridge&&typeof localBridge.homeReady==='function'){
 requestAnimationFrame(()=>{
   if(ui.childElementCount>0) localBridge.homeReady();
 });
}


function androidBack(){
 if(videoRewards.busy())return true;
 if(!overlay.hidden){const close=overlay.querySelector('.dlgHead button');if(close)close.click();else hide();return true}
 if(state==='home')return false;
 if(state==='explore')leaveVisit(false);
 else if(state==='flight'||state==='replay')pauseMenu();
 else if(state==='folding')act('backFold');
 else if(state==='aim'||state==='breath'){release(heldId,true);prepare()}
 else if(state==='land')return true;
 else if(state==='results')leave();
 else {const b=ui.querySelector('.deskHead button'); if(b)b.click();else leave()}
 return true
}
window.paperPause=()=>{
 release(heldId,true);
 if(!paused&&(state==='flight'||state==='replay'))pauseMenu();
 if(audio)audio.suspend().catch(()=>{})
};
window.paperResume=()=>{
 refreshForDay();
 lastFrame=performance.now();if(audio&&save.sound)audio.resume().catch(()=>{})
};
