'use strict';
const decor=[
  ['夜市灯笼','lamp','每碗多得 1 条鱼干'],
  ['樱花小庭','tree','满铺多得 3 条鱼干'],
  ['招财小猫','lucky','顾客多送 1 块木料']
];
const staff=[
  ['大胃王','每碗多得 1 条鱼干',0],['完美主义','满铺多得 4 条鱼干',22],
  ['夜猫子','抢单每碗多 3 条鱼干',32],['木匠','每出 3 碗多 1 块木料',48],
  ['默契搭档','双猫关多 10 条鱼干',64],['人气店长','客人多送 15 条鱼干',70],['金牌大厨','每碗多 3 条鱼干',56]
];
const guests=[
  ['decor bunny','小兔阿团','想请朋友吃两碗面',2,()=>1],
  ['boxcat','困困猫','要一碗铺得满满的面',1,full=>+full],
  ['treat flower','花婆婆','想攒五条鱼干',5,()=>Kitchen.countFish(b,path)],
  ['treat cocoa','摩卡先生','想尝一碗不用提示的面',1,()=>+!usedHint]
];
const dishes=['黄油玉米','青葱拌面','天妇罗','双黄蛋','樱花鱼板','火山辣面','香菇鸡汤','金汤咖喱','章鱼小丸','冰镇凉面','黑蒜浓汤','猫王招牌'];
const lanes=['日出港','青葱坡','渔火巷','月牙湾','落樱桥','火山町','松林路','金色车站','潮汐湾','雪夜街','黑猫小径','云上城'];
const themes=['街角小摊','樱花面馆','招财大楼'];
let shopTab=0,receipt='',usedHint=false,combo=0,chainAt=0,chainBest=0,collected=new Set();
const touring=()=>mode==='market';
const tier=()=>save.cafe.items.reduce((a,c)=>a+c,0);
const rank=()=>tier()>=7?2:tier()>=3?1:0;
const onTrial=i=>save.cafe.trial?.cat===i&&save.cafe.trial.until>Date.now();
const canWear=i=>isUnlocked(i)||onTrial(i);
const arc=i=>Math.floor(i/3);
const nightClear=j=>save.cafe.night.slice(j*3,j*3+3).every(Boolean);
const nightsDone=()=>dishes.filter((_,j)=>nightClear(j)).length;
const meal=j=>'<i class="meal" style="background-position:'+(j%4*100/3)+'% '+Math.floor(j/4)*50+'%" aria-hidden="true"></i>';
function nextTrial(){
  const t=save.cafe.trial;
  if(t&&onTrial(t.cat)&&!isUnlocked(t.cat))return -1;
  return [5,4,6,3,2,1].find(i=>!isUnlocked(i))??-1;
}
function ledger(){
  const c=save.cafe;
  if(c.today?.date!==day()){
    c.today={date:day(),served:0,full:0,rush:0,taken:[false,false,false],chest:false,ads:{trial:0,wood:0,gift:0}};
  }
  return c.today;
}
function initCafe(){
  save.cafe={fish:8+progress()*6+stars()*3,wood:Math.floor(progress()/3),items:[0,0,0],
    team:[true,false,false,false,false,false,false],lead:0,served:progress(),guest:0,
    done:0,visits:0,theme:0,trial:null,night:Array(36).fill(0),best:0,plate:-1,
    ...save.cafe};
  if(!canWear(save.skin))save.skin=0;
  $('shop').onclick=()=>{if(!ending&&!timed())showShop(0)};
  $('tour').onclick=()=>{if(!ending&&!timed())marketMenu()};
  if(TapRewards.packaged&&window.tap)$('scene').classList.add('hosted');
  refreshCafe();
}
function jobs(){
  const d=ledger();
  return [
    ['开门大吉','出餐',d.served,3,12,'ramen'],
    ['一格不剩','满铺',d.full,2,15,'star'],
    ['手速达人','抢单出餐',d.rush,2,18,'treat watch']
  ];
}
function refreshCafe(){
  const c=save.cafe,d=ledger();
  $('shop').classList.toggle('ready',jobs().some((j,i)=>!d.taken[i]&&j[2]>=j[3])||(d.taken.every(Boolean)&&!d.chest));
  $('shop').firstElementChild?.setAttribute('class','sprite decor building'+rank());
  $('scene').setAttribute('data-theme',c.theme);
  $('trim').innerHTML=c.items.map((n,i)=>n?icon('decor '+decor[i][1]):'').join('');
  $('tourIcon').innerHTML=meal(c.plate<0?2:c.plate);
}
function startChain(){
  usedHint=false;combo=0;chainAt=0;chainBest=0;collected.clear();
  $('combo').classList.remove('flash');
}
function bites(v){
  if(collected.has(v))return;
  collected.add(v);
  const now=performance.now();
  combo=(now-chainAt<3100)?combo+1:1;chainAt=now;
  chainBest=Math.max(chainBest,combo);
  if(combo<2)return;
  const pop=$('combo');
  pop.innerHTML=icon('fish')+' '+(combo===2?'连吃':combo===3?'三连香':'猫力全开')+' ×'+combo;
  pop.classList.remove('flash');void pop.offsetWidth;pop.classList.add('flash');
  boardView.spawn(v,'eat',Math.min(14,combo*3));
}
function settleDish(full,quick=false){
  const c=save.cafe, d=ledger(), lead=c.lead, [lamp,tree,lucky]=c.items;
  d.served++;c.served++;
  if(full)d.full++;
  if(quick)d.rush++;
  c.best=Math.max(c.best,chainBest);
  const chain=chainBest>=2?chainBest:0;
  let fish=(quick?3:6)+(full?3+3*tree:0)+lamp+chain;
  let wood=Number(c.served%3===0);
  if(lead===0)fish++;
  if(lead===1&&full)fish+=4;
  if(lead===2&&quick)fish+=3;
  if(lead===3&&c.served%3===0)wood++;
  if(lead===4&&b.twin)fish+=10;
  if(lead===6)fish+=3;
  let special='';
  const g=guests[c.guest];
  c.done+=g[4](full);
  if(c.done>=g[3]){
    fish+=12+(lead===5?15:0);wood+=1+lucky;
    c.visits++;special=g[1]+' 满意地留下小费！';
    c.guest=(c.guest+1+Math.floor(Math.random()*(guests.length-1)))%guests.length;c.done=0;
  }
  if(touring()){
    const first=!nightClear(arc(level)),shrimp=path.includes(b.shrimp);
    const gold=full&&shrimp;
    c.night[level]=Math.max(c.night[level],gold?2:1);
    if(shrimp)wood++;
    if(gold)fish+=10;
    if(first&&nightClear(arc(level))){
      c.plate=arc(level);wood+=3;fish+=25;special='新招牌！'+dishes[c.plate]+' 收入图鉴';
    }
  }
  c.fish+=fish;c.wood+=wood;
  if(quick){
    round.fish=(round.fish||0)+fish;round.wood=(round.wood||0)+wood;
  }else{
    const text=special||(chain?'连吃 '+chain+' 条，额外鱼干已计入':'');
    receipt='<button class="income" data-do="shop">'+(text?'<small>'+text+'</small>':'')+
      icon('fish')+' +'+fish+(wood?'　'+icon('decor plank')+' +'+wood:'')+'　去面馆 ›</button>';
  }
  refreshCafe();
}
function guestLine(){
  const c=save.cafe,g=guests[c.guest];
  return '<div class="request">'+icon(g[0])+'<div><b>'+g[1]+' · 第 '+(c.visits+1)+' 桌</b><br>'+g[2]+'　'+c.done+'/'+g[3]+'</div></div>';
}
function row(art,title,caption,control){
  return '<div class="shopRow">'+icon(art)+'<div><b>'+title+'</b><small>'+caption+'</small></div>'+control+'</div>';
}
function cost(i){
  const n=save.cafe.items[i];
  return [[18,34,48][i]+[0,46,102][n],[1,2,3][i]+[0,2,5][n]];
}
function decorations(){
  const c=save.cafe,t=rank(),sub=tier()===9?'九星金匾 · 猫城第一面':t===2?'再装 '+(9-tier())+' 次赢金匾':'再装 '+([3,7][t]-tier())+' 次升到'+themes[t+1];
  let out='<div class="shopView">'+icon('decor building'+t)+'<div><b>'+themes[t]+'</b> · 装修 '+tier()+'/9<small>'+sub+'</small></div></div>';
  if(t>0)out+='<div class="palette">'+['原木','樱花','翡翠'].slice(0,t+1).map((s,i)=>button(s+'案板','theme'+i,c.theme===i?'active':'')).join('')+'</div>';
  out+=guestLine();
  decor.forEach(([name,art,perk],i)=>{
    const n=c.items[i];
    let action='<strong>满级</strong>';
    if(n<3){
      const [f,w]=cost(i);
      action=button(icon('fish')+f+' '+icon('decor plank')+w,'buy'+i,(c.fish>=f&&c.wood>=w)?'honey':'');
    }
    out+=row('decor '+art,name+' '+n+'/3','每级 · '+perk,action);
  });
  return out+'<p class="sub">每出 3 碗得 1 块木料，满足客人还有小费。</p>'+TapRewards.offer('wood','领 2 块木料');
}
function teamPage(){
  const c=save.cafe,k=nextTrial();
  let out='<p class="sub">先闯关结识猫咪，再聘为店长。店长加成和猫面花纹可以自由搭配。</p>';
  if(k>=0)out+=TapRewards.offer('trial','试用'+cats[k]+'花纹 30 分钟');
  if(c.trial&&onTrial(c.trial.cat)&&!isUnlocked(c.trial.cat))out+='<p class="sub">'+cats[c.trial.cat]+' 还可试用 '+Math.ceil((c.trial.until-Date.now())/60000)+' 分钟</p>';
  staff.forEach(([trait,perk,price],i)=>{
    let pick='<small>'+catRequirement(i)+'</small>';
    if(c.team[i])pick=c.lead===i?'<strong>当班中</strong>':button('上班','hire'+i);
    else if(isUnlocked(i))pick=button('招募 '+icon('fish')+price,'hire'+i,'honey');
    out+=row(classes[i],cats[i]+' · '+trait,perk,pick);
  });
  return out+'<div class="buttons">'+button('换一只面条猫','cats')+'</div>';
}
function missions(){
  const d=ledger();
  let out='<p class="sub">今天出餐 '+d.served+' 碗 · 最佳连吃 ×'+save.cafe.best+' · 零点换新</p>';
  jobs().forEach(([name,verb,num,goal,prize,art],i)=>{
    const action=d.taken[i]?'<strong>已领</strong>':num>=goal?button('领取','claim'+i,'honey'):button('去玩',i===2?'rush':'work');
    out+=row(art,name+' · '+Math.min(goal,num)+'/'+goal,verb+' '+goal+' 碗 · 鱼干 +'+prize,action);
  });
  out+=row('decor chest','今日全勤箱','全领齐 · 鱼干 +25，木料 +3',d.chest?'<strong>已领</strong>':d.taken.every(Boolean)?button('开箱','chest','honey'):'<strong>'+d.taken.filter(Boolean).length+'/3</strong>');
  return out+guestLine()+TapRewards.offer('gift','加餐箱领 18 条鱼干');
}
function showShop(tab=0,notice=''){
  const c=save.cafe;shopTab=tab;refreshCafe();
  const wallet='<div class="wallet">'+icon('fish')+' 鱼干 '+c.fish+'　'+icon('decor plank')+' 木料 '+c.wood+'</div>';
  const tabs='<div class="buttons shopTabs">'+['装修','猫店长','每日任务'].map((t,i)=>button(t,'tab'+i,i===tab?'active':'')).join('')+'</div>';
  const body=[decorations,teamPage,missions][tab]();
  openCard('shop','我的面馆',wallet+tabs+(notice?'<div role="status" class="shopNote">'+notice+'</div>':'')+body+
    '<button class="textLink" data-do="market">夜市巡游 · 已集 '+nightsDone()+' / 12 碗</button>'+
    '<button class="textLink" data-do="work">'+(ending?'继续出餐':'回到案板')+' ›</button>');
}
function marketMenu(){
  const c=save.cafe;
  let s='<div class="wallet">招牌面 '+nightsDone()+'/12　'+icon('star')+' 金印 '+c.night.filter(m=>m===2).length+'/36</div>';
  s+='<p class="sub">任选一条街，连过三道菜收集招牌面。<br>带上炸虾再铺满，赢得夜市金印。</p><div class="menuGrid">';
  dishes.forEach((name,j)=>{
    const marks=c.night.slice(3*j,3*j+3);
    s+=button(meal(j)+'<b>'+lanes[j]+'</b><small>'+name+'</small><span>'+marks.map(x=>x===2?'★':x?'●':'○').join(' ')+'</span>','street'+j,nightClear(j)?'honey':'');
  });
  s+='</div><div class="buttons">'+button('回到主线','home')+button('我的面馆','shop','honey')+'</div>';
  openCard('market','夜市巡游',s);
}
function street(j){
  const c=save.cafe,marks=c.night.slice(3*j,3*j+3),chosen=nightClear(j);
  let body='<div class="feature">'+meal(j)+'<b>'+dishes[j]+'</b><small>'+(chosen?'已经收录 · 点下方换上招牌':'首通三关送 25 条鱼干、3 块木料')+'</small></div>';
  for(let i=0;i<3;i++){
    const n=j*3+i,b=MARKET[n];
    const tech=b.bell!=null?'铃铛开门':b.pivot?'头尾互换':b.ice?.length?'冰面滑行':b.order?'按号出餐':'寻找炸虾';
    body+='<div class="buttons">'+button(['头盘','主菜','压轴'][i]+' · '+tech+'　'+['去挑战','已出餐','★ 金印'][marks[i]],'night'+n,marks[i]?'':'honey')+'</div>';
  }
  if(chosen)body+=button(c.plate===j?'当前招牌':'设为面馆招牌','plate'+j,'platePick active');
  body+='<button class="textLink" data-do="market">返回夜市</button>';
  openCard('street',lanes[j],body);
}
function nightWin(voice){
  const gold=path.length===b.route.length&&path.includes(b.shrimp),j=arc(level);
  const title=gold?'金印到手！':'客人开饭啦！';
  const copy=gold?'一格没剩，炸虾也送到了。':path.includes(b.shrimp)?'再多铺 '+(b.route.length-path.length)+' 格就拿到金印了。':'下次带上炸虾，再试试满铺。';
  const s='<div class="feature">'+meal(j)+'<b>'+lanes[j]+' · '+dishes[j]+'</b><small>'+copy+'</small></div>'+receipt+
    '<div class="buttons">'+button('再来一碗','replay')+button(level%3===2?'下一条街':'下一道菜','next','honey')+'</div><button class="textLink" data-do="market">招牌面图鉴 · '+nightsDone()+' / 12</button>';
  openCard('win',title,s,true);if(voice)play('mew',1.16,.53);
}
function shopAction(op){
  const i=Number(op.match(/\d+$/)?.[0]),c=save.cafe,d=ledger();
  let note='';
  if(op==='work'){if(ending)nextOrder();else closeModal();return true}
  if(op==='shop'){showShop();return true}
  if(op==='market'){marketMenu();return true}
  if(op.startsWith('night')){start(i,'market');return true}
  if(op.startsWith('street')){street(i);return true}
  if(op.startsWith('plate')&&nightClear(i)){c.plate=i;persist();refreshCafe();street(i);return true}
  if(op.startsWith('tab')){showShop(i);return true}
  if(op.startsWith('video-')){TapRewards.watch(op.slice(6));return true}
  if(op.startsWith('buy')){
    if(c.items[i]>=3)return true;
    const [f,w]=cost(i);
    if(c.fish<f||c.wood<w){
      const lack=[f>c.fish?(f-c.fish)+' 条鱼干':'',w>c.wood?(w-c.wood)+' 块木料':''].filter(Boolean);
      showShop(0,'还差 '+lack.join('和')+'，出餐或做任务都能赚到');return true;
    }
    const old=rank();c.fish-=f;c.wood-=w;c.items[i]++;
    note=decor[i][0]+'升到 '+c.items[i]+' 级！';
    if(rank()>old){c.theme=rank();note='新店开张！解锁了'+themes[rank()]+'和新案板'}
    if(tier()===9)note='恭喜获得九星金匾！';
  }else if(op.startsWith('theme')&&i<=rank()){c.theme=i;note='案板换好啦'}
  else if(op.startsWith('hire')&&isUnlocked(i)){
    if(!c.team[i]){
      if(c.fish<staff[i][2]){showShop(1,'再赚 '+(staff[i][2]-c.fish)+' 条鱼干就可以招募啦');return true}
      c.fish-=staff[i][2];c.team[i]=true;
    }
    c.lead=i;note=cats[i]+' 接班啦！';
  }else if(op.startsWith('claim')){
    const j=jobs()[i];
    if(!d.taken[i]&&j[2]>=j[3]){d.taken[i]=true;c.fish+=j[4];note='领到 '+j[4]+' 条鱼干'}
  }else if(op==='chest'){
    if(d.taken.every(Boolean)&&!d.chest){d.chest=true;c.fish+=25;c.wood+=3;note='全勤奖到手！鱼干 +25，木料 +3'}
  }else return false;
  persist();play('mew',1.2,.35);showShop(shopTab,note);return true;
}
