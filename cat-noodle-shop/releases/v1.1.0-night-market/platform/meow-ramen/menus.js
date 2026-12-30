'use strict';
function icon(kind){
  return '<i class="sprite '+kind+'" aria-hidden="true"></i>';
}
function button(text,action,style=''){
  return '<button class="key '+style+'" data-do="'+action+'">'+text+'</button>';
}
function openCard(type,title,body,locked=false){
  gesture=null;modalType=type;
  $('notice').classList.remove('show');
  $('modalTitle').textContent=title;
  $('close').hidden=locked;
  $('dialogBody').innerHTML=body;
  if(!page.open)page.showModal();
  page.querySelector('.paper').scrollTop=0;
}
function dismiss(){
  if(TapRewards.active())return;
  if(modalType==='pause'){resumeRush();return}
  if(modalType==='win'||modalType==='results')return;
  if(ending){showWin(false);return}
  closeModal();
}
page.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
page.addEventListener('click',e=>{if(e.target===page)dismiss()});
$('close').onclick=dismiss;
function showLevels(part=Math.floor(level/30)){
  let html='<div class="stamps">已出餐 '+progress()+' / '+ORDERS.length+'　'+icon('star')+stars()+' / '+ORDERS.length+'</div>';
  html+='<div class="pages">';
  for(let i=0;i<3;i++)html+=button((1+i*30)+'–'+(30+i*30)+' 关','page'+i,part===i?'active':'');
  html+='</div>';
  for(let j=part*5;j<part*5+5;j++){
    html+='<section class="chap"><h3>'+chapterNames[j]+'</h3><div class="chapGrid">';
    for(let k=0;k<6;k++){
      const i=j*6+k;
      const mark=save.medals[i]===2?icon('star'):save.medals[i]?'<svg><use href="#check"/></svg>':'';
      html+=button((i+1)+mark,'level'+i,mode==='story'&&i===level?'active':'');
    }
    html+='</div></section>';
  }
  const daily=save.daily[day()]||0;
  html+='<div class="buttons extras">'+button(icon('ramen')+(daily===2?'加餐满铺':daily?'加餐完成':'每日加餐'),'daily')+button(icon('treat watch')+'60 秒抢单','rush','honey')+'</div>';
  html+='<div class="buttons">'+button('我来出题','create')+button('输入猫码','enter')+'</div>';
  html+='<div class="buttons">'+button(icon('decor building0')+' 我的面馆','shop')+button(meal(2)+'夜市巡游','market','honey')+'</div>';
  if(mode!=='story')html+='<button class="textLink" data-do="home">回到第 '+(save.level+1)+' 关</button>';
  openCard('levels','选一碗面',html);
}
function catRequirement(i){
  return ['入店就送','通关 3 关','6 颗金爪星','通关 15 关','通过双猫关','12 颗金爪星','抢单出 4 碗'][i];
}
function showCats(){
  let html='<div class="stamps">已出餐 '+progress()+' 碗　'+icon('star')+stars()+' 颗</div><div class="wardrobe">';
  for(let i=0;i<cats.length;i++) {
    const unlocked=canWear(i);
    const desc=onTrial(i)&&!isUnlocked(i)?'试用中':unlocked?(i===save.skin?'正在上班':'点击换猫'):catRequirement(i);
    html+=button(icon(classes[i])+cats[i]+'<small>'+desc+'</small>','skin'+i,save.skin===i?'active':unlocked?'':'locked');
  }
  html+='</div><p id="catLine" class="sub">选一只猫，它的花纹会跟着面条一起拉长。</p>';
  html+='<div class="buttons">'+button('去面馆选店长','tab1','honey')+'</div>';
  openCard('skins','今天谁当面条',html);
}
function showGuide(){
  const guides=[
    [classes[save.skin],'<b>拉猫面</b>　拖猫头上下左右走，或点相邻格。松手后还能接着拉。'],
    ['fish','吃光小鱼干，再钻进面碗。鱼干有编号时，按顺序吃。'],
    ['boxcat','绕开睡猫，也别穿过自己。沿猫身原路往回滑就能缩短。'],
    ['star','连面碗在内，铺满所有能走的格子，就能拿金爪星。'],
    ['warp','紫鱼板成对传送。松手，从另一块鱼板上的猫头继续拉。']
  ];
  if(touring())guides.unshift(['treat shrimp','吃完鱼就能通关。带上炸虾多得一块木料，再铺满就能拿金印。每条街三关全过，解锁一碗独家招牌面。']);
  if(expression())guides.unshift(['ramen','从任意格起笔，画出至少 7 格。点「出题」就能生成一串猫码。']);
  if(b.dual)guides.unshift([classes[2],'点猫尾巴或「换头」，让尾巴变成猫头，从另一端继续拉。']);
  if(b.bell!=null)guides.unshift(['treat bell','拿金铃铛打开红门，撤回拿铃的那一步，门会重新锁上。']);
  if(b.ice?.length)guides.unshift(['treat ice','踩冰后直滑到下一格木板。前面被挡时滑不进去。撤销会退回整段。']);
  if(b.arrows?.length)guides.unshift(['treat fan','绿色箭头会自动把猫吹向所指方向。连续箭头可以带你转弯。']);
  if(b.twin)guides.unshift(['black','两只猫方向相反，拖任意一只都行。吃光鱼干，两只猫一起进碗。']);
  let html='<div class="guidebox">'+guides.map(([art,text])=>'<div class="guide">'+icon(art)+'<span>'+text+'</span></div>').join('');
  if(!b.dual&&level<18)html+='<p class="sub">第 19 关起，猫头和尾巴还能互换。</p>';
  html+='<div class="buttons">'+button('选关','levels')+button('开吃','close','honey')+'</div></div>';
  openCard('help','怎么拉面',html);
}
function showWin(voice=true){
  if(touring())return nightWin(voice);
  const perfect=path.length===b.route.length;
  const daily=mode==='daily',friend=mode==='friend';
  const finishAll=progress()===ORDERS.length&&mode==='story';
  let title=perfect?'满格招牌面！':'开饭啦！';
  if(finishAll)title=stars()===ORDERS.length?'金爪大厨！':'九十碗出齐！';
  const comments=[
    '客人说面有点长。它还在长。','汤里有根猫毛。整根都是。','客人要加面，猫往前挪了一格。','本店的面条会自己回碗。','客人问能不能加蛋，猫说加鱼。','今日面条，呼噜声特别响。'
  ];
  let review=comments[level%comments.length];
  if(b.twin)review='明明点了一碗，怎么上来两只猫？';
  else if(b.bell!=null)review='叮！门开了，香味先跑了出去。';
  else if(b.arrows?.length)review='风有点大，面条自己拐弯了。';
  else if(b.ice?.length)review='您点的冷面，一路滑到桌边。';
  const msg=perfect?review:'再多铺 '+cells(b.route.length-path.length)+' 格，就能拿到金爪星。';
  let html='<div class="medal">'+icon(classes[save.skin]+' kitten')+icon('ramen')+(perfect?icon('star'):'')+'</div>';
  html+='<div class="message">'+msg+'</div><div class="receipt"><span>'+icon('fish')+b.fish.length+' / '+b.fish.length+'</span><span>'+icon('star')+cells(path.length)+' / '+cells(b.route.length)+' 格</span></div>';
  html+=receipt;
  if(save.winner>0)html+='<button class="textLink" data-do="cats">'+cats[save.winner]+' 来报到了，点这里换猫</button>';
  const next=daily?'回到主线':friend?'我也出题':level===ORDERS.length-1?'查看关卡':'下一关';
  html+='<div class="buttons">'+button(perfect?'再来一碗':'挑战满铺','replay')+button(next,friend?'create':level===ORDERS.length-1&&!daily?'levels':'next','honey')+'</div>';
  html+='<button class="textLink" data-do="'+(friend?'share':'levels')+'">'+(friend?'查看这碗的猫码':'选关 · 每日加餐 · 我来出题')+'</button>';
  openCard('win',title,html,true);
  if(voice)play('mew',meows[save.skin],.52);
}
function readChallenge(str){
  const code=str.toUpperCase().trim().replace(/^猫码[\s：:]*/,'');
  if(!/^[A-Y]{7,25}$/.test(code))return null;
  const route=Array.from(code,s=>s.charCodeAt(0)-65);
  if(new Set(route).size!==route.length)return null;
  for(let k=1;k<route.length;k++){
    const a=route[k-1],c=route[k];
    if(Math.abs(a%5-c%5)+Math.abs(Math.floor(a/5)-Math.floor(c/5))!==1)return null;
  }
  const count=route.length>18?5:3;
  const fish=Array.from({length:count},(_,k)=>route[Math.floor((k+1)*(route.length-1)/(count+1))]);
  return {size:5,route,fish,pivot:0,gates:[],order:false};
}
function makeChallenge(){
  if(path.length<7){say('猫面再拉长一点，至少要 7 格');return}
  currentCode=path.map(v=>String.fromCharCode(65+v)).join('');
  save.own=currentCode;persist();shareChallenge();
}
function shareChallenge(){
  const challenge=readChallenge(currentCode);
  if(!challenge)return;
  const desc=challenge.route.length+' 格猫面，'+challenge.fish.length+' 条小鱼，能一笔铺满吗？';
  let html='<p>'+desc+'</p><p class="sub">把猫码发给朋友。在这款游戏的选关页点「输入猫码」，就能挑战同一碗面。</p>';
  html+='<input id="pass" class="codebox" aria-label="猫码" readonly value="'+currentCode+'"><div class="buttons">'+button('复制猫码','copy')+button('自己试玩','playCode','honey')+'</div><p id="copyResult" class="sub" role="status"></p>';
  openCard('share','藏好路线啦',html);
}
function enterChallenge(){
  let html='<p>粘贴朋友的猫码，就能还原这碗面。</p><input id="pass" class="codebox" aria-label="输入猫码" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="7 到 25 位字母" maxlength="32">';
  html+='<p class="sub" id="copyResult" role="status"></p><div class="buttons">'+button('返回选关','levels')+button('开始挑战','accept','honey')+'</div>';
  if(save.own)html+='<button class="textLink" data-do="own">我上次出的题</button>';
  openCard('enter','输入猫码',html);
  $('pass').onkeydown=e=>{if(e.key==='Enter')acceptCode()};
}
function acceptCode(){
  const route=readChallenge($('pass').value);
  if(!route){$('copyResult').textContent='猫码不完整或路线断开了，请核对字母。';return}
  currentCode=route.route.map(v=>String.fromCharCode(65+v)).join('');
  start(level,'friend',currentCode);
}
async function copyCode(){
  const field=$('pass'),status=$('copyResult');
  field.focus();field.select();field.setSelectionRange(0,field.value.length);
  status.textContent='猫码已选中，长按即可复制';
}
const menuActions={
  beginRush,resumeRush,cashout,rush:introRush,
  replay,levels:showLevels,close:dismiss,next:nextOrder,cats:showCats,home,
  daily:()=>start(level,'daily'), create:()=>start(level,'create'),
  share:shareChallenge,copy:copyCode,playCode:()=>start(level,'friend',currentCode),
  enter:enterChallenge,accept:acceptCode,own:()=>{currentCode=save.own;shareChallenge()}
};
$('dialogBody').addEventListener('click',e=>{
  const op=e.target.closest('[data-do]')?.dataset.do;
  if(!op||TapRewards.active()||shopAction(op))return;
  if(op.startsWith('page'))return showLevels(Number(op.slice(4)));
  if(op.startsWith('level')&&op!=='levels')return start(Number(op.slice(5)));
  if(op.startsWith('skin')){
    const i=Number(op.slice(4));
    if(!canWear(i)){
      const prompts=['','再通关 '+(3-progress())+' 关','还差 '+(6-stars())+' 颗金爪星',
        '再通关 '+(15-progress())+' 关','试试第 43 关，任意双猫关都算',
        '还差 '+(12-stars())+' 颗金爪星','60 秒抢单单局出 4 碗，当前最多 '+save.bestServed+' 碗'];
      $('catLine').textContent=prompts[i];
      return;
    }
    save.skin=i;persist();play('mew',meows[i],.58);
    dismiss();if(!ending)signal('今天由'+cats[i]+'来当面条');
    return;
  }
  if(menuActions[op])menuActions[op]();
});
function init(){
  for(let i=0;i<24;i++){
    const dot=document.createElement('i');
    dot.className='mote';
    const r=1+Math.random()*3.2;
    dot.style.cssText='width:'+r+'px;height:'+r+'px;top:'+Math.random()*105+'%;left:'+Math.random()*98+'%;animation-delay:-'+i*.67+'s;animation-duration:'+(5+Math.random()*5)+'s';
    $('atmosphere').append(dot);
  }
  initCafe();
  layout();
  updateMusic();
  home();
  requestAnimationFrame(frame);
}
init();
