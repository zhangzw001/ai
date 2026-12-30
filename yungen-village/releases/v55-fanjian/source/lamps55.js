// 渡口十家。索引与十王关卡一一对应。每局只带一份礼，绝不加到真身属性。
const homes55=[
 ['渡口','林艄公','过河钱','首次闪身落地后，立即能再闪一次。','水倒着流，我的船还拴在对岸。','船又开了。往后穿你们这身衣裳的，还有背书箱的，我都不收钱。','过河念书的丫头回来了。她接过我的竹篙，说要先送一船孩子。',[[83,347],[277,291]]],
 ['铁铺','邹小满','炉星','首次完美格挡，追出三把火剑。','师父留下的炉火，快被山风吹灭了。','我把没打完的刀改成了锄头，天亮就给隔壁送去。','今年开荒三十亩。剩下的一点铁，给你打了一枚剑穗扣。',[[276,337],[89,286,1]]],
 ['药庐','陶半夏','回春散','首次跌至半血且仍存活，回复 20% 气血。','药还热着，山路却封了冰。','到家时药还是温的。爹喝完，头一回睡到了天亮。','我收了两个徒弟。学采药之前，先教他们认每家门上的记号。',[[73,308],[185,387],[292,268]]],
 ['染坊','绣娘阿梨','牵丝线','拾取青色灵光的范围从 34 扩至 64。','狐狸点了九盏假灯，哪盏通向我家？','布上那只狐狸，是我照着今晚的月亮绣的。它也该有条路回家。','你走过的小路，如今挂满了蓝布。风一来，山里也有了海。',[[272,301,1],[75,369],[125,264,1]]],
 ['茶棚','周阿婆','醒神茶','前两枚灵光各额外提供 16 点剑意。','河漫过了桌脚，还有客人没回去。','我给你留了一张靠窗的桌子。下回路过，记得坐下喝完。','每回山门大开，都有人来坐你的位子，问第一步该往哪里走。',[[62,366],[179,275,2],[300,375,1]]],
 ['花圃','阿芽','棠花种','首次合招在身旁落下两枚灵光。','我只带了一包种子，能带我一起走吗？','我种了一棵小树，第一朵花开时，给你送上山。','花开得比我还高。摘了一枝压在信里，你闻见没有？',[[293,353],[133,268,1],[60,393],[258,290]]],
 ['望楼','更夫老秦','报晓梆','妖王首次狂暴时，震散飞弹并定身 1.2 秒。','钟绳断了。得赶在落石前叫醒大家。','更鼓响到第三声，最后一家人也跑了出来。','楼上多了一口小钟。村里生了孩子，就敲一下给山里听。',[[70,306,2],[273,394],[295,269,1],[81,392]]],
 ['纸坊','孟小七','千纸鹤','首次万剑后，返还 35 点剑意。','纸鹤都烧着了，只剩这封没送出的信。','信送到了。那位老先生听我念完，又叫我从头再念一遍。','我在教老先生写字。他第一回自己寄出的信，信封上写着山门。',[[288,337,1],[77,394,1],[180,255],[302,396,2]]],
 ['书院','白先生','批注本','每满 12 连击，多蓄 20 合招。每场至多三次。','名册掉进水里，还有几个孩子没点到名。','人都到齐了。孩子们说，应当再把你的名字也写上。','第一堂讲御剑，我问他们为何修行。有个孩子说，想接娘回家。',[[78,379],[284,275,2],[111,271,1],[231,405],[310,324,1]]],
 ['灯塔','守灯人','人间灯','首次承受致命一击时留 1 血，护体 1.5 秒。','我等的那个人已经不在了。还要点灯吗？','我终于知道这盏灯该为谁点了。为下一个还没回家的人。','守灯的人换了一茬。每年这天，还是有人在河边喊你们的名字。',[[295,346,1],[65,288],[182,406,2],[300,268,1],[60,393,2]]]
];
const record55=new WeakMap(),lit55=()=>village55().lights.filter(Boolean).length;
function village55(){
 const raw=G.village55,prev=record55.get(G);
 if(prev&&prev===raw)return prev;
 const lights=homes55.map((_,j)=>{
  let r=raw?.lights?.[j];
  if(!progress().stars[j]||!r||typeof r.by!=='string'||!Number.isFinite(r.best)||r.best<=0)return null;
  return {child:child55(j,r.child),pupil:Number.isInteger(r.pupil)&&r.pupil>=6?r.pupil:-1,read:r.read===true,by:r.by.slice(0,56),id:cleanInt(r.id,1e6),life:cleanInt(r.life,1e7),year:cleanInt(r.year,G.year),best:clamp(r.best,.01,60),pure:r.pure===true}
 });
 let gift=Number.isInteger(raw?.gift)&&lights[raw.gift]?raw.gift:-1;
 const v={lights,gift,muted:!!raw?.muted,last:cleanInt(raw?.last,G.year)};
 record55.set(G,v);G.village55=v;return v
}
function seasons55(){
 const v=village55();
 if(G.year%5||G.year<=v.last)return;
 v.last=G.year;
 const n=lit55();
 if(n)G.herb+=n;
 if(n>=3)G.scroll++;
 if(n>=6)G.insight+=2;
 if(n===10)G.ore+=4
}
function remember55(h){
 const a=village55().lights.map((v,j)=>v&&v.id===h.i&&v.life===lifeGen14(h)?j:-1).filter(i=>i>=0);
 return a.length?'<button class="note55" onclick="villagePage55('+a.at(-1)+')">'+lampIcon55+'<span>护送过 '+a.length+' 户人家<small>'+a.map(j=>homes55[j][0]).join('、')+' · 看家书</small></span>›</button>':''
}
function accept55(d){
 const r=d.route55;if(!r?.done||d.hard)return;
 const a=village55(),j=d.i,b=homes55[j],rec=a.lights[j],best=+r.done.toFixed(2);
 if(rec){
  if(!rec.pure&&r.pure){rec.pure=d.better55=true}
  if(rec.best>best){d.fast55=true;rec.best=best}
 }else{
  d.rescue55=true;
  const by=names(d.h.i)+(d.ally&&d.calls?'、'+names(d.ally.i):'');
  a.lights[j]={child:child55(j,seed55(j)),pupil:-1,read:false,by,id:d.h.i,life:lifeGen14(d.h),year:G.year,best,pure:r.pure};
  if(lit55()===1){a.gift=j;d.wear55=true}
  chapter(d.h,'在'+bosses[j][0]+'救回'+b[1]+'，'+b[0]+'重燃灯火');
  record41('问剑',by+'护送'+b[1]+'归家，收下「'+b[2]+'」',d.h);
  if(d.ally&&d.calls)chapter(d.ally,'与'+names(d.h.i)+'一路护送'+b[1]+'归家');
  if(lit55()===10){d.festival55=true;record41('问剑','十户灯火尽明。山下百姓放灯三夜，渡船不歇。',d.h)}
 }
 if((d.rescue55||d.better55)&&a.lights.every(x=>x?.pure)){
  d.all55=true;record41('问剑','十盏长明。护灯人的名字刻上了渡口石碑。',d.h)
 }
}
function start55(d){
 const a=village55();
 d.homes55=lit55();d.gift55=a.gift;d.procs55=0;d.nextStreak55=12;d.lessonTime55=0;
 if(!d.hard&&!a.muted&&!progress().draft){
  // Keep the first parry lesson uncluttered. Other runs start immediately.
  d.route55={start:d.lesson?2.05:.32,index:0,target:null,wait:0,done:0,pure:false}
 }
}
function station55(d){
 const r=d.route55,v=homes55[d.i][7][r.index];
 return {x:v[0]+(v[2]===1?Math.cos(d.t*1.37+d.i)*19:0),y:v[1]+(v[2]===1?Math.sin(d.t*1.76)*24:0),still:v[2]===2}
}
function path55(d,dt){
 const r=d.route55;
 if(!r||r.done||d.t<r.start)return;
 const road=homes55[d.i][7],q=r.target=station55(d);
 if(r.index>1&&d.i>1){
  const was=r.lock;
  r.lock=locked55(d,r);
  if(r.lock){q.sealed=true;return}
  if(was){fx(d,'ring',q.x,q.y,jade,.45,48);sfx('orb');message('封印已解 · 去接金灯',.86)}
 }
 if(len(q,d.pl)>31){r.wait=0;return}
 if(q.still&&(r.wait+=dt)<.5)return;
 if(!r.index)r.base=[d.motes,d.parry,d.ults,d.calls,d.dashes];
 r.wait=0;r.index++;r.target=null;
 const end=r.index===road.length;
 fx(d,'ring',q.x,q.y,gold,.6,end?88:49);sparks(d,q.x,q.y,gold,end?28:11);
 sfx(end?'block':'orb');
 if(end){
   r.done=d.t;r.pure=!d.hits;
   gain54(d,16);gainRage(d,12);
   message('灯已送达 · 击败妖王即可归家',1.8,'burst52')
 }else{
   r.target=station55(d);r.lock=locked55(d,r);r.target.sealed=!!r.lock;
   if(r.lock)return message('解封 · '+r.lock.text,1.75);
   message(r.index===1?'灯已接住 · 走向下一盏金灯':'护灯 '+r.index+'/'+road.length+' · 继续前行',1.3)
 }
}
function gift55(d,key){
 const g=d.gift55,h=d.pl;
 if(g<0||d.procs55>=(g===4?2:g===8?3:1))return false;
 if(g===0&&key==='dash')d.dashCD=0;
 else if(g===1&&key==='parry'){for(let j=-1;j<=1;j++)shot(d,h.x,h.y,26,'#ff9d62',.06*(j+1),j*70)}
 else if(g===2&&key==='hurt'&&d.hp>0&&d.hp<=d.max*.5)heal(d,20);
 else if(g===4&&key==='orb')gainRage(d,16);
 else if(g===5&&key==='join'){for(let j of [-1,1]){let x=dropOrb(d);x.x=clamp(h.x+j*65,30,330);x.y=clamp(h.y-55,115,410)}}
 else if(g===6&&key==='phase'){d.stun=Math.max(1.2,d.stun);d.missiles.length=0;fx(d,'ring',h.x,h.y,gold,.45,260)}
 else if(g===7&&key==='ult')gainRage(d,35);
 else if(g===8&&key==='combo'&&d.ally&&d.combo>=d.nextStreak55){gain54(d,20);d.nextStreak55+=12}
 else if(g===9&&key==='hurt'&&d.hp<=0){d.hp=1;d.inv=1.5}
 else return false;
 d.procs55++;fx(d,'word',clamp(h.x,58,302),h.y-36,gold,.86,14,homes55[g][2]);return true
}
function stage55(d){
 let r=d.route55;if(!r)return d.gift55<0?'山河问剑 · 同境剑影':'回礼 · '+homes55[d.gift55][2];
 if(r.lock)return '解封 · '+r.lock.text;
 if(r.done)return '已送达 · '+(r.pure?'长明 · ':'')+'击败妖王';
 const n=homes55[d.i][7].length;
 return homes55[d.i][1]+' '+r.index+'/'+n+' · '+(!r.index?'碰金灯接人':r.target?.still?'圈内停半秒':r.index===n-1?'送至灯门':'跟随金灯')
}
function paintRoute55(d,t){
 const r=d.route55;
 if(!r||d.mode!=='fight')return;
 c.save();
 if(r.done){
  if(!d.quiet&&t-r.done<1.9)for(let j=0;j<6;j++){
   let v=(t-r.done)/1.9;c.globalAlpha=Math.sin(v*Math.PI)*.9;
   skyLamp55(c,30+j*59+Math.sin(t*2+j)*7,459-343*v-(j%3)*24,.5+j%3*.28)
  }
 }else if(r.target){
  let q=r.target,x=q.x,y=q.y,p=d.pl,end=r.index===homes55[d.i][7].length-1;
  const col='#ffde83',K=d.quiet?0:t,h=Math.sin(4*K);
  if(r.index){
   const D=len(p,q),vx=(q.x-p.x)/Math.max(1,D),vy=(q.y-p.y)/Math.max(1,D);
   for(let j=0;j<Math.min(D-34,280);j+=16){
    let z=j+(K*32)%16;
    if(z<36||z>D-29)continue;
    orb(p.x+z*vx,p.y+z*vy,1.55,col)
   }
   skyLamp55(c,p.x+(p.x>180?23:-23),p.y-46+h*2,1.32)
  }
  if(r.lock){
    mist39(x,y,39,'#9ca3ff68');
    circle52(x,y,21,'#cebfff',1.3);poly52(x,y,19,4,K*.35,'#aeabf5',1.2);
    circle52(x,y-4,5,'#eee0ff',2.6);box(x-8,y-4,16,13,'#cbc5fb');box(x-1,y-1,2,6,'#584377');
    c.font='bold 12px sans-serif';c.lineWidth=3;c.strokeStyle='#142133';c.textAlign='center';c.fillStyle='#f2e7ff';
    const label=r.lock.text.replace('敌血≤','打到');const tx=clamp(x,69,291);
    c.strokeText(label,tx,y+37);c.fillText(label,tx,y+37);c.restore();return
  }
  mist39(x,y,43,'#ffb12788');circle52(x,y,24+h*1.5,'#ffe68cb5',1.4);
  if(q.still){circle52(x,y,28,'#332a40',3);circle52(x,y,28,'#fff5a4',3,-U/4,U*(Math.min(1,r.wait*2)-.25))}
  c.translate(x,y+h*2);
  if(end){
   for(let i of [-1,1]){
    box(i*12-2,-10,4,23,'#ad4a1f');box(i*12-1,-10,1.7,23,'#ffdd8c');box(i*12-4,11,8,3,gold)
   }
   ray39([[-20,-15],[-13,-12],[13,-12],[20,-15],[14,-9],[-14,-9]],'#ffd283',1,true);
   box(-15,-6,30,2,white);skyLamp55(c,0,3,1.32)
  }else{
   c.save();c.rotate(h*.1);
   box(-1,-20,2,37,gold);box(-6,-14,12,28,'#ffda70');
   c.beginPath();c.ellipse(0,0,11,12,0,0,U);c.fillStyle='#e97422';c.fill();c.strokeStyle='#fff9ae';c.lineWidth=1.7;c.stroke();
   orb(0,0,8,'#ffb126');glint39(0,0,8,white);c.restore()
  }
  const label=q.still?'停半秒':!r.index?'接灯':end?'送达':'引路';
  c.font='bold 12px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#331a23';c.strokeText(label,0,39);c.fillStyle='#fff2ae';c.fillText(label,0,39)
 }
 c.restore()
}
// Player-facing journal and the small permanent entrance on the mountain map.
const lampIcon55='<svg class="lamp55" viewBox="0 0 32 40" aria-hidden="true"><path stroke="#ffe89f" stroke-width="2" d="M16 0v6m0 22v11M10 5h12M10 30h12"/><path fill="#df5530" stroke="#ffcd76" stroke-width="1.4" d="M10 7Q0 12 6 25L10 28H22Q33 18 22 7Z"/><ellipse cx="16" cy="17" rx="6.6" ry="11" fill="#ffa636"/><path fill="#fff3b4" d="m16 10 1.6 5 4 2-4 2-1.6 6-1.6-6-4-2 4-2Z"/></svg>';
function next55(){
 let mail=unread55();if(mail>=0)return mail;
 const a=village55().lights,limit=Math.min(progress().next,9);
 let v=a.findIndex((x,j)=>!x&&j<=limit);
 if(v<0)v=a.findIndex((x,j)=>!x?.pure&&j<=limit);
 return v<0?limit:v
}
function street55(j){
 if(live)return;
 const a=village55(),n=lit55(),p=progress(),m=a.lights.filter(x=>x?.pure).length;
 j=Number.isInteger(j)&&homes55[j]?j:next55();
 const b=homes55[j],r=a.lights[j],open=j<=p.next,here=a.gift===j,wait=r?Math.max(0,r.year+5-G.year):0;
 if(r&&!r.read&&!wait&&!checkSaveConflict14()){r.read=true;save52()}
 const when=r?'第 '+r.year+' 年 · '+esc(r.by)+' 护送':'第'+badge(j)+'帖 · '+bosses[j][0];
 const line=r?(wait?b[5]:b[6]):b[4];
 const st=r?r.pure?'长明':'已归家':open?'待接应':'未通路';
 const tale=r?(wait?'再过 '+wait+' 年会收到回信':'归家五年后的来信'):'途中求助';
 const story='<article class="letter55"><div class="by55"><b>'+b[1]+' · '+b[0]+'</b><span>'+st+'</span></div><small>'+when+'</small><p>'+line+'</p><div class="sign55">— '+tale+'</div>'+
 (r?'<details><summary>渡口留名 · 最快 '+r.best.toFixed(2)+' 秒</summary><p>「'+b[5]+'」</p>'+(wait?'':'<p>「'+b[6]+'」</p>')+'</details>':'')+'</article>';
 const action=p.draft?'先选心法':!open?'先过第'+badge(p.next)+'帖':!r?'出发接人':r.pure?'重走灯路':'挑战长明';
 const board=homes55.map((h,i)=>'<button class="'+(i===j?'look55 ':'')+(a.lights[i]?'home55':'')+'" aria-label="'+h[0]+(a.lights[i]?'已点亮':'未点亮')+'" onclick="villagePage55('+i+')"><b>'+(a.lights[i]&&!a.lights[i].read&&G.year>=a.lights[i].year+5?'信':a.lights[i]?.pure?'✦':a.lights[i]?'◆':i>p.next?'·':badge(i))+'</b>'+h[0]+'</button>').join('');
 const footer='<details class="how55"><summary>乡亲的心意 · 每五年回馈山门</summary><p>每逢第 5、10、15… 年，每户送灵草 1 株。满 3 户另送典籍 1 卷，6 户再送参悟 2 点，10 户再送矿石 4 块。自动入库，重复护送不会多领。</p><p>十王普通帖可护送。碰金灯接人，按指引走进灯门，再打赢这一场。送达前没受过伤就能点亮长明灯。路上受伤仍能护送。遇到紫色封印，按提示出招或压低妖王血量就能解开。接灯前的出招不计入。</p><p>回礼任选一件，只在问剑和天劫生效。关掉灯路仍可带回礼。</p>'+button(a.muted?'恢复战场灯路':'隐藏战场灯路','Jade52.toggleRoad('+j+')')+'</details>';
 const award='<div class="gift55"><div><b>'+b[2]+' · '+(here?'已携带':r?'回礼':'护送回礼')+'</b><small>'+b[3]+'</small></div>'+(r?button(here?'卸下':'携带','Jade52.wear('+j+')',here?'':'on52'):'')+'</div>';
 panel('万家灯火','<div class="folio52 village55"><div class="river55"><canvas id="town55" width="720" height="408" aria-label="十户夜景，点屋顶看家书"></canvas><div class="spark55" role="status" id="spark55"></div>'+(r?button('为恩人放灯','Jade52.release('+j+')','launch55'):'')+'<div>归家 '+n+'/10　长明 '+m+'/10</div></div>'+
 (n===10?'<div class="epilogue55">'+(m===10?'十灯长明 · 渡口刻下了护灯人的名字':'万家灯火 · 今夜渡船不歇')+'</div>':'')+
 '<div class="doors55">'+board+'</div>'+story+people55(j,r)+award+
 '<div class="flex52 journey55">'+button('换弟子','heart52()')+button(action,'Jade52.travel('+j+')','sun52')+'</div><div class="tip55">'+(a.muted?'从这里出发会重新显示灯路':!r?'走近金灯接人，送至灯门后击败妖王':'送达前无伤可点长明灯 · 回礼只带一件')+'</div>'+stele55()+footer+'</div>');
 const canvas=el('town55');
 canvas.onclick=e=>{
  let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*360,y=(e.clientY-b.top)/b.height*204;
  let dx=36,index=-1;
  sites55.forEach(([X,Y,s,l],i)=>{let dist=Math.hypot(x-X,y-Y+s*(12+6*l));if(dist<dx){dx=dist;index=i}});
  if(index>=0)villagePage55(index)
 };
 stream55(canvas,n,j)
}
function wear55(j){
 const a=village55();
 if(live||!Number.isInteger(j)||!a.lights[j]||checkSaveConflict14())return;
 a.gift=a.gift===j?-1:j;save52();sfx('orb');villagePage55(j)
}
function toggle55(j){
 if(live||checkSaveConflict14())return;
 const v=village55();v.muted=!v.muted;save52();villagePage55(j)
}
function travel55(j){
 if(live||!Number.isInteger(j)||!homes55[j]||checkSaveConflict14())return;
 const p=progress();if(p.draft)return go();
 p.selected=Math.min(p.next,j);
 village55().muted=false;save52();go()
}
function after55(j){if(!live||!['summary','failed'].includes(live.mode))return;leave();villagePage55(j)}
function news55(d){
 const b=homes55[d.i],r=d.route55;
 if(!r)return '';
 if(!r.done&&r.lock)return '<small class="miss55">灯门还差一步。'+r.lock.text+'可解封。</small>';
 if(!r.done)return village55().lights[d.i]?'':'<small class="miss55">还可回到'+bosses[d.i][0]+'护送'+b[1]+'。碰金灯接人，送到灯门后取胜。</small>';
 const title=d.all55?'十灯长明':d.festival55?'万家灯火':d.rescue55?b[0]+'亮灯了':d.better55?'长明灯已点亮':d.fast55?'护送新纪录':b[1]+'平安到家';
 return '<div class="gift55 saved55">'+lampIcon55+'<div><b>'+title+' · '+(r.pure?'长明 ✦':'已送达')+'</b><small>'+(d.rescue55?b[1]+'赠「'+b[2]+'」'+(d.wear55?'已携带':' · 在灯火里携带'):'用时 '+r.done.toFixed(2)+' 秒 · '+b[0]+'的家书已存')+'</small></div></div>'
}
function brief55(j){
 const b=homes55[j],r=village55().lights[j];
 return '<button class="note55" onclick="villagePage55('+j+')">'+lampIcon55+'<span>'+b[1]+' · '+(r?r.pure?'长明灯':'已归家':'等你接应')+'<small>'+(r?'回礼 · '+b[2]:b[4])+'</small></span>›</button>'
}
function first55(d){
 d.pause=true;
 const route=d.route55;
 const art='<div class="river55 opening55"><canvas id="intro55" width="720" height="408"></canvas><div>第一帖　鹿鸣渡</div></div>';
 const hints=[['brace','先等金环，点格挡','飞剑自动出手。完美反击可取鹿鸣印。'],...(route?[['lamp','再碰金灯，送艄公回家','点灯或拖动走位，跟着光点走进灯门。']]:[]),['blade','剑意满时点万剑','击败鹿王得 45 灵石，够招一名弟子。']];
 setOverlay('<div class="glass52 intro52 begin55">'+art+'<h2>'+(route?'渡口还有人':'鹿鸣惊山门')+'</h2><p>'+(route?'“师兄，水都倒流了。那条船上还有人！”':'首胜可得一式心法。阵中受伤不损真身。')+'</p><div class="teach52">'+
 hints.map(([k,t,h])=>'<div>'+(k==='lamp'?lampIcon55:icon(k))+'<span><b>'+t+'</b><small>'+h+'</small></span></div>').join('')+'</div><div class="actions52">'+button('回山','Jade52.leave()')+button('拔剑迎战','Jade52.ready()','sun52')+'</div></div>');
 const context=el('intro55').getContext('2d');context.drawImage(vista55(0,village55().lights),0,0);context.scale(2,2);river55(context,0,d.homes55)
}
function roadLink55(d){
 const r=d.route55,g=homes55[d.gift55];
 return (r?'<p>护送'+homes55[d.i][1]+' · '+stage55(d)+'。沿金灯前进。紫锁可按提示提前解开，也可打低妖王血量。送到后取胜。送达前无伤可点长明灯。</p>':'')+(g?'<p>乡亲回礼 · '+g[2]+'　'+g[3]+'</p>':'')
}
function dockLamp55(){
 const n=lit55(),e=el('lamps55'),mail=unread55()>=0;
 if(e.classList.contains('mail55')!==mail){e.classList.toggle('mail55',mail);e.dataset.n=''}
 if(e.dataset.n===String(n))return;
 e.dataset.n=n;
 html('lamps55',lampIcon55+'<span>'+(mail?'家书':'灯火')+'<small>'+n+'/10</small></span>');
 const cv=el('footArt55');
 cv.getContext('2d').drawImage(vista55(n===10?9:0,village55().lights),0,0)
}
// 传灯弟子。名字与家业随村，根骨、灵根、天命与普通寻访同源。
// Generation happens on rescue, never on opening the letter, reroll or reload.
const heirs55=[
 ['林晚渡',10,1,'我想学御剑，好把最后一班船也送过河。'],
 ['邹砚秋',2,4,'炉里那点火，师父让我带到山上。'],
 ['陶知春',13,0,'若我学会了治心病，就先替爹开一方。'],
 ['顾云锦',15,3,'针线能织衣裳，能不能也织出护村的阵？'],
 ['周听雨',6,8,'山里那么冷，师兄们可吃得到热饭？'],
 ['叶棠生',0,6,'想带着小灵兽，去找能在雪地开花的种子。'],
 ['秦更远',14,2,'上回只来得及报信。下回要让落石停在山上。'],
 ['孟折羽',3,10,'我想画出一只纸鹤，再远的路也认得。'],
 ['白行之',19,7,'我把每个孩子的名字，都刻进了剑鞘。'],
 ['宁长照',18,9,'路有尽头。我想看看，比那盏灯更远的地方。']
];
function seed55(j){
 const b=makeBio(heirs55[j][1]);roots11(b);b.age=18+roll(7);
 return b
}
function child55(j,o){
 if(!o||!Array.isArray(o.luck)||!Array.isArray(o.elements))o=seed55(j);
 const v={name:heirs55[j][0],trade:heirs55[j][1],origin:homes55[j][0]+' · 灯火传人'};
 for(const [key,cap] of Object.entries({type:5,grade:4,bone:100,mind:100,root:5,color:359,hair:5,hat:5,age:24}))v[key]=cleanInt(o[key],cap);
 const unique=(a,m,n)=>Array.from(new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<=m))).slice(0,n);
 v.luck=unique(o.luck,23,5);if(!v.luck.length)v.luck=[0];
 v.bone=Math.max(35,v.bone);v.mind=Math.max(35,v.mind);v.age=Math.max(18,v.age);
 v.elements=unique(o.elements,5,4);
 if(v.elements.length!==Math.max(1,4-v.grade)||v.root!==v.elements[0])delete v.elements;
 roots11(v);return v
}
function people55(j,r){
 if(!r)return '';
 const [name,trade,id,quote]=heirs55[j],b=r.child,job=schoolName[actorClass({i:6,model:id})],old=G.people[r.pupil];
 if(r.pupil>=6){
  const matched=old&&!old.fallen&&lifeGen14(old)===0&&old.from55===j;
  return '<div class="gift55 pupil55"><div><b>'+name+' · 已入门</b><small>'+esc(r.by)+'护送的那户人家，后来也有了修士。</small></div>'+(matched?button('小传','soul54('+r.pupil+')'):'')+'</div>'
 }
 if(G.year<r.year+5)return '<small class="tip55">五年后，这家人会举荐一位'+trades[trade]+'上山。</small>';
 const cost=G.stoneWallet14?.[0]||0,full=occupiedNovices14()>=limitPeople();
 return '<div class="pupil55"><div class="offer55">'+avatar52({i:6,model:id})+'<div><b>'+name+' · '+job+'</b><small>'+trades[trade]+' · '+b.age+' 岁</small></div>'+
 button(full?'名额已满':cost<45?'缺 '+(45-cost)+' 灵石':'纳徒 45',full?'sect(0)':cost<45?'veinMenu14()':'Jade52.admit('+j+')',full||cost<45?'':'sun52')+'</div>'+
 '<div class="lineage55">'+badge11(b)+esc(rootLine(b))+'　根骨 '+b.bone+' · 悟性 '+b.mind+'</div><p>“'+quote+'”</p>'+
 '<details><summary>天命与传灯缘分</summary><p>'+esc(ways[b.type])+' · '+b.luck.map(t=>esc(luck[t])).join('、')+'</p>入门花费 45 初品灵石，占一个名额。若当年的执剑人仍在此世，两人初始默契为 1。每户仅举荐一人，普通寻访人选保留。</details></div>'
}
function admit55(j){
 const r=village55().lights[j];
 if(live||!Number.isInteger(j)||!r||r.pupil>=6||G.year<r.year+5||saveConflict14||checkSaveConflict14())return;
 if(occupiedNovices14()>=limitPeople())return note('山门名额已满');
 const before=G.people.length,batch=G.batch,ref=heirs55[j],bio=child55(j,r.child);
 if(G.people.some(h=>h.bio?.name===bio.name))bio.name+='·'+homes55[j][0];
 // Use the same cost, capacity, skill, treasure and autonomy setup as ordinary hires.
 try{G.batch=[{id:ref[2],bio}];hire(0,true,true)}finally{G.batch=batch}
 if(G.people.length!==before+1)return;
 const h=G.people[before],t=G.people[r.id];r.pupil=before;h.from55=j;
 let together=t&&!t.fallen&&lifeGen14(t)===r.life;
 if(together){
  const bonds=ledger54().bonds;bonds[pairKey54(h,t)]=1;
  if(Object.keys(bonds).length>120)delete bonds[Object.keys(bonds)[0]];
  chapter(t,'昔年护送的'+homes55[j][0]+'一脉，今日送来弟子'+names(before))
 }
 chapter(h,'从'+homes55[j][0]+'而来，记得第'+r.year+'年'+r.by+'送家人归来'+(together?' · 默契 1':''));
 record41('问剑',homes55[j][0]+'传灯 · '+names(before)+'拜入山门',h);
 save52();sfx('block');soul54(before)
}
function origin55(h){
 const j=h.from55,v=village55().lights[j];if(!v||v.pupil!==h.i||lifeGen14(h)!==0)return '';
 return '<button class="note55" onclick="villagePage55('+j+')">'+lampIcon55+'<span>'+homes55[j][0]+'传人 · 家书<small>第 '+v.year+' 年，'+esc(v.by)+'曾护送家人归来</small></span>›</button>'
}
function unread55(){return village55().lights.findIndex(r=>r&&!r.read&&G.year>=r.year+5)}
// A lock checks actions performed after escort began. Raw damage can always open it.
// Preserve access to the ordinary ten battles even for solo, no-guard and late saves.
const doors55=[[],[],[[2,0,1,77]],[[2,1,1,73]],[[2,2,1,67]],[[2,3,1,75],[3,0,2,52]],[[2,1,2,72],[3,2,1,54]],[[2,0,2,70],[3,3,1,49]],[[2,2,1,76],[4,4,2,48]],[[2,3,1,76],[3,0,2,58],[4,2,2,40]]];
function locked55(d,r){
 const lock=doors55[d.i].find(v=>v[0]===r.index);
 if(!lock||!r.base)return null;
 let [,key,n,percent]=lock;
 const count=d[['motes','parry','ults','calls','dashes'][key]]-r.base[key];
 if(count>=n||100*d.bossHP<=percent*d.bossMax)return null;
 return {text:(!d.ally&&key===3?'':['拾灵','反击','万剑','合招','闪身'][key]+(n-count)+'次或')+'敌血≤'+percent+'%',percent}
}
function stele55(){
 const n=lit55();if(!n)return '';
 return '<details class="stone55 how55"><summary>渡口留名 · '+n+' 户的救命恩人</summary>'+village55().lights.map((x,j)=>x?button('<span>'+(x.pure?'✦ ':'')+homes55[j][0]+' · '+x.year+' 年</span>'+esc(x.by)+' ›','villagePage55('+j+')'):'').join('')+'</details>'
}
function release55(j){
 const r=village55().lights[j],box=el('spark55');
 if(live||!box||!r||box.childElementCount)return;
 sfx('block');const quiet=deep();
 box.classList.toggle('static55',quiet);
 box.innerHTML=(quiet?'':Array.from({length:7+lit55()},(_,i)=>'<i style="--x:'+((i*47+6)%89)+'%;--lag:'+(i%5*.16)+'s;--drift:'+Math.round(31*Math.cos(i))+'px">'+lampIcon55+'</i>').join(''))+
 '<b>愿'+esc(r.by)+'，一路有灯。</b>';
 setTimeout(()=>box.replaceChildren(),quiet?2300:3900)
}
