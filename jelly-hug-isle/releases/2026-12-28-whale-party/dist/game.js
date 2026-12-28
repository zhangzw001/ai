(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const chapters=['初见浅滩','三重果园','脆饼码头','苏打冰湾','蜜桃沙洲','椰林迷阵','薄荷冰川','彩虹果山'];
  const directionNames=['上','右','下','左'];
  const key='jellyHug.isle.v1';
  const defaults={level:0, best:{}, daily:{}, high:0, gear:0, sound:true, music:true, vibrate:true, runs:{}, rankEnabled:false, dressUntil:0,
    nightLevel:0, nightBest:{}, scenic:false, preview:true,partyIndex:0,partyStars:{},partyUndo:[],surfBest:{}};
  let record={...defaults}, temporary=false;
  try {
    const data=JSON.parse(localStorage.getItem(key));
    if(data&&data.best&&data.daily&&data.runs)record={...defaults,...data};
  } catch {temporary=true}
  const firstOpen=()=>{
    const first=Islands.story.findIndex((_,i)=>!record.best[i]);
    return first===-1?Islands.story.length-1:first;
  };
  if(!Number.isInteger(record.level)||record.level<0||record.level>firstOpen())record.level=firstOpen();
  function save(){
    try {localStorage.setItem(key,JSON.stringify(record))}catch{temporary=true}
  }
  let toastTimer;
  function toast(message,ms=1450){
    clearTimeout(toastTimer);
    $('toast').textContent=message;
    $('toast').classList.add('show');
    toastTimer=setTimeout(()=>$('toast').classList.remove('show'),ms);
  }
  function starCount(moves,par){return moves<=par?3:moves<=par+Math.max(2,Math.floor(par/3))?2:1}
  function levelStars(i){return record.best[i]?starCount(record.best[i],Islands.story[i][1]):0}
  function sumStars(){return Islands.story.reduce((sum,_,i)=>sum+levelStars(i),0)}
  const nightNames=['流星码头','月牙礁','雪糖湾','银河灯塔'];
  const gradeNames=['','一星','二星','三星'];
  // Existing night saves record only the fewest moves after collecting every starfish.
  const nightStars=i=>Starlight.grade(record.nightBest[i],StarIslands[i][2]);
  const nightTotal=()=>StarIslands.reduce((total,_,i)=>total+nightStars(i),0);
  const nightMax=StarIslands.length*3;
  function seaCount(){
    return StarIslands.reduce((n,level,i)=>n+(nightStars(i)?level[1].length:0),0);
  }
  const allSeaStars=StarIslands.reduce((n,entry)=>n+entry[1].length,0);
  function nightOpen(){
    const first=StarIslands.findIndex((_,i)=>!nightStars(i));
    return first===-1?StarIslands.length-1:first;
  }
  if(!Number.isInteger(record.nightLevel)||record.nightLevel<0||record.nightLevel>nightOpen())record.nightLevel=nightOpen();
  const trialActive=()=>Number.isFinite(record.dressUntil)&&record.dressUntil>Date.now();
  const costumeAvailable=i=>i<Paint.prices.length?Paint.prices[i]<=sumStars()||trialActive():Paint.partyPrices[i-Paint.prices.length]<=party.sum();
  function expireCostume(){
    if(!Number.isInteger(record.gear)||record.gear<0||record.gear>=Paint.names.length||!costumeAvailable(record.gear)){
      record.gear=0;save();return true;
    }
    return false;
  }
  function stars(count){return [1,2,3].map(n=>'<i class="star'+(count>=n?'':' empty')+'"></i>').join('')}
  function dateInfo(){
    const d=new Date();
    const stamp=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
    return {stamp, label:(d.getMonth()+1)+' 月 '+d.getDate()+' 日'};
  }
  function dailyBoard(stamp){
    const [base,par]=Islands.daily[stamp%Islands.daily.length];
    let b=base;
    const cycle=Math.floor(stamp/Islands.daily.length);
    if(cycle%2)b=Tide.reflect(b);
    for(let i=0;i<cycle%4;i++)b=Tide.rotate(b);
    return [b,par];
  }
  const music=$('music');
  let audio=null,started=false;
  music.volume=.21;
  function syncMusic(){
    if(!started||!record.music||document.hidden){music.pause();return}
    if(music.paused)music.play().catch(()=>{});
  }
  function unlock(){
    started=true;
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(Audio&&!audio)audio=new Audio();
      if(audio?.state==='suspended')audio.resume().catch(()=>{});
    }catch{}
    syncMusic();
  }
  // Responsive bubble sound effects are driven by the number of collisions.
  function bubble(start,end,duration=.1,volume=.08,delay=0){
    if(!record.sound||!audio||audio.state!=='running')return;
    const tone=audio.createOscillator(), amp=audio.createGain(), t=audio.currentTime+delay;
    tone.type='sine';
    tone.frequency.setValueAtTime(start,t);
    tone.frequency.exponentialRampToValueAtTime(end,t+duration*.77);
    amp.gain.setValueAtTime(.0001,t);
    amp.gain.exponentialRampToValueAtTime(volume,t+.009);
    amp.gain.exponentialRampToValueAtTime(.0001,t+duration);
    tone.connect(amp).connect(audio.destination);
    tone.start(t);tone.stop(t+duration+.015);
  }
  function pop(count){
    const f=265+Math.min(count,6)*79;
    bubble(f*.67,f*1.8,.13,.13);
    bubble(f*1.12,f*1.92,.1,.052,.045);
  }
  function vibrate(ms){
    if(record.vibrate&&navigator.vibrate&&navigator.userActivation?.hasBeenActive)navigator.vibrate(ms);
  }
  let mode='story',index=record.level,day=dateInfo();
  let state='',start='',par=0,moves='',history=[],lastCombo=0,bestCombo=0;
  let modal='',busy=false,playing=false,pointer=null;
  const pendingInputs=[];
  let tipTimer=0,comboTimer=0,sceneId=0,prevFocus=null;
  let rush={};
  let match=null;
  let sea=null, mask=0;
  const inNight=()=>mode==='night';
  const safePath=(board,found)=>inNight()?sea.routes.route(board,found):Tide.solve(board,2500);
  const countFound=value=>sea.cells.reduce((n,c,i)=>n+((value>>i)&1),0);
  const seaIcon='<i class="star seaStar" aria-hidden="true"></i>';
  function nightMeter(value){
    const rating=$('rating');
    const count=countFound(value);
    if(!rating.querySelector('.seaStar'))rating.innerHTML=seaIcon+'<span></span>';
    rating.lastElementChild.textContent='海星 '+count+'/'+sea.cells.length;
    rating.classList.toggle('collected',value===sea.routes.full);
    rating.ariaLabel='已接到 '+count+' / '+sea.cells.length+' 颗海星';
  }
  function takeStar(cell,value,[rx,ry]){
    const slot=sea.cells.indexOf(cell);
    nightMeter(value);
    const orb=$('rating').firstElementChild;
    bubble(620+90*slot,1450+90*slot,.18,.055);
    if(!orb||!orb.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const a=$('board').getBoundingClientRect(),b=orb.getBoundingClientRect();
    const x=a.x+rx*a.width-b.x-b.width/2;
    const y=a.y+ry*a.height-b.y-b.height/2;
    const arc=document.createElement('i');
    arc.className='star seaStar flying';
    arc.style.cssText='left:'+b.x+'px;top:'+b.y+'px;width:'+b.width+'px';
    document.body.append(arc);
    const anim=arc.animate([
      {transform:'translate('+x+'px,'+y+'px) rotate(-35deg) scale(1.4)'},
      {transform:'translate('+(x*.6+36)+'px,'+y*.32+'px) rotate(50deg) scale(1.55)',offset:.55},
      {transform:'translate(0,0) rotate(144deg) scale(1)'}
    ],{duration:365,easing:'cubic-bezier(.14,.61,.33,1)'});
    anim.onfinish=()=>{arc.remove();if(orb.isConnected)orb.animate([{scale:1.6},{scale:1}],{duration:200})};
  }
  function refreshScene(){
    Paint.scenery(inNight()||record.scenic,inNight()?sea.cells:[],mask,takeStar);
  }
  function restoreBoard(){
    expireCostume();
    refreshScene();
    Paint.set(state,record.gear);
  }
  const teamNames=['红方','蓝方'];
  const currentTeam=()=> (match.round+match.turn)%2;
  const directionKeys={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,w:0,d:1,s:2,a:3};
  const icon=name=>'<span data-icon="'+name+'"></span>';
  function updateIcon(id,key){
    $(id).dataset.icon=key;
    Paint.icons($(id).parentNode);
  }
  function button(id,label,fn,kind='minor'){
    const b=document.createElement('button');
    b.id=id;b.className=kind;b.innerHTML=label;
    b.addEventListener('click',fn);
    return b;
  }
  function row(...buttons) {
    const box=document.createElement('div');box.className='row';box.append(...buttons);return box;
  }
  function remember(){
    if(mode==='blitz'||mode==='duel')return;
    record.runs[mode]={id:mode==='daily'?day.stamp:index,moves};
    save();
  }
  function tip(message,which='heart',timeout=0){
    clearTimeout(tipTimer);
    if($('tip').textContent!==message)$('tip').textContent=message;
    if($('tipIcon').dataset.icon!==which)updateIcon('tipIcon',which);
    if(timeout)tipTimer=setTimeout(usualTip,timeout);
  }
  function usualTip(){
    if(!state)return;
    if(inNight()){
      const left=sea.cells.length-countFound(mask);
      const remaining=sea.routes.route(state,mask);
      if(moves.length&&remaining){
        const ceiling=Starlight.grade(moves.length+remaining.length,par);
        if(ceiling<3){
          tip((left?'还差 '+left+' 颗海星':'海星已齐')+' · 当前路线最多'+gradeNames[ceiling],'moon');
          return;
        }
      }
      if(index===0&&!moves)tip('左右滑过海星，同色抱抱消除','hand');
      else if(!left)tip('海星接齐啦！消掉剩下的果冻','heart');
      else if(!moves&&index===1)tip('按住拖动看路线，退回原点可取消','hand');
      else if(!moves&&index===12)tip('饼干被撞碎后，路就通啦','idea');
      else if(!moves&&index===24)tip('先消掉任意一色，救出冰冻果冻','idea');
      else if(!moves)tip('收齐海星，'+par+' 步内清场拿三星','moon');
      else tip('还差 '+left+' 颗海星 · 滑过就能接走','moon');
      return;
    }
    if(mode==='duel'){
      tip('红方 '+match.score[0]+' 比 '+match.score[1]+' 蓝方 · '+(match.hinted?'提示已用':'每人本局可提示一次'),'heart');
      return;
    }
    if(mode==='blitz'){
      tip('已过 '+rush.clears+' 关 · 最高 '+Math.max(rush.score,record.high)+' 分','bolt');
      return;
    }
    if(mode==='story'&&index===0){
      if(!moves)tip('滑动棋盘，让同色果冻抱在一起','hand');
      else tip(Number(moves.at(-1))%2?'再上下滑，让剩下的果冻抱抱':'再左右滑，让剩下的果冻抱抱','hand');
    }else if(state.includes('*') && !moves){
      tip('饼干一撞就碎，下次就能滑过去','idea');
    }else if(/[A-F]/.test(state)){
      tip('先消掉任意一色，就能全体解冻','idea');
    }else if(mode==='story'&&index===1&&!moves)tip('中间的果冻消掉后，后面会接着滑','hand');
    else if(mode==='story'&&index===2&&!moves)tip('石头能挡路，也能帮你对齐果冻','idea');
    else if(!moves&&[...new Set(state)].some(c=>Tide.fruit(c)&&state.split(c).length>3))tip('同色要全部抱在一起，才会消掉','heart');
    else if(!moves)tip('用 '+par+' 步清场，就能拿到三星','idea');
    else tip('还剩 '+Tide.colors(state)+' 种果冻 · 三星目标 '+par+' 步','heart');
  }
  function hud(){
    $('game').classList.toggle('hunting',inNight());
    $('rating').classList.remove('collected');
    $('select').removeAttribute('data-side');
    $('hint').disabled=false;
    if(mode==='duel'){
      const player=currentTeam();
      $('level').textContent=teamNames[player];
      $('select').dataset.side=String(player);
      $('select').ariaLabel=$('select').title=teamNames[player]+' · 对战规则';
      updateIcon('levelIcon','heart');
      $('progress').hidden=true;
      $('rating').textContent='第 '+(match.round+1)+' 局';
      $('rating').style.fontSize='clamp(15px,4cqw,21px)';
      $('rating').ariaLabel='第 '+(match.round+1)+' 局';
      $('used').classList.remove('over');
      $('used').textContent=moves.length;
      $('limit').textContent='步';
      $('meter').ariaLabel='已用 '+moves.length+' 步';
      $('hint').disabled=match.hinted;$('undo').disabled=false;
      return;
    }
    const blitz=mode==='blitz';
    $('level').textContent=blitz?'第 '+(rush.clears+1)+' 题':mode==='daily'?'每日一题':inNight()?'星夜 '+(index+1):'第 '+(index+1)+' 关';
    $('select').ariaLabel=$('select').title=blitz?'暂停闪电赛':mode==='daily'?'查看挑战模式':'选择关卡';
    updateIcon('levelIcon',blitz?'pause':mode==='daily'?'calendar':inNight()?'moon':'grid');
    $('progress').hidden=!blitz;
    $('used').classList.toggle('over',!blitz&&moves.length>par);
    const rating=$('rating');
    if(blitz){
      rating.textContent=rush.score+' 分';
      rating.style.fontSize='clamp(14px, 4.2cqw, 20px)';
      rating.ariaLabel='本局 '+rush.score+' 分';
      clockDisplay();
    }else{
      const maxStar=starCount(Math.max(1,moves.length+(Tide.cleared(state)?0:1)),par);
      rating.style.fontSize='';
      if(inNight())nightMeter(busy&&history.length?history.at(-1).mask:mask);
      else {
        rating.innerHTML=stars(maxStar);
        rating.ariaLabel='目标 '+par+' 步，目前最多 '+maxStar+' 星';
      }
      $('used').textContent=moves.length;
      $('limit').textContent='/ '+par+' 步';
      $('meter').ariaLabel='已用 '+moves.length+' 步，三星目标 '+par+' 步';
    }
    $('undo').disabled=!blitz&&!moves;
  }
  function controls(){
    const labels=mode==='duel'?
      [['undo','grid','规则'],['hint','idea','提示'],['restart','close','退出']]:
      mode==='blitz'?
      [['undo','pause','暂停'],['hint','bolt','换题'],['restart','cup','结算']]:
      [['undo','undo','撤回'],['hint','idea','提示'],['restart','restart','重玩']];
    for(const [id,img,name] of labels){
      $(id).innerHTML=icon(img)+name;$(id).ariaLabel=name;
    }
    Paint.icons($('controls'));
  }
  function noteCombo(number) {
    if(number<2)return;
    const label=$('combo');
    label.textContent=number+' 连抱！';
    label.classList.remove('play');void label.offsetWidth;label.classList.add('play');
    clearTimeout(comboTimer);
    comboTimer=setTimeout(()=>{label.classList.remove('play');label.textContent=''},820);
  }
  function showHint(){
    if(busy||modal||mode==='duel'&&match.hinted)return;
    const solution=safePath(state,mask);
    if(!solution){toast('试试撤回，再换个方向');return}
    const dir=Number(solution[0]);
    if(mode==='duel'){match.hinted=true;hud()}
    $('hintPath').style.transform='rotate('+(dir-1)*90+'deg)';
    $('hintPath').hidden=false;
    tip('向'+directionNames[dir]+'滑 · 最少还要 '+solution.length+' 步','idea');
    bubble(420,910,.15);
  }
  function hideHint(){$('hintPath').hidden=true}
  function logMove(next,dir,nextMask){
    history.push({state,bestCombo,mask});
    mask=nextMask;
    bestCombo=Math.max(bestCombo,Tide.colors(state)-Tide.colors(next));
    moves+=dir;
    state=next;
  }
  function initPuzzle(board,goal,resume=''){
    sceneId++;pendingInputs.length=0;pointer=null;busy=false;
    document.querySelectorAll('.flying').forEach(star=>star.remove());
    lastCombo=bestCombo=0;
    clearTimeout(comboTimer);$('combo').classList.remove('play');$('combo').textContent='';
    hideHint();
    start=state=board;par=goal;moves='';history=[];mask=0;
    if(inNight()&&sea?.index!==index){
      const cells=StarIslands[index][1];
      sea={index,cells,routes:Starlight.build(board,cells)};
    }
    if(typeof resume==='string'&&/^[0123]+$/.test(resume)){
      for(const char of resume){
        const steps=[];
        const next=Tide.slide(state,Number(char),steps);
        const found=inNight()?mask|Starlight.crossings(steps,sea.cells):0;
        if(next===state||Tide.cleared(next))break;
        if(inNight()&&!sea.routes.route(next,found))break;
        logMove(next,char,found);
      }
    }
    restoreBoard();
    playing=true;
    hud();usualTip();
  }
  function enter(which='story',num=record.level,restore=true){
    close();
    party.exit();
    mode=which;index=num;controls();
    if(mode==='story')record.level=index;
    if(inNight())record.nightLevel=index;
    record.lastMode=mode;
    if(mode==='daily')day=dateInfo();
    const [board,goal]=inNight()?[StarIslands[index][0],StarIslands[index][2]]:mode==='story'?Islands.story[index]:dailyBoard(day.stamp);
    const run=record.runs[mode];
    const resume=restore&&run&&run.id===(mode==='daily'?day.stamp:index)?run.moves:'';
    initPuzzle(board,goal,resume);remember();
  }
  function undo(){
    if(busy||modal||!history.length)return;
    hideHint();
    const prior=history.pop();
    state=prior.state;bestCombo=prior.bestCombo;mask=prior.mask;moves=moves.slice(0,-1);
    $('combo').classList.remove('play');$('combo').textContent='';
    restoreBoard();hud();usualTip();remember();
    bubble(610,240,.13);vibrate(7);
  }
  function restart(){
    if(busy||modal)return;
    bubble(270,590,.14);
    initPuzzle(start,par);remember();
  }
  function drainInputs(){
    while(!busy&&!modal&&playing&&pendingInputs.length){
      const next=pendingInputs.shift();
      if(typeof next==='function')next();
      else move(next);
    }
  }
  function move(dir){
    if(modal||!playing)return;
    if(busy){
      if(!Tide.cleared(state)&&pendingInputs.length<4)pendingInputs.push(dir);
      return;
    }
    if(mode==='blitz') {
      chargeTime();
      if(rush.ms<=0){endBlitz();return}
    }
    const steps=[];
    const result=Tide.slide(state,dir,steps);
    if(state===result){
      Paint.bump(dir);bubble(145,70,.09,.072);return;
    }
    const found=inNight()?mask|Starlight.crossings(steps,sea.cells):0;
    if(inNight()&&((Tide.cleared(result)&&found!==sea.routes.full)||sea.routes.route(result,found)===undefined)){
      Paint.bump(dir);bubble(360,140,.11,.052);
      tip('这样会漏掉海星，换个方向吧','idea',1750);
      return;
    }
    if(steps.length>1 && steps.at(-1).before===steps.at(-1).after)steps.pop();
    busy=true;hideHint();
    logMove(result,dir,found);lastCombo=0;
    bubble(155,380,.11,.043);
    hud();
    Paint.run(steps,dir,mode==='blitz',step=>{
      const n=step.popped.length;
      if(n){
        const before=lastCombo;
        lastCombo+=n;
        pop(lastCombo);vibrate(Math.min(9+lastCombo*5,30));
        if(n>1)bubble(515,1035,.13,.09,.08);
        if(mode==='blitz'){
          rush.score+=10*n+(before===0?n-1:n)*10;
          rush.combo=Math.max(lastCombo,rush.combo);hud();
        }
        noteCombo(lastCombo);
      }else if(step.broken.length){
        bubble(290,70,.085,.1);bubble(220,95,.06,.08,.04);vibrate(12);
      }else bubble(185,120,.065,.038);
    },()=>{
      if(Tide.cleared(state)){
        pendingInputs.length=0;
        const id=sceneId;
        const wait=mode==='blitz'?112:lastCombo>1?460:270;
        setTimeout(()=>{
          if(id!==sceneId)return;
          busy=false;
          if(mode==='blitz'){
            rush.score+=30;rush.clears++;
            nextBlitz();
          }else if(mode==='duel')finishTurn();
          else if(inNight())finishNight();
          else finish();
        },wait);
      }else{
        busy=false;
        if(mode==='blitz')rush.last=performance.now();
        else remember();
        usualTip();
        drainInputs();
      }
    });
  }
  function clockDisplay(){
    $('used').textContent=Math.ceil(rush.ms/1000);
    $('limit').textContent='秒';
    $('used').classList.toggle('over',rush.ms<=10000);
    const bar=$('progress').firstElementChild;
    bar.style.transform='scaleX('+Math.max(0,rush.ms/60000)+')';
    bar.style.backgroundColor=rush.ms<=10000?'#ff746e':'#ffef55';
  }
  function chargeTime(){
    const now=performance.now();
    if(playing&&!modal&&!busy&&!document.hidden)rush.ms=Math.max(0,rush.ms-(now-rush.last));
    rush.last=now;
  }
  setInterval(()=>{
    if(mode!=='blitz'||!playing||modal||busy)return;
    chargeTime();
    clockDisplay();
    if(rush.ms<=0)endBlitz();
  },75);
  function nextBlitz(){
    if(!rush.deck.length){
      rush.deck=Islands.blitz.slice();
      for(let i=rush.deck.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [rush.deck[i],rush.deck[j]]=[rush.deck[j],rush.deck[i]];
      }
    }
    initPuzzle(...rush.deck.pop());
    rush.last=performance.now();
    if(document.hidden)pause();
  }
  function launchBlitz(){
    close();
    party.exit();
    mode='blitz';
    rush={score:0,ms:60000,clears:0,combo:0,deck:[],last:0};
    controls();nextBlitz();
  }
  function skipBlitz(){
    if(modal||busy)return;
    chargeTime();
    rush.ms=Math.max(0,rush.ms-3000);
    if(!rush.ms)endBlitz();
    else {nextBlitz();tip('换题扣 3 秒','bolt',1100)}
  }
  function endBlitz(early=false){
    if(!playing)return;
    playing=false;busy=false;
    const best=rush.score>record.high;
    if(best){record.high=rush.score;save();syncRank()}
    const box=dialog('blitzEnd',best?'新纪录！':early?'本局成绩':'时间到啦');
    box.innerHTML='<canvas class="resultArt"></canvas><div class="bigScore">'+rush.score+' 分</div><p class="subtle results">通过 '+rush.clears+' 关 · 最多 '+rush.combo+' 连抱 · 最高 '+record.high+' 分</p>';
    Paint.winners(box.querySelector('canvas'),4,2);
    box.append(row(button('back','回到闯关',()=>enter()),button('again','再来一局',launchBlitz,'solid gold')));
    box.append(button('rankResult',JellyPlatform.rankReady('blitz')?'好友排行榜':'我的战绩',()=>rankPage('blitz',()=>enter()),'minor wide'));
    addCostumeGift(box);
    if(best)Paint.burst();
  }
  function pause(){
    if(mode!=='blitz'||!playing||modal||busy)return;
    chargeTime();
    if(!rush.ms){endBlitz();return}
    const box=dialog('pause','闪电赛暂停');
    box.innerHTML='<div class="bigScore">'+rush.score+' 分</div><p class="subtle results">剩余 '+Math.ceil(rush.ms/1000)+' 秒 · 已过 '+rush.clears+' 关</p>';
    box.append(row(button('endNow','提前结算',()=>endBlitz(true)),button('goOn','继续挑战',close,'solid gold')));
  }
  function duelIntro(inGame=false){
    const box=dialog('duelIntro','双人对战',inGame?close:challenges);
    box.innerHTML='<canvas class="resultArt"></canvas><div class="winText">一部手机，轮流解题</div><p class="subtle results">每局双方挑战同一道题，后手看到旋转或镜像后的棋盘。每人每局可提示一次。<br>步数少的一方得 1 分，步数相同双方均不得分。三局后总分高的一方获胜。</p>';
    Paint.winners(box.querySelector('canvas'),0,2);
    box.append(button('beginMatch',inGame?'继续对战':'红方先手 · 开始',inGame?close:startMatch,'solid gold wide'));
  }
  function startMatch(){
    party.exit();
    const pick=pool=>pool[Math.floor(Math.random()*pool.length)];
    const rounds=[
      pick(Islands.blitz.filter(([,p])=>p===2)),
      pick(Islands.blitz.filter(([,p])=>p===3)),
      pick(Islands.daily.filter(([b,p])=>p>=4&&p<=6&&b.length===25&&!/[*A-F]/.test(b)))
    ];
    const challenges=rounds.map(([original,goal])=>{
      const turns=[Tide.reflect(original),Tide.rotate(original),Tide.rotate(Tide.rotate(original))];
      const other=pick(turns.filter(b=>b!==original))||original;
      return {boards:[original,other],goal,steps:[0,0]};
    });
    match={round:0,turn:0,score:[0,0],challenges,hinted:false};
    beginTurn();
  }
  function beginTurn(){
    close();mode='duel';controls();
    match.hinted=false;
    const {boards,goal}=match.challenges[match.round];
    initPuzzle(boards[match.turn],goal);
  }
  function finishTurn(){
    playing=false;match.hinted=false;
    const round=match.challenges[match.round];
    round.steps[currentTeam()]=moves.length;
    if(match.turn===0){
      match.turn=1;
      const player=currentTeam(),team=teamNames[player];
      const box=dialog('handover','轮到'+team+'啦');
      box.innerHTML='<canvas class="teamPic"></canvas><div class="winText">把手机交给'+team+'</div><p class="subtle results">第 '+(match.round+1)+' 局 · 两人完成后公布步数</p>';
      Paint.sample(box.querySelector('canvas'),player?'c':'a');
      box.append(button('handover','我准备好了',beginTurn,'solid gold wide'));
      return;
    }
    const [red,blue]=round.steps;
    if(red!==blue)match.score[red<blue?0:1]++;
    const final=match.round===match.challenges.length-1;
    const [a,b]=final?match.score:round.steps;
    const winner=final?(a>b?0:1):(a<b?0:1);
    const title=(final?'三局结束 · ':'本局')+(a===b?'平手':teamNames[winner]+'胜');
    const box=dialog('duelResult',title);
    const scores=match.challenges.slice(0,match.round+1).map(({steps:[r,b],goal},i)=>
      '<div><b class="'+(r<b?'red':'')+'">'+r+' 步</b><small>第 '+(i+1)+' 局 · 最少 '+goal+' 步</small><b class="'+(b<r?'blue':'')+'">'+b+' 步</b></div>'
    ).join('');
    box.innerHTML='<canvas class="resultArt"></canvas><div class="scoreLine"><b class="red">红方 '+match.score[0]+'</b> 比 <b class="blue">'+match.score[1]+' 蓝方</b></div><div class="scoreSheet">'+scores+'</div>';
    Paint.winners(box.querySelector('canvas'),0,2);
    if(final){
      box.append(row(button('back','回到闯关',()=>enter()),button('newMatch','再比一次',startMatch,'solid gold')));
    }else{
      box.append(button('newRound',teamNames[(match.round+1)%2]+'先手 · 下一局',()=>{
        match.turn=0;match.round++;beginTurn();
      },'solid gold wide'));
      box.append(button('leave','结束对战',()=>enter(),'linkButton'));
    }
    Paint.burst();pop(3);
  }
  function leaveMatch(){
    const box=dialog('leaveMatch','结束这场对战？');
    box.innerHTML='<p class="subtle results">红方 '+match.score[0]+' 比 '+match.score[1]+' 蓝方 · 退出后本场比分会清空</p>';
    box.append(row(button('back','结束对战',()=>enter()),button('stay','继续对战',close,'solid gold')));
  }
  function rewindChoice(){
    const savedMoves=moves;
    let cut=0;
    // Reuse the player's own optimal prefix and resume before the detour.
    for(let i=1;i<history.length&&i<=par;i++){
      const position=history[i];
      const best=safePath(position.state,position.mask);
      if(!best||i+best.length>par)break;
      cut=i;
    }
    close();
    if(inNight())record.nightLevel=index;
    if(mode==='story')record.level=index;
    initPuzzle(start,par,savedMoves.slice(0,cut));
    remember();
    showHint();
  }
  function nightMap(page=Math.floor(index/12)){
    const box=dialog('nightMap','星夜寻宝');
    const unlocked=nightOpen(),startAt=page*12;
    box.className='nightMap';
    box.innerHTML='<div class="chapter"><button class="navbtn" id="prev" aria-label="上一片海">'+icon('prev')+'</button><b>'+nightNames[page]+'<small>'+(page+1)+' / 4</small></b><button class="navbtn" id="forward" aria-label="下一片海">'+icon('next')+'</button></div><div class="levels nightGrid"></div><div class="nightTotals"><span>星级 '+nightTotal()+' / '+nightMax+'</span><span>海星 '+seaCount()+' / '+allSeaStars+'</span></div><p class="subtle">收齐海星并在目标步数内清场，拿三星</p>';
    $('prev').disabled=page===0;$('forward').disabled=page===3;
    $('prev').onclick=()=>nightMap(page-1);$('forward').onclick=()=>nightMap(page+1);
    for(let j=startAt;j<startAt+12;j++){
      const best=record.nightBest[j],locked=j>unlocked,earned=nightStars(j),target=StarIslands[j][2];
      const tag=locked?icon('lock'):earned?'<span class="stars">'+stars(earned)+'</span><small>'+best+' 步</small>':'<small>'+(j===index?'当前':'出发')+'</small>';
      const b=button('shore'+j,(j+1)+tag,()=>enter('night',j),'level-card'+(earned?' cleared':'')+(earned===3?' current':'')+(j===index?' here':''));
      b.ariaLabel='星夜第 '+(j+1)+' 关，'+(locked?'待解锁':(earned?earned+' 星，最佳 '+best+' 步':'可挑战')+'，三星目标 '+target+' 步');
      b.disabled=locked;
      box.querySelector('.levels').append(b);
    }
    box.append(button('daytime','返回海岛闯关',()=>enter(),'minor wide'));
    Paint.icons(box);
  }
  function finishNight(){
    const won=Starlight.score(state,mask,sea.routes.full,moves.length,par);
    if(!won){
      undo();
      tip('先收齐海星，再消掉所有果冻','moon',1900);
      return;
    }
    playing=false;
    const perfect=won===3;
    const previous=record.nightBest[index];
    const firstUnlock=seaCount()===0;
    record.nightBest[index]=Math.min(previous||Infinity,moves.length);
    delete record.runs.night;
    record.nightLevel=Math.min(nightOpen(),index+1);
    save();tip('全部海星都回家啦！','moon');
    const last=index===StarIslands.length-1;
    const title=last?'点亮整片星海！':index%12===11?nightNames[Math.floor(index/12)]+'完成！':gradeNames[won]+'通关！';
    const box=dialog('win',title);
    const recap=perfect?'达成三星目标':'再少用 '+(moves.length-par)+' 步拿三星';
    box.className='nightWin';
    box.innerHTML='<div class="win stars" role="img" aria-label="本次获得 '+won+' 星">'+stars(won)+'</div><canvas class="resultArt"></canvas><div class="winText">星夜 '+(index+1)+' · '+moves.length+' 步 · '+gradeNames[won]+'</div><div class="nightTotals"><span>'+seaIcon+'海星 '+countFound(mask)+' / '+sea.cells.length+'</span><span>三星目标 '+par+' 步</span></div><p class="subtle">'+recap+' · 最佳 '+record.nightBest[index]+' 步</p>';
    const art=[...new Set(start.toLowerCase().match(/[a-f]/g))].map(c=>c.charCodeAt(0)-97);
    Paint.winners(box.querySelector('canvas'),art[0],art[1]);
    if(firstUnlock)box.append(button('unlock','解锁极光夜景 · 闯关也用夜景',e=>{
      record.scenic=true;save();e.currentTarget.textContent='已启用 · 可在设置里切换';
    },'reward'));
    const actions=row(
      button('retry',perfect?'再玩一次':'回到岔路',perfect?()=>enter('night',index,false):rewindChoice),
      button('next',last?'回到闯关':'下一关',()=>last?enter():enter('night',index+1),'solid gold')
    );
    actions.style.marginTop='20px';
    box.append(actions,row(button('nightSelect','星夜选关',()=>nightMap(),'linkButton'),button('backDay','海岛闯关',()=>enter(),'linkButton')));
    Paint.burst();pop(won);
  }
  function finish(){
    playing=false;
    const won=starCount(moves.length,par);
    const sum=sumStars();
    const scores=mode==='story'?record.best:record.daily;
    const id=mode==='story'?index:day.stamp;
    const prior=scores[id];
    scores[id]=Math.min(prior||Infinity,moves.length);
    delete record.runs[mode];
    if(mode==='story')record.level=Math.min(firstOpen(),index+1);
    tip('同色全部团圆！','heart');
    save();
    if(mode==='story')syncRank();
    let prize=Paint.prices.findIndex(cost=>cost>sum&&cost<=sumStars());
    const daily=mode==='daily',last=index===Islands.story.length-1;
    const title=daily?'今日挑战完成':last?'全岛大团圆！':won===3?'完美抱抱！':bestCombo>=3?'连抱高手！':'团圆啦！';
    const box=dialog('win',title);
    const art=Array.from(new Set(start.toLowerCase().match(/[a-f]/g))).map(c=>c.charCodeAt(0)-97);
    box.innerHTML='<div class="stars win" aria-label="'+won+' 星">'+stars(won)+'</div><canvas class="resultArt"></canvas><div class="winText">'+(daily?day.label:'第 '+(index+1)+' 关')+' · '+moves.length+' 步过关</div><p class="subtle">'+(won===3?'已达最少步数':'最少 '+par+' 步')+' · '+(prior&&prior<=moves.length?'最佳 '+prior+' 步':bestCombo>=2?'最多 '+bestCombo+' 连抱':'同色全部团圆')+'</p>';
    Paint.winners(box.querySelector('canvas'),art[0],art[1]);
    if(prize>0)box.append(button('equip','获得「'+Paint.names[prize]+'」 · 立即戴上',e=>{
      record.gear=prize;save();e.currentTarget.textContent='已戴上「'+Paint.names[prize]+'」';
      Paint.winners(box.querySelector('canvas'),art[0],art[1]);
      pop(2);
    },'reward'));
    const actions=row(button('retry',won===3?'再玩一次':'回到岔路',won===3?()=>enter(mode,index,false):rewindChoice),button('next',daily?'回到闯关':last?'挑战模式':'下一关',()=>{
      if(daily)enter();
      else if(last)challenges();
      else enter('story',index+1);
    },'solid gold'));
    actions.style.marginTop='20px';box.append(actions);
    if(daily)box.append(button('copy','复制今日成绩',copyDaily,'linkButton'));
    if(!daily&&JellyPlatform.rankReady('stars'))box.append(button('rankResult','好友排行榜',()=>rankPage('stars',()=>enter('story',record.level)),'minor wide'));
    if(!daily&&!JellyPlatform.rankReady('stars'))box.append(button('nightResult',icon('moon')+'星夜寻宝 · 第 '+(record.nightLevel+1)+' 关',()=>enter('night',record.nightLevel),'minor wide'));
    Paint.icons(box);
    addCostumeGift(box);
    if(!daily)box.append(button('openMap','选择关卡',()=>map(Math.floor(index/12)),'linkButton'));
    Paint.burst();
    bubble(345,920,.22,.07);bubble(540,1190,.25,.06,.135);
  }
  async function copyDaily(){
    const line='《果冻抱抱岛》'+day.label+' · 每日一题\n'+moves.length+' 步过关 '+ '⭐'.repeat(starCount(moves.length,par))+' · 最高 '+bestCombo+' 连抱\n你能用 '+par+' 步完成吗？';
    try{await navigator.clipboard.writeText(line);toast('成绩已复制')}
    catch{
      const input=document.createElement('textarea');
      input.setAttribute('aria-label','今日成绩');input.readOnly=true;input.value=line;
      input.style.cssText='width:100%;font:inherit;font-size:14px;height:86px;border:2px solid #97d7eb;border-radius:12px;padding:6px;user-select:text;';
      $('copy').replaceWith(input);input.focus();input.select();
      try{if(document.execCommand('copy'))toast('成绩已复制')}catch{}
    }
  }

  let backAction=null;
  function close(){
    const wasOpen=!!modal;
    $('shade').hidden=true;
    modal='';backAction=null;pointer=null;
    $('game').inert=false;
    if(mode==='blitz')rush.last=performance.now();
    if(wasOpen&&prevFocus?.isConnected)prevFocus.focus({preventScroll:true});
    prevFocus=null;
    if(wasOpen&&party.active())party.onBack();
  }
  function dismiss(){
    if(!modal)return;
    if(backAction){backAction();return}
    if(['win','blitzEnd','handover','duelResult'].includes(modal))return;
    if(!playing){
      if(inNight())enter('night',record.nightLevel);
      else enter();
      return;
    }
    close();
  }
  function dialog(type,title,onBack=null){
    if(!modal)prevFocus=document.activeElement;
    if(party.active())party.cancel();
    cancelDrag();
    modal=type;backAction=onBack;pendingInputs.length=0;
    $('game').inert=true;
    $('shade').hidden=false;
    const shell=$('panel'),heading=document.createElement('h2');
    heading.id='heading';heading.textContent=title;
    shell.replaceChildren(heading);
    if(!['win','blitzEnd','handover','duelResult'].includes(type)){
      const dismissBtn=button('close',icon('close'),dismiss,'close');
      dismissBtn.ariaLabel='关闭';
      shell.append(dismissBtn);Paint.icons(shell);
    }
    const contents=document.createElement('div');shell.append(contents);
    shell.scrollTop=0;
    shell.focus({preventScroll:true});
    return contents;
  }
  function map(page=Math.floor(index/12)){
    const box=dialog('map','海岛地图');
    const startAt=page*12;
    const points=Array.from({length:12},(_,j)=>levelStars(startAt+j)).reduce((a,b)=>a+b,0);
    box.innerHTML='<div class="chapter"><button class="navbtn" id="prev" aria-label="上一座岛">'+icon('prev')+'</button><b>'+chapters[page]+'<small>'+points+' / 36 星</small></b><button class="navbtn" id="forward" aria-label="下一座岛">'+icon('next')+'</button></div><div class="levels"></div>';
    $('prev').disabled=page===0;$('forward').disabled=page===chapters.length-1;
    $('prev').onclick=()=>map(page-1);$('forward').onclick=()=>map(page+1);
    const grid=box.querySelector('.levels');
    for(let j=startAt;j<startAt+12;j++){
      const disabled=j>firstOpen();
      const tag=disabled?icon('lock'):'<span class="stars">'+stars(levelStars(j))+'</span>';
      const b=button('level'+(j+1),(j+1)+tag,()=>enter('story',j),'level-card'+(index===j?' current':''));
      b.ariaLabel='第 '+(j+1)+' 关，'+(disabled?'待解锁':levelStars(j)+' 星');
      b.disabled=disabled;grid.append(b);
    }
    const label=button('totalStars','<i class="star"></i>'+sumStars()+' 星 · 果冻衣柜',()=>wardrobe(()=>map(page)),'minor wide');
    label.querySelector('i').style.width='27px';
    box.append(label);Paint.icons(box);
  }
  let rankSyncing=false,rankQueued=false;
  function rankScores(){return {stars:sumStars(),blitz:record.high}}
  async function syncRank(explicit=false){
    if(!record.rankEnabled||!Object.keys(rankScores()).some(JellyPlatform.rankReady))return;
    if(rankSyncing){rankQueued=true;return}
    rankSyncing=true;
    try{await JellyPlatform.submit(rankScores());if(explicit)toast('个人最高成绩已同步')}
    catch(e){if(explicit)toast('成绩暂未同步，请稍后重试')}
    finally{rankSyncing=false;if(rankQueued){rankQueued=false;syncRank()}}
  }
  function rankPage(kind='stars',back=challenges){
    const ready=JellyPlatform.rankReady(kind);
    const box=dialog('rank',ready?'好友排行榜':'我的战绩',back);
    box.className='rank-page';
    const summary=document.createElement('div');
    summary.className='rank-summary';
    summary.innerHTML='<div><small>海岛总星数</small><b>'+sumStars()+' / 288 星</b></div><div><small>闪电赛最高</small><b>'+record.high+' 分</b></div>';
    box.append(summary);
    if(!ready){
      const past=Object.keys(record.daily).length;
      const data=document.createElement('div');
      data.className='scoreSheet';
      data.innerHTML='<div>完美闯关 <b>'+Islands.story.filter((_,i)=>levelStars(i)===3).length+' / 96</b></div><div>星夜星级 <b>'+nightTotal()+' / '+nightMax+'</b></div><div>星夜海星 <b>'+seaCount()+' / '+allSeaStars+'</b></div><div>每日挑战 <b>'+past+' 天</b></div>';
      data.insertAdjacentHTML('afterbegin','<div>鲸鱼派对 <b>'+party.sum()+' / 72 星</b></div><div>今日浪潮赛 <b>'+party.dailyScore()+' 分</b></div>');
      box.append(data,button('return','返回',back,'minor wide'));
      return;
    }
    const tabs=row(button('starsRank','闯关星数榜',()=>rankPage('stars',back),kind==='stars'?'solid gold':'minor'),button('blitzRank','闪电赛得分榜',()=>rankPage('blitz',back),kind==='blitz'?'solid gold':'minor'));
    box.append(tabs);
    const info=document.createElement('p');info.className='subtle results';
    info.textContent='TapTap 授权后可查看排行榜，并在刷新纪录时自动同步成绩。自动同步可随时关闭。';
    box.append(info);
    const open=async (collection)=>{
      if(!JellyPlatform.rankReady(kind)){toast('请在 TapTap 游戏内打开已配置的榜单');return}
      const buttons=box.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);
      try{
        await JellyPlatform.authorize(collection);
        await JellyPlatform.submit(rankScores());
        record.rankEnabled=true;save();
        await JellyPlatform.open(kind,collection);
      }catch(e){
        const code=Number(e?.code);
        toast([6,103,104,112,1025].includes(code)?'需要同意 TapTap 好友权限，不影响单人闯关':'榜单暂不可用，请稍后重试');
      }finally{buttons.forEach(b=>b.disabled=false);if(box.isConnected&&modal==='rank'&&record.rankEnabled&&!$('stopRank'))rankPage(kind,back)}
    };
    box.append(button('friendsRank','同步成绩并查看好友榜',()=>open('friends'),'solid gold wide'));
    box.append(button('publicRank','同步成绩并查看全服榜',()=>open('public'),'minor wide'));
    if(record.rankEnabled)box.append(button('stopRank','关闭自动同步',()=>{record.rankEnabled=false;save();rankPage(kind,back);toast('已关闭后续成绩同步')},'linkButton'));
  }
  let giftBusy=false;
  function addCostumeGift(box,reopen){
    if(!JellyPlatform.adReady()||trialActive()||sumStars()>=Paint.prices.at(-1))return;
    const gift=button('costumeGift','广告 · 免费体验海岛装扮 24 小时',async ()=>{
      if(giftBusy||trialActive())return;
      giftBusy=true;gift.disabled=true;gift.textContent='正在加载广告…';
      try{
        const result=await JellyPlatform.ad();
        if(result==='completed'&&!trialActive()){
          record.dressUntil=Date.now()+24*3600*1000;save();
          toast('海岛装扮已解锁体验 24 小时',2400);
          if(reopen&&box.isConnected)reopen();
          else if(gift.isConnected){gift.textContent='海岛装扮已可体验 · 前往衣柜';gift.disabled=false;gift.replaceWith(button('trialCloset','海岛装扮已可体验 · 前往衣柜',()=>wardrobe(()=>enter()),'minor wide'))}
        }else if(result!=='completed'){toast(result==='cancelled'?'未完整观看，奖励未领取':'广告暂不可用，可继续游戏');gift.textContent='广告 · 免费体验海岛装扮 24 小时';gift.disabled=false}
      }finally{giftBusy=false}
    },'reward wide');
    box.append(gift);
  }
  function challenges(back){
    const box=dialog('challenges','挑战模式',typeof back==='function'?back:party.returnToResult());
    const {stamp,label}=dateInfo();
    const modes=[
      ['party','whale','鲸鱼派对','第 '+(record.partyIndex+1)+' / 24 关 · '+party.sum()+' 星',()=>party.enter()],
      ['surf','waves','每日浪潮赛','12 步 · 最高 '+party.dailyScore()+' 分',()=>party.enter(-1)],
      ['story','grid','海岛闯关','第 '+(record.level+1)+' 关 · 共 96 关',()=>enter()],
      ['night','moon','星夜寻宝','第 '+(record.nightLevel+1)+' / 48 关 · '+nightTotal()+' 星',()=>enter('night',record.nightLevel)],
      ['daily','calendar','每日一题',record.daily[stamp]?'最佳 '+record.daily[stamp]+' 步':label+' · 待解',()=>enter('daily')],
      ['blitz','bolt','60 秒闪电赛','最高 '+record.high+' 分',briefBlitz],
      ['duel','heart','双人对战','同屏轮流 · 三局比步数',()=>duelIntro()],
      JellyPlatform.rankReady('stars')?['rank','cup','好友排行榜','闯关星数 · 闪电赛',()=>rankPage()]:['rank','cup','我的战绩','查看最佳表现',()=>rankPage()]
    ];
    box.className='options gameModes';
    for(const [id,art,title,subtitle,fn] of modes){
      box.append(button('choose'+id,(art==='whale'?party.whaleIcon:icon(art))+'<div><b>'+title+'</b><small>'+subtitle+'</small></div>',fn,'entry'+((party.active()?record.lastMode:mode)===id?' active':'')));
    }
    Paint.icons(box);
  }
  function briefBlitz(){
    const box=dialog('brief','60 秒闪电赛',challenges);
    box.innerHTML='<canvas class="resultArt"></canvas><div class="winText">比比谁抱得多！</div><p class="subtle results">每消掉一色得 10 分，连抱每多一色再加 10 分。清场另加 30 分，换题扣 3 秒。<br>果冻滑动时暂停计时。</p>';
    Paint.winners(box.querySelector('canvas'),1,5);
    box.append(button('launch','开始挑战',launchBlitz,'solid gold wide'));
  }
  function wardrobe(back=settings){
    const box=dialog('closet','果冻衣柜',back);
    const total=sumStars();
    box.innerHTML='<div class="stats"><span><i class="star"></i>海岛 '+total+' / 288</span><span>派对 '+party.sum()+' / 72</span></div><div class="costumes"></div>';
    const grid=box.querySelector('.costumes');
    const ids=Paint.names.map((_,i)=>i);
    if(party.active())ids.unshift(...ids.splice(Paint.prices.length));
    ids.forEach(i=>{
      const special=i>=Paint.prices.length,name=Paint.names[i];
      const cost=special?Paint.partyPrices[i-Paint.prices.length]:Paint.prices[i],locked=!costumeAvailable(i),trial=!special&&cost>total&&trialActive();
      const need=special?'派对 '+cost+' 星':cost+' 星解锁';
      const b=button('wear'+i,'<canvas></canvas>'+name+'<small>'+(locked?need:i===record.gear?'已穿戴':trial?'限时体验':'试穿')+'</small>',()=>{
        record.gear=i;save();pop(2);
        if(party.active())party.refresh();else Paint.set(state,i);
        wardrobe(back);
      },'costume'+(record.gear===i?' picked':''));
      b.disabled=locked;b.ariaPressed=i===record.gear;grid.append(b);
      Paint.sample(b.querySelector('canvas'),'abcdefabcafc'[i],i);
    });
    if(trialActive()){const p=document.createElement('p');p.className='subtle results';p.textContent='海岛装扮体验至 '+new Date(record.dressUntil).toLocaleString('zh-CN')+'，永久解锁仍按星数。';box.append(p)}
    addCostumeGift(box,()=>wardrobe(back));
    box.append(button('done','回到棋盘',()=>playing?close():enter(),'solid gold wide'));
  }
  function settings(){
    const box=dialog('settings','设置');
    box.innerHTML='<div class="options"></div>';
    const options=[['sound','speaker','音效'],['music','music','背景音乐'],['preview','hand','拖动预览']];
    if(seaCount()>0)options.push(['scenic','moon','其他模式使用夜景']);
    if(navigator.vibrate)options.push(['vibrate','phone','振动反馈']);
    for(const [id,img,name] of options){
      const b=button('toggle'+id,icon(img)+name+'<i></i>',()=>{
        record[id]=!record[id];
        b.setAttribute('aria-pressed',String(record[id]));save();
        if(id==='music')syncMusic();
        if(id==='scenic')refreshScene();
        if(id==='sound')pop(1);
        if(id==='vibrate')vibrate(25);
      },'setting');
      b.setAttribute('aria-pressed',String(record[id]));
      box.querySelector('.options').append(b);
    }
    box.append(row(button('help','玩法说明',help),button('dress','果冻衣柜',()=>wardrobe(settings),'solid gold')));
    if(temporary)box.insertAdjacentHTML('beforeend','<p class="subtle" style="margin-top:16px">当前浏览器仅在本次打开期间保留进度</p>');
    Paint.icons(box);
  }
  function help(){
    const box=dialog('help','怎么玩',settings);
    const rules=[
      ['hand','上下左右滑动或按方向键。闯关时按住能预览路线，松手出发，滑回起点取消。'],
      ['moon','星夜寻宝要滑过全部海星并清场才能过关。目标步数内得三星，超 1～2 步得二星，超 3 步及以上得一星。'],
      ['a','同色相碰会合并。这个颜色全部抱在一起就会消掉，后面的果冻接着滑。'],
      ['#','石头能挡住果冻，用它来对齐位置。'],
      ['*','饼干被撞后碎掉，下一次滑动就能通过。'],
      ['C','消掉任意一种颜色，就能把冰全部融化。'],
      ['idea','按目标步数通关得三星。超步后选「回到岔路」，直接从走弯路前的那一步重试。']
    ];
    box.innerHTML='<div class="rules"></div>';
    for(const [type,desc] of rules){
      const line=document.createElement('div');
      line.innerHTML=(type.length===1?'<canvas class="sample"></canvas>':icon(type))+'<span>'+desc+'</span>';
      box.firstChild.append(line);
      if(type.length===1)Paint.sample(line.querySelector('canvas'),type,0);
    }
    box.append(button('gotIt','继续玩',close,'solid gold wide'));Paint.icons(box);
  }
  function guarded(fn){
    return ()=>{
      if(modal||!playing)return;
      if(busy){
        if(!Tide.cleared(state)){
          pendingInputs.length=0;
          pendingInputs.push(fn);
        }
        return;
      }
      if(mode==='blitz')chargeTime();
      fn();
    };
  }
  const party=createParty({record,save,button,row,icon,dialog,close,tip,toast,bubble,pop,vibrate,stars,dateInfo,
    openModes:challenges,wardrobe,modal:()=>modal,unlock,syncMusic,toNight:()=>enter('night',record.nightLevel),
    switchMode:()=>{
      close();expireCostume();cancelDrag();hideHint();sceneId++;pendingInputs.length=0;
      busy=false;playing=true;mode='party';clearTimeout(tipTimer);
    }});
  const optionsForMode=()=>mode==='duel'?duelIntro(true):mode==='blitz'?pause():challenges();
  $('select').onclick=guarded(()=>inNight()?nightMap():mode==='story'?map():optionsForMode());
  $('gear').onclick=guarded(()=>party.active()?party.options():settings());
  $('modes').onclick=guarded(optionsForMode);
  $('hint').onclick=guarded(()=>mode==='blitz'?skipBlitz():showHint());
  $('undo').onclick=guarded(()=>mode==='duel'?duelIntro(true):mode==='blitz'?pause():undo());
  $('restart').onclick=guarded(()=>mode==='duel'?leaveMatch():mode==='blitz'?endBlitz(true):restart());
  $('shade').addEventListener('click',e=>{if(e.target===$('shade'))dismiss()});
  document.addEventListener('click',e=>{
    if(e.target.closest('button'))bubble(400,655,.072,.044);
  },true);
  document.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    unlock();
    if(modal||!playing||party.active()||e.target.closest('button'))return;
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,source:e.target,acted:false,
      canPreview:record.preview&&!busy&&mode!=='duel'&&mode!=='blitz',dir:null,dragged:false};
    if(e.target.setPointerCapture)try{e.target.setPointerCapture(e.pointerId)}catch{}
  });
  function clearRoute(){
    if(pointer?.dir!=null){
      Paint.preview(null);
      pointer.dir=null;
      usualTip();
    }
  }
  function cancelDrag(){
    clearRoute();
    pointer=null;
  }
  function previewSwipe(dir,strength){
    if(pointer.dir!==dir){
      const steps=[];
      const next=Tide.slide(state,dir,steps);
      const gained=inNight()?Starlight.crossings(steps,sea.cells)&~mask:0;
      const blocked=next===state;
      const lost=inNight()&&sea.routes.route(next,mask|gained)===undefined;
      const pops=Tide.colors(state)-Tide.colors(next);
      pointer.dir=dir;
      pointer.steps=blocked||lost?null:steps;
      hideHint();
      if(lost)tip('这样会漏掉海星，试试转向','moon');
      else if(blocked)tip('这边被挡住啦，换个方向','idea');
      else {
        const score=[];
        if(gained)score.push('接到 '+countFound(gained)+' 颗');
        if(pops)score.push('消掉 '+pops+' 色');
        tip(score.length?score.join(' · ')+' · 松手出发':'松手向'+directionNames[dir]+'滑 · 滑回原点取消','hand');
      }
    }
    Paint.preview(pointer.steps,dir,strength);
  }
  function swipe(e,release){
    if(!pointer||pointer.id!==e.pointerId||pointer.acted||modal)return;
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
    const length=Math.max(Math.abs(dx),Math.abs(dy));
    const threshold=Math.max(13,Math.min(26,$('board').clientWidth*.051));
    const direction=Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0;
    if(pointer.canPreview&&!busy){
      if(length<threshold)clearRoute();
      else if(!release){
        pointer.dragged=true;
        previewSwipe(direction,Math.min(1,length/(threshold*2.1)));
        return;
      }
    }
    if(length>=threshold && (release||Math.min(Math.abs(dx),Math.abs(dy))<.87*length||length>threshold*1.5)){
      clearRoute();
      pointer.acted=true;
      move(direction);
    } else if(release&&length<9&&!pointer.dragged&&!busy&&$('board').contains(pointer.source)){
      const sym=Paint.poke(pointer.x,pointer.y);
      if(sym==='#')tip('用石头挡一下，就能对齐果冻','idea',2000);
      else if(sym==='*')tip('饼干撞一次就碎','idea',2000);
      else if(Tide.frozen(sym))tip('消掉任意一种颜色就能解冻','idea',2000);
      else if(Tide.fruit(sym))pop(1);
      else if(sym==='.')tip('按住棋盘，上下左右滑动','hand',1800);
    }
  }
  document.addEventListener('pointermove',e=>swipe(e,false));
  document.addEventListener('pointerup',e=>{swipe(e,true);if(pointer?.id===e.pointerId)cancelDrag()});
  for(const type of ['pointercancel','lostpointercapture']){
    document.addEventListener(type,e=>{if(pointer?.id===e.pointerId)cancelDrag()});
  }
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return;
    unlock();
    if(modal){
      if(e.key==='Escape')dismiss();
      if(e.key==='Enter'&&e.target===$('panel')&&!e.repeat){
        e.preventDefault();$('panel').querySelector('.solid')?.click();
      }
      if(e.key==='Tab'){
        const nodes=[...$('panel').querySelectorAll('button:not(:disabled),textarea')];
        if(!nodes.length)return;
        if(e.shiftKey&&(e.target===nodes[0]||e.target===$('panel'))){nodes.at(-1).focus();e.preventDefault()}
        else if(!e.shiftKey&&e.target===nodes.at(-1)){nodes[0].focus();e.preventDefault()}
      }
      return;
    }
    if(e.repeat)return;
    if(party.active()){party.keyboard(e);return}
    const dir=directionKeys[e.key]??directionKeys[e.key.toLowerCase()];
    if(dir!==undefined){e.preventDefault();cancelDrag();move(dir);return}
    if(e.key==='Escape')$('gear').click();
    if(e.key==='z'||e.key==='Backspace'){e.preventDefault();$('undo').click()}
    if(e.key==='r'&&mode!=='blitz')$('restart').click();
    if(e.key==='h'&&mode!=='blitz')$('hint').click();
  });
  document.addEventListener('visibilitychange',()=>{
    cancelDrag();pendingInputs.length=0;
    if(party.active())party.interrupted();
    if(!document.hidden&&!busy&&expireCostume()){if(party.active())party.refresh();else if(state)restoreBoard()}
    if(document.hidden&&mode==='blitz'&&playing&&!modal&&!busy)pause();
    syncMusic();
  });
  window.addEventListener('blur',()=>{cancelDrag();pendingInputs.length=0;party.interrupted()});
  window.addEventListener('resize',cancelDrag);
  window.addEventListener('contextmenu',e=>{if(!modal)e.preventDefault()});
  Paint.icons();
  for(let i=0;i<16;i++){
    const b=document.createElement('i'),r=7+Math.random()*22;
    b.style.cssText='width:'+r+'px;height:'+r+'px;left:'+(i%2===0?Math.random()*29:71+Math.random()*29)+'%;animation-duration:'+(12+Math.random()*14)+'s;animation-delay:-'+Math.random()*25+'s';
    $('bubbles').append(b);
  }
  Paint.ready.then(()=>{
    const request=new URLSearchParams(location.search).get('mode');
    const fallback=record.runs.story?.moves?'story':'party';
    const launch=request||record.lastMode||fallback;
    if(launch==='party'||launch==='surf')party.enter(launch==='surf'?-1:record.partyIndex);
    else if(launch==='night')enter('night',record.nightLevel);
    else if(launch==='daily')enter('daily');
    else enter();
  });
})();
