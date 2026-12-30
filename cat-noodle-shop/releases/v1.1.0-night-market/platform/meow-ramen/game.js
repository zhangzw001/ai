'use strict';
const $ = id => document.getElementById(id);
const boardView = Restaurant($('board'));
const soundFiles = {noodle:'art/noodle.mp3', pop:'art/pop.mp3', mew:'art/mew.mp3', slurp:'art/slurp.mp3'};
const sounds = Object.fromEntries(Object.entries(soundFiles).map(([k,v])=>[k,new Audio(v)]));
sounds.noodle.loop = true;
sounds.noodle.volume = .34;
let userStarted = false;
let lastPop = 0;
function audioUnlock(){
  userStarted=true;
  if(!TapRewards.active() && save.audio && !document.hidden && sounds.noodle.paused) sounds.noodle.play().catch(()=>{});
}
function play(name='pop',rate=1,volume=.45){
  if(!save.audio || document.hidden || TapRewards.active())return;
  const a=sounds[name];
  if(name==='pop'){
    if(performance.now()-lastPop<38)return;
    lastPop=performance.now();
  }
  a.volume=volume;
  a.currentTime=0;
  a.playbackRate=rate;
  if('preservesPitch' in a)a.preservesPitch=false;
  a.play().catch(()=>{});
}
const STORE='noodle-cats-v1';
const page=$('modal');
const classes=['','calico','black','grey','treat cocoa','treat flower','treat chef'];
const cats=['大橘','三花','煤球','芝麻','摩卡','花卷','大厨'];
const meows=[1,.91,.81,1.1,.86,1.23,1.05];
const chapterNames=['招牌鱼干面','穿梭鱼板面','按号上菜','尾巴来接班','深夜特调',
  '冰镇滑滑面','铃铛开门','镜像双猫','顺风拉面','夜市拼盘',
  '双猫分工','风向大回环','冰上换头','双猫冰风暴','主厨招牌'];
const defaultSave={medals:Array(ORDERS.length).fill(0),bestScore:0,bestServed:0,daily:{},level:0,skin:0,audio:true,home:null,own:'',winner:null};
let save=defaultSave;
try{
  const saved=JSON.parse(localStorage.getItem(STORE));
  if(Array.isArray(saved?.medals)){
    const medals=defaultSave.medals.map((_,i)=>[1,2].includes(saved.medals[i])?saved.medals[i]:0);
    save={...defaultSave,...saved,medals};
    if(!Number.isInteger(save.level)||!ORDERS[save.level])save.level=0;
    if(saved.medals.length===30 && medals.slice(0,30).every(Boolean) && !saved.home)save.level=30;
  }
}catch{}
const progress=()=>save.medals.filter(Boolean).length;
const stars=()=>save.medals.filter(m=>m===2).length;
const twinSolved=()=>save.medals.some((result,i)=>result && ORDERS[i].twin);
const isUnlocked=i=>[true,progress()>=3,stars()>=6,progress()>=15,twinSolved(),stars()>=12,save.bestServed>=4][i];

