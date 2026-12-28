function createParty(api){
  'use strict';
  const {record,save,button,row,icon,dialog,close,tip,toast,bubble,pop,vibrate,stars,dateInfo,openModes}=api;
  const $=id=>document.getElementById(id), pool=$('pool'),art=Reef($('surf')),S=Shoal;
  const names={all:'抱抱',foam:'泡泡',spark:'引爆',score:'得分',daily:'浪潮'};
  const copy=s=>JSON.parse(JSON.stringify(s));
  const mission=s=>s.kind==='fruit'?S.fruit[s.color]:names[s.kind];
  const now=()=>dateInfo().stamp;
  const bonus=s=>s.index===-1;
  const sum=()=>S.stages.reduce((n,_,i)=>n+(record.partyStars[i]||0),0);
  const unlocked=()=>{const i=S.stages.findIndex((_,i)=>!record.partyStars[i]);return i<0?S.stages.length-1:i};
  const active=()=>!!s;
  const dailyScore=()=>record.surfBest[now()]||0;
  const saveKey=daily=>daily?'surf':'party';
  let s,undo=[],chain=[],closed=false,aim=false,down=null,fx=false,cursor=-1,wasReady=false,ending=false;
  let swipeSound=0,showingHint=false,tipDelay=0,result=null;
  const paused=()=>!s||api.modal()||fx||ending;
  const whaleIcon='<span class="whaleIcon" aria-hidden="true"></span>';
  const itemIcon=key=>key==='whale'?whaleIcon:icon(key);
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  if(!Number.isInteger(record.partyIndex)||record.partyIndex<0||record.partyIndex>unlocked())record.partyIndex=unlocked();
  function remember(){
    const key=saveKey(bonus(s));
    record.runs[key]=s;
    if(!bonus(s))record.partyUndo=undo;
    save();
  }
  function layout(on){
    document.body.classList.toggle('festival',on);
    document.querySelector('.machine').hidden=on;$('controls').hidden=on;
    document.querySelector('.lagoon').hidden=!on;$('squad').hidden=!on;
    if(on){
      document.body.classList.remove('night');
      $('game').classList.remove('hunting');
      Paint.sleep();
    }
  }
  function exit(){
    if(!s)return;
    clearTimeout(tipDelay);art.stop();layout(false);
    clearInput();s=null;undo=[];fx=ending=false;
    $('streak').className='';$('jumping').className='';
  }
  function valid(run,index){
    return run&&run.v===1&&run.index===index&&run.cells?.length===36&&
      run.foam?.length===36&&run.cells.every(v=>Number.isInteger(v.c)&&v.c>=0&&v.c<6)&&
      (index>=0||run.stamp===now());
  }
  function enter(index=record.partyIndex,resume=true){
    if(index!==-1)index=clamp(index,0,unlocked());
    api.switchMode();layout(true);
    const key=saveKey(index===-1),run=record.runs[key];
    const continuing=resume&&valid(run,index);
    s=continuing?run:S.newGame(index,now());
    undo=index>=0&&continuing?(record.partyUndo||[]).filter(a=>valid(a,index)).slice(-6):[];
    record.lastMode=key;if(index>=0)record.partyIndex=index;
    clearInput();fx=false;ending=false;wasReady=false;result=null;
    $('streak').className='';$('jumping').className='';
    $('pool').classList.toggle('sunset',index===-1);
    $('rewindParty').innerHTML=bonus(s)?icon('cup')+'战绩':icon('undo')+'撤回';
    $('rewindParty').ariaLabel=bonus(s)?'今日战绩':'撤回';
    $('partyMap').ariaLabel=bonus(s)?'浪潮规则':'派对选关';
    Paint.icons($('squad'));art.start(s,record.gear);
    remember();hud();resumeGame();
  }
  function tutorial(){
    if(!s||paused()||down||chain.length||aim)return;
    if(!s.used&&!s.index&&!s.whales){
      const first=S.preview(s,[14,15,21,20],true);
      if(first){art.hintPath(first);showingHint=true;tip('沿光线绕回起点，清掉所有草莓','hand');return}
    }
    ordinary();
  }
  function resumeGame(){
    const status=S.state(s);
    if(status==='pick')return choosePower();
    if(status!=='playing')return finish(status);
    if(!s.used&&!s.index&&!s.whales)tutorial();
    else ordinary();
  }
  function hud(){
    const daily=bonus(s),ready=S.available(s);
    $('partyLabel').textContent=daily?'浪潮赛':'派对 '+(s.index+1);
    $('goalLine').innerHTML=daily?'<span>得分</span> <b>'+s.score+'</b>':
      '<span>'+mission(s)+'</span> <b>'+Math.min(s.goal,s.got)+'<em> / '+s.goal+'</em></b>';
    if(s.kind==='fruit'){
      const face=document.createElement('canvas');face.ariaHidden='true';
      Paint.sample(face,'abcdef'[s.color],record.gear);$('goalLine').prepend(face);
    }
    const next=daily?(s.used<4?4:s.used<8?8:12):0;
    const q=daily?(s.used-next+4)/4:s.got/s.goal;
    $('goalTrack').style.transform='scaleX('+clamp(q,0,1)+')';
    $('turns').textContent=s.limit-s.used;
    $('movesLeft').classList.toggle('few',s.limit-s.used<=2);
    $('powerTitle').textContent=aim?'取消瞄准':ready?'点我冲浪':'鲸鱼冲浪';
    $('powerTrack').style.transform='scaleX('+Math.min(1,s.mana/S.capacity(s))+')';
    $('gauge').textContent=ready?'不扣步数':s.mana+' / '+S.capacity(s);
    $('splash').classList.toggle('ready',ready);$('splash').classList.toggle('aim',aim);
    $('splash').setAttribute('aria-pressed',String(aim));
    $('splash').ariaLabel=ready?(aim?'取消瞄准':'鲸鱼冲浪，点击发动'):'鲸鱼冲浪，能量 '+s.mana+' / '+S.capacity(s);
    $('rewindParty').disabled=fx||(!daily&&!undo.length);
    for(const name of ['partyMap','clue','splash','gear','modes'])$(name).disabled=fx;
    if(ready&&!wasReady&&s.used&&!ending){bubble(460,1010,.21,.05);vibrate(14)}
    wasReady=ready;
  }
  function ordinary(){
    if(!s)return;
    if(aim){tip(s.perks.includes(4)?'点选一格，横竖斜线一起冲':'点选一格，冲掉整行和整列','hand');return}
    if(S.available(s)){tip(!s.used||s.used<s.limit?'能量满啦！点小鲸鱼发动冲浪':'最后一浪！点小鲸鱼再冲一次','bolt');return}
    if(!s.used&&s.index===0){tip('同色连 3 个，绕回起点清同色','hand');return}
    if(!s.used&&bonus(s)){tip('第 4、8 步选能力，12 步冲高分','cup');return}
    if(!s.used&&s.kind==='foam'){
      tip(s.foam.includes(2)?'金泡泡消两次，蓝泡泡消一次':'消掉泡泡里的果冻，戳破全部泡泡','idea');return
    }
    if(!s.used&&s.kind==='fruit'){tip('收集'+s.goal+'只'+mission(s)+'果冻，成环清同色','hand');return}
    if(s.kind==='spark'){tip('连到闪电就引爆，长连能造闪电','bolt');return}
    if(bonus(s)){tip(s.used<8?'再走 '+(4-s.used%4)+' 步，挑选新能力':'最后 '+(12-s.used)+' 步 · 冲击今日纪录','cup');return}
    if(s.used===1||s.used===2){tip('相邻同色连 3 个就消，斜着也行','hand');return}
    if(s.kind==='foam')tip('还差 '+(s.goal-s.got)+' 层泡泡 · 连环爆破更快','idea');
    else if(s.cells.some(a=>a.b))tip('连到闪电果冻，炸开周围一圈','bolt');
    else tip('连 5 个或绕成圈，生成闪电果冻','bolt');
  }
  function clearInput(){
    down=null;chain=[];closed=aim=showingHint=false;cursor=-1;
    clearTimeout(tipDelay);art.clear();
  }
  function cancel(){
    if(!s||fx)return;
    clearInput();hud();if(!api.modal()&&!ending)tutorial();
  }
  function guide(){
    if(paused())return;
    clearInput();
    aim=S.available(s);
    const a=S.hint(s,aim);
    hud();
    if(!a){ordinary();return}
    showingHint=true;art.hintPath(a);
    tip(a.isWave?'点高亮格，让鲸鱼帮忙':a.ring?'沿线绕回起点，清掉全部同色':'沿光线连接 '+a.path.length+' 只同色果冻','idea');
    bubble(480,900,.13);
  }
  function doUndo(){
    if(!s||bonus(s)||fx||!undo.length)return;
    close();ending=false;result=null;s=undo.pop();clearInput();
    art.start(s,record.gear);remember();hud();resumeGame();
    bubble(610,230,.12);vibrate(6);
  }
  function cheer(label,strong){
    const el=$('streak');
    el.textContent=label;el.className='';void el.offsetWidth;
    el.className=strong?'sweep big':'sweep';
  }
  function resolve(whale=-1){
    if(paused())return;
    const prev=copy(s),a=S.play(s,chain,closed,whale);
    if(!a){cancel();return}
    if(!bonus(s)){
      undo.push(prev);if(undo.length>6)undo.shift();
    }
    fx=true;clearInput();remember();hud();
    const count=a.removed.length;
    const title=a.isWave?'巨浪出击':a.ring?'全色抱抱':a.sparks.length>1?a.sparks.length+' 连爆':a.sparks.length?'闪电爆破':a.combo>=2?a.combo+' 连击':count+' 连抱';
    cheer(title+'  +'+a.score,a.ring||a.isWave||a.sparks.length>1);
    if(a.isWave){const el=$('jumping');el.className='';void el.offsetWidth;el.className='jump'}
    if(a.isWave)bubble(120,870,.4,.105);
    else pop(Math.min(6,count));
    for(let j=0;j<Math.min(6,Math.ceil(count/2));j++)bubble(275+75*j,710+88*j,.105,.041,j*.048);
    vibrate(a.isWave?[18,22,14]:a.ring?20:10);
    if(a.mixed)tip('没有可连的果冻，已帮你重新排列','idea');
    else if(a.sparks.length)tip('闪电引爆 '+a.sparks.length+' 次 · 消除 '+count+' 只','bolt');
    else if(a.cast)tip('新生成 '+a.cast+' 颗闪电果冻','bolt');
    else tip('抱走 '+count+' 只果冻 · 加 '+a.score+' 分','heart');
    const current=s;
    art.animate(prev,a,()=>{
      if(!s||current!==s)return;
      fx=false;hud();
      const st=S.state(s);
      if(st==='pick')choosePower();
      else if(st!=='playing')finish(st);
      else {
        if(S.available(s))ordinary();
        else tipDelay=setTimeout(()=>{if(!paused()&&!chain.length&&!down&&!showingHint)ordinary()},600);
      }
    });
  }
  function toggledWave(){
    if(paused())return;
    if(!S.available(s)){
      if(s.used===0&&s.index===0&&showingHint){tip('先圈住草莓，给我充满能量吧','hand');return}
      tip('再消 '+(S.capacity(s)-s.mana)+' 只，就能免费冲浪','bolt',0);
      clearTimeout(tipDelay);tipDelay=setTimeout(()=>{if(!paused()&&!chain.length&&!showingHint)ordinary()},1900);return;
    }
    const next=!aim;clearInput();aim=next;
    art.show([],false,null,null,aim);hud();ordinary();bubble(250,740,.155);
  }
  function choosePower(){
    const box=dialog('win','挑一个新能力');
    box.className='partyChoice';
    box.innerHTML='<p class="subtle">已得 '+s.score+' 分 · 剩余 '+(s.limit-s.used)+' 步</p>';
    const start=s.perks.length*3;
    for(let i=start;i<start+3;i++){
      const [label,detail,artName]=S.perks[i];
      box.append(button('ability'+i,itemIcon(artName)+'<div><b>'+label+'</b><small>'+detail+'</small></div>',()=>{
        if(!S.select(s,i))return;
        close();remember();hud();ordinary();pop(3);
      },'entry powerEntry'));
    }
    Paint.icons(box);
  }
  function dailyInfo(){
    const box=dialog('partyDaily','每日浪潮赛',close);
    box.innerHTML='<div class="whaleHero"></div><div class="winText">今日最佳 '+dailyScore()+' 分</div>'+
      '<p class="subtle results">每天换盘，当天可反复挑战，12 步比总分。第 4 步和第 8 步后各选一次能力。连续消除 5 只以上有连击加分。冲浪不扣步数。</p>';
    if(s.perks.length)box.insertAdjacentHTML('beforeend','<p class="activePerks">已选 '+s.perks.map(n=>S.perks[n][0]).join(' · ')+'</p>');
    box.append(row(button('closeD','回派对',()=>enter()),button('dailyGo','继续冲分',close,'solid gold')));
    box.append(button('againD','重开今日赛',()=>confirmReset(dailyInfo),'linkButton'));
  }
  function confirmReset(back){
    if(!s.used&&!s.whales){enter(s.index,false);return}
    const box=dialog('reset','重新开始这一局？',back);
    box.innerHTML='<p class="subtle results">本局会从头开始，最佳成绩会保留。</p>';
    box.append(row(button('againConfirm','重新开始',()=>enter(s.index,false)),button('keep','继续玩',close,'solid gold')));
  }
  async function copyScore(){
    const when=dateInfo();
    const line='《果冻抱抱岛》鲸鱼派对 · '+(s.stamp===when.stamp?when.label:'每日')+'浪潮赛\n12 步 '+s.score+' 分，'+s.rings+' 次成环，'+s.blasts+' 次引爆。你能超过我吗？';
    try{await navigator.clipboard.writeText(line);toast('成绩已复制')}
    catch{
      const box=document.createElement('textarea');
      box.className='partyCopy';box.value=line;box.readOnly=true;box.setAttribute('aria-label','本局成绩');
      if($('copySurf')){$('copySurf').replaceWith(box);box.focus();box.select()}
    }
  }
  function finish(status){
    ending=true;
    const daily=bonus(s),won=status==='win',earned=S.award(s),i=s.index;
    if(!result)result={prev:daily?(record.surfBest[s.stamp]||0):record.partyStars[i]||0,total:sum()};
    const {prev,total}=result;
    if(daily)record.surfBest[s.stamp]=Math.max(s.score,prev);
    if(won){
      record.partyStars[i]=Math.max(prev,earned);
      record.partyIndex=Math.min(unlocked(),i+1);
    }
    if(!daily)record.partyUndo=[];
    delete record.runs[saveKey(daily)];
    save();
    const last=i===S.stages.length-1,box=dialog('win',daily?(s.score>prev?'今日新纪录！':'浪潮赛完成'):won?(last?'鲸歌海峡通关！':earned===3?'三星大满贯！':'派对成功！'):'差一点点！');
    box.className='partyWin';
    if(won)box.innerHTML='<div class="win stars" role="img" aria-label="本次获得 '+earned+' 星">'+stars(earned)+'</div>';
    box.insertAdjacentHTML('beforeend','<div class="whaleHero"></div><div class="winText">'+(daily?s.score+' 分 · 最佳 '+record.surfBest[s.stamp]+' 分':won?'派对 '+(i+1)+' · 用了 '+s.used+' 步 · '+s.score+' 分':'还差 '+(s.goal-s.got)+(s.kind==='score'?' 分':s.kind==='spark'?' 次引爆':s.kind==='foam'?' 层泡泡':' 只果冻'))+'</div><div class="nightTotals"><span>'+s.rings+' 次成环</span><span>'+s.blasts+' 次引爆</span><span>最多 '+s.biggest+' 只</span></div>');
    if(daily){
      box.append(row(button('backParty','回派对',()=>enter()),button('replaySurf','再冲一次',()=>enter(-1,false),'solid gold')),button('copySurf','复制今日成绩',copyScore,'minor wide'));
    }else if(won){
      const prize=Paint.partyPrices.findIndex(v=>total<v&&sum()>=v);
      if(prize!==-1){
        const skin=Paint.prices.length+prize,name=Paint.names[skin];
        const equip=button('partyEquip','<canvas aria-hidden="true"></canvas><span>获得「'+name+'」<b></b></span>',()=>{
          record.gear=skin;save();art.costumes(skin);pop(3);update();
        },'partyPrize');
        const update=()=>{
          equip.disabled=record.gear===skin;
          equip.querySelector('b').textContent=equip.disabled?'已戴上':'立即戴上';
        };
        Paint.sample(equip.querySelector('canvas'),'afc'[prize],skin);update();
        box.querySelector('.whaleHero').replaceWith(equip);
      }
      box.insertAdjacentHTML('beforeend','<p class="subtle">'+(earned<3?'再少用 '+(3-earned)+' 步得三星':'剩余 '+(s.limit-s.used)+' 步')+' · 已获 '+sum()+' / 72 星</p>');
      box.append(row(button('replayStage','再玩一次',()=>enter(i,false)),button('nextParty',last?'挑战浪潮赛':'下一关',()=>enter(last?-1:i+1),'solid gold')));
    }else{
      box.append(row(button('retryLast','退回上一步',doUndo),button('retryParty','再来一次',()=>enter(i,false),'solid gold')));
      if(!undo.length)$('retryLast').disabled=true;
    }
    box.append(row(button('goModes','挑战模式',()=>openModes(()=>finish(status)),'linkButton'),button('showPartyMap','派对选关',()=>map(Math.floor(Math.max(0,i)/6),()=>finish(status)),'linkButton')));
    if(won||daily){Paint.burst();pop(4)}else bubble(430,240,.25);
  }
  function map(page=Math.floor(Math.max(0,s.index)/6),back=close){
    const box=dialog('partyMap','鲸鱼派对',back);
    box.className='partyMap';
    const start=page*6;
    box.innerHTML='<div class="chapter"><button class="navbtn" id="prev" aria-label="上一海湾">'+icon('prev')+'</button><b>'+S.areas[page]+'<small>'+(page+1)+' / 4</small></b><button class="navbtn" id="forward" aria-label="下一海湾">'+icon('next')+'</button></div><div class="levels partyGrid"></div><div class="subtle">已获 '+sum()+' / 72 星 · 剩 2 步以上拿三星</div>';
    $('prev').disabled=page===0;$('forward').disabled=page===3;
    $('prev').onclick=()=>map(page-1,back);$('forward').onclick=()=>map(page+1,back);
    for(let i=start;i<start+6;i++){
      const ready=i<=unlocked(),earned=record.partyStars[i]||0,m=S.info(i);
      const content='<b>'+(i+1)+'</b><small>'+mission(m)+' '+m.goal+'</small>'+(ready?'<span class="stars">'+stars(earned)+'</span>':icon('lock'));
      const b=button('partyLevel'+i,content,()=>enter(i),'level-card'+(earned===3?' current':'')+(i===s.index?' here':''));
      b.disabled=!ready;b.ariaLabel='派对第 '+(i+1)+' 关，'+(ready?earned+' 星':'未解锁');
      box.querySelector('.levels').append(b);
    }
    const future=Paint.partyPrices.findIndex(v=>v>sum());
    if(future!==-1){
      const msg=document.createElement('p');msg.className='nextHat';
      msg.textContent='再得 '+(Paint.partyPrices[future]-sum())+' 星，解锁「'+Paint.names[Paint.prices.length+future]+'」';
      box.append(msg);
    }
    box.append(button('waveQuick',whaleIcon+'每日浪潮赛 · 12 步冲高分',()=>enter(-1),'solid wide'));
    box.append(row(button('fromParty','所有模式',()=>openModes(back),'linkButton'),button('partyLearn','玩法说明',()=>help(()=>map(page,back)),'linkButton')));
    Paint.icons(box);
  }
  function help(back=close){
    const box=dialog('partyHelp','鲸鱼派对怎么玩',back);
    const lines=[
      ['hand','按住滑过至少 3 只相邻同色果冻，斜着也行。单点逐只选中后，再点最后一只消除。'],
      ['ring','连满 4 只再绕回起点，整盘同色一起消！往回划一步能缩短连线。'],
      ['bolt','连 5 只或成环，生成闪电果冻。消掉它，会引爆周围一圈，连带其他闪电。'],
      ['whale','能量满了点小鲸鱼，再点棋盘一格，冲掉整行和整列，不扣步数。'],
      ['cup','达成目标就过关，剩 2 步或更多得三星。泡泡关要消除指定位置，金泡泡有两层。']
    ];
    const wrap=document.createElement('div');wrap.className='rules';
    for(const [key,t] of lines){
      const line=document.createElement('div');line.innerHTML=itemIcon(key)+'<span>'+t+'</span>';wrap.append(line);
    }
    box.append(wrap,button('partyUnderstood','继续玩',close,'solid gold wide'));Paint.icons(box);
  }
  function options(){
    const box=dialog('partyOptions','鲸鱼派对');
    const choices=document.createElement('div');choices.className='options';
    for(const [id,key,name,action] of [['sound','speaker','音效',()=>pop(2)],['music','music','背景音乐',api.syncMusic],...(navigator.vibrate?[['vibrate','phone','振动反馈',()=>vibrate(9)]]:[])]){
      const b=button('party'+id,icon(key)+name+'<i></i>',()=>{record[id]=!record[id];save();b.ariaPressed=String(record[id]);action()},'setting');
      b.ariaPressed=String(record[id]);choices.append(b);
    }
    box.append(choices,row(button('partyHelp','玩法说明',()=>help(options)),button('partyRestart','重新开始',()=>confirmReset(options),'solid gold')));
    box.append(row(button('partyCloset','果冻衣柜',()=>api.wardrobe(options),'linkButton'),button('exitParty','星夜寻宝',api.toNight,'linkButton')));
    Paint.icons(box);
  }
  function tap(i){
    if(i<0||i>=36)return;
    if(closed){
      if(i===chain.at(-1))closed=false;
      return;
    }
    if(chain.length&&chain.at(-1)===i)return;
    if(chain.length>=2&&chain.at(-2)===i){chain.pop();bubble(550,320,.06,.038);return}
    if(chain.length>=4&&i===chain[0]&&S.adj(chain.at(-1),i)){
      closed=true;vibrate(11);bubble(820,1420,.17,.042);return
    }
    if(chain.length&&(chain.includes(i)||!S.adj(chain.at(-1),i)||s.cells[i].c!==s.cells[chain[0]].c))return;
    chain.push(i);
    const tick=performance.now();
    if(tick-swipeSound>34){
      const f=290+Math.min(12,chain.length)*55;bubble(f,f*1.45,.105,.055);swipeSound=tick;
      if(chain.length===3||chain.length===5)vibrate(6);
    }
  }
  function show(point=null){
    const center=aim?(point?indexOf(point):cursor):-1;
    const a=S.preview(s,chain,closed,center);
    art.show(chain,closed,a,point,aim,cursor);
    if(aim)tip(a?'冲掉 '+a.removed.length+' 只 · 松手发动':'点选一格，冲掉整行和整列','bolt');
    else if(closed)tip('成环！清同色 · '+a.removed.length+' 只','heart');
    else if(a)tip(chain.length+' 连抱 · '+(a.cast?'生成闪电':a.sparks.length?'引爆闪电':chain.length>=4&&S.adj(chain[0],chain.at(-1))?'回起点成环':'松手消除')+' · +'+a.score,'bolt');
    else tip('再连 '+(3-chain.length)+' 只同色果冻','hand');
  }
  function pos(e){
    const box=pool.getBoundingClientRect();
    return [(e.clientX-box.left)*600/box.width,(e.clientY-box.top)*600/box.height];
  }
  function indexOf([x,y]){
    if(x<0||y<0||x>=600||y>=600)return -1;
    return Math.floor(x/100)+6*Math.floor(y/100);
  }
  function walk(p){
    if(!down)return;
    const [x,y]=down.p,dx=p[0]-x,dy=p[1]-y,n=Math.ceil(Math.hypot(dx,dy)/23);
    if(Math.hypot(p[0]-down.start[0],p[1]-down.start[1])>24)down.drag=true;
    if(!aim)for(let k=1;k<=n;k++){
      const a=x+dx*k/n,b=y+dy*k/n,i=indexOf([a,b]);
      if(i<0)continue;
      const d=Math.hypot(a-(S.x(i)*100+50),b-(S.y(i)*100+50));
      if(d<46)tap(i);
    }
    down.p=p;show(p);
  }
  function press(e){
    if(paused()||!e.isPrimary||e.button!==0||down)return;
    e.preventDefault();api.unlock();cursor=-1;
    const p=pos(e),i=indexOf(p);
    if(i<0)return;
    if(s.used===s.limit)aim=true;
    clearTimeout(tipDelay);showingHint=false;
    const prior=chain.length,last=chain.at(-1);
    if(!aim){
      tap(i);
      if(chain.length===prior&&!closed&&i!==last){
        chain=[];tap(i)
      }
    }
    down={id:e.pointerId,p,start:p,drag:false,confirm:last===i&&prior>=3,stop:last===i&&prior<3};
    try{pool.setPointerCapture(e.pointerId)}catch{}
    show(p);
  }
  function release(e){
    if(!down||down.id!==e.pointerId||paused())return;
    const p=pos(e),which=indexOf(p);
    walk(p);
    const d=down;down=null;
    if(which<0){cancel();return}
    if(aim){resolve(which);return}
    if(closed||d.confirm||d.drag&&chain.length>=3){resolve();return}
    if(d.drag||d.stop){cancel();return}
    show(null);
    if(chain.length>=3)tip('再点最后一只消除，或继续连','hand');
  }
  pool.addEventListener('pointerdown',press);
  pool.addEventListener('pointermove',e=>{if(down&&e.pointerId===down.id&&!paused())walk(pos(e))});
  pool.addEventListener('pointerup',release);
  for(const k of ['pointercancel','lostpointercapture'])pool.addEventListener(k,e=>{if(down?.id===e.pointerId)cancel()});
  $('splash').onclick=toggledWave;$('clue').onclick=guide;
  $('rewindParty').onclick=()=>{if(!paused())bonus(s)?dailyInfo():doUndo()};
  $('partyMap').onclick=()=>{if(!paused())bonus(s)?dailyInfo():map()};
  function keyboard(e){
    if(paused()||down)return;
    const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
    if(e.key==='Escape'){if(aim||chain.length||cursor>=0)cancel();else options();return}
    if(e.key==='h')return guide();
    if(e.key==='z')return doUndo();
    if(e.key==='r')return confirmReset(close);
    if(e.key==='w')return toggledWave();
    if(!dirs[e.key]&&e.key!==' '&&e.key!=='Enter')return;
    if(!dirs[e.key]&&e.target.closest('button')&&cursor<0)return;
    e.preventDefault();pool.focus({preventScroll:true});
    if(cursor<0)cursor=14;
    if(dirs[e.key]){
      const [x,y]=dirs[e.key];
      cursor=clamp(S.x(cursor)+x,0,5)+6*clamp(S.y(cursor)+y,0,5);
    }else if(aim||s.used===s.limit)return resolve(cursor);
    else if((chain.at(-1)===cursor||e.key==='Enter')&&chain.length>=3)return resolve();
    else {tap(cursor);if(closed)return resolve()}
    show();
  }
  return {enter,exit,active,guide,options,cancel,keyboard,sum,dailyScore,whaleIcon,
    onBack:()=>{if(s&&S.state(s)==='playing')tutorial()},
    returnToResult:()=>ending&&s?()=>finish(S.state(s)):null,
    interrupted:()=>{if(down)cancel()},refresh:()=>{if(s){art.costumes(record.gear);hud()}}};
}

