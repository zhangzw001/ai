// The projection never moves a real fighter between realms or parties.
// All progress is save-local. A new life starts new bonds, even at the same index.
const vaults54=new WeakMap();
function ledger54(){
 let old=G.twins54,a=vaults54.get(G);
 if(a&&old===a)return a;
 old=old&&typeof old==='object'?old:{};
 const p=progress(),seals=bosses.map((_,i)=>!!p.stars[i]&&old.seals?.[i]===true);
 const valid=i=>Number.isInteger(i)&&i>=0&&i<10&&seals[i];
 const bonds={};
 for(const [key,v] of Object.entries(old.bonds||{}).slice(-120)){
  if(!/^\d+\.\d+~\d+\.\d+$/.test(key)||!Number.isInteger(v)||v<=0)continue;
  let [u,w]=key.split('~').map(x=>x.split('.').map(Number));
  if(u[0]>=w[0]||![u,w].every(([i,g])=>G.people[i]&&!G.people[i].fallen&&lifeGen14(G.people[i])===g))continue;
  bonds[key]=Math.min(5,v)
 }
 const ink=seals.map((v,i)=>{
  const x=v&&old.ink?.[i];
  return x&&typeof x.names==='string'&&Number.isFinite(x.t)?{names:x.names.slice(0,48),year:cleanInt(x.year,1e8),t:clamp(x.t,0,100)}:null
 });
 const i=old.mate;
 a={mate:Number.isInteger(i)&&i>=-2&&i<G.people.length?i:-1,gen:cleanInt(old.gen,999999),
    ink,seals,seal:valid(old.seal)?old.seal:old.seal===-1?-1:seals.indexOf(true),bonds,
    pinned:old.pinned===true};
 vaults54.set(G,a);G.twins54=a;return a
}
const canJoin54=(h,l)=>!!h&&!h.fallen&&!!l&&!l.fallen&&h.i!==l.i&&(h.world||0)===(l.world||0);
const pairKey54=(l,h)=>[l,h].sort((a,b)=>a.i-b.i).map(x=>x.i+'.'+lifeGen14(x)).join('~');
const bond54=(l,h)=>h&&l?ledger54().bonds[pairKey54(l,h)]||0:0;
function companion54(l){
 const a=ledger54();
 if(!l||a.mate===-2)return null;
 const target=G.people[a.mate];
 if(canJoin54(target,l)&&lifeGen14(target)===a.gen)return target;
 // A missing, deceased or ascended companion should never impersonate a new life.
 a.mate=-1;a.gen=0;
 return G.people.find(h=>canJoin54(h,l)&&actorClass(h)===1)||G.people.find(h=>canJoin54(h,l))||null
}
function changePair54(i,route=0){
 if(live||checkSaveConflict14())return;
 const a=ledger54(),h=G.people[i],l=lead();
 if(i!==-1&&i!==-2&&!canJoin54(h,l))return;
 a.mate=i;a.gen=h?lifeGen14(h):0;save52();
 if(route===1)return go();
 if(route===2)return soul54(i);
 pairs54();document.querySelector('#cover section').scrollTop=0
}
const joins54=[
 ['双星连璧','追斩','连发六剑，趁破防再追加两剑'],
 ['磐山护道','护盾','护体 2.6 秒，抵挡一次伤害'],
 ['天雷净海','清弹','落雷扫清飞弹，打断妖王蓄力'],
 ['离火焚印','灼烧','引燃妖王，持续四秒，连烧八次'],
 ['斗转星移','破防','定身破防两秒，立刻刷新格挡'],
 ['百兽归林','聚灵','契灵连击三次，吸取全场灵光'],
 ['一叶回春','疗伤','恢复 25% 气血，再追击两剑'],
 ['斩月追魂','斩杀','重创妖王，目标低于三成气血时威力翻倍']
];
// Objectives can be earned on a repeat visit, separately from stars or first wins.
const runes54=[
 ['鹿鸣','完美格挡',1,d=>d.parry,'恢复 8% 气血','别急着离开红圈，等金环收紧时按格挡。'],
 ['龙息','拾取灵光',2,d=>d.motes,'追加三道火剑','六连击会落下灵光，走到青色光点上拾取。'],
 ['霜麟','施展合招',1,d=>d.calls,'护体 1.2 秒','带一名同界弟子，拾取灵光和完美格挡都能更快合招。'],
 ['狐灯','最高连击',18,d=>d.maxCombo,'在身边凝聚两枚灵光','先攒满剑意，趁弹幕密集时以万剑续上连击。'],
 ['潮生','释放万剑',2,d=>d.ults,'获得 28 剑意','看准时机尽早释放第一次万剑，再去拾取灵光。'],
 ['碧鳞','完美格挡',2,d=>d.parry,'击碎场上全部飞弹','不要躲开全部飞弹。挡住两波，留意格挡冷却。'],
 ['镇岳','拾取灵光',4,d=>d.motes,'三秒内伤害提升 18%','阵墙只留一条路，御兽师可隔阵摄取灵光。'],
 ['金乌','无伤合招',1,d=>d.hits?0:d.calls,'同时刷新闪身与格挡','带上体修。护盾抵挡的攻击不计入受击。'],
 ['天门','三式俱全',3,d=>Number(d.parry>0)+Number(d.calls>0)+Number(d.ults>0),'追加一记破防反击','一战内完美格挡、合招、万剑各至少一次。'],
 ['吞霞','施展合招',2,d=>d.calls,'清除万剑冷却并回 35 剑意','早些用掉第一次合招，借格挡和灵光蓄满第二次。']
];
const count54=()=>ledger54().seals.filter(Boolean).length;
function objective54(d){
 const a=runes54[d.i];
 if(d.i===8)return (d.parry?'✓':'')+'反击 '+(d.ults?'✓':'')+'万剑 '+(d.calls?'✓':'')+'合招';
 return d.i===7&&d.hits?'已受击 · 仍可通关':a[1]+' '+Math.min(a[2],a[3](d))+'/'+a[2]
}
function award54(d){
 const a=ledger54(),r=runes54[d.i];
 if(d.calls&&d.ally&&canJoin54(d.ally,d.h)){
  const key=pairKey54(d.ally,d.h);
  if(d.bond<5){
   d.closer=true;
   const v=d.bond+1;
   delete a.bonds[key];a.bonds[key]=v;
   const ids=Object.keys(a.bonds);if(ids.length>120)delete a.bonds[ids[0]];
   if(v===1||v===5)record41('问剑','与'+names(d.h.i)+'合招击破'+names39[d.i]+' · 默契 '+v+'/5',d.ally)
  }
 }
 if(d.hard||a.seals[d.i]||r[3](d)<r[2])return false;
 a.seals[d.i]=true;d.newSeal=true;
 a.ink[d.i]={names:names(d.h.i)+(d.ally&&d.calls?'与'+names(d.ally.i):''),year:G.year,t:+d.t.toFixed(2)};
 if(full54()){
  d.resonance=true;
  record41('问剑','十印归山，丹峰、剑峰、栖灵峰自此共传道法。',d.h)
 }
 if(count54()===1){a.seal=d.i;d.equipped=true}
 record41('问剑','收下「'+r[0]+'印」 · '+names39[d.i]+'的剑影愿相随',d.h);
 return true
}
function oathStart54(d){
 const a=ledger54(),ally=companion54(d.h),bond=bond54(d.h,ally);
 Object.assign(d,{ally,bond,charge:30+3*bond,callCD:0,calls:0,ults:0,
  rune:a.seal,trial:!d.hard&&!a.seals[d.i],flame:0,boost:0,projection:0,coat:0,lesson:!!(d.intro&&d.i===0),
  style54:ally?actorClass(ally):-1,lastCause:'',lastHitTime:0});
 const box=el('help52');
 if(!ally){
  box.innerHTML='<span>独行 · 拖动走位，飞剑自动攻击</span>'+button('招式说明','Jade52.hold()');return
 }
 const style=joins54[d.style54];
 box.innerHTML='<button id="duet54" aria-label="施展合招" style="--tone:'+arts[d.style54][3]+'">'+avatar52(ally)+
 '<span class="call54"><span>'+esc(names(ally.i))+' · '+style[0]+'</span><i><b id="power54"></b></i></span>'+
 (d.rune>=0?kingIcon(d.rune):'')+'<span class="right54"><b id="speak54"></b><small id="gain54"></small></span></button>';
 el('duet54').onpointerdown=e=>{e.preventDefault();call54()};
 el('duet54').onclick=e=>{if(e.detail===0)call54()}
}
function gain54(d,n){
 if(d.ally)d.charge=Math.min(d.charge+n,100)
}
function call54(){
 const d=live;
 if(!d||!d.ally||d.mode!=='fight'||d.pause||d.hp<=0||d.bossHP<=0)return;
 if(d.callCD>0||d.charge<100){
  message(d.callCD>0?'合招还需 '+tenths52(d.callCD)+' 秒':'拾灵光或完美格挡，加快合招蓄力',1.35);return
 }
 const k=d.style54,r=d.rune,col=arts[k][3],p=d.pl,b=d.boss;
 d.charge=0;d.calls++;gift55(d,'join');d.callCD=5.4;d.projection=1.18;
 const sign=p.x<180?1:-1;
 const x=clamp(p.x+sign*64,35,325),y=clamp(p.y-35,132,418);
 d.allyPos={x,y,sign};
 function volley(n,dmg,hue=col){
  for(let i=0;i<n;i++)shot(d,x,y,dmg,hue,.055*i,(i-(n-1)/2)*31)
 }
 function clear(){
  for(let m of d.missiles)sparks(d,m.x,m.y,col,3);
  d.missiles=[]
 }
 if(k===0)volley(d.stun>0?8:6,23);
 if(k===1){d.coat=2.6;volley(1,58);fx(d,'ring',p.x,p.y,col,.6,65)}
 if(k===2){clear();d.threats=[];d.nextBoss=Math.max(d.nextBoss,.8);volley(1,95);fx(d,'line',b.x,b.y,col,.3,U/4,7)}
 if(k===3){d.flame=8;d.emberAt=0;volley(1,35)}
 if(k===4){d.stun=Math.max(d.stun,2);d.guardCD=0;volley(2,33)}
 if(k===5){volley(3,d.pet>=0?35:31);for(let o of d.orbs){o.x=p.x;o.y=p.y}}
 if(k===6){heal(d,25);volley(2,29)}
 if(k===7)volley(1,d.bossHP<d.bossMax*.3?228:114);
 if(r===0)heal(d,8);
 if(r===1)volley(3,17,tint39[r]);
 if(r===2)d.inv=Math.max(d.inv,1.2);
 if(r===3)for(let a of [-1,1]){const t=dropOrb(d);t.x=clamp(p.x+58*a,25,335);t.y=clamp(p.y-52,112,427)}
 if(r===4)gainRage(d,28);
 if(r===5)clear();
 if(r===6)d.boost=3;
 if(r===7)d.dashCD=d.guardCD=0;
 if(r===8){d.stun=Math.max(d.stun,.8);volley(1,66,gold)}
 if(r===9){d.ultCD=0;gainRage(d,35)}
 fx(d,'ring',x,y,col,.57,80);sparks(d,x,y,col,18);sfx('block');
 message(joins54[k][0]+(r>=0?' · '+runes54[r][0]+'印':''),1.16,'burst52')
}
function tickOath54(d,dt){
 d.projection=Math.max(0,d.projection-dt);d.callCD=Math.max(0,d.callCD-dt);
 d.boost=Math.max(0,d.boost-dt);d.coat=Math.max(0,d.coat-dt);
 if(d.flame&&(d.emberAt-=dt)<=0){d.flame--;d.emberAt=.5;strike(d,16,'burn','#ffae70');fx(d,'ring',d.boss.x,d.boss.y,'#ffa479',.29,42)}
}
function spirit54(d){
 if(d.projection<=0||!d.ally||d.cleared)return;
 const t=1-d.projection/1.18,{x,y,sign}=d.allyPos,col=arts[d.style54][3],p=d.pl;
 const fade=Math.min(1,d.projection*3),dx=d.quiet?0:sign*43*Math.pow(1-t,8);
 c.save();c.globalAlpha=fade*.85;
 if(d.rune>=0){
  const rx=clamp(x+sign*48,35,325),ry=clamp(y-39,142,421);
  c.save();c.globalAlpha=fade*.74;mist39(rx,ry-18,47,tint39[d.rune]+'61');
  king39(d.rune,rx,ry,1.03,t,t<.5?t*2:-1,0);c.restore()
 }
 if(!d.quiet){
  ray39([[p.x,p.y],[x+dx,y]],col+'79',2.5);
  for(let n=0;n<5;n++){
   const u=(n/5+t*2)%1;
   glint39(p.x+(x+dx-p.x)*u,p.y+(y-p.y)*u,2.6,col)
  }
 }
 signature54(d,t,x+dx,y,col);c.translate(x+dx,y);c.scale(1,.44);glyph52(0,0,35,t*4,col,true);c.scale(1,1/.44);
 if(heroes40.naturalWidth)portrait40(d.ally,0,3,54,d.t);
 c.restore()
}
function oathHud54(d){
 const r=runes54[d.i],done=r[3](d)>=r[2];
 const goal=d.trial?r[0]+'印 · '+objective54(d):d.hard?'天劫 · '+(d.n-9)+' 重':'剑谱 · '+starText(progress().stars[d.i]);
 set('goal54',d.i===8&&d.trial?objective54(d):goal);
 el('goal54').classList.toggle('done54',!!d.trial&&done);
 if(!d.ally)return;
 const ready=d.charge>=100&&d.callCD<=0;
 el('duet54').classList.toggle('lit54',ready);
 fill54('power54',d.charge/100);
 set('speak54',ready?'合招 · '+joins54[d.style54][1]:'合招 '+Math.floor(d.charge)+'%');
 set('gain54',d.coat>0?'护体 '+tenths52(d.coat)+' 秒':d.callCD>0?'冷却 '+tenths52(d.callCD)+' 秒':ready?'点击释放':d.charge>=80?'再拾灵光':'拾灵光 · 反击')
}
function fill54(id,u){
 const node=el(id),v=clamp(u,0,1).toFixed(3);
 if(node._fill!==v){node._fill=v;node.style.transform='scaleX('+v+')'}
}
function assistNote54(d){
 const k=d.style54;
 return k<0?'独行 · 回山可在「弟子」里选择同界同门。':esc(names(d.ally.i))+' · '+joins54[k][0]+'，'+joins54[k][2]+'。攻击蓄力，拾取灵光 +24，完美格挡 +45。满后点下方合招或按 L。'+(d.rune<0?'':'<br>'+runes54[d.rune][0]+'印 · 合招时'+runes54[d.rune][4]+'。')
}
// The guard cue includes moving shots. Solve the same circle contact as the simulation.
// Only predict the current position. A player can still step out of the line of fire.
function projectile54(d){
 let earliest=Infinity;
 for(const m of d.missiles){
  const x=d.pl.x-m.x,y=d.pl.y-m.y,r=m.r+8,dot=x*m.vx+y*m.vy,sq=m.vx*m.vx+m.vy*m.vy;
  if(dot<=0||!sq)continue;
  const det=dot*dot-sq*(x*x+y*y-r*r);
  if(det<=0)continue;
  const eta=Math.max(0,(dot-Math.sqrt(det))/sq);
  if(eta<m.ttl&&eta<=counterWindow(d)&&eta<earliest)earliest=eta
 }
 return earliest===Infinity?null:{life:earliest}
}
function hindsight54(d){
 if(d.hp>0)return '时间耗尽。先拾灵光补剑意，妖王破防时再合招、放万剑。';
 const tip=d.lastCause==='飞弹'?'看准迎面飞弹，在金色反击提示出现时格挡。':d.lastCause==='冲阵'?'顺着线跑仍会受伤，朝红带侧面闪身。':'贴着红圈边缘走，落地前向圈外闪身。';
 return '第 '+d.lastHitTime.toFixed(1)+' 秒被'+d.lastCause+'击中。'+tip+(d.ally&&d.charge===100&&!d.callCD?'合招已经蓄满，可提早用掉。':'')
}