function persist(){try{localStorage.setItem(STORE,JSON.stringify(save))}catch{}}
function day(){
  const d=new Date();
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
let b,path=[],history=[],level=0,mode='story',date='',currentCode='',tip=null,gesture=null;
let ending=0,winTime=0,drawnAt=0,activeAt=0,lastWarning=0;
let label='',labelUntil=0,modalType='',noticeTimer=0;
const expression=()=>mode==='create';
const timed=()=>mode==='rush';
const cells=n=>n*(b.twin?2:1);
let round=null;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function layout(){
  const w=$('scene').clientWidth, h=$('scene').clientHeight;
  const compact=matchMedia('(max-height:570px) and (min-aspect-ratio:13/10)').matches;
  const tall=matchMedia('(max-aspect-ratio:1/1)').matches;
  const probe=document.createElement('div');
  probe.style.cssText='position:absolute;visibility:hidden;padding:var(--safeT) 0 var(--safeB)';
  document.body.append(probe);
  const insets=getComputedStyle(probe);
  const insetT=parseFloat(insets.paddingTop), insetB=parseFloat(insets.paddingBottom);
  probe.remove();
  let top,width;
  if(compact){
    width=Math.min(w*.52,(h-19-insetB-insetT)/1.148);
    top=(h-width*1.145-insetB+insetT)/2;
  }else if(tall){
    top=Math.max(.296*h,insetT+74);
    width=Math.min(w*.925,(h-top-insetB-19)/1.4);
    if(width<313){
      width=Math.min(w*.924,(h-insetT-insetB-159)/1.19);
      top=Math.max(insetT+59,Math.min(top,h-insetB-1.13*width-110));
    }
  }else{
    width=Math.min(w*.62,(h-35-insetT-insetB)/1.69,840);
    top=(h-1.125*width-Math.max(42,.116*width)-Math.max(49,Math.min(79,.14*width))-.275*width-insetB+insetT)/2+.275*width;
  }
  document.documentElement.style.setProperty('--unit',(width/100)+'px');
  document.documentElement.style.setProperty('--top',top+'px');
  gesture=null;
  boardView.layout();
}
function updateMusic(){
  $('soundMark').setAttribute('href',save.audio?'#sound':'#mute');
  $('music').title=save.audio?'关闭声音':'打开声音';
  $('music').setAttribute('aria-label',$('music').title);
}
function signal(message,ms=1700){
  clearTimeout(noticeTimer);$('notice').textContent=message;$('notice').classList.add('show');
  noticeTimer=setTimeout(()=>$('notice').classList.remove('show'),ms);
}
function say(message,ms=2100){
  label=message;labelUntil=performance.now()+ms;
  updateTip();
}
function baseText(){
  if(!b)return '';
  if(expression())return path.length===0?'点一个格子，画出你的猫面路线':path.length<7?'再走 '+(7-path.length)+' 格就能出题':'点「出题」藏起路线，让朋友来猜';
  if(timed())return rushMessage();
  if(ending)return '吸溜——整根猫面下锅啦！';
  if(Kitchen.countFish(b,path)===b.fish.length && Kitchen.unlocked(b,path))return b.twin?'鱼干齐啦，两只猫一起进碗':'鱼干齐啦，钻进面碗就能开饭';
  if(!Kitchen.unlocked(b,path))return b.twin?'任一只猫拿铃铛，两边就能通行':'先拿金铃铛，再过红门';
  if(touring() && !path.includes(b.shrimp) && path.length===1)return '带上炸虾再铺满，赢得夜市金印';
  if(b.twin && path.length===1)return '拖任一猫头，另一只会反向走';
  if(b.dual)return '点猫尾巴换头，两头都能继续拉';
  if(b.order)return '按编号吃鱼，下一条是 '+(Kitchen.countFish(b,path)+1)+' 号';
  if(b.twin)return '两只猫都能吃鱼，别撞到对方';
  if(b.arrows?.length)return '绿色箭头会自动把猫推向下一格';
  if(b.ice?.length)return '踩上冰就直滑，碰到木板才停';
  if(b.gates.length)return '钻进一块紫鱼板，从另一块出来';
  if(mode==='friend')return '吃掉鱼干，挑战朋友的猫面';
  if(level===0)return '拖动猫头，吃光小鱼干再钻进碗里';
  if(level===1)return '顺着猫身往回拖，就能缩短它';
  if(level===2)return '铺满每个空格，能拿一颗金爪星';
  if(level===3)return '松手也行，点猫头旁边的格子续走';
  return '绕开睡猫，吃完小鱼干再进碗';
}
function updateTip(){
  const fresh=label && performance.now()<labelUntil;
  const msg=fresh?label:baseText();
  if($('tip').textContent!==msg)$('tip').textContent=msg;
  $('instruction').classList.toggle('attention',Boolean(fresh));
}
function counter(id){
  const el=$(id);el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump');
}
function ui(){
  const count=Kitchen.countFish(b,path);
  $('score').hidden=timed();
  $('kitchenScore').hidden=!timed();
  $('rushEntry').hidden=timed();
  $('shop').hidden=timed();$('tour').hidden=timed();
  $('skins').hidden=timed();
  $('levels').setAttribute('aria-label',timed()?'暂停抢单':'选关');
  $('levels').title=timed()?'暂停抢单':'选关和每日加餐';
  if(timed())updateClock();
  $('stage').textContent=timed()?'暂停':touring()?'夜市 '+(arc(level)+1)+'-'+(level%3+1):expression()?'我来出题':mode==='friend'?'好友挑战':mode==='daily'?'每日加餐':'第 '+(level+1)+' 关';
  $('fish').textContent=count;
  $('needFish').textContent='/ '+b.fish.length;
  $('fishMeter').hidden=expression();
  $('fill').textContent=cells(path.length);
  $('total').textContent='/ '+cells(b.route.length);
  $('starMeter').classList.toggle('earned',path.length===b.route.length);
  $('swap').hidden=!b.dual;
  $('swap').parentElement.classList.toggle('mirror',b.dual);
  $('hint').lastChild.nodeValue=timed()?'换单':expression()?'出题':'提示';
  $('hint').title=timed()?'换一碗，连击归零':expression()?'生成挑战':'提示 (H)';
  $('board').setAttribute('aria-label',$('stage').textContent+'，'+b.size+' 行 '+b.size+' 列，已吃 '+count+' 条鱼，已铺 '+cells(path.length)+' 格。用手指拖动或按方向键移动。');
  updateTip();
}
function remember(){
  if(mode==='story'&&!ending){
    save.home={level,path:[...path]};
    save.level=level;
  }
  persist();
}
function checkpoint(){
  history.push(path);
  if(history.length>150)history.shift();
}
function clearHint(){
  tip=null;label='';labelUntil=0;
  $('notice').classList.remove('show');
}
function closeModal(){
  if(page.open)page.close();
  modalType='';activeAt=performance.now();
}
function start(next=level,kind='story',custom='',resume=null){
  closeModal();gesture=null;ending=0;history=[];clearHint();
  startChain();
  mode=kind;level=Math.min(ORDERS.length-1,Math.max(0,next));date=day();
  currentCode=custom;
  let order=ORDERS[level];
  if(timed())order=nextQuickOrder();
  else round=null;
  if(touring())order=MARKET[level];
  if(kind==='daily')order=Kitchen.special(date);
  if(kind==='friend')order=readChallenge(custom);
  if(kind==='create')order={route:Array.from({length:25},(_,i)=>i),pivot:0,fish:[],gates:[],size:5,order:false};
  b=Kitchen.prepare(order);
  if(expression())b.start=b.end=-1;
  path=expression()?[]:[b.start];
  if(resume && resume.length && resume.every(x=>b.spaces.has(x)) && resume.includes(b.start) &&
      !Kitchen.covered(b,resume,b.end) && new Set(resume).size===resume.length &&
      (!b.twin || !resume.some(v=>resume.includes(b.opposite(v)))))path=resume.slice();
  activeAt=performance.now();
  boardView.load(b);
  ui();remember();
}
function home(){
  const story=save.level;
  start(story,'story','',save.home?.level===story?save.home.path:null);
}
function reset(){
  if(ending)return;
  gesture=null;
  if(path.length>(expression()?0:1))checkpoint();
  path=expression()?[]:[b.start];clearHint();ui();remember();
  boardView.step('touch',b.start);
}
function undo(){
  if(ending)return;
  gesture=null;
  let before=history.pop();
  if(!before && !expression())before=Kitchen.retract(b,path);
  if(!before){say('已经回到这一笔的起点啦');return}
  path=before;boardView.step('back',path.at(-1));clearHint();ui();remember();
}
function flip(){
  if(ending||!b.dual)return;
  if(path.length<2){say('先拉长一格，再换头');return}
  checkpoint();path=path.slice().reverse();clearHint();
  boardView.step('flip',path.at(-1));play('mew',1.28,.34);
  ui();remember();
}
function suggest(){
  if(ending)return;
  if(timed()){skipQuickOrder();return}
  if(expression()){makeChallenge();return}
  usedHint=true;
  if(tip?.kind==='rewind'||tip?.kind==='restart'){
    checkpoint();path=tip.kind==='restart'?[b.start]:tip.path.slice();
    ui();remember();
  }
  clearHint();
  tip=Kitchen.hint(b,path);
  const copy={
    move:'沿着绿圈走，可以拿到金爪星',
    flip:'现在点一下尾巴，从另一端继续',
    rewind:'再点提示，回退 '+tip.count+' 步找满铺路线',
    restart:'再点提示，从头看一条满铺路线'
  };
  say(copy[tip.kind],240000);
}
function blocked(error,v){
  const now=performance.now();
  if(now-lastWarning<360)return;
  lastWarning=now;
  const copy={bell:'还差一枚金铃铛，拿到就能开门',door:'门锁住了，先去拿铃铛',skid:'前面没地方停，换个方向试试',box:'嘘，别吵醒纸箱里的猫',tail:'点换头，从另一端缩回去',cross:'猫面打结啦，沿原路退一格',
    far:'从猫头旁边开始，横着或竖着走',hungry:'先吃完剩下的 '+(b.fish.length-Kitchen.countFish(b,path))+' 条鱼',
    order:'先吃 '+(Kitchen.countFish(b,path)+1)+' 号鱼干'};
  if(error!=='far'){boardView.bump(v);play('pop',.69,.36)}
  say(copy[error]||'这边走不通，换个方向');
}
function attempt(v,dragging=false){
  if(ending||page.open||v<0||v>=b.size**2)return;
  if(timed() && rushExpired())return;
  if(expression() && path.length===0){
    checkpoint();path=[v];boardView.step('touch',v);ui();return;
  }
  const old=path;
  const action=Kitchen.move(b,old,v);
  if(!action)return;
  if(action.error){
    if(!(dragging&&action.error==='far'))blocked(action.error,v);
    return;
  }
  const {kind}=action;
  if(kind==='back' && history.length && history.at(-1).join()===action.path.join())history.pop();
  else checkpoint();
  path=action.path;clearHint();
  boardView.step(kind,path.at(-1),action.slide);
  if(action.slide>0 && gesture)gesture.sliding=true;
  if(kind==='eat' && b.twin)boardView.spawn(b.opposite(path.at(-1)),'eat',6);
  if(kind==='warp'){
    play('slurp',1.32,.47);
    say('传送成功！从新猫头接着走');
    if(gesture)gesture.wait=true;
  }else if(kind==='bell'){
    play('pop',1.78,.86);boardView.spawn(b.door,'win',14);
    say('叮！红门开啦',1400);
  }else if(kind==='shrimp'){
    play('pop',1.55,.84);say(touring()?'炸虾到手！铺满就能拿金印':'炸虾到手，进碗多拿 30 分',1100);
  }else if(kind==='eat'){
    bites(path.at(-1));
    counter('fishMeter');play('pop',1.24+Kitchen.countFish(b,path)*.17,.86);
    if(navigator.vibrate && !motion.matches)navigator.vibrate(9);
  }else if(kind==='finish'){
    complete();
  }else play('pop',kind==='back' ? .76 : 1+(path.length%6)*.043,.32);
  if(!ending&& !expression() && !(gesture?.wait) && !b.neighbors[path.at(-1)].some(x=> {
    const a=Kitchen.move(b,path,x);return a?.path && a.kind!=='back';
  }))say(b.dual?'点尾巴换头，再从另一边拉':'没路啦，沿猫身退回或点提示',3300);
  ui();
}
function complete(){
  gesture=null;
  ending=performance.now();winTime=motion.matches?190:Math.min(1300,665+path.length*22);
  const full=path.length===b.route.length;
  if(timed()){
    scoreOrder(full);
    return;
  }
  settleDish(full);
  const score=full?2:1;
  const unlocked=cats.map((_,i)=>isUnlocked(i));
  if(mode==='story'){
    save.medals[level]=Math.max(save.medals[level],score);
    save.level=level<ORDERS.length-1?level+1:save.medals.findIndex(s=>!s);
    if(save.level<0)save.level=0;
    save.home=null;
  }else if(mode==='daily'){
    save.daily[date]=Math.max(save.daily[date]||0,score);
  }
  save.winner=cats.findIndex((_,i)=>!unlocked[i]&&isUnlocked(i));
  persist();
  play('slurp',.86,.65);
  boardView.spawn(b.end,'win',full?21:12);
  if(b.twin)boardView.spawn(b.opposite(b.end),'win',full?21:12);
  if(full)counter('starMeter');
}
function replay(){
  start(level,mode,currentCode);
}
function nextOrder(){
  if(touring())return level===MARKET.length-1?marketMenu():start(level+1,'market');
  if(mode!=='story')return home();
  start((level+1)%ORDERS.length);
}
function frame(now){
  requestAnimationFrame(frame);
  if(!isUnlocked(save.skin)&&!onTrial(save.skin)){save.skin=0;persist()}
  if(page.open||document.hidden)return;
  if(timed()){
    if(rushExpired())return;
    updateClock();
    if(ending && now-ending>winTime){
      start(level,'rush');
      return;
    }
  }
  if(now-drawnAt<(ending||gesture||now-activeAt<350?13:32))return;
  drawnAt=now;
  const finish=ending?Math.max(.001,Math.min(1,(now-ending)/winTime)):0;
  if(ending && now-ending>winTime+120){
    showWin();return;
  }
  if(label && now>=labelUntil){label='';updateTip()}
  const guide=!tip && mode==='story' && level===0 && path.length===1 && !ending && !gesture;
  const plate=touring()?arc(level):save.cafe.plate;
  boardView.render({path,skin:save.skin,tip,finish,guide,plate,dragging:!!gesture},now);
}
function getPosition(event) {
  const rect=$('board').getBoundingClientRect();
  return {x:(event.clientX-rect.left)*b.size/rect.width,y:(event.clientY-rect.top)*b.size/rect.height};
}
function getIndex(p) {
  if(p.x<0||p.x>=b.size||p.y<0||p.y>=b.size)return -1;
  return Math.floor(p.x)+Math.floor(p.y)*b.size;
}
function down(e) {
  if(gesture||ending||page.open||e.button>0||!e.isPrimary)return;
  e.preventDefault();audioUnlock();
  const p=getPosition(e);
  let v=getIndex(p);
  if(v<0)return;
  $('board').setPointerCapture(e.pointerId);
  const reversed=b.twin && (v===b.opposite(path.at(-1)) ||
    (!b.neighbors[path.at(-1)].includes(v) && v!==path.at(-1) && b.neighbors[b.opposite(path.at(-1))].includes(v)));
  if(reversed)v=b.opposite(v);
  gesture={id:e.pointerId,p,cell:v,wait:false,reversed};
  activeAt=performance.now();
  if(v===path.at(-1)){
    boardView.step('touch',v);
    play('pop',1.17,.3);
  }else if(b.dual&&v===path[0]&&path.length>1)flip();
  else attempt(v);
}
function drag(e) {
  if(!gesture || gesture.id!==e.pointerId || gesture.wait||ending)return;
  const a=gesture.p,c=getPosition(e);
  const distance=Math.hypot(c.x-a.x,c.y-a.y);
  const count=Math.max(1,Math.ceil(distance*11));
  for(let k=1;k<=count && gesture && !gesture.wait;k++){
    const q={x:a.x+(c.x-a.x)*k/count,y:a.y+(c.y-a.y)*k/count};
    let v=getIndex(q);
    if(v>=0 && gesture.reversed)v=b.opposite(v);
    if(v<0 || v===gesture.cell)continue;
    const head=path.at(-1);
    const aligned=head!=null&&b.neighbors[head].includes(v);
    const radius=aligned ? .416 : v===head ? .4 : .28;
    if(Math.abs(q.x%1-.5)>radius||Math.abs(q.y%1-.5)>radius)continue;
    gesture.cell=v;activeAt=performance.now();
    if(v===path.at(-1)){gesture.sliding=false;continue}
    if(gesture.sliding)continue;
    // A rounded corner may skip the middle cell. Connect it only if there
    // is one legal, empty corner and the other way is blocked.
    const h=path.at(-1);
    if(h!=null && !gesture.sliding && !b.dual && !b.twin &&
       Math.abs(h%b.size-v%b.size)===1 && Math.abs(Math.floor(h/b.size)-Math.floor(v/b.size))===1 &&
       !path.includes(v) && Math.abs(q.x%1-.5)<.29 && Math.abs(q.y%1-.5)<.29){
      const via=b.neighbors[h].filter(k=>b.neighbors[k].includes(v)&&!path.includes(k));
      if(via.length===1 && via[0]!==b.shrimp){
        const first=Kitchen.move(b,path,via[0]);
        if(first?.kind==='step'&&!first.slide&&Kitchen.move(b,first.path,v)?.path)attempt(via[0],true);
      }
    }
    attempt(v,true);
  }
  if(gesture)gesture.p=c;
}
function release(e){
  if(!gesture||gesture.id!==e.pointerId)return;
  if(e.type==='pointerup')drag(e);
  gesture=null;
  if(!ending)remember();
}
$('board').addEventListener('pointerdown',down);
$('board').addEventListener('pointermove',drag);
for(const name of ['pointerup','pointercancel','lostpointercapture'])$('board').addEventListener(name,release);
function keyboard(e) {
  if(page.open || e.altKey||e.metaKey||e.ctrlKey || ending)return;
  const keys={ArrowUp:-b.size,ArrowDown:b.size,ArrowLeft:-1,ArrowRight:1,w:-b.size,s:b.size,a:-1,d:1};
  const key=e.key.length===1?e.key.toLowerCase():e.key;
  if(key in keys){
    e.preventDefault();audioUnlock();
    if(!path.length)return;
    attempt(path.at(-1)+keys[key]);if(!ending)remember();
  }else if(key==='z'||key==='Backspace'){e.preventDefault();undo()}
  else if(key==='r')reset();
  else if(key==='h')suggest();
  else if(key==='x')flip();
  else if(key==='Escape')timed()?pauseRush():showLevels();
}
window.addEventListener('keydown',keyboard);
window.addEventListener('resize',layout);
window.addEventListener('pagehide',remember);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(timed()&&!page.open)pauseRush();Object.values(sounds).forEach(s=>s.pause());gesture=null;remember()}
  else if(userStarted)audioUnlock();
});
document.addEventListener('click',e=>{
  if(e.target.closest('button') && !e.target.closest('#music')){
    audioUnlock();play('pop',1.05,.53);
  }
},true);
$('music').onclick=()=>{
  save.audio=!save.audio;updateMusic();
  if(!save.audio)Object.values(sounds).forEach(s=>s.pause());
  else {audioUnlock();play('pop',1.42)}
  persist();
};
$('reset').onclick=reset;
$('undo').onclick=undo;
$('swap').onclick=flip;
$('hint').onclick=suggest;
$('levels').onclick=()=>{if(timed())pauseRush();else if(!ending){if(touring())marketMenu();else showLevels()}};
$('rushEntry').onclick=()=>{if(!ending)introRush()};
$('skins').onclick=()=>{if(!ending)showCats()};
$('instruction').onclick=$('starMeter').onclick=()=>{if(timed())pauseRush();else if(!ending)showGuide()};

