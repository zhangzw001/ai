'use strict';

function introRush(){
  const record=save.bestScore?'个人纪录 '+save.bestScore+' 分 · 最多出餐 '+save.bestServed+' 碗':'一局出餐 4 碗，解锁大厨猫';
  openCard('ready','60 秒抢单',
    '<div class="rushArt">'+icon('treat watch')+icon('treat chef')+icon('treat shrimp')+'</div>'+
    '<p>拖猫吃鱼再进碗，下一单马上来！</p>'+
    '<div class="receipt expressGuide"><b>出餐 +100</b><b>炸虾 +30</b><b>满铺 +50</b></div>'+
    '<p class="sub">炸虾可选。连续满铺每次多得 20 分，最多额外加 100 分。换单会中断连击。</p>'+
    '<p class="record">'+record+'</p>'+
    '<div class="buttons">'+button('开始抢单','beginRush','honey')+'</div>');
}
function beginRush(){
  round={
    points:0,served:0,perfect:0,streak:0,highest:0,bonus:0,orders:0,
    remaining:60000,deadline:performance.now()+60000,pausedAt:0,
    priorScore:save.bestScore,priorServed:save.bestServed,pool:[],last:null,done:false
  };
  start(level,'rush');
}
function nextQuickOrder(){
  // Start with a few small boards, introducing the large ones gradually.
  const large=round.orders>=3 && (round.orders%3===0 || (round.orders>=7&&Math.random()<.45));
  const size=large?4:3;
  let candidates=round.pool.filter(order=>order.size===size);
  if(!candidates.length){
    candidates=EXPRESS.filter(order=>order.size===size);
    round.pool.push(...candidates);
  }
  const order=candidates[Math.floor(Math.random()*candidates.length)];
  round.pool.splice(round.pool.indexOf(order),1);
  round.orders++;
  return order;
}
function rushMessage(){
  if(ending)return (round.streak>1?round.streak+' 连满！':'出餐！')+' +'+round.bonus+' 分';
  const dishes='已出 '+round.served+' 碗';
  const fish=Kitchen.countFish(b,path);
  const goal=fish===b.fish.length?'钻进碗里':'鱼干 '+fish+'/'+b.fish.length;
  const multi=round.streak>=2?'连续满铺 ×'+round.streak:(path.includes(b.shrimp)?'已带炸虾':'炸虾 +30');
  return dishes+' · '+goal+' · '+multi;
}
function updateClock(){
  const seconds=Math.max(0,Math.ceil((round.deadline-performance.now())/1000));
  const text=seconds+' 秒';
  if($('clock').textContent!==text)$('clock').textContent=text;
  $('clock').classList.toggle('lastSeconds',seconds<=10);
  const points=round.points+' 分';
  if($('runningTotal').textContent!==points)$('runningTotal').textContent=points;
}
function scoreOrder(full){
  settleDish(full,true);
  round.served++;
  round.streak=full?round.streak+1:0;
  round.highest=Math.max(round.highest,round.streak);
  if(full)round.perfect++;
  round.bonus=100+(path.includes(b.shrimp)?30:0)+(full?50+Math.min(100,(round.streak-1)*20):0);
  round.points+=round.bonus;
  save.bestScore=Math.max(save.bestScore,round.points);
  save.bestServed=Math.max(save.bestServed,round.served);
  persist();
  winTime=motion.matches?140:410;
  boardView.spawn(b.end,'win',full?17:10);
  counter('runningTotal');
  play('slurp',1.5,.43);
  signal((round.streak>1?round.streak+' 连满 · ':'')+'+'+round.bonus+' 分',400);
}
function skipQuickOrder(){
  if(ending||page.open||rushExpired())return;
  round.streak=0;
  start(level,'rush');
  say('换好啦，吃掉鱼干就能出餐',850);
}
function pauseRush(){
  if(!round||page.open||rushExpired())return;
  round.pausedAt=performance.now();
  round.remaining=Math.max(0,round.deadline-round.pausedAt);
  openCard('pause','暂停接单',
    '<p>'+Math.ceil(round.remaining/1000)+' 秒 · 已出 '+round.served+' 碗 · '+round.points+' 分</p>'+
    '<p class="sub">吃完鱼就能进碗，带上炸虾多拿 30 分。连续铺满会加分，换单会中断连击。</p>'+
    '<div class="buttons">'+button('提前收摊','cashout')+button('继续抢单','resumeRush','honey')+'</div>',true);
}
function resumeRush(){
  if(!round||modalType!=='pause')return;
  const now=performance.now();
  round.deadline=now+round.remaining;
  if(ending)ending+=now-round.pausedAt;
  round.pausedAt=0;
  closeModal();
}
function rushExpired(){
  if(!round||round.done)return true;
  if(performance.now()<round.deadline)return false;
  cashout();
  return true;
}
function cashout(){
  if(!round||round.done)return;
  round.done=true;
  const award=round.priorServed<4 && round.served>=4;
  const isBest=round.points>round.priorScore;
  openCard('results',isBest?'打破纪录！':'收摊啦！',
    '<div class="rushArt">'+icon('treat fan')+icon('treat chef')+icon('ramen')+'</div>'+
    '<h3 class="highscore">'+round.points+' 分</h3>'+
    '<div class="receipt"><span>出餐 '+round.served+' 碗</span><span>满铺 '+round.perfect+' 碗</span></div>'+
    '<p>最高连满 '+round.highest+' 次 · 最佳成绩 '+save.bestScore+' 分</p>'+
    '<p class="record">鱼干 +'+(round.fish||0)+'　木料 +'+(round.wood||0)+'</p>'+
    (award?'<p class="record">新伙伴「大厨」已到店，可以换猫啦！</p>':'')+
    '<div class="buttons">'+button('回到主线','home')+button('再来一局','beginRush','honey')+'</div>',true);
  play('mew',isBest?1.19:1,.55);
}

