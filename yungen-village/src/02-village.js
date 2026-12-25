let G,fast=1,paused=false,modal='',particles=[],clock=0,focusId=0,act=1,dir=0,flashTimer
const names=i=>G?.people?.[i]?.rounds?G.people[i].bio.name:roles[i][0],limit=h=>needQi(h),hpmax=h=>vitality13(h),rawLife13=h=>135+14*h.lv+2*Object.keys(G.medals||{}).length+(h.blood==1?25:0)+Math.floor((h.bio?.bone||0)/4)+(has(h,8)?35:0)+(has(h,11)?30:0)+gear(h,1)+bonus(h,1)+(h.imm||0)*10+(h.tonic||0)*12+h.lv*17+(h.feat==1?30:0)+(h.sub||0)*6+(h.i==1?36:0)+G.lv[0]*6,alive=()=>F.team.map(i=>G.people[i]).filter(h=>h.hp>0)
function fresh(){particles=[];paused=false;edit=false;
G={v13:true,time:0,cash:0,herb:15,lv:[1,1,1,1,1,1],qi:[2,2,2],log:[],wins:0,kills:0,team:[],mob:[],phase:'待命',wait:0,auto:true,sales:0,queue:[],people:[],bonus:0}
G.open=0;G.version7=true;foundation();for(let t of G.towns)t.lots=Array(64).fill(null);syncTown();initLoot();resetFronts();initialize();populate();for(let i=0;i<6;i++){let h={i,x:[90,150,222,50,200,280][i],y:i<3?290:210,hp:96,lv:0,xp:0,mode:'闲逛',path:[],timer:.3+i*.35,dir:0,action:0,anim:0,duration:1,job:0,round:0};G.people.push(h);h.hp=hpmax(h);person(h);h.hp=hpmax(h);lifeStart(h)}
populate();awakenWorld();startStory();grantStarterTreasure14();initRoam();syncTown();init14();left=-180;cam=-430;zoom=.5;log('山门初开 · 出征可引双王合阵');sendAll()
}
const key='yun_deep19'
// 保存主键保持兼容；每次写入前核对读取过的主档，避免旧标签覆盖新进度。
let saveTimer14=0,saveWarn14=false,saveBoot14=true,saveConflict14=false,saveBaseline14=null,saveLast14=0,backupLast14=0,skipRecoveryBackup14=false;
function checkSaveConflict14(){
 if(saveBoot14||saveConflict14)return saveConflict14;
 try{if(localStorage.getItem(key)!==saveBaseline14){saveConflict14=true;paused=true;note('另一页面已更新此存档，本页暂停且停止写入；请导出本页或重新加载')}}catch{}
 return saveConflict14
}
function backupSave14(raw,force=false){
 if(!raw||!validSave14(parseSave14(raw)))return;
 if(!force&&Date.now()-backupLast14<60000)return;
 let old=localStorage.getItem(key+'_backup1');if(old===raw)return;
 if(old)localStorage.setItem(key+'_backup2',old);
 localStorage.setItem(key+'_backup1',raw);backupLast14=Date.now()
}
function flushSave14(){if(patrolContext23!==null){patrolSave23=true;return}
 if(saveTimer14){clearTimeout(saveTimer14);saveTimer14=0}
 if(saveBoot14||checkSaveConflict14())return;
 try{syncStoneWallet14();let next=JSON.stringify(G);if(next!==saveBaseline14){if(!skipRecoveryBackup14){try{backupSave14(saveBaseline14)}catch{}};localStorage.setItem(key,next);saveBaseline14=next;if(skipRecoveryBackup14){backupLast14=Date.now();skipRecoveryBackup14=false}}saveLast14=Date.now();saveWarn14=false}
 catch{if(!saveWarn14){saveWarn14=true;try{note('存档空间不足或未开放，进度暂未落盘；请导出存档')}catch{}}}
}
function save(now){if(patrolContext23!==null){patrolSave23=true;return}if(saveBoot14||saveConflict14)return;if(now){flushSave14();return}if(!saveTimer14)saveTimer14=setTimeout(flushSave14,600)}
function canTakeTask14(h,kind='normal'){
 return !!h&&!realmWorkBusy34(h)&&!h.fallen&&!h.deep19&&!h.pillJob22&&!h.rolling&&!injured(h)&&h.hp>0&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&h.line==null&&h.mode!=='返村'&&h.mode!=='做工'&&h.mode!=='炼丹备药'&&(kind==='bind'||!h.bindPending13)
}
function waitBind14(h){if(!h.bindPending13||!canTakeTask14(h,'bind'))return false;h.mode='等待结契';h.path=[];h.pending=null;h.timer=1;G.queue=G.queue.filter(i=>i!==h.i);return true}

function log(s){if(patrolContext23!==null)s=planes[patrolContext23]+" · "+s;G.log.unshift([Math.floor(G.time),s]);G.log.length=Math.min(G.log.length,60)}
function note(s){if(patrolContext23!==null)return;clearTimeout(flashTimer);$('note').textContent=s;$('note').hidden=false;flashTimer=setTimeout(()=>$('note').hidden=true,1800)}
function effect(h,s,f=cream){if(patrolContext23!==null)return;particles.push({x:h.x,y:h.y-33,s,f,age:0})}
function animate(h,a,duration){h.action=a;h.anim=duration;h.duration=duration}
function route(h,mode,path){h.mode=mode;h.path=path;h.timer=0;h.anim=0;h.action=0}
function road(h,x,y){return [[x,y]]}
function gather(h){let x=30+(Math.floor(h.i/3)%6)*60,y=[130,210,290][h.i%3];route(h,'归位',road(h,x,y))}
function ready(h){if(waitBind14(h))return;if((h.world||0)!==plane()||cap11(h)<wildBounds20()[0])return lifeStart(h);if(h.fallen||h.deep19||puppetBusy14(h)||veinGuardBusy14(h))return;if(G.opts.storm&&(!G.safeStorm||h.lv<2)&&trialReady(h)&&h.line==null)return rollTrial(h);h.since=G.time;h.mode='候队';if(!G.queue.includes(h.i))G.queue.push(h.i);h.timer=3;h.dir=0}
function dispatch(){
if(G.travel!=null||!G.auto||F.team.length||!G.queue.length||F.wait>0)return
F.team=pickTeam();if(!F.team.length)return;if(!F.team.every(i=>cap11(G.people[i])>=wildBounds20()[0])){for(let i of F.team)lifeStart(G.people[i]);F.team=[];F.wait=2;return}order();takeHerd(F);F.wantForm20=formWanted20(F);F.form20=0;F.formPrepared20=false;F.phase='集结';F.team.forEach((id,j)=>{let h=G.people[id];h.line=F.id;h.slot=j;h.strike=0;h.burn15=0;h.rescue=false;h.pending=null;route(h,'集结',road(h,151+j*29,290))})
log(F.team.map(names).join('、')+' 结队')
}
function visit(h,b){h.job=b;let pos=door(b,h);route(h,"赶路",road(h,...pos))}
function arrive(h){
if(waitBind14(h))return;
if(h.mode=='赴工')return startWork(h)
if(h.mode=='访友')return greet(h)

if(h.mode=='赶路'){
let b=h.job;h.dir=2;h.timer=2.4
if(b==1||b==4){h.mode='修炼';animate(h,3,2.4)}
else if(!G.lv[b]){h.mode='消费';h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*.5));h.life.food=90;if(b===0)effect(h,'野炊','#cceead')}
else{h.mode='消费';let cost=4+G.lv[b]+(temper(h)==1?2:0);if(!spendLifeStone14(cost)){if(b===0){h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*.5));h.life.food=90}return}G.sales+=cost;civil12(h,3);effect(h,'-'+cost+'初品灵石',gold)
if(b==0){h.hp=hpmax(h);h.buff=G.lv[0]};if(b==2)h.buff=6+G.lv[b]*3;if(b==3)h.buff=5+G.lv[b]*4;if(b==5)G.herb+=G.lv[5]
log(names(h.i)+' 在'+peaks17[peak17(h)][2]+'消费 '+cost+' 初品灵石')}
}else if(h.mode=='归位')ready(h);else if(h.mode=='返村'){lifeStart(h)}
else if(h.mode=='出村'){h.mode='列阵';h.dir=1}
else if(h.mode=='集结'){h.dir=0;h.mode='等候'}
}
function routine(h){
if(waitBind14(h))return;if(h.mode==='等待结契')return lifeStart(h);
if(h.mode=='做工')return output(h)
if(h.mode==='炼丹备药'){if(h.pillJob22&&!finishPillJob22(h)&&h.pillJob22)return;return lifeStart(h)}
if(h.mode=='交谈')return studyAt(h)
if(h.mode=='闲逛'||h.mode=='小憩')return lifeStart(h)
if(h.mode=='消费')return leisure(h)
else if(h.mode=='修炼'){let n=4+Math.floor(h.bio.mind/16)+(temper(h)==2?5:0)+(has(h,10)?18:0)+(has(h,21)?7:0)+(root(h)==1?3:0)+G.qi[0]*2+G.lv[h.job]*2;if(special13(h,"雨芽生息谱"))h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*.08));let actual=gain(h,n);civil12(h,1);effect(h,'修为 +'+actual,'#afffff');h.round++;schedule(h)}
else if(h.mode=='候队'){if(!G.auto||h.life.policy==1||G.time-(h.since??G.time)>90&&!patrolNeeds22(h)){G.queue=G.queue.filter(i=>i!=h.i);return lifeStart(h)}h.timer=4;let z=gain(h,1);animate(h,3,1);effect(h,z?'静修 +'+z:'调息')}
}
function spawn(){
F.help=null;F.aidCD=0;F.redirect31=0;F.enemyRank=F.pack?.rank??F.enemyRank??0;F.tier=Number(F.enemyRank>Math.max(...F.team.map(i=>step11(G.people[i]))));F.enemyLv=Math.floor(F.enemyRank/3);let type=F.type,boss=type==2;F.petCD=1.2;F.ultTimer=2.8;F.warn=0;F.charge=0;F.phase='交战';F.stun=0;F.break=0;F.shield=0;F.toolGuard15=0;F.toolExpose15=0;F.toolDrain15=0;F.toolDrainUntil15=0
F.mob=Array.from({length:boss?1:3},(_,i)=>{let base=beast15(F.enemyRank,type),hp=Math.round(base.hp*threat()*(1+.15*F.tier)),attack15=Math.round(base.atk*enemyForce()*(1+.1*F.tier));return {type,attack15,x:boss?225:214+i%2*32,y:boss?448:400+44*i,hp,max:hp,cd:1.2+i*.57,hurt:0,attack:0,turn:i}})
F.team.forEach((id,j)=>{let h=G.people[id];h.mode='讨妖';h.ghost13=h.saved12=h.scribed=false;h.proc12=0;h.mandate21=0;h.cd=.32+j*.35;h.dir=1})
situate();deployFormation20(F);log(squad()+'遭遇'+opponent())
}
function endFight(win){rankPatrolOutcome25(F,win);if(win)loot17();
if(win){for(let id of F.team){let h=G.people[id];if(h.hp>0&&strikeOK(h)){civil12(h,6);if(F.type===2){civil12(h,7);if(h.lv===F.enemyLv&&special13(h,"蚀月归泉诀"))gain(h,20)}}if(!h.battles||F.type==2&&id===G.star)chapter(h,(F.team.length===1?'独自':'携手'+F.team.filter(u=>u!=id).map(names).join('、'))+'击退'+opponent())}if(F.tier>=1&&!G.challengeWon){G.challengeWon=true;wonder(G.people[F.team[0]],"天骄越境",4,0,"以弱胜强",squad()+" 完成挑战")}G.goods[G.zone]+=(1+F.tier)*(F.type==2?2:1);if(spoils16(F)){settle();reward()}else if(F.kind===1){settle()}G.wins++;let herbs=rankFieldMats27(F).herb;G.herb+=herbs;log('讨妖成功！灵草 +'+herbs);}
else{lose();log(squad()+'撤退，回村休整')}
F.finished=G.time;F.phase='回程';F.mob=[];F.team.forEach(id=>{let h=G.people[id];let down=h.hp<=0;if(down)harm13(h,15);h.lastLine=F.id;h.line=null;h.battles=(h.battles||0)+1;h.lastPatrol22=G.time;h.hp=Math.max(1,h.hp);h.buff=0;if(!down&&!F.escaped&&strikeOK(h))gain(h,win?14*(1+F.tier):5);if(down){h.hp=1;h.restUntil=G.time+6*Math.min(3,1+Math.floor(h.lv/4));h.path=[];h.pending=null;h.mode='养伤';G.queue=G.queue.filter(i=>i!==id);return}h.delay=h.slot*.52;route(h,'返村',[[180,367],[180,346],[180,290]])});F.team=[];F.wait=3
}
function fight(dt){
let mob=F.mob.filter(m=>m.hp>0),party=alive()
if(mob.length&&party.length&&!groupOK(F)){log(squad()+" · 境界压制，主动撤离");F.escaped=true;endFight(false);F.escaped=false;return}
if(!party.length||!mob.length){endFight(!mob.length);return}
for(let h of party)if(h.pending&&(h.pending.timer-=dt)<=0){
let {id,dmg}=h.pending;h.pending=null
let m=F.mob[id];if(!m||!m.hp)m=F.mob.find(u=>u.hp)
if(m&&strikeOK(h)){m.hp=Math.max(0,m.hp-Math.round(dmg*(m.link?.78:1)));m.hurt=.32;effect(m,'−'+pretty13(dmg*(m.link?.78:1)),gold);if(!m.hp)G.kills++}
}
if(!F.mob.some(m=>m.hp))return
F.stun-=dt;F.shield-=dt;F.break-=dt;if(F.shield<=0)F.toolGuard15=0;if(F.break<=0)F.toolExpose15=0
for(let h of party){
if((h.cd-=dt)>0)continue
if(!strikeOK(h)){h.cd=2.6;effect(h,"境界压制","#ffc6ab");continue}
let candidates=mob.filter(m=>m.hp>0),m=candidates[(h.slot+Math.floor(h.strike/3))%candidates.length];if(!m)return
let action15=invoke15(h),skill=action15.k===11;h.strike++;h.cd=1.52*(1-(boon(h,5)+sectBuff13(h,4))/100);h.cd=Math.max(.48,h.cd);animate(h,action15.k>=0?3:2,.84)
let dmg=24+h.lv*2+(h.blood==2?5:h.blood==4&&skill?10:0)+signature(h,skill)+gear(h,0)+(skill?gear(h,2):0)+(G.novices[h.i-6]?.rank||0)*3+power(h)+Math.min(12,h.lv)*3+(h.buff||0)+(G.lv[3]-1)*2+(skill?8:0)+(F.break>0?5:0)
if(skill){if(h.feat==4)patchHP13(h,12);h.casts=(h.casts||0)+1;if(h.i>=6)dmg+=newSkill(h,m,party);effect(h,moves[h.i],pal[h.i][4])
if(h.i==0)dmg+=13
if(h.i==1)F.shield=2.4
if(h.i==2)party.forEach(u=>patchHP13(u,17))
if(h.i==3)F.stun=1.25
if(h.i==4)F.break=3
if(h.i==5){dmg+=9;patchHP13(h,13)}}
dmg=bless(h,dmg,skill,party);if(skill)dmg=signatureSkill(h,m,party,dmg);dmg=cast13(h,skill,dmg);dmg=war12(h,m,dmg,skill,party);dmg=mandate(h,m,dmg,skill,party);dmg=Math.round(outgoing13(h,dmg,F)*action15.power*(h.lv===F.enemyLv?1+(F.toolExpose15||0):1)*(m.type===2?formationBoss20(F):1)*pillAttack21(h,F));h.targetId=F.mob.indexOf(m);h.pending={id:h.targetId,dmg,timer:skill?.66:.385}
}
for(let m of mob){m.hurt-=dt;m.attack-=dt;if(m.bolt&&m.attack<=0){let h=G.people[m.bolt.id];if(h.lv<F.enemyLv)h.hp=0;else hit12(h,m.bolt.dmg);
if(!F.kind&&plane()==1&&m.type===2){m.hp=Math.min(m.max,m.hp+Math.ceil(m.bolt.dmg*.4));effect(m,'汲灵','#85ffcc')}
if(!F.kind&&plane()==2&&m.type===2){for(let u of alive())if(u!==h){u.hp=Math.max(0,u.hp-enemyHit13(u,6,F));effect(u,'雷弧','#ffc5fe')}}
animate(h,4,.44);effect(h,'−'+pretty13(m.bolt.dmg),'#ffad99');m.bolt=null}
if(!m.hp||F.stun>0||(m.cd-=dt)>0)continue
let p=alive();if(!p.length)break;let h=m.link?p.sort((a,b)=>a.hp-b.hp)[0]:p[m.turn++%p.length];h=fieldTank31(F,m,h,p);m.cd=m.type==2?1.30:m.type===1?1.88:1.69;m.attack=.48;m.target=h.i
let hit=(m.attack15||beast15(F.enemyRank,m.type).atk)/unit13(F.enemyLv),mit=G.qi[2]*2+(F.shield>0?13:0)+guardOf(h)+formationDef20(h)+pillGuard21(h,F)
m.bolt={dmg:enemyHit13(h,Math.round(Math.max(hit*.22,hit*(m.link?1.25:1)*(G.time<(F.toolDrainUntil15||0)?1-(F.toolDrain15||0)*.35:1)-mit)*(h.lv===F.enemyLv?(1-(F.toolGuard15||0))*(1-fieldRoleMit31(h,F)):1)),F),id:h.i}}
}
function tick(dt){
let old=G.time;economy(dt);G.time+=dt;realmLifeTick34();daily();worldTick(dt);roam(dt);walk16(dt)
if(Math.floor(old/14)!=Math.floor(G.time/14))G.herb+=G.lv[5]+G.qi[1];if(Math.floor(old)!=Math.floor(G.time)){reconcileGuards14();processBinds13();autoMineTick14()}
for(let h of G.people){
if(h.fallen)continue;breathe15(h,dt);if(realmWorkBusy34(h))continue;if(h.deep19||puppetBusy14(h))continue;if(h.rolling){h.anim=Math.max(0,h.rolling.end-G.time);if(G.time>=h.rolling.end)resolveStorm(h);continue}if(h.restUntil){if(!injured(h))healStorm(h);else if(h.riftRecovery14)h.hp=1;continue}if(veinGuardBusy14(h)||remotePatrolBusy23(h))continue;if(patrolWorld23(h)!==plane()&&remoteIdle23(h,dt))continue;h.anim=Math.max(0,h.anim-dt)
if(h.delay>0){h.delay-=dt;continue}
if(h.path.length){let [x,y]=h.path[0],dx=x-h.x,dy=y-h.y,l=Math.hypot(dx,dy),v=dt*(wingsOf(h)>=0?1.12:1)*(h.feat==5?1.25:1)*(h.mount==-3?2.75:h.mount!=null?1.65:1)*(h.mode=="出村"&&h.y>=350||h.mode=="返村"&&h.y>350?59+15*(h.line??h.lastLine??0):82)
if(blink(h,x,y)||l<=v){h.x=x;h.y=y;h.path.shift();if(!h.path.length)arrive(h)}
else{h.x+=v*dx/l;h.y+=v*dy/l;h.dir=Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?0:2}
}else if((h.timer-=dt)<=0)routine(h)}
for(let line of G.fronts.slice(0,capacity())){F=line;F.wait-=dt;if(F.phase=='集结'&&F.team.every(i=>G.people[i].mode=='等候')){
F.phase='出村';F.team.forEach((id,j)=>{let h=G.people[id];h.delay=(2-j)*.57;route(h,'出村',[[171+j*9,310],[171+j*9,350],stance(F,j)])})}
if(F.phase=='出村'&&F.team.every(i=>G.people[i].mode=='列阵'))spawn()
if(F.phase=="交战"){F.charge=Math.min(100,F.charge+dt*15);tickFormation20(F);bossTick(dt);petTick(dt);fight(dt)}
if(F.phase=='回程'&&F.wait<=0)F.phase='待命'
}aidTick(dt);converge(dt);circle(dt);legacyDuel15(dt);ageTick(dt);autoCare(dt);tickRemotePatrol23(dt);sendAll();particles=particles.filter(p=>(p.age+=dt)<1.05)
}

function label(s,x,y,size=10,f=cream,bg='#112824d9'){
c.save();c.font='bold '+size+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
let w=c.measureText(s).width+11
if(bg){c.fillStyle=bg;c.strokeStyle='#ffe6a777';c.lineWidth=.65;c.beginPath();c.roundRect(x-w/2,y-size*.8,w,size*1.6,4);c.fill();c.stroke()}else{c.strokeStyle='#182922';c.lineWidth=2.5;c.strokeText(s,x,y)}
c.fillStyle=f;c.fillText(s,x,y+.5);c.restore()}
function bar(x,y,v,f,w=24){box(x-w/2-1,y-1,w+2,4,ink);box(x-w/2,y,Math.ceil(w*Math.max(0,v)),2,f)}
function beast(m){
let boss=m.type==2,s=boss?1.65:1.13,fur=[['#69c952','#e76537','#a94333'],['#e3a036','#da4232','#84263d'],['#47cfd1','#5683de','#7c66bb']][(G.zone+plane()+(boss?(F.formWild??F.id):0))%3][m.type],jump=m.attack>0?sin(m.attack/.48*P):0
c.save();c.translate(m.x+Math.max(0,m.hurt)*14-jump*18,m.y);c.scale(s,s);orb(0,-2,7,'#39263c45');c.translate(0,-Math.abs(sin(G.time*3))*2-jump*4)
for(let j of [-1,1]){
tile(j*5-2,-5,4,4,'#684644');tile(j*6-2,-17,4,7,fur)
if(G.zone==1){for(let k=0;k<5;k++)box(j*(9+k),-12-k,2,7-k,gold)}if(G.zone==2){tile(j*10-2,-19,4,9,'#b9fcff');box(j*12,-22,2,10,'white')}if(boss){tile(j*6-1,-26,2,11,gold);tile(j*9-1,-29,2,8,gold);box(j*8-2,-23,4,2,gold)}}
for(let r=0;r<7;r++){tile(7+r,-9-r+2*sin(G.time*4+r*.4),3,3,r>4?gold:fur)}
if(boss){for(let d of [-1,1])for(let u=0;u<9;u++){let x=d*(8+u);box(x,-17+u*1.3,3,9-u,ink);box(x,-16+u*1.3,2,7-u,u%2?gold:fur)}}
if(F.kind==1){tile(-3,-22,6,8,'#9c71f2');box(-1,-24,2,9,'#b9fffb')}
if(plane()==1){for(let d of [-1,1])for(let j=0;j<8;j++){box(d*(6+j),-13-j+sin(G.time*5)*2,2,6,'#91f8ee');box(d*(6+j),-9-j,2,4,'#9a6aff')}}
if(plane()==2){stroke(0,-15,11,0,7,gold,1.4);for(let d of [-1,1])for(let j=0;j<8;j++)box(d*(7+j),-16-j+sin(G.time*5)*2,2,10-j,cream)}
tile(-8,-14,16,10,fur);tile(-6,-16,12,3,fur);box(-6,-13,12,4,ink)
for(let j of [-1,1]){box(j*4-2,-12,3,2,gold);box(j*3-1,-7,2,3,cream)}
box(-2,-9,4,2,'#4c2327');box(-1,-16,2,4,gold)
for(let j of [-1,1]){
box(j*7-1,-13,2,6,'#38183360');box(j*5-1,-14,3,1,'#ffffff99');box(j*4-1,-12,1,1,cream)
box(j*5-1,-6,3,1,'#502935');box(j*5-2,-2,1,2,gold)}
box(-4,-8,8,1,'#ffffff6a');box(-1,-6,3,1,ink)
for(let d of [-1,1]){for(let n=0;n<4;n++){box(d*(7+n),-12+n,2,3,fur);box(d*(7+n),-13+n,1,1,cream)}
if(boss){for(let n=0;n<8;n++){let u=d*(7+n);box(u,-19-n,2,3,gold);box(u,-20-n,1,1,cream)}}
box(3*d,-13,2,1,cream)}
box(-3,-8,6,2,'#e9aa75');box(-1,-8,2,1,ink);box(-2,-14,4,1,gold)
if(m.hurt>0){c.globalAlpha=m.hurt*2;box(-8,-15,16,11,'white')}
c.restore();if(m.rift)return;bar(m.x,m.y-(boss?69:31),m.hp/m.max,'#ff7350',boss?48:24)
if(F.stun>0)label('定',m.x,m.y-17,10,gold)
}
function arenaBg(which,y,h=205){if(!fieldImage.naturalWidth){box(0,y,360,h,'#305249');return}let H=fieldImage.height/3;c.drawImage(fieldImage,0,which*H+6,fieldImage.width,H-12,0,y,360,h);let tg=c.createLinearGradient(0,y,0,y+26);tg.addColorStop(0,'#122e2b99');tg.addColorStop(1,'#122e2b00');c.fillStyle=tg;c.fillRect(0,y,360,26);let bg=c.createLinearGradient(0,y+h-28,0,y+h);bg.addColorStop(0,'#122e2b00');bg.addColorStop(1,'#122e2bcc');c.fillStyle=bg;c.fillRect(0,y+h-28,360,28)}
function fighter(h){if(h.deep19)return draw19(h);follow17(h);if(h.rolling)heavens(h);if(injured(h)){c.save();c.translate(h.x,h.y);c.scale(1,.4);stroke(0,0,16,G.time,G.time+5,'#9ce8c8',2);c.restore();doll(h.i,h.x,h.y,0,0,G.time%1,1.1);label((h.riftRecovery14?'闭关疗伤 ':'养伤 ')+leftYears(h)+'年',h.x,h.y-41,10,'#ffbaa2');return}
if(h.mode=="做工"){workSprite(h.i,h.task,h.x,h.y,1.15,G.time);if(zoom>.65)label(trades[h.task],h.x,h.y-41,9,gold);bar(h.x,h.y+4,1-h.timer/h.shift,"#7bfec2");return}
if(h.mode=="交谈")label("♥",h.x+12,h.y-32,12,"#ff97bd",null)

let a=h.path.length&&!(h.delay>0)?1:h.anim>0?h.action:0,t=h.anim>0?1-h.anim/h.duration:(G.time*(a?2.35:.8)+h.i*.13)%1,x=h.x,y=h.y
let combat=h.mode=='讨妖',f=pal[h.i][4]
if(h.hp<=0){label('休',x,y-7,11);return}
if(combat){
let m=F.mob[h.targetId]||F.mob.find(u=>u.hp)
if(m&&a==2){
let q=motion(t),dx=m.x-x-(m.x<x?-23:23),dy=m.y-y,ranged=[8,9,10,12,15,17,3,5].includes(h.model!=null?h.model+6:h.i)
if(ranged){let w=ease((t-.16)/.31);if(t<.52){for(let k=0;k<6;k++)orb(x+(dx+18)*w-k*3,y-16+dy*w-12*sin(P*w),3-k*.38,k?f:cream)}dx=12;dy=0}
if(t>.19&&t<.46&&!ranged)for(let k=2;k>0;k--){c.save();c.globalAlpha=.14;let z=motion(t-k*.05);doll(h.i,x+dx*z,y+dy*z-6*sin(z*P),1,a,t,1.25);c.restore()}
if(t>.26&&t<.66&&!ranged){
c.save();c.translate(x+dx*q,y+dy*q-16);c.globalAlpha=sin(P*(t-.26)/.4)*.8
let angle=-2.5+5*ease((t-.21)/.43)
for(let j=0;j<13;j++){c.globalAlpha*=.89;stroke(0,0,26-j*.65,angle-j*.14-.35,angle-j*.14,j?f:cream,3.1-j*.12)}
c.restore()}
x+=dx*q;y+=dy*q-6*sin(q*P)
}
if(m&&a==3){castArt(h,m,t);tripleFx14(h,m,t);if(h.fx15>=0)toolFx15(h.fx15,m.x,m.y,t);for(let j=0;j<10;j++){let u=ease((t-.2-j*.016)/.59);orb(x+(m.x-x)*u,y-16+(m.y-y)*u-19*sin(u*P),4-j*.34,j?f:cream)}}
let set=setOf(h);if(set>=0){let tone=colors[set];c.save();c.translate(x,y);c.scale(1,.38);stroke(0,0,17,0,P*2,tone,1.5);for(let k=0;k<4;k++)orb(17*cos(G.time*3+k*P/2),17*sin(G.time*3+k*P/2),2,tone);c.restore()}
}
if(h.mount==-3&&a==1)return streak(h);if(a===1||combat)feathers(h,x,y,combat?1.32:1.12,G.time);if(h.mount!=null&&a==1){y-=4+sin(G.time*5)*2;h.mount==-1?wing(h,x,y,false):travelArt(h,x,y);y-=h.mount<0?2:12;a=0}
if(combat&&h.mount==-1&&a==2){c.save();c.globalAlpha=sin(P*t);for(let j=-1;j<=1;j++){c.save();c.translate(x+24*t,y-18+j*12);c.rotate(j*.2);box(-11,-1,22,2,'#71edff');box(-6,-3,1,6,gold);box(9,-1,4,1,cream);c.restore()}c.restore()}
if(combat&&a==3){c.save();c.translate(x,y-18);c.globalAlpha=sin(t*P);for(let j=0;j<6;j++){c.rotate(P/3);stroke(0,0,24,t*6,t*6+.65,f,1.6);orb(cos(t*6)*24,sin(t*6)*24,2,cream)}c.restore()}
doll(h.i,x,y,h.dir,a,t,combat?1.32:1.12)
if(combat){bar(x,y-36,h.mp/maxi15(h),'#63cfff');bar(x,y-32,h.sp/mind15(h),'#bf94ff');bar(x,y-40,h.hp/hpmax(h),'#75f298');if(F.shield>0||F.ward>G.time)stroke(x,y-14,21,0,7,'#ffe36c',1.5)}
else if(!h.path.length&&(zoom>.65||injured(h)))label(h.mode=='等候'?'集结':h.mode,x,y-42,9,'#fff5d6','#183732da')
}
function motion(t){return t<.19?-.09*ease(t/.19):t<.45?-.09+1.09*ease((t-.19)/.26):t<.55?1:1-ease((t-.55)/.45)}
function fieldDraw(){if(F.phase!='交战')return;formationArt20(F);
for(let m of F.mob){if(!m.hp)continue
if(F.kind==2||F.kind==4&&F.type==1){let j=[1,3,4][m.turn%3];j=m.look??(m.look=j);c.save();c.filter='hue-rotate(315deg)';doll(j,m.x,m.y,3,m.hurt>0?4:m.attack>0?2:0,m.hurt>0?1-m.hurt/.32:m.attack>0?1-m.attack/.48:G.time%1,1.24);c.restore();if(m.rift)return;bar(m.x,m.y-40,m.hp/m.max,'#ff8465')}
else beast(m)
if(m.attack>0){let h=G.people[m.target];for(let j=0;j<7;j++){let u=Math.min(1,m.attack/.48+j*.045);orb(h.x+(m.x-h.x)*u,h.y-14+(m.y-h.y)*u-14*sin(P*u),3.7-j*.43,j?'#f85c38':'#ffe481')}}
if(m.hurt>0){let t=1-m.hurt/.32;for(let j=0;j<7;j++){let a=j*2.4;box(m.x+cos(a)*21*t,m.y-15+sin(a)*19*t,2,2,'#fff8b1')}}
if(G.time-F.bolt<.34){c.beginPath();c.moveTo(m.x-10,m.y-84);c.lineTo(m.x+7,m.y-50);c.lineTo(m.x-9,m.y-49);c.lineTo(m.x,m.y-12);c.strokeStyle='#82fcff';c.lineWidth=6;c.stroke();c.strokeStyle='white';c.lineWidth=2;c.stroke()}}
bossArt();badge(F)}
function draw(){bound();
$('hint').hidden=!edit&&cam>0

c=ctx;c.imageSmoothingEnabled=false;c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,360,540);c.save();c.scale(zoom,zoom);c.translate(-left,-cam);box(-180,340,720,1550,"#153731")
ground()
if(spar15?.rift17){F=G.fronts[0];scene15();c.restore();return}
wildArt();if(!plane()&&!spar15)draw16();for(let f of G.fronts.slice(0,capacity())){F=f;fieldDraw()}
F=G.fronts[0]
for(let h of G.people.slice().sort((a,b)=>a.y-b.y))if(!h.fallen&&patrolWorld23(h)===plane()&&!remotePatrolBusy23(h)){F=G.fronts[h.line??0];if(spar15?.pair.some(v=>v.i===h.i))continue;echo(h);c.save();if(h.y<340)shrink();fighter(h);c.restore()}
F=G.fronts[0];aidArt();liveHud();feed();if(spar15)scene15();else localDuel15()
for(let p of particles){c.save();if(p.y<315)shrink();label(p.s,p.x,p.y-p.age*21,11,p.f,null);c.restore()}
c.restore()
$('money').innerHTML='<b>灵石 '+G.cash+'</b>　灵草 '+G.herb
hud();strip();$('msg').textContent=G.log[0][1]
}

const lands=['青竹渡','赤炉岭','雪照关'],mobs=[enemyNames,['火纹蜥','熔甲妖','焚天龙君'],['冰原狼','雪魄灵','玄霜麟王']],grades=['初立','山门','名门','大宗','仙宗','圣地'],namesB=['客栈','问道堂','丹阁','百炼坊','灵台','药圃','藏经塔','大殿'],gridX=n=>-114+84*(n%8),gridY=n=>[130,210,290,50,-30,-110,-190,-270][n>>3],town=()=>G.towns[G.zone],localWins=()=>town().wins,wild=()=>plane()?mobs[G.zone]:[sig14[G.area14||0],...mobs[G.zone].slice(1)],units=()=>town().lots,navHTML=$('nav').innerHTML
const backdrop=new Image
backdrop.src='@@ASSET:image-09.webp@@'
let edit=false,chosen=-1,drag=null,hover=-1,tab=0
function foundation(){
Object.assign(G,{zone:0,travel:null,grade:0,sect:'云根宗',fame:0,scroll:10,tech:[0,0,0],staff:[0,1,2],novices:[],focus:[],claims:[],charge:0,choice:[],relic:[0,0,0],cycle:0,form:0,towns:[[0,1,2,5,3,4,7,-1,-1,-1,-1,-1],[3,2,0,1,-1,7,5,4,-1,-1,-1,-1],[2,0,5,3,1,-1,4,7,-1,-1,-1,-1]].map(layout=>({wins:0,lots:layout.map(k=>k<0?null:{k,l:1})}))})
syncTown()}
const pairs=[[0,5],[1,4],[2,5],[3,6],[6,7]]
function linked(n){let a=units()[n];return a&&units().some((b,j)=>b&&Math.abs(gridX(j)-gridX(n))+Math.abs(gridY(j)-gridY(n))<=84&&pairs.some(p=>p.includes(a.k)&&p.includes(b.k)&&b.k!=a.k))}
function syncTown(){
G.lv=Array(30).fill(1)
$('brand').textContent=G.sect;$('brand').style.fontSize=G.sect.length>4?'14px':'18px'
}
function door(b,h){let [x,y]=peaks17[peak17(h)];return [x+roll(129)-64,y+roll(49)-19]}
// Flexible expedition size. Auto prefers a complete squad, but a short wait
// is sufficient to depart alone or in a pair. Manual/elite plans may be 1–3.
function patrolLimit36(p=plane()){let n=G.patrolLimit36?.[p];return [1,2,3].includes(n)?n:3}
function patrolSizeUI36(p=plane()){let n=patrolLimit36(p);return para('自动巡猎最多 '+n+' 人，人数不足也会出发；固定名单优先。')+group([1,2,3].map(i=>btn(i===1?'单人':i===2?'双人优先':'三人优先','patrolSize36('+p+','+i+')',n===i)).join(''))}
function patrolSize36(p,n){if(![0,1,2].includes(p)||p>G.open||![1,2,3].includes(n))return;G.patrolLimit36??={};G.patrolLimit36[p]=n;save(true);p===plane()?formationMenu():squadPlanMenu34('patrol',p)}
function patrolFixed36(p){return [...new Set(G.focus)].map(i=>G.people[i]).filter(h=>h&&!h.fallen&&(h.world||0)===p&&h.life.policy!==1&&!h.life.locked&&remaining(h)>0).slice(0,3)}
function patrolWait36(pool,n){
 let potential=G.people.filter(h=>!h.fallen&&(h.world||0)===plane()&&h.life?.policy!==1&&!h.life?.locked&&!h.bindPending13&&!realmWorkBusy34(h)&&!h.deep19&&!h.rolling&&!injured(h)&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&h.line==null&&h.hp>=hpmax(h)*.65&&cap11(h)>=wildBounds20()[0]).length;
 // If there are genuinely fewer available than the preferred size, depart
 // immediately. When other disciples are en route/working, briefly wait to
 // form a safer team instead of eagerly dispatching every first arrival alone.
 return pool.length>=Math.min(n,Math.max(1,potential))||pool.some(h=>G.time-(h.since??G.time)>=(n>=3?8:4))
}
function pickTeam(){
 G.queue=[...new Set(G.queue)].filter(i=>{let h=G.people[i];return (h?.world||0)===plane()&&canTakeTask14(h)&&h.life?.policy!==1&&!h.life?.locked&&cap11(h)>=wildBounds20()[0]&&h.mode==='候队'});
 let pool=G.queue.map(i=>G.people[i]).filter(h=>h.hp>=hpmax(h)*.65);for(let h of pool)if(!Number.isFinite(h.since))h.since=G.time;if(!pool.length)return [];
 let limit=patrolLimit36(),fixed=patrolFixed36(plane()),ready=fixed.filter(h=>pool.includes(h)),free=pool.filter(h=>!fixed.includes(h)),q=rankPatrolLocal25(),qualified=q?free.filter(h=>rankPatrolHealthy25(h,q)):[];
 let team=[];
 // A complete explicit roster has priority, including an intentionally
 // one/two-person roster. If an assigned partner is busy, don't deadlock.
 if(ready.length&&(ready.length===fixed.length||patrolWait36(ready,fixed.length)))team=ready;
 else if(qualified.length&&patrolWait36(qualified,limit))team=balancedTeam31(qualified,Math.min(limit,qualified.length),true);
 else if(free.length){
  let elite=patrolElite34(plane(),free);
  if(elite.length)team=elite;
  else if(patrolWait36(free,limit)){let j=peak17(free[0]);team=balancedTeam31(free.slice().sort((a,b)=>Number(peak17(b)===j)-Number(peak17(a)===j)),Math.min(limit,free.length))}
 }
 if(!team.length)return [];
 let ids=team.map(h=>h.i);G.queue=G.queue.filter(i=>!ids.includes(i));return ids
}
function power(h){return sectBuff13(h,0)+spiritPower(h)+(realmChief34(h,0)===h.i?4:0)+Math.min(5,Math.floor((h.merit||0)/90))+(formationAtk20(h))}
function dutyReady14(h){return canTakeTask14(h)}
function localDuty14(h){return dutyReady14(h)&&(h.world||0)===plane()}
function mentor14(h,old){let good=v=>v!==h&&localDuty14(v)&&(v.world||0)===(h.world||0)&&step11(v)>step11(h)&&G.novices.filter((p,j)=>p.teacher===v.i&&G.people[j+6]!==h&&!G.people[j+6]?.fallen&&step11(G.people[j+6])<step11(v)).length<3;let a=G.people[old];if(good(a))return a;return G.people.filter(good).sort((a,b)=>step11(b)-step11(a)||a.i-b.i)[0]}
function economy(dt){G.cycle+=dt;if(G.cycle<12)return;G.cycle-=12;realmHousekeeping34()}
function victory(){
 let t=town();t.wins++;wildBook14(F);
 let q=rankPlan14(G.grade+1),boss=F.type===2,qualifies=q&&G.zone===q.zone&&Number.isInteger(F.enemyRank)&&F.enemyRank>=rankHuntFloor35(q);
 // 本阶合格战绩只在真实巡猎胜利结算时累计。旧档没有合格账本时，
 // 历史驻地总胜不能反推妖兽境界或升阶前后，绝不能用它补造晋升战绩。
 if(qualifies){initRankClock14();let a=rankHuntProgress35(G,plane());G.rankWins14=[a.wins+1,a.bosses+Number(boss),0]}
 if(boss){t.bossWins14=rankBossWins14(t)+1;t.boss=true;}
 let pay=rankHuntReward27(F);G.fame+=pay.fame;G.scroll+=pay.scroll;fundingCache29.key='';
 if(boss){G.choice.push(G.zone);note(bossName(F)+'已退 · 领取秘宝');log('首领掉落秘宝，点底部提示选择')}
}
function travel(i){clearFronts();G.zone=i;resetWild();G.travel=null;G.queue=[];F.team=[];F.phase='待命';F.mob=[];F.wait=.5;particles=[];syncTown()
G.people.forEach((h,j)=>{if(h.fallen||realmWorkBusy34(h)||patrolWorld23(h)!==plane()||remotePatrolBusy23(h)||h.pillJob22||(injured(h)||h.deep19)||h.rolling||puppetBusy14(h)||veinGuardBusy14(h))return;h.x=54+84*(j%4);h.y=j<3?290:210;h.line=null;h.delay=h.anim=0;h.path=[];h.hp=Math.min(hpmax(h),h.hp);h.mode='闲逛';h.timer=.4+j*.25;if(j<6&&h.life.policy!=1&&G.auto)ready(h)})
log('抵达'+lands[i]+'，各堂开始运作');save();note('抵达'+lands[i])}
function unlocked(i){return i==0||(G.towns[i-1].wins>=3&&rankBossWins14(G.towns[i-1])>0)}
function go(i){if(!unlocked(i))return note('先击退上一境首领');rankPatrolState25().holdUntil=G.time+120;closePanel();if(i==G.zone){G.travel=null;note('留守本境')}else if(active()){G.travel=i;note('全队归来后前往'+lands[i])}else travel(i);save();draw()}
function paint(){}
backdrop.onload=()=>{if(G)draw()}
let hudClock22=-99;
function hud(){
if(clock-hudClock22<.2)return;hudClock22=clock;
$('workbtn')?.classList.toggle('red',G.people.some(trialReady)||G.bag.some(e=>G.people.some(h=>!h.gear?.[e.k]))||G.tracks.some((n,j)=>n&&!G.pets[j]))

if(false){label('拾获 '+quality[G.lastItem.q]+'·'+G.lastItem.name,61,406,10,qcolor[G.lastItem.q]);label('追踪 '+familiars[G.lastCatch],61,435,10,cream)}
$('goal').textContent=G.alarm?'护山令 · '+types[G.alarm.kind]+(G.alarm.engaged?'交战中':'来袭，点击查看'):paused?'已暂停 · 右上角继续':G.travel!=null?'战后前往'+lands[G.travel]:G.choice.length?'首领秘宝 · 点击挑选 '+G.choice.length+' 份':!G.auto?'自动结队已关 · 点讨妖恢复':(attention()?.[0]||questHint())+' ›'
}
function thunder(){if(F.phase!='交战')return;if(!groupOK(F))return note('境界压制，无法引雷');if(F.charge<100)return note('灵力正在积蓄');F.charge=0;if(F.warn>0){F.warn=0;F.ultTimer=6;G.scroll+=3;log("天雷破招，典籍 +3");note("破招成功 · 典籍 +3")};F.stun=1.6;F.bolt=G.time
for(let m of F.mob)if(m.hp>0&&groupOK(F)){m.hp=Math.max(0,m.hp-squadHit13(F,(65+G.grade*9)*(1+rankHeroPerk27(F.team.map(i=>G.people[i]).filter(h=>h.hp>0&&strikeOK(h,F)).sort((a,b)=>b.lv-a.lv)[0],0))));effect(m,'天雷',gold);if(!m.hp)G.kills++}}
function oldPoint(e){let r=scene.getBoundingClientRect();let x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*540/r.height+cam;return {x,y,n:x<12||x>=348||y< -104||y>=296?-1:Math.floor((x-12)/84)+(y< -24?16:y<56?12:4*Math.floor((y-56)/80))}}
function buildMode(){summits17()}
function finish(){left=0;zoom=1;cam=-75;edit=false;drag=null;chosen=-1;$('nav').innerHTML=navHTML;save();draw()}
function bossTick(dt){
let b=F.mob[0];if(b?.type!==2||!b.hp)return
if(F.warn>0){F.warn-=dt;if(F.warn<=0){
for(let h of alive()){let damage=[16,30,21][G.zone];damage=Math.max(2,damage-formationUlt20(F));if(F.shield>0)damage=Math.floor(damage*.5)
damage=enemyHit13(h,damage,F);if(h.lv<F.enemyLv)h.hp=0;else hit12(h,damage);animate(h,4,.38);effect(h,'−'+pretty13(damage),'#ff995a');if(G.zone==2)h.cd+=1}
F.ultTimer=6;log(bossName(F)+' 使出'+ult[G.zone])}}
else if((F.ultTimer-=dt)<=0){F.warn=3;F.charge=100}}
function bossArt(){
if(F.phase!='交战'||F.warn<=0)return
let m=F.mob[0];if(!m?.hp)return
for(let h of alive()){
c.save();c.translate(h.x,h.y);c.scale(1,.42);stroke(0,0,23,0,7,'#84291f',2);stroke(0,0,23,-P/2,P*2*F.warn/3-P/2,'#ffdc63',3);c.restore()}
label('蓄力 '+F.warn.toFixed(1)+'秒',m.x,m.y-90,12,cream,'#8e2719f2')}
const ult=['踏地震','焚心火','霜封阵']

// A page refresh is not a navigation. Preserve the user's position only on the same route.
function renderPanel14(title,html,mode='more'){
 let section=document.querySelector('section'),body=$('content'),id=panelRenderRoute14??('title:'+title),same=!$('cover').hidden&&lastPanelRoute14===id,at=same?section.scrollTop:0;
 let prev=trail.at(-1);if(!same&&!$('cover').hidden&&prev?.id===lastPanelRoute14)prev.scroll=section.scrollTop;
 let detailKey=(d,i)=>i+':'+(d.querySelector('summary')?.textContent||''),expanded=same?new Map(Array.from(body.querySelectorAll('details'),(d,i)=>[detailKey(d,i),d.open])):null;
 modal=mode;$('cover').hidden=false;$('title').textContent=title;body.innerHTML=html;
 if(expanded)Array.from(body.querySelectorAll('details')).forEach((d,i)=>{let key=detailKey(d,i);if(expanded.has(key))d.open=expanded.get(key)});
 section.scrollTop=at;lastPanelRoute14=id;panelSerial14++;
}
function panel(title,html){renderPanel14(title,html)}
const group=s=>'<div class=group>'+s+'</div>',card=s=>'<article>'+s+'</article>',para=s=>'<p>'+s+'</p>',btn=(s,fn,a=false)=>pill(s,a,fn),track=(v,m)=>'<div class=track><div style="width:'+Math.min(100,100*v/m)+'%"></div></div>'
// 旧私铜与工钱只作历史数据清理，不兑换任何灵石。温养与消费统一从宗门现有初品灵石支出。
const lifeStoneReserve14=20;
function initLifeStone14(){
if(G.lifeStoneCurrency14)return;
G.lifeStoneCurrency14=true;G.sales=0;G.salesL=0;
for(const h of G.people||[]){delete h.purse;if(h.sigil)h.sigil.left=Math.max(0,Math.min(2,Math.floor(Number(h.sigil.left)||0)))}
}
function spendLifeStone14(qty,reserve=lifeStoneReserve14){
initLifeStone14();if(!Number.isSafeInteger(qty)||qty<=0)return false;
syncStoneWallet14();if(!autoStoneAllowed29(qty,Math.max(reserve,lifeReserve29())))return false;
return takeSubStone14({grade:0,qty})
}
function pay(x,y){if(G.herb<y||!marketCost22(x)){note('初品灵石或灵草不足，可在灵脉主动拆分高阶灵石');return false}G.herb-=y;return true}
function regions(wanted=-1){
 let p=plane(),zones=charts[p][0],rank=rankHuntProgress35(G,p);
 panel('驻地行旅 · '+planes[p],card('<b>'+rankPatrolText25()+'</b>'+para('开启晋升优先后，自动选择合阶健康1–3人队，并在可安全迁移时前往考核驻地。手动选择驻地后暂留20年；可随时关闭自动优先。')+btn(rankPatrolEnabled25()?'晋升优先 · 开':'晋升优先 · 关','rankPatrolToggle25()',rankPatrolEnabled25()))+para('三个真实巡猎驻地 · 迁移本界驻地不打断其他界域历练。历史累计用于驻地解锁；宗门晋升只看本阶目标驻地中合格境界的真实胜场，晋级后重新累积。')+
 zones.map((x,i)=>{let t=G.towns[i],b=rankBossWins14(t),on=i===G.zone,open=unlocked(i);
 return card('<div class=row><b>'+(i===rank.q?.zone?'◆ 晋升考核 · ':i===wanted?'◆ ':'')+x+'</b><small>'+(on?'当前驻地':open?'已开通':'未开通')+'</small></div>'+
 (i===rank.q?.zone?para('本阶合格巡猎 '+rank.wins+' / '+rank.q.wins+' 胜 · 首领 '+rank.bosses+' / '+rank.q.bosses+' 胜')+track(rank.wins,rank.q.wins)+para('晋升只统计 '+rankStage14(rankHuntFloor35(rank.q))+' 及以上妖兽；与宗门晋升页相同。'):'')+
 para('历史累计巡猎 '+t.wins+' 胜 · 首领 '+b+' 胜　'+(G.travel===i?'已安排远行':''))+para('首领 · '+charts[p][3][i*3+2]+' · 珍材 '+charts[p][4][i])+(i!==rank.q?.zone?track(t.wins,3):'')+
 group(on?btn(G.travel!=null?'取消远行':'留驻巡猎','go('+i+')',true):open?btn('前往'+x,'go('+i+')',true):btn('查看解锁条件','regions('+(i-1)+')'))+
 (!open?para('待完成：'+zones[i-1]+' 巡猎 3 胜（当前 '+G.towns[i-1].wins+'）及首领 1 胜（当前 '+rankBossWins14(G.towns[i-1])+'）。'):''))
 }).join('')+group(btn('返回宗门晋升','sect()',true)+btn('查看出征队伍','fieldMenu()')+btn('三界山河','atlasMenu()')));
}
function formation(){return card('优先出战 · '+G.focus.length+'/3'+para('可选1–3名固定队员；单人、双人均可出战。队友暂忙也不会永久卡住，其他人正常轮换。')+'<div class=grid>'+G.people.filter(h=>!h.fallen).map(h=>btn(avatar(faces[h.i],'mini')+names(h.i)+'<small>'+schoolName[school(h)]+' · '+role31(h).name+' · '+h.mode+'</small>','teamToggle('+h.i+')',G.focus.includes(h.i))).join('')+'</div>')+patrolSizeUI36()+formationUI20()}
function teamToggle(i){if(G.people[i].fallen)return note('该弟子已陨落');if(veinGuardBusy14(G.people[i]))return note('灵脉驻守弟子不能出征，先撤离驻守');if(G.focus.includes(i))G.focus=G.focus.filter(j=>j!=i);else if(puppetBusy14(G.people[i]))return note('铸造傀儡的弟子不能出征');else if(G.focus.length<3)G.focus.push(i);else return note('先取消一名队员');formationMenu()}
function setForm(i){formPick20(i)}
function book(){return group(btn('分灵',"openPanel('qi')")+btn('山河','regions()')+btn('宗门','sect(0)'))}
const tasks=()=>[['开峰 · 晋升任一峰',G.promoted17],['薪火 · 峰主传功',G.taught17],['开山收徒 · 招收弟子',G.novices.length],['百业精进 · 完成十批',G.made.reduce((a,b)=>a+b,0)>=10],['首胜 · 讨妖一次',G.wins],['开卷 · 研习任一功法',G.tech.some(Boolean)],['初登山门 · 宗门升阶',G.grade],['青竹渡 · 击退鹿王',rankBossWins14(rankRegion27(0)?.towns?.[0])>=1],['赤炉岭 · 击退龙君',rankBossWins14(rankRegion27(0)?.towns?.[1])>=1],['雪照关 · 击退麟王',rankBossWins14(rankRegion27(0)?.towns?.[2])>=1],['薪火相传 · 培养一位真传',G.novices.some(p=>p.rank==2)],['三境共主 · 晋升圣地',rankRegion27(0)?.grade>=5],['同门历练 · 弟子完成首战',G.people.slice(6).some(h=>h.battles)],['御灵 · 捕捉灵兽',pet()],['问天 · 成功渡劫',G.people.some(h=>h.passed)],['双线出击 · 同时两队交战',G.peak>=2],['秘境寻踪 · 通关紫霄洞天',G.ruins],['守土有责 · 抵御入侵',G.defended],['论剑台 · 完成一届大比',G.cups],['传承 · 收录外卷',Object.keys(G.shelf14||{}).length>18],['纳宝 · 储物袋三宝',G.people.some(h=>h.gear?.filter(Boolean).length>=3)]]
function questHint(){if(!G.novices.length)return '寻访弟子 · 三选一 ›';let list=tasks(),j=list.findIndex((t,i)=>t[1]&&!G.claims.includes(i));if(j>=0)return '领取奖励 · '+list[j][0];if(G.zone<2&&localWins()>=3&&town().boss&&G.towns[G.zone+1].wins==0)return '山河已开 · 前往'+lands[G.zone+1]+' ›';let t=list.find(t=>!t[1]);return t?t[0]+' ›':'三境共主 · 已完成全部宗门令'}
function claim(i){if(!Number.isInteger(i)||G.claims.includes(i)||!tasks()[i]?.[1])return;let r=questReward27(i);G.claims.push(i);G.fame+=r.fame;G.scroll+=r.scroll;G.insight+=r.insight;G.herb+=r.herb;save(true);sect(3);note(questRewardText27(i))}
function loot(i){if(!Number.isInteger(i)||i<0||i>2||!G.choice.length)return;G.choice.shift();if((G.relic[i]||0)<relicLimit27[i]){G.relic[i]++;note('镇宗秘宝已生效 · '+relicText27(i,G.relic[i]))}else{let n=12+plane()*12;G.insight+=n;note('该秘宝已满，转化参悟 +'+n)}save(true);sect(3)}
const apprentices=['温小满','秦铮','林霜','方逐月','乔离','顾松风','徐白露','燕青','祝灵芝','容雀','姜策','墨兰'],ranks=['外门','内门','真传'],jobs=['抄经','商贸','采药'],posts=['掌门','长老','执事']
function sect(t=0){tab=t;let a=G.grade,b=occupiedNovices14(),m=a+1
let s=group(['宗务','弟子','秘典','宗门令'].map((x,j)=>btn(x+(j==3&&G.choice.length?' ◆':''),'sect('+j+')',j==t)).join(''))+para('声望 '+G.fame+'　典籍 '+G.scroll+'　灵石 '+G.cash+'　草 '+G.herb+'　'+stoneSummary14())
s+=group(btn('灵脉采集','veinMenu14()',true)+btn('珍材商店','sectShop14()')+btn('古宝商店','shopAncient14()',true))+group(btn('材料获取图鉴','sourceBook14()',true)+btn('机关阁傀儡','puppetMenu14()'))+group(btn('解锁预告','unlocks()'))+group(btn(cupBadge24()==='大比'?'宗门大比':cupBadge24(),'tourney()',true)+btn('功法传承','manual(0)')+btn('护山阵','siegeMenu()'));if(t==0){s+=card('<div class=row><b>'+grades[a]+' · '+G.sect+'</b>'+btn('改名','renameSect()')+'</div>'+para('在册弟子 '+b+'/'+limitPeople()+' · 三界共用招募名额')+rankBenefitsCard27(a)+(a<5?rankProgress14():'三境圣地 · 功德圆满'))
s+=group(btn('三峰议事','summits17()',true)+btn('分灵',"openPanel('qi')")+btn('存档',"openPanel('log')"))}
if(t==1){s+=para('弟子会消费、修炼、结队讨妖并承担堂务；灵石不再由堂务自动产出。')+group(btn('开山收徒 '+b+'/'+limitPeople(),'recruit()',true))
s+=rosterControls14(true)+discipleRows14(undefined,G.people.slice(6)).map(h=>{let j=h.i-6,p=G.novices[j];return card('<div class=row><b>'+ranks[p.rank]+' · '+names(6+j)+'</b>'+btn('拜师 / 调职','assign('+j+')')+'</div>'+para(ratingLine33(h))+para('师承 '+(p.teacher>=0?names(p.teacher):'待拜师')+' · 擅长'+jobs[p.gift]+' · 当值'+jobs[p.job])+group(btn(avatar(p.id,'mini')+stage(G.people[6+j])+' · '+G.people[6+j].mode,'hero('+(6+j)+')')+btn('传功','manual('+(6+j)+')')+btn('法器','work(0,'+(6+j)+')'))+track(p.xp,(p.rank+1)*15)+(p.rank<2?btn('晋升'+ranks[p.rank+1]+' '+p.xp+'/'+(p.rank+1)*15+' · 4 草','promote('+j+')') :'已出师 · 继续主持堂务'))}).join('')}
if(t==2){s+=para('研习成果全员共享。剑峰主定期整理典籍。')+['太白剑经','金身录','清静诀'].map((x,j)=>card('<b>'+x+' · '+G.tech[j]+' 层</b>'+para(['每层实际攻击 +1.5%','每层实际气血上限 +2%','每层修为获取 +2.5%'][j]+' · 当前 '+techText27(j,G.tech[j]))+(G.tech[j]<8?btn('研习 · '+(G.tech[j]+1)*8+' 卷','learn('+j+')',true):'圆满'))).join('')+card('<b>镇宗秘宝 · 本界修士永久生效</b>'+['剑心','龙鳞','聚宝珠'].map((x,i)=>para(x+' ×'+G.relic[i]+' · '+relicText27(i,G.relic[i]))).join(''))}
if(t==3){if(G.choice.length)s+=card('<b>'+lands[G.choice[0]]+' · 秘宝三选一</b>'+group(['剑心','龙鳞','聚宝珠'].map((x,i)=>btn(x+' · '+(G.relic[i]>=relicLimit27[i]?'转为参悟 +'+(12+plane()*12):relicText27(i,G.relic[i]+1)),'loot('+i+')',true)).join(''))+para('本界永久加成，上限后可换参悟；不产灵石。'))
s+=para('宗门令按目标难度分级发奖，声望与灵草归当前界，典籍和参悟共用；不直接发放灵石。')+tasks().map(([x,v],j)=>card('<div class=row>'+x+(G.claims.includes(j)?'<small>已领</small>':v?btn('领取','claim('+j+')',true):'<small>未达成</small>')+'</div>'+para(questRewardText27(j)))).join('')}
panel('宗门 · '+grades[a],s);save()}
function renameSect(){panel('题写山门','<div class=row><input id=newname maxlength=6 placeholder="最多六个汉字或字母">'+btn('落款','newName()')+'</div>');$('newname').value=G.sect}
function newName(){let n=$('newname').value.trim();if(!/^[一-龥a-zA-Z0-9]{1,6}$/.test(n))return note('仅限汉字、字母、数字');G.sect=n;syncTown();sect()}
// 逐阶按真实在世修士的境界、人数、驻地战绩、经营年限与资源考核。已获旧档等级保留，今后不再越过门槛。
const rankSpecs14=[
 null,
 {dwell:8,fame:30,cash:120,novices:1,live:5,zone:0,wins:3,bosses:1},
 {dwell:20,fame:140,cash:300,novices:2,live:6,zone:0,wins:8,bosses:2},
 {dwell:45,fame:450,cash:800,novices:3,live:7,zone:1,wins:10,bosses:2},
 {dwell:90,fame:1200,cash:1600,novices:5,live:8,zone:1,wins:18,bosses:4},
 {dwell:150,fame:3000,cash:3000,novices:7,live:10,zone:2,wins:25,bosses:5}
];
function rankPlan14(n,p=plane()){
 let spec=rankSpecs14[n];if(!spec)return null;
 // 主持者最低境界；辅佐者人数独立于主持者计数，避免一名单独的天骄拉全宗飞升。
 let prime=[[3,6,9,12,14],[15,18,21,24,26],[27,29,30,32,33]][p][n-1],
 support=[[0,3,6,9,12],[12,15,18,21,24],[24,27,29,30,30]][p][n-1],
 supportCount=[2,2,2,3,2][n-1];
 return {...spec,prime,support,supportCount,p,zoneName:charts[p][0][spec.zone]}
}
function rankStage14(rank){return realm[Math.floor(rank/3)]+['初期','中期','后期'][rank%3]}
function rankBossWins14(t){return t?.bossWins14??(t?.boss?1:0)}
// 同一界域的本阶目标计数只存在 rankWins14，town.wins / bossWins14
// 是永久累计（用于解锁下一驻地），不是晋升新阶战绩。
function rankHuntFloor35(q){return Math.max([0,12,25][q.p],q.support)}
function rankCount35(v){return Number.isSafeInteger(v)&&v>=0?v:0}
function rankHuntProgress35(d=G,p=plane(),n=(d?.grade||0)+1){
 let q=rankPlan14(n,p),t=q&&d?.towns?.[q.zone],current=!!q&&n===(d?.grade||0)+1;
 let wins=current?rankCount35(d?.rankWins14?.[0]):0,bosses=current?rankCount35(d?.rankWins14?.[1]):0;
 return {q,wins,bosses,totalWins:rankCount35(t?.wins),totalBosses:rankCount35(rankBossWins14(t)),needWins:q?Math.max(0,q.wins-wins):0,needBoss:q?Math.max(0,q.bosses-bosses):0};
}
function rankHuntText35(d=G,p=plane()){
 let r=rankHuntProgress35(d,p),q=r.q;
 return q?q.zoneName+' · 本阶合格巡猎 '+r.wins+' / '+q.wins+' 胜 · 首领 '+r.bosses+' / '+q.bosses+' 胜（'+rankStage14(rankHuntFloor35(q))+'以上妖兽）':'本界已至圣地 · 无新阶考核'
}
function initRankClock14(d=G){
 if(!Array.isArray(d.rankWins14))d.rankWins14=[0,0,0];
 // 有明确旧账本的旧档保留当前阶计数；已经取得的宗门等级及历史累计不回退。
 if(!Number.isFinite(d.rankSince14))d.rankSince14=(d.grade||0)>0?Math.max(1,G.year-(rankSpecs14[Math.min(5,d.grade+1)]?.dwell||0)):G.year;
}
// 人数考核与地图视角解耦：三界都属于同一宗门。用实名弟子 ID 和实际境界，
// 不使用天骄战斗上限、地界(world)、峰主头衔或战斗状态代替境界。
function rankPersonnel14(q){
 let living=G.people.filter(h=>h&&!h.fallen),actual=h=>step11(h);
 let candidates=living.filter(h=>actual(h)>=q.prime).sort((a,b)=>actual(b)-actual(a)||Number((b.world||0)===q.p)-Number((a.world||0)===q.p)||a.i-b.i);
 let prime=candidates[0]||null,supports=living.filter(h=>h.i!==prime?.i&&actual(h)>=q.support);
 return {living,prime,supports,candidates};
}
function rankRequirements14(n=G.grade+1){
 let q=rankPlan14(n);if(!q)return {n,list:[],ready:false,plan:null};
 initRankClock14();syncStoneWallet14();let people=rankPersonnel14(q),living=people.living,hunt=rankHuntProgress35(G,plane(),n);
 let list=[
 {name:'主峰坐镇 · '+rankStage14(q.prime)+'及以上',have:people.prime?1:0,need:1},
 {name:'辅佐修士 · '+rankStage14(q.support)+'及以上（不计主修）',have:people.supports.length,need:q.supportCount},
 {name:'在世修士',have:living.length,need:q.live},
 {name:'在世新增弟子',have:living.filter(h=>h.i>=6).length,need:q.novices,go:'recruit()'},
 {name:'本阶经营年数',have:Math.max(0,G.year-G.rankSince14),need:q.dwell,go:'closePanel()'},
 {name:q.zoneName+' · 巡猎胜场',have:hunt.wins,need:q.wins,go:'regions('+q.zone+')'},
 {name:q.zoneName+' · 击败首领',have:hunt.bosses,need:q.bosses,go:'regions('+q.zone+')'},
 {name:'声望',have:G.fame,need:q.fame,go:'fieldMenu()'},
 {name:'晋升所需初品灵石',have:G.stoneWallet14[0],need:q.cash,cost:true}
 ];
 if(n===5&&plane()===0)list.splice(2,0,{name:'人界灵脉已贯通（首次偷渡成功）',have:G.link14?1:0,need:1,go:'node14()'});
 return {n,list,plan:q,people,ready:n===G.grade+1&&n<=5&&list.every(x=>x.have>=x.need)}
}
function rankProgress14(){
 let r=rankRequirements14();if(!r.plan)return para('圣地·全部考核已完成');
 let need=r.plan.cash,have=G.stoneWallet14[0],missing=Math.max(0,need-have);
 return card('<b>下一阶考核 · '+grades[r.n]+'</b>'+para('在世主峰、辅佐与弟子人数已自动核实，提交时再次检查，不需要手动核对。巡猎考核只统计本阶目标驻地 '+rankStage14(rankHuntFloor35(r.plan))+' 及以上妖兽真实胜场，历史累计另列。')+
 btn('查看考核驻地 · '+r.plan.zoneName,'regions('+r.plan.zone+')')+r.list.filter(x=>!x.cost).map(x=>para((x.have>=x.need?'✓ ':'待达成 · ')+x.name+' '+x.have+' / '+x.need)+(x.have<x.need&&x.go&&x.go!=='closePanel()'?btn(x.go.startsWith('regions')?'查看该驻地':'前往处理',x.go):'')).join('')+
 para((missing?'待达成 · ':'✓ ')+'晋升费用：'+need+' 枚初品灵石（宗门现有 '+have+' 枚'+(missing?'，尚缺 '+missing+' 枚':'')+'）')+
 para('仅在最终提交晋升成功时自动扣除；不提前支付、不扣个人灵石、不自动拆分高阶灵石。')+para(fundingHint29())+rankPreview27(r.n)+
 (r.ready?btn('提交晋升 · 扣除 '+need+' 初品灵石','rankUp()',true):para('全部考核达成后即可一键提交晋升。')))
}
function rankUp(){
 // Re-evaluate the same real conditions and exact treasury at the instant of submission.
 let r=rankRequirements14(),n=r.n;if(!r.ready){
  let missing=r.list.filter(x=>x.have<x.need).map(x=>x.name+' '+x.have+'/'+x.need);
  sect();return note(missing.length?'尚未满足：'+missing.join('；'):'当前没有可提交的晋升')
 }
 if(!takeSubStone14({grade:0,qty:r.plan.cash})){sect();return note('宗门初品灵石不足，未扣费')}
 let full=G.people.filter(h=>!h.fallen&&(h.world||0)===plane()&&!injured(h)&&!h.rolling&&h.line==null&&!h.deep19).map(h=>[h,h.hp>=hpmax(h),h.mp>=maxi15(h),h.sp>=mind15(h)]);G.grade=n;G.rankSince14=G.year;G.rankWins14=[0,0,0];fundingCache29.key='';grantRankReward27(plane(),n);for(let [h,hp,mp,sp] of full){if(hp)h.hp=hpmax(h);if(mp)h.mp=maxi15(h);if(sp)h.sp=mind15(h)}wakeGate(n);log('宗门晋升'+grades[n]+' · 宗门支付 '+r.plan.cash+' 初品灵石 · '+rankRewardText27(plane(),n));save(true);sect();note('晋升成功 · 永久属性提升，晋升礼已入库')
}
function staff(j){panel('任命'+posts[j],para('已有职位的修士将与现任交换。')+'<div class=grid>'+G.people.map(h=>btn(names(h.i)+' · '+stage(h),'appoint('+j+','+h.i+')',G.staff[j]==h.i)).join('')+'</div>')}
function appoint(j,i){let h=G.people[i];if(!h||!setRealmChief34(plane(),j,i,lifeGen14(h)))return note('请选择本界同峰在世修士');sect()}
function assign(j){let p=G.novices[j];panel(names(6+j),para('师父每人最多三名徒弟；须同界健康且境界较高。师父境界越高，弟子每轮学得越多。传授时师父也能获得修为和功绩。')+'<div class=grid>'+G.people.filter(h=>mentor14(G.people[6+j],h.i)?.i===h.i).map(h=>btn(names(h.i)+' · 每轮 +'+(3+h.lv+(h.i%3==p.gift?2:0)),'setJob('+j+','+h.i+',1)',p.teacher==h.i)).join('')+'</div>'+group(jobs.map((n,k)=>btn(n,'setJob('+j+','+k+',0)',p.job==k)).join(''))+para('每份产出为 1 卷或 1 草；灵石只能从灵脉采集。每晋升一次多一份。')+btn('回弟子堂','sect(1)'))}
function setJob(j,k,t){if(t&&mentor14(G.people[6+j],k)?.i!==k)return note('师父须同界健康且境界更高');G.novices[j][t?'teacher':'job']=k;save();assign(j)}
function promote(j){let p=G.novices[j];if(p.xp<(p.rank+1)*15)return note('历练尚不足');if(p.rank<2&&pay(0,4)){p.xp-=15*(p.rank+1);p.rank++;sect(1)}}
function learn(j){let n=8*(1+G.tech[j]);if(G.scroll<n)return note('典籍不足');if(G.tech[j]<8){G.scroll-=n;G.tech[j]++;sect(2)}}
$('goal').onclick=e=>{e.stopPropagation();if(edit)return;if(G.alarm)return siegeMenu();if(paused)return pauseGame();if(G.choice.length)return sect(3);if(!G.auto)return fieldMenu();return guide22()}

const spirits=[
['木灵','春芽引','为最虚弱的队友恢复 36 气血','#ff992e','#7b3e21','#673323','#cc7441','#acff71'],
['刀客','断岳斩','追加 19 伤害，目标半血以下再加 15','#e34a37','#401f37','#241b29','#6b3b43','#ff6d4a'],
['冰弓','霜翎箭','定身 0.9 秒，附加 10 点寒伤','#81deff','#496abd','#e4f3ff','#ffffff','#7affff'],
['星官','引月诀','天雷充能 28%，附加 8 点月伤','#8371d7','#433589','#422465','#9772bf','#d5baff'],
['炎修','燎原扇','其余敌人各受 14 点火伤，单敌时追加 20','#ff6832','#a6212b','#9b252b','#fa5037','#ffc439'],
['枪修','青龙破','破甲 2 秒，若敌已破甲则再加 25 伤害','#64d799','#096659','#152d33','#497577','#68ffc8'],
['伞修','落英阵','为全队恢复 10 气血并减伤 1.8 秒','#ffb5cf','#bc4686','#243258','#586397','#ffd0ec'],
['影卫','踏雪双刃','追加 12 点伤害，本次攻击后快速再动','#404568','#20243a','#c5d0ee','#f9fdff','#bac8ff'],
['药师','百草还魂','每战可复苏一位队友，否则全队恢复 14 气血','#ffe076','#b76620','#23694c','#6edb8b','#afffa5'],
['凰弓','凤鸣九霄','对首领追加 36 伤害，普通目标追加 14','#ffc44f','#96286c','#633583','#ad64c3','#fff08e'],
['力士','镇山锤','全队减伤 2.6 秒，敌人定身 0.6 秒','#ac6d41','#573329','#ae6640','#e59b63','#ffbb6c'],
['琴修','碧海潮生','其余队友行动提前 0.6 秒，全队恢复 8 气血','#3acfcb','#155256','#171c36','#393b62','#89ffe8']]
const portraitSheet=new Image
portraitSheet.src='@@ASSET:image-10.webp@@';const atlasCSS=document.createElement("style");atlasCSS.textContent=".youth{background-image:url("+portraitSheet.src+")}";document.head.appendChild(atlasCSS)
function syncHeroes(){
for(let a of [faces,pal,roles,moves,skillDesc])a.length=6
for(let p of G.novices){let s=spirits[p.id];roles.push([p.bio?.name||apprentices[p.id],s[0]]);pal.push(p.bio?["hsl("+p.bio.color+" 65% 65%)","hsl("+p.bio.color+" 56% 32%)",["#311e32","#742e28","#222739","#405360","#ebe0cb","#46336c"][p.bio.hair],s[6],s[7]]:s.slice(3));moves.push(s[1]);skillDesc.push(s[1]+' · '+s[2]);faces.push(p.bio?{id:p.id,hue:p.bio.color}:p.id)}
}
function avatar(f,cl=''){if(f&&typeof f=='object')return avatar(f.id,cl).replace('style="','style="filter:hue-rotate('+f.hue+'deg);');return typeof f=='number'?'<span class="youth '+cl+'" style="background-position:'+(f%4)*100/3+'% '+Math.floor(f/4)*50+'%"></span>':'<img class="'+cl+'" src="'+f+'">'}
function addFighter(p){
let i=G.people.length,h={i,model:p.id,x:180,y:290,world:0,lv:0,xp:0,hp:1,mode:'闲逛',path:[],timer:.2,dir:0,action:0,anim:0,duration:1,job:0,round:0}
G.people.push(h);h.hp=hpmax(h);syncHeroes()
}
function newSkill(h,m,party){
let id=h.model,heal=(u,n)=>{patchHP13(u,n);effect(u,'+'+pretty13(scaled13(u,n)),'#79ffad')},all=n=>party.forEach(u=>heal(u,n))
switch(id){
case 0:heal(party.reduce((a,b)=>a.hp/hpmax(a)<b.hp/hpmax(b)?a:b),36);break
case 1:return m.hp*2<m.max?34:19
case 2:F.stun=Math.max(.9,F.stun);return 10
case 3:F.charge=Math.min(100,F.charge+28);return 8
case 4:{let others=F.mob.filter(u=>u!=m&&u.hp>0);if(!others.length)return 20;for(let u of others)injure(u,14);break}
case 5:{let bonus=F.break>0?25:0;F.break=Math.max(F.break,2);return bonus}
case 6:all(10);F.shield=Math.max(F.shield,1.8);break
case 7:h.cd=.91;return 12
case 8:{let dead=F.team.map(j=>G.people[j]).find(u=>!u.hp);if(dead&&!h.rescue){h.rescue=true;dead.pending=null;heal(dead,40)}else all(14);break}
case 9:return m.type==2?36:14
case 10:F.shield=Math.max(F.shield,2.6);F.stun=Math.max(.6,F.stun);break
case 11:all(8);party.forEach(u=>{if(u!=h)u.cd=Math.max(u.pending?.timer||0,u.cd-.6)});break
}return 0}
function injure(m,n,src=null){let line=G.fronts.find(f=>f.mob.includes(m));if(line&&(!groupOK(line)||src&&!strikeOK(src,line)))return;if(!m.hp)return;n=squadHit13(line,n,src);if(!n)return;m.hp=Math.max(0,m.hp-n);effect(m,'−'+pretty13(n),gold);m.hurt=.3;if(!m.hp)G.kills++}
function headgear(j,hair,hi,trim,fx,step,back,side){
if([0,8].includes(j))for(let d of [-1,1]){tile(d*7-2,-27,5,5,hair);box(d*7-2,-25,4,1,gold);if(j==8)for(let r=0;r<4;r++)tile(d*7-1,-20+r*3,2,2,r==3?gold:hair)}
if([1,5].includes(j)){for(let r=0;r<5;r++)tile(-6+3*r,-29+r%2,2,4,hair);box(-8,-24,16,3,j==1?'#ff3527':'#50ffbe');box(-13,-23+step,6,2,fx)}
if([2,3,4,5].includes(j)){tile(-5,-30,7,4,hair);box(-5,-27,8,1,gold);tile(-10,-28,5,6,hi);if(j==4)tile(-6,-32,2,7,gold)}
if(j==3){tile(-2,-30,4,5,trim);orb(0,-27,1.5,gold)}
if([6,11].includes(j))for(let r=0;r<5;r++)orb(-6+2*cos(1.26*r),-23+2*sin(1.26*r),1.6,j==6?cream:'#b982ff')
if(j==7&&!back){box(side?-2:-6,-16,12,3,ink);box(side?2:-2,-15,5,1,'#526688')}
if(j==9){for(let d=-1;d<2;d++)tile(d*4-1,-30+Math.abs(d)*2,2,6,gold);box(-7,-25,14,2,gold);box(-1,-25,2,3,'#ff484e')}
if(j==10){box(-6,-25,12,4,'#df9165');box(-3,-23,6,1,'#ac5636');box(-1,-23,2,2,'#b52d31')}
}
function weapon(j,fx){
if(j==0||j==3||j==5){tile(-1,-16,2,21,'#ad6037');box(-1,-12,2,2,gold)
if(!j){tile(-4,-17,4,3,'#3fb85f');tile(1,-19,4,4,fx)}
if(j==3){orb(0,-17,5,gold);orb(2,-19,4,'#584279');orb(2,-19,1,cream)}
if(j==5){tile(-2,-19,4,6,fx);box(-1,-22,2,6,cream);box(-5,-12,5,2,'#ef4228')}}
if(j==1||j==7){tile(-2,j==1?-17:-10,4,j==1?17:10,j==1?'#952837':'#9dace2');box(-2,-10,1,10,cream);tile(-4,-2,8,1,gold);if(j==7)tile(-1,2,2,9,fx)}
if(j==2||j==9){stroke(-3,-4,9,-1.4,1.4,ink,4);stroke(-3,-4,9,-1.4,1.4,fx,2);box(-2,-13,1,18,cream);box(-5,-5,13,1,gold)}
if(j==4){for(let l=0;l<8;l++){box(-6+l*.7,-12+l,13-l*1.2|0,1,l%3?fx:'#e83928')}box(-1,-5,2,6,gold)}
if(j==6){tile(-1,-19,2,20,'#c74a70');for(let l=0;l<5;l++)box(-l*2,-20+l,2+l*4,1,l==4?'#bc346c':fx)}
if(j==8){tile(-2,-12,5,4,'#fc6433');tile(-4,-7,9,7,'#d7392c');box(-3,-6,6,1,gold)}
if(j==10){tile(-1,-10,2,14,trimStone);tile(-6,-17,12,9,'#5e6173');box(-5,-16,10,2,cream);box(-1,-16,2,7,gold)}
if(j==11){tile(-3,-16,6,19,'#69422d');for(let j=-2;j<3;j+=2)box(j,-14,1,16,cream);box(-3,-13,6,1,gold)}
}
const trimStone='#7b432e'

const kinds=['兵刃','法衣','玉佩'],quality=['凡','玄','灵','仙'],qcolor=['#dde5ea','#74e2c2','#dea4ff','#ffcc64'],affixes=['攻击','气血','技能伤害'],goods=['叠翠剑','流云袍','青竹佩','焰牙刃','赤鳞甲','炎心玉','寒枝剑','冰蚕衣','雪魄铃'],pills=['聚气丹','血菩丹','护劫丹','诱灵丸','回元丹','凝神丹','金身丹','玄锋丹'],familiars=['竹叶狸','赤羽雀','寒霜狐','金角鹿','熔岩龙','雪麒麟']
const gear=()=>0,pet=()=>G.pets[G.pet],petPower=()=>pet()?pet().lv+(G.pet>=3?2:0):0,trialReady=h=>!h.deep19&&!h.rolling&&!injured(h)&&!h.fallen&&h.sub==2&&h.lv<11&&h.xp>=limit(h)&&!sealed(h)
function initLoot(){Object.assign(G,{ore:12,core:6,pills:[1,1,1,2,0,0,0,0],bag:[],pets:{},pet:-1,tracks:[0,0,0,0,0,0],found:0,craft:0});focusId=0;syncHeroes()}
// Weights listed high→low (神器,仙器,灵宝,极品,上品,良品,凡品).
function rollGear22(lv,type,r=Math.random()){
let p=type===2?(lv<2?[0,0,0,.12,.55,.33,0]:lv<5?[0,0,.10,.25,.65,0,0]:lv<9?[0,.04,.12,.28,.56,0,0]:[.012,.048,.12,.28,.54,0,0]):type===1?(lv<2?[0,0,0,.07,.23,.43,.27]:lv<5?[0,0,.01,.07,.23,.42,.27]:[0,lv>=9?.008:0,.035,.12,.30,.35,lv>=9?.187:.195]):lv<5?[0,0,0,.03,.14,.31,.52]:[0,0,.008,.045,.19,.35,.407];
for(let q=6;q>=0;q--){let w=p[6-q];if(r<w)return q;r-=w}return 0}
function reward(){
let boss=F.type==2,z=G.zone,id=track11(boss),grade=rollGear22(F.enemyLv??0,F.type)
let drop=createItem(null,F.kind?Math.max(1,grade):grade);G.found++;let owner=take18(drop,boss);if(drop.q>=3)wonder(owner||G.people[F.team[0]],quality[drop.q]+' · '+drop.name,drop.q,drop.k,'讨妖得宝',squad()+' 击退 '+opponent(),drop);let mats=rankFieldMats27(F);G.ore+=mats.ore;G.core+=mats.core
if(boss&&F.team.length){let h=G.people[F.team[roll(F.team.length)]];h.charm15++;chapter(h,"得离火符一张")}loot11(boss);G.tracks[id]++;G.lastCatch=id;G.lastItem=drop
log((owner?names(owner.i)+' 入袋 ':'宝库收录 ')+quality[drop.q]+'·'+drop.name+'，发现'+familiars[id]+'足迹')
}
function itemText(e){return '<span style="color:'+qcolor[e.q]+'">'+quality[e.q]+'·'+e.name+'〔'+sets[e.set]+'〕'+'</span> <small>'+'器纹评分 '+gearScore(e)+(spiritLevel35(e)?' · 器灵 '+spiritLevel35(e)+'阶':'')+'</small>'}
function workshopHero(i,t){let h=G.people[i];return card('<div class=row>'+btn('‹','work('+t+','+((i+G.people.length-1)%G.people.length)+')')+avatar(faces[i],'mini')+'<div style="flex:1"><b>'+names(i)+' · '+stage(h)+'</b><br><small>气血 '+pretty13(h.hp)+'/'+pretty13(hpmax(h))+'　修为 '+h.xp+'/'+limit(h)+'</small></div>'+btn('换人','selectHero('+t+')')+btn('›','work('+t+','+((i+1)%G.people.length)+')')+'</div>')}
function selectHero(t){panel('选择修士','<div class=grid>'+G.people.filter(h=>!h.fallen).map(h=>btn(avatar(faces[h.i],'mini')+names(h.i)+(trialReady(h)?' ◆':''),'work('+t+','+h.i+')')).join('')+'</div>')}
function work(t=0,i=focusId){if(t==0)return profile(i);
if(!G.people[i]||G.people[i].fallen)i=priority()[0]?.i??0;focusId=i;let h=G.people[i],list=['人物','炼丹','炼器','灵兽','渡劫']
let s=group(list.map((n,j)=>btn(n,'work('+j+','+i+')',t==j)).join(''))+para('灵石 '+G.cash+'　灵草 '+G.herb+'　玄铁 '+G.ore+'　妖核 '+G.core)
if(t===3)s+=group(btn('随行修仙','spirit17()',true)+btn('异虫榜','bugs17()'))
if(t<2)s+=workshopHero(i,t)
if(t==1){ensurePills21();let goals=pillGoals21(),buff=pillStatus21(h);s+=group(btn('掌门令 · 自动炼丹','ordersMenu()'))+card('<b>丹药储备 · 实效与服用策略</b>'+para('每种丹药独立药力冷却；炼丹根据缺口补库，自动服丹按修为、重伤、法力、神识和同境战斗判断。丹峰每升一阶节省一株灵草，至少消耗两株。')+para('当前气血 '+pretty13(h.hp)+'/'+pretty13(hpmax(h))+' · 法力 '+Math.round(h.mp||0)+'/'+maxi15(h)+' · 神识 '+Math.round(h.sp||0)+'/'+mind15(h)+(buff?' · 药力：'+buff:'')))+pills.map((n,j)=>{let r=pillRecipes21[j],open=pillRecipeOpen21(j),why=pillReason21(h,j);return card('<div class=row><b>'+n+' × '+G.pills[j]+'</b><small>储备目标 '+goals[j]+' · 已用 '+(G.pillStats21[j]||0)+'</small></div>'+para(r.desc)+para(pillStockText22(j)+(j===2||j===3?' · 固定药效':' · 优先服高品质，药效+12% / +25%'))+para(pillJobText22(j))+para('配方：'+herbs(j)+'灵草 · '+r.core+'妖核'+(open?'':' · 需'+realm[r.lv]+'修士'))+group((open?btn('炼制','brew('+j+')'):'')+(j===2||j===3?btn(j===2?'引劫':'捕兽','work('+(j===2?4:3)+')'):why?'<small>'+why+'</small>':btn('为'+names(i)+'服用','take('+i+','+j+')',true))))}).join('')}
if(t==2){s+=workshopCard35()+group(btn('为'+names(i)+'炼器 · 换人','selectHero(2)'))+group(btn('掌门令 · 自动炼器','ordersMenu()'))+forgeMenu()+para('妖器胚 × '+(G.blank18||0)+' · 讨妖得宝时普通妖兽有 35% 额外掉落，妖王必掉。每炉消耗 1 胚、5 玄铁、2 妖核、30 灵石。熟练度提升极品率，连续十一炉未出极品则下炉保底。')+card('已锻造 '+G.crafted[1]+' 件 · 保底 '+G.dry[1]+'/12'+track(G.dry[1],12))+kinds.map((n,j)=>card('<div class=row><b>'+(titleItem(j,G.forgeSet,G.over.alt))+' · '+n+'</b>'+btn('开炉','forge('+j+')',true)+'</div>'+para(desc15[j]+' · 至少良品'))).join('')+(G.lastForge?card('上次炼成　'+itemText(G.lastForge)+perf15(h,G.lastForge)+group(btn('查看袋子','work(0)'))):'')}
if(t==3)s+=group(btn('灵兽榜','petRank()',true))+tameMenu()+menagerie()
if(t==4){s+=group(btn('渡劫策略','ordersMenu()'));let ready=G.people.filter(trialReady)
s+=para('金丹及以上失败可能陨落，详情查看概率。小境界自动晋升，后期圆满需渡劫。经空间节点偷渡成功可打通人界灵脉。')+para('护劫丹 × '+G.pills[2]+'（渡劫自动消耗，成功率+12个百分点）　可用聚气丹加速修炼。')
s+='<details><summary>失败养伤与陨落概率</summary>'+realm.slice(0,11).map((v,n)=>'<p class=row><b>'+v+'</b><span>'+illYears[n]+' 年</span><span>失败后陨落 '+riskDeath[n]+'%</span></p>').join('')+para('仅大境界渡劫失败才判定陨落，最后一名在世弟子免死。每年 6 秒。')+'</details>'+group(btn('前往炼丹','work(1)'))+G.people.filter(h=>!h.fallen).sort((a,b)=>trialReady(b)-trialReady(a)||b.xp/limit(b)-a.xp/limit(a)).map(u=>card('<div class=row>'+avatar(faces[u.i],'mini')+'<div style="flex:1"><b>'+names(u.i)+'</b> · '+stage(u)+track(u.xp,limit(u))+'<small>'+u.xp+' / '+limit(u)+'　'+(injured(u)?'休养 '+leftYears(u)+' 年':u.rolling?'雷劫中':'已渡 '+(u.passed||0)+' 劫')+'</small></div>'+btn(injured(u)?'疗伤':'详情','destiny('+u.i+')',trialReady(u))+'</div>')).join('')}
panel('洞府 · '+list[t],s);if(t==3)petIcons();save()}
const herbs=j=>pillCost21(j),forgeChance=()=>G.craft>=3?100:Math.min(70,10+G.lv[3]*5)
function brew(j){if(!startPillJob22(j,false))return;work(1);note('丹炉已开，返回宗门推进1年完成')}
function take(i,j){if(!usePill21(i,j))return;work(1,i)}
function forge(k){if(!G.blank18)return note('先讨妖取得妖器胚');if(!smith(null,k,false))return note('材料不足');work(2);note('已锻造 '+quality[G.lastForge.q]+G.lastForge.name)}
const petEffects=['每轮为全队恢复气血','每轮额外造成灼烧伤害','每轮令敌人短暂定身','每轮治疗全队并提供护盾','每轮破甲并追击','每轮冰封敌人并为天雷充能']
function menagerie(){
return group(btn(G.opts.catch?'自动捕兽 · 开':'自动捕兽 · 关','G.opts.catch=!G.opts.catch;save();work(3)',G.opts.catch))+para('自动捕兽消耗足迹与诱灵丸（普通 1、妖王 2），自动驯服并补空位。每次胜利留下当地足迹，首领留下稀有足迹。用诱灵丸追踪捕捉，重复捕捉可升星，最高五星。')+group(btn('诱灵丸 × '+G.pills[3]+' · 炼制','work(1)'))+familiars.map((n,j)=>card('<div class=row><canvas data-pet="'+j+'" width=108 height=88 style="width:54px"></canvas><div style="flex:1"><b>'+n+'</b> '+(G.pets[j]?'★'.repeat(G.pets[j].lv):'未捕获')+'<br><small>'+petPlace(j)+'　足迹 '+G.tracks[j]+'</small></div>'+petControls(j)+'</div>'+para(petSkill(j))+((G.pets[j]?.lv||0)<5?btn('捕捉 · '+(petBoss(j)?2:1)+' 丸','huntPet('+j+')',!!G.tracks[j]):'已满星'))).join('')}
function summon(j){if(!G.pets[j]?.trust)return;G.pet=j;G.bonds=G.bonds.map(n=>n==j?-1:n);G.bonds[G.petLine]=j;work(3);note(familiars[j]+" 随行"+titles[G.petLine]+"队")}
function catchPet(j){let n=petBoss(j)?2:1;if(!G.tracks[j])return note('先在对应地图击败目标');if(G.pills[3]<n)return note('诱灵丸不足');if(G.pets[j]?.lv>=5)return;G.tracks[j]--;consumePill22(3,n);countPill21(3,n);G.pets[j]??={lv:0,trust:0};G.pets[j].lv++;caught12(j);log('捕获'+familiars[j]+'，可驯服');work(3);note('捕获成功 · 请驯服 '+familiars[j])}
function petTick(dt){if(!groupOK(F))return;bugTick17(dt);let activeId=G.bonds[F.id],p=G.pets[activeId];if(!p?.trust||(F.petCD-=dt)>0||!alive().length)return
let m=F.mob.find(u=>u.hp);if(!m)return
F.petCD=3.7-p.trust*.25;F.petAt=G.time;let j=activeId,rank=p.r17||0,v=p.lv+petAmp(j)+p.trust+Math.min(F.enemyRank,rank)*1.35
if(rank<F.enemyRank){if(j%3===0)for(let h of alive())if(h.lv<=Math.floor(rank/3))patchHP13(h,4+2*v);return}
injure(m,(6+3*v+(j%3===1?8+v*2:0))*(1+Math.max(0,...alive().filter(h=>strikeOK(h)).map(h=>sectBuff13(h,11)))/100))
if(j%3==0)for(let h of alive())if(h.lv<=Math.floor(rank/3))patchHP13(h,4+2*v)
if(j%3==2)F.stun=Math.max(F.stun,Math.min(1.35,.35+v*.08))
if(j%6==3)F.shield=Math.max(F.shield,1)
if(j%6==4)F.break=Math.max(F.break,1.8)
if(j%6==5)F.charge=Math.min(100,F.charge+16)}
function beastlet(j,x,y,k,t){
let hue=['#91ce63','#ff6140','#9de8ff','#ffc350','#cf453a','#8793ff'][j]||'hsl('+(j*137%360)+' 79% 70%)'
c.save();c.translate(x,y+sin(t*5)*2);c.scale(k,k)
let bird=[1,7,11,16,19,21,26,27].includes(j),dragon=[4,15,17,23,29].includes(j),deer=[3,5,13,20,28].includes(j)
if(j>=20){c.save();c.scale(1,.32);stroke(0,7,12,t,t+5,gold,1.6);c.restore()}
if(dragon)for(let w=0;w<10;w++){let yy=1-4*sin(w*.5+t*4);tile(-3-w,yy,3,3,hue);box(-3-w,yy,1,1,gold)}
for(let s of [-1,1]){tile(s*4-2,0,3,4,hue);if(!bird)tile(s*5-1,-10,3,5,hue)
if(j===6||j===22){tile(3*s-1,-14,3,9,cream);box(3*s,-13,1,6,'#ffabc3')}
if(deer){tile(s*6,-14,2,7,gold);box(s*7,-11,3,1,gold);box(s*4,-12,3,1,cream)}
if([10,14,18,25].includes(j)){for(let u=0;u<4;u++)tile(s*(6+u),-6+u,3,2,hue)}
if(dragon)for(let u=0;u<5;u++)box(s*(5+u),-1+sin(t*3+u)*2,2,1,gold)
if(bird){for(let u=0;u<5;u++){tile(s*(6+u*1.6),-3-u*1.6+2*sin(t*8),2,6-u,hue);box(s*(6+u*1.6),-4-u*1.6+2*sin(t*8),1,1,cream)}}
if(petBoss(j)){tile(s*4-1,-14,2,7,gold);box(s*6-1,-12,2,3,gold)}
if(!bird&&j%3==1){for(let u=0;u<4;u++)tile(s*(6+u*2),-3-u*2+2*sin(t*8),2,5-u,hue)}
if(j%3==2)tile(s*8-2,-3,4,4,cream)}
if(!j){tile(-9,-1,4,4,'#975532');box(-9,-1,2,3,gold)}
tile(-6,-7,13,9,hue);box(-4,-2,9,4,cream)
for(let s of [-1,1]){box(s*3,-5,2,3,ink);box(s*3,-5,1,1,cream)}
if(bird)tile(-1,-3,3,3,gold);else box(0,-2,2,1,ink);box(0,-7,2,2,gold);c.restore()}
function petIcons(){for(let el of document.querySelectorAll('[data-pet]')){c=el.getContext('2d');beastlet(+el.dataset.pet,54,63,3.45,0)}c=ctx}
function renderPet(){let who=G.bonds[F.id];if(who<0)return;let u=G.time-F.petAt;beastlet(who,61,448,1.6,G.time);label(familiars[who],61,467,9,gold);if(u>=0&&u<.6)for(let j=0;j<5;j++)orb(65+(u*245)-j*4,434+sin(u*12+j)*3,3,'#ffdda3')}
function migrateOld(){
let old
try{old=JSON.parse(localStorage.getItem('yungen_realms_2'))}catch{}
if(!old||old.people?.length!==6||!Array.isArray(old.novices)||old.novices.length>12)return
G=old;initLoot();for(let p of G.novices)addFighter(p);log('已接续三境仙门进度，弟子加入历练');save()}

let F,cam=-75,pan=null,fieldImage=new Image(),lastTabs='',follow=-1
fieldImage.onload=()=>{paint();draw()};fieldImage.src='@@ASSET:image-11.webp@@'
const titles=['青龙','白虎','朱雀','玄武','麒麟','鲲鹏'],capacity=()=>Math.min(6,Math.floor(G.people.length/3)),squad=()=>titles[F.id]+'队',active=()=>G.fronts.some(f=>f.team.length),ease=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t)),types=['巡山','秘境','敌宗','兽潮']
function clearFronts(){G.fronts=titles.map((n,id)=>({id,team:[],mob:[],phase:'待命',wait:0,kind:0,type:0,charge:0,finished:-60}));F=G.fronts[0];cam=-75;left=0;zoom=1;follow=-1;if(G.alarm)G.alarm.engaged=false}
function resetFronts(){clearFronts();for(let t of G.towns)while(t.lots.length<20)t.lots.push(null)
Object.assign(G,{orders:[],gate:100,alarm:null,alarmAt:G.time+65,season:0,defended:0,petLine:0,bonds:Array(6).fill(-1),forgeSet:0,runes:[3,2,2,2],pathway:0,depth:0,ruins:0,insight:12,cup:null,cups:0,legend:[],expeditions:0})}
function loadLegacy(){try{G=JSON.parse(localStorage.getItem('yungen_ascend_3'))}catch{}if(!G)migrateOld()}
function upgrade(){resetFronts();for(let t of G.towns)t.boss=t.wins>=3;for(let p of Object.values(G.pets))p.trust??=1;if(G.pet>=0)G.bonds[0]=G.pet;G.queue=[];G.people.forEach((h,j)=>{h.line=null;h.x=40+54*(j%6);h.y=130+80*(j%3);h.delay=h.anim=0;h.path=[];h.hp=hpmax(h);ready(h);for(let e of h.gear||[])if(e)e.set??=G.zone});for(let e of G.bag)e.set??=G.zone;log('上版修士已整队，宗门进度已接续')}
function sendAll(){if(G.next14!=null){if(!active())enter14();return}if(G.newPlane!=null)return;
if(G.travel!=null){if(!active())travel(G.travel);F=G.fronts[0];return}
if(rankPatrolTravel25())return;
for(let f of G.fronts.slice(0,capacity())){F=f;dispatch()}
F=G.fronts[0]}
function order(){F.rankHunt25=null;let rankTarget=rankPatrolLocal25();if(!rankTarget&&!plane()&&G.autoField16&&G.order16==null&&!G.orders.length&&((town().draws??town().wins)%3===0)&&G.time>=(G.nextPick16||0)){
let z=spots16().filter(p=>p.ready&&!G.fronts.some(g=>g.team.length&&g.site16===p.id))[roll(spots16().filter(p=>p.ready&&!G.fronts.some(g=>g.team.length&&g.site16===p.id)).length)]
if(z){G.order16=z.id;G.nextPick16=G.time+18}}
F.site16=null;F.race16=null;
F.goal=null;F.kind=0;F.ward=0;F.rage=0;F.warn=0;F.path=0;F.started=G.time
if(G.alarm&&!G.alarm.engaged){F.kind=G.alarm.kind;G.alarm.engaged=true}
else if(G.over.target!=null&&!G.fronts.some(f=>f.kind==4&&f.team.length)){F.kind=4;F.goal=G.over.target}
else if(!plane()&&G.order16!=null&&spots16()[G.order16]?.ready){F.site16=G.order16;G.order16=null}
else if(G.orders.length&&!G.fronts.some(v=>v.kind==1&&v.team.length&&v!=F)){F.kind=1;F.path=G.orders.shift()}
F.type=F.kind==4?(F.goal==9||G.over.owners[F.goal]==4?2:1):F.kind==1?G.depth%3:F.kind==2?1:F.kind==3?2:(town().draws=(town().draws??town().wins)+1, (town().draws-1)%3)
if(!plane()&&F.kind===1){F.site16=0;if(G.order16===0)G.order16=null}if(F.site16>0)F.type=0;F.forceBoss=false;if(rankTarget&&!F.kind&&F.site16==null&&F.team.every(i=>rankPatrolHealthy25(G.people[i],rankTarget))){F.rankHunt25=rankTarget;F.type=rankTarget.type;F.forceBoss=rankTarget.boss;log('宗门晋升 · '+rankTarget.name+' · 优先'+(rankTarget.boss?rankTarget.bossName:'合格巡猎'))}if(F.site16==null&&!F.kind&&G.huntPair>0){F.forceBoss=true;F.type=2;G.huntPair--}F.depth=G.depth;F.castAt=-99;F.kind&&log(squad()+' · '+opponent())}
function opponent(){if(!F.kind&&F.type==2)return bossName(F);if(F.kind==4)return F.goal==9?"仙界 · "+(G.over.sky+1)+"重天":"攻占 "+lands9[F.goal];return F.kind==1?['灵泉窟','幻影廊','镇境兽'][F.type]+' · '+(F.depth+1)+'层':F.kind==2?((houses[G.over.state.indexOf(-1)]||'血煞宗')+'来袭'):F.kind==3?'妖兽攻村':wild()[F.type]}
function threat(){if(F.kind==4)return F.goal==9?2.3+G.over.sky*.45:F.goal==2?1.85:1.35;return [1,(1+Math.min(10,F.depth)*.085)*[.95,1.18,1.46][F.path],1.45,1.15][F.kind]}
function enemyForce(){return F.kind==1?1+.17*F.path:F.kind>1?1.24:1}
function worldTick(dt){if(G.newPlane!=null&&!active())land(G.newPlane);heartbeat();G.peak=Math.max(G.peak||0,G.fronts.filter(f=>f.phase=="交战").length);
if(!G.alarm&&G.time>=G.alarmAt)raidNow(2+G.season%2)
if(G.alarm&&!G.alarm.engaged&&(G.alarm.left-=dt)<=0)fall()
}
function raidNow(kind){if(G.alarm)return;G.alarm={kind,left:40,engaged:false};G.season++;log((kind==2?'敌宗入侵':'妖兽攻村')+'！下一队自动迎敌');note('护山令 · '+types[kind]+'来袭')}
function fall(){G.gate=Math.max(0,G.gate-30);syncStoneWallet14();let loss=Math.min(G.stoneWallet14[0],G.gate?35:100);marketCost22(loss);G.alarm=null;G.alarmAt=G.time+80;log('失守，山门耐久 −30，损失 '+loss+' 灵石')}
function lose(){if(F.kind==4){G.over.target=null;return}if(F.kind>=2)fall();if(F.kind==1)log('秘境败退，保留当前层数')}
function settle(){if(F.type===2&&F.kind!==4)shard14(2);if(!plane())localLoot14();if(F.kind==4){conquerWin();return}
if(!F.kind)victory()
else if(F.kind==1){
unlock14(0);shard14(0);G.depth++;G.expeditions++;G.insight+=4+F.path*3;G.fame+=7
if(!F.path){G.herb+=16;G.pills[0]++}if(F.path==1){G.ore+=10;G.core+=3}if(F.path==2)storeGear(createItem(null,3))
if(F.type==2){G.ruins++;G.choice.push(G.zone);G.depth=0;G.insight+=12}
log('秘境探明 '+(F.depth+1)+' 层，参悟 +'+(4+F.path*3))
}else{G.alarm=null;G.alarmAt=G.time+85;G.defended++;G.gate=Math.min(100,G.gate+8);G.insight+=6;G.fame+=10;G.runes[F.kind-2]++;log('守卫成功 · 获得符箓与六点参悟')}}
function fieldMenu(){
let s=group(btn('驻地行旅 · '+charts[plane()][0][G.zone],'regions()',true)+btn('妖兽数值','bestiary15()')+btn('切磋 · 六州','provinces14()',true)+btn('称号','hall14()'))+group(btn('双王引妖','lure()',true)+btn('三界','sky()'))+group(btn('大比','tourney()')+btn('守村','siegeMenu()')+btn('符箓','runeMenu()')+btn('编队','formationMenu()'))
s+=para('每队1–3人，优先凑满但不强制等待；部队陆续归村补给。点队名定位，点妖兽可施符。双王相遇会互相护体并合击。')+group(btn(G.auto?'暂停新出征':'恢复出征','toggleAuto()')+btn('收徒','recruit()')+btn('功法传承','manual(0)'))
for(let f of G.fronts.slice(0,capacity())){F=f;s+=card('<div class=row><b>'+squad()+' · '+(f.team.length?opponent():f.phase)+'</b>'+btn('观战','watch('+f.id+')',!!f.team.length)+'</div><div class=heroLine>'+f.team.map(i=>avatar(faces[i],'mini')+names(i)).join('')+'</div>'+para(f.phase+'　'+(f.team.length?'队伍气血 '+alive().reduce((s,h)=>s+h.hp,0):'修炼补给后自动出发'))+(f.phase=='交战'?group(btn('用符','runeMenu('+f.id+')')+btn('回春 3 草','restoreTeam('+f.id+')')):''))}
F=G.fronts[0];s+=para('总胜场 '+G.wins+' · 守村 '+G.defended+' · 秘境通关 '+G.ruins);panel('出征 · '+G.fronts.filter(f=>f.team.length).length+' 队在外',s)}
function restoreTeam(i){F=G.fronts[i];heal();F=G.fronts[0]}
function toggleAuto(){G.auto=!G.auto;fieldMenu()}
function formationMenu(){panel('编队与阵型',group(btn('返回出征','fieldMenu()')+btn('精英小队培养','squadPlanMenu34()',true))+formation())}
function ruinMenu(){node14()}
function plan(i){if(i<0){G.orders=[];if(G.order16===0)G.order16=null;ruinMenu();return}if(G.orders.length>=3)return note('已预约三次');G.orders.push(i);G.auto=true;save();ruinMenu();note('已预约，返回地图后自动执行')}
function siegeMenu(){let a=G.alarm
panel('护山大阵',card('<b>山门耐久 '+G.gate+'/100 · 抵御 '+G.defended+' 次</b>'+track(G.gate,100)+para(a?types[a.kind]+(a.engaged?'正在交战':'将在 '+Math.ceil(a.left)+' 秒后破门'):'距下次来袭约 '+Math.ceil(G.alarmAt-G.time)+' 秒')+para('敌宗与兽潮交替出现，优先派下一队拦截。失守损失灵石和耐久，山门越坚固，守军减伤越高。'))+group(btn('修复 30 · 20灵石','fixGate()')+btn('查看战况','fieldMenu()'))+(!a?group(btn('挑战血煞宗','invite(2)')+btn('引来兽潮','invite(3)')):group(btn('恢复自动迎敌','G.auto=true;closePanel()'))))}
function invite(k){raidNow(k);G.auto=true;closePanel()}
function fixGate(){if(G.gate>=100)return note('山门完好');if(pay(20,0)){G.gate=Math.min(100,G.gate+30);siegeMenu()}}
function watch(i){if(edit)finish();closePanel();follow=i;if(i<0)return home();let f=G.fronts[i],m=f.mob[0], [x,y]=m?.link?[f.cx,f.cy]:m?.type==2?[m.x,m.y]:nest(f);zoom=m?.link?1.15:1.28;left=x-180/zoom;cam=y-300/zoom;draw()}
function mapTap(x,y,n){if(!plane()&&y>=340&&tap16(x,y))return;if(y>=340){let f=G.fronts.find(f=>f.phase=='交战'&&f.mob.some(m=>m.hp&&Math.hypot(x-m.x,y-m.y+32)<42));if(f)return focusTeam(f.id);return chooseHerd(x,y)}
let h=G.people.find(h=>h.y<=350&&Math.hypot(h.x-x,h.y-16-y)<19);if(h)return profile(h.i)
let j=peaks17.findIndex(([a,b])=>Math.hypot(x-a,y-b)<132);if(j>=0)summits17(j);else regions()}
function tabs(){
let text=btn('全图','watch(-1)')+btn('山门','village()')+G.fronts.slice(0,capacity()).map(f=>'<button class="'+(f.kind>=2&&f.team.length?'danger':f.phase=='交战'?'on':'')+'" onclick="watch('+f.id+')">'+titles[f.id]+(f.team.length?'·'+['巡','秘','敌','兽','征'][f.kind]:'')+'</button>').join('')+btn('大比','tourney()')
if(lastTabs!=text){$('paths').innerHTML=text;lastTabs=text}}

const roots=['金','木','水','火','土','雷'],books=['雀羽磨锋','篱下听芽','涧石澄心','燃霞录','岩衣篇','云隙鸣霆'],colors=['#ffdb73','#87ff9f','#7adfff','#ff8166','#ffc684','#ec9dff'],bookEffects=['攻击 +2','每次施法自疗 4','施法为全队恢复 2','技能伤害 +4','承伤 −2','施法为天雷充能 5%']
const root=h=>h.bio?.root??[0,4,1,5,3,2,1,0,2,5,3,0,2,5,1,3,4,1][h.model!=null?6+h.model:h.i],art=h=>slot14(h,0),mastery=h=>depth14(h,art(h))
const sets=['青竹','熔心','霜华','游龙','逐月','神霄'],setNames=[['叠翠剑','流云袍','青竹佩'],['焰牙刃','赤鳞甲','炎心玉'],['寒枝剑','冰蚕衣','雪魄铃'],['游龙枪','金鳞衣','龙泉戒'],['追星弓','月影纱','玉兔环'],['雷鸣戟','云雷铠','天罡印']],perks=['施法全队回复 9','施法追加 26 火伤','施法冻结 0.8 秒','出手吸血 10','行动间隔缩短 0.19 秒','施法天雷充能 35%']
function setPair(h){let a=(h.gear||[]).filter(Boolean).map(e=>e.set);return a.find((k,i)=>a.indexOf(k)!=i)??-1}
function spiritPower(h){return (temper(h)==5?5:0)+(has(h,3)?12:0)+(has(h,6)&&h.lv>=2?16:0)+(has(h,11)?14:0)+ bonus(h,0)+(h.imm||0)*3+(h.mount==-1?4:0)+(spouse14(h)?.i!=null&&F.team.includes(h.mate)?(h.bond||1):0)+(F.kind==4?G.over.state.filter(s=>s==1).length*5:0)+ (art(h)==0?mastery(h)*2:0)+(root(h)==0?2:0)+(h.crown||0)}
function guardOf(h){return sectBuff13(h,3)+boon(h,3)+bonus(h,3)+(h.mount>=0&&h.mount!=null?4:0)+ (art(h)==4?2*mastery(h):0)+(root(h)==4?2:0)+(F.kind>=2?Math.floor(G.gate/20):0)+(F.ward>G.time?12:0)}
function bless(h,n,skill,party){if(skill)n+=(has(h,2)?8:0)+(has(h,22)?12:0);patchHP13(h,(has(h,16)?3:0)+(skill&&has(h,9)?10:0));if(skill)n+=bonus(h,2);if(roll(100)<bonus(h,4)+boon(h,4)){n*=2;effect(h,"暴击",gold)}patchHP13(h,bonus(h,5));
let a=art(h),l=mastery(h),s=setOf(h)
if(F.rage>G.time)n+=16
if(s==3)patchHP13(h,10)
if(skill){
if(a==1)patchHP13(h,4*l)
if(a==3)n+=4*l
if(root(h)==3)n+=4
if(a==5||s==5||root(h)==5)F.charge=Math.min(100,F.charge+(a==5?5*l:0)+(s==5?35:0)+(root(h)==5?5:0))
if(a==2||s==0||root(h)==2)party.forEach(u=>patchHP13(u,(a==2?2*l:0)+(s==0?9:0)+(root(h)==2?2:0)))
if(s==1)n+=26
if(s==2)F.stun=Math.max(.8,F.stun)
if(s>=0)effect(h,sets[s]+'共鸣',colors[s])
}
return n}
function relicGear(k,q,v,s){return {k,q,v:v+(s>2?2:0),name:titleItem(k,s),set:s}}
function dropSet(){return F.kind==1?3+F.path:F.kind==2?4:F.kind==3?3:Math.random()<.25?3+G.zone:G.zone}
function setCard(h){return para('法器催动时生效，不改变人物属性。')}
function forgeMenu(){return card('选择法器外观 · 不叠加属性'+group(sets.map((n,j)=>btn(n,'G.forgeSet='+j+';work(2)',G.forgeSet==j)).join('')))}
function chooseStudent(){panel('选择修士','<div class=grid>'+G.people.filter(h=>!h.fallen).map(h=>btn(avatar(faces[h.i],'mini')+names(h.i)+' · '+roots[root(h)],'manual('+h.i+')')).join('')+'</div>')}
const charms=['天火符','回春符','金刚符','破军符']
function runeMenu(i=0){let f=G.fronts[i];panel('符箓 · '+titles[i]+'队',group(G.fronts.slice(0,capacity()).map(u=>btn(titles[u.id],'runeMenu('+u.id+')',i==u.id)).join(''))+para('灵草 '+G.herb+' · 典籍 '+G.scroll+'。每张耗 2 草 1 卷。只作用于选中队伍，交战时可用。')+card(f.phase+'　'+f.team.map(names).join('、'))+charms.map((n,j)=>card('<b>'+n+' × '+G.runes[j]+'</b>'+para(['对全部敌人造成 55 伤害','存活成员各恢复 50 气血','6 秒内普通攻击承伤 −12','6 秒内每次攻击伤害 +16'][j])+group(btn('画符','scribe('+j+','+i+')')+btn('使用','castRune('+j+','+i+')',f.phase=='交战')))).join(''))}
function scribe(j,i){if(G.herb<2||G.scroll<1)return note('材料不足');G.herb-=2;G.scroll--;G.runes[j]++;save();runeMenu(i)}
function castRune(j,i){let f=G.fronts[i];if(f.phase!='交战'||!f.mob.some(m=>m.hp))return note('本队尚未交战');if(!groupOK(f))return note('境界压制，符箓无法奏效');if(!G.runes[j])return note('请先画符');F=f;G.runes[j]--;if(!j)F.mob.forEach(m=>injure(m,55));if(j==1)alive().forEach(h=>patchHP13(h,50));if(j==2)F.ward=G.time+6;if(j==3)F.rage=G.time+6;F.castName=charms[j];F.castAt=G.time;F=G.fronts[0];watch(i)}
function tameMenu(){return card('<b>随行队伍</b>'+group(G.fronts.slice(0,capacity()).map(f=>btn(titles[f.id],'G.petLine='+f.id+';work(3)',G.petLine==f.id)).join(''))+para('先选队，再驯服或派遣。每队可带一只，同一只不能重复出战。默契越高，出手越快。'))}
function bond(j){let p=G.pets[j];if(!p||p.trust>=5)return;if(!pay(0,3))return;p.trust=(p.trust||0)+1;summon(j);note(familiars[j]+' 默契 '+p.trust+' · 随行'+titles[G.petLine]+'队')}
function petControls(j){let p=G.pets[j];if(!p)return '';return group((p.trust?btn(G.bonds.includes(j)?titles[G.bonds.indexOf(j)]+'随行':'随行','summon('+j+')',G.bonds[G.petLine]==j):'')+(p.trust>=5?'默契已满':btn((p.trust?'驯养 '+p.trust+'/5':'驯服')+' · 3 草','bond('+j+')',!p.trust)))}

// The tournament uses registered combat mirrors, independent of active patrols and production.
let cupWorld14=null,cupDraft14=null,cupFastForward14=false;
function persistCup14(force=false){if(!cupFastForward14)save(force)}
function cupEligible14(h,p=plane()){return !!h&&!h.realmJourney34&&!h.fallen&&h.hp>0&&!injured(h)&&!h.deep19&&!h.rolling&&(h.world||0)===p&&h.lv>=[0,4,8][p]}
function cupAvailable14(p){return G.people.filter(h=>cupEligible14(h,p))}
function cupDefaultWorld24(){return cupAvailable14(plane()).length>=2?plane():Array.from({length:G.open+1},(_,i)=>i).sort((a,b)=>cupAvailable14(b).length-cupAvailable14(a).length||a-b)[0]??plane()}
function cupSetWorld14(p){if(!Number.isInteger(p)||p<0||p>G.open||G.cup)return;cupWorld14=p;cupDraft14=null;tourney()}
function cupToggle14(i){let p=cupWorld14??plane();if(G.cup||!cupEligible14(G.people[i],p))return;cupDraft14??=[];if(cupDraft14.includes(i))cupDraft14=cupDraft14.filter(v=>v!==i);else if(cupDraft14.length<8)cupDraft14.push(i);else return note('每届最多八人');tourney()}
function cupSnapshot14(i){let h=G.people[i],u=stats15(h);return {...structuredClone(u),i,name:names(i),gen:lifeGen14(h),lv:h.lv,rank:step11(h),cap:cap11(h),hp:hpmax(h),max:hpmax(h),mp:u.maxMp,sp:u.maxSp,atk:force13(h,24+h.lv*5+power(h)),cupSoul14:[made13(h,1),made13(h,2)]}}
function tourney(){
 let q=G.cup;
 if(!q){
  let clock=cupSchedule24();if(!cupDue24())return panel('宗门大比',card('<b>论剑台 · 五十年一届</b>'+para('下一届第 '+clock.next+' 年开放，尚余 '+Math.max(0,clock.next-G.year)+' 年。开放时游戏内提醒，待掌门选择奖品及选手后开赛。')+btn('返回宗门','closePanel()'))+cupLastResult25()+G.legend.map(n=>para(n)).join(''));
  let p=cupWorld14??cupDefaultWorld24();if(p>G.open)p=cupDefaultWorld24();cupWorld14=p;let list=cupAvailable14(p);
  cupDraft14=(cupDraft14??list.slice().sort((a,b)=>step11(b)-step11(a)||a.i-b.i).slice(0,8).map(h=>h.i)).filter(i=>list.some(h=>h.i===i));
  syncStoneWallet14();let ready=cupDraft14.length>=2&&cupPrizeValid24(cupPrizeDraft24);
  return panel('宗门大比',card('<b>论剑台 · 第 '+(G.cups+1)+' 届</b>'+para('本届自动推荐有合格弟子的界域与2–8名选手，可按需调整；单败淘汰、轮空晋级。报名取境界、功法和储物袋的独立镜像，历练与生产中的健康弟子可报名，不打断原任务。')+group(planes.slice(0,G.open+1).map((n,i)=>btn(n,'cupSetWorld14('+i+')',p===i)).join(''))+para('已报名 '+cupDraft14.length+' / 8 · 本界合格 '+list.length+' 人 · 本届开放第 '+clock.next+' 年')+(list.length<2?para('至少两名本界健康修士；灵界须化神以上、仙界须渡劫以上。'):'')+list.map(h=>group(btn((cupDraft14.includes(h.i)?'✓ ':'＋ ')+names(h.i)+' · '+stage(h)+' · '+h.mode,'cupToggle14('+h.i+')',cupDraft14.includes(h.i)))).join('')+para('冠军永久攻击+1（最多5次），宗门得3灵髓、10参悟、20声望；每个大境界首冠另得同境功法。')+cupPrizePanel24()+(ready?group(btn('确认奖池 · 自动完赛领奖','cupAutoStart24()',true)+btn('确认奖池并开赛','startCup()')):para('报名未齐或选定奖池库存不足。')))+cupLastResult25()+G.legend.map(n=>para(n)).join(''));
 }
 panel('宗门大比 · '+(q.done?'魁首诞生':q.ids.length>4?'首轮':q.ids.length>2?'半决赛':'决赛'),'<canvas id=cup width=680 height=386></canvas><div id=duel></div>'+group(q.done?btn('收下奖励','prize()',true):btn('加速演武','cupFast()')+btn('结算本届','quickCup()')+btn('暂停本届 · 返回宗门','save(true);closePanel()'))+'<div id=matchlog></div>'+para('本届封存奖池：'+cupPrizeText24(q.prize24))+(q.done?card('<b>名次与应得奖励</b>'+cupRewardRows25(cupSplit25(q.prize24,cupRankings25(q)))):''));modal='cup';showCup(0)
}
function cupFast(){if(!G.cup||G.cup.done)return;G.cup.fast=!G.cup.fast;save(true);note(G.cup.fast?'三倍演武':'正常速度')}
function startCup(){
 if(G.cup)return tourney();if(!cupDue24())return note('本届尚未开放，五十年一届');if(spar15||riftActive14)return note('先结束当前斗法或秘境');
 let p=cupWorld14??cupDefaultWorld24(),ids=[...new Set(cupDraft14??cupAvailable14(p).slice(0,8).map(h=>h.i))].filter(i=>cupEligible14(G.people[i],p));
 if(p>G.open||ids.length<2||ids.length>8)return note('至少两名本界合格修士');let entrants=Object.fromEntries(ids.map(i=>[i,cupSnapshot14(i)]));let prize24=cupReserve24(cupPrizeDraft24,ids.length);if(!prize24)return note('奖池库存不足，请重新选择');for(let i=ids.length-1;i>0;i--){let j=roll(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
 G.cup={world:p,ids,next:[],log:[],index:0,entrants,losses25:[],prize24,scheduledYear24:cupSchedule24().next};match();save(true);tourney()
}
function cupAutoStart24(){if(G.cup||!cupDue24())return;startCup();if(!G.cup)return;quickCup();if(G.cup?.done)prize()}
function match(){let q=G.cup;if(!q||q.done)return;
 if(q.index>=q.ids.length-1){if(q.index<q.ids.length)q.next.push(q.ids[q.index]);q.ids=q.next;q.next=[];q.index=0;if(q.ids.length===1){q.done=true;persistCup14(true);return}}
 q.entrants??={};q.duo=q.ids.slice(q.index,q.index+2).map(i=>structuredClone(q.entrants[i]??(q.entrants[i]=cupSnapshot14(i))));q.index+=2;q.turn=roll(2);q.timer=0;q.hits=0;q.struck=false;q.delay=0
}
function cupWinner14(q,a,b,timed=false){
 if(q.delay||q.done)return;
 cupLosses25(q).push({i:b.i,round:q.ids.length});q.next.push(a.i);q.log.unshift((timed?'回合上限判胜 · ':a.lv>b.lv?'境界压制 · ':'')+a.name+' 胜 '+b.name);q.delay=.65;persistCup14(true)
}
function cupStep(dt){
 let q=G.cup;if(!q||q.done)return;
 if(q.delay>0){q.delay-=dt;if(q.delay<=0){match();persistCup14(true);if(modal==='cup')tourney()}return}
 q.timer+=dt;let a=q.duo[q.turn],b=q.duo[1-q.turn];
 if(q.timer>=.27&&!q.struck){
  q.struck=true;for(let u of [a,b])if(u.rank==null){let now=cupSnapshot14(u.i);Object.assign(u,{...now,...u,rank:now.rank,cap:now.cap,lv:now.lv,name:now.name,gen:now.gen,atk:now.atk})}
  let blocked=a.lv<b.lv||a.cap<b.rank,ac=blocked?{k:-1,power:0,name:'境界压制'}:choose15(a,(a.hits=(a.hits||0)+1),a.hp/a.max),t=ac.traits;a.spell=ac.k===11?books[a.book22]:ac.name;
  let same=!blocked&&a.lv===b.lv,spell=same?localRoundBook22(a,ac,{life:a.hp/a.max,enemyLife:b.hp/b.max,boss:false,allies:1,enemies:1,turn:a.hits||1}):{mult:1,extra:0};
  let damage=blocked?0:a.lv>b.lv?b.max:Math.round((a.atk*(a.rank<b.rank?.75:1)*spell.mult+spell.extra*unit13(a.lv))*(ac.power+(a.burn>0?(a.burnPower15??.32):0))*(1-(b.guard||0))*(1+(b.exposed||0))*(1-(b.relicMit26||0))*(1-bookGuard22(b)));
  if(!blocked){b.guard=b.exposed=0;if(a.burn>0)a.burn--;if(t?.heal)a.hp=Math.min(a.max,a.hp+Math.round(a.max*t.heal));if(t?.burn){a.burn=2;a.burnPower15=t.burn}if(t?.guard||t?.stun)a.guard=Math.max(a.guard||0,t.guard||0,Math.min(.28,(t.stun||0)*.18));if(t?.expose)b.exposed=t.expose;if(t?.drain)b.sp=Math.max(0,b.sp-b.maxSp*t.drain)}
  if(same){a.hp=Math.min(a.max,a.hp+Math.round((spell.heal+spell.teamHeal)*unit13(a.lv)));a.mp=Math.min(a.maxMp,a.mp+a.maxMp*spell.mp);a.sp=Math.min(a.maxSp,a.sp+a.maxSp*spell.sp);a.guard=Math.max(a.guard||0,spell.guard,spell.stun);b.exposed=Math.max(b.exposed||0,spell.expose)}
  b.hp=Math.max(0,b.hp-damage);if(!b.hp)cupWinner14(q,a,b);else if(q.hits>=47){let aWins=a.rank!==b.rank?a.rank>b.rank:a.hp/a.max!==b.hp/b.max?a.hp/a.max>b.hp/b.max:a.atk!==b.atk?a.atk>b.atk:a.i<b.i;cupWinner14(q,aWins?a:b,aWins?b:a,true)}else persistCup14()
 }
 if(q.timer>=.58&&!q.delay){q.turn=1-q.turn;q.hits++;q.timer=0;q.struck=false}
}
function quickCup(){if(!G.cup)return tourney();modal='more';cupFastForward14=true;try{for(let k=0;k<6000&&!G.cup.done;k++)cupStep(.14)}finally{cupFastForward14=false}save(true);tourney()}
function showCup(dt){let q=G.cup;if(!q||!$('cup'))return;cupStep(dt*(q.fast?3:1))
 c=$('cup').getContext('2d');c.setTransform(680/360,0,0,386/205,0,0);arenaBg(2,0)
 if(q.done){doll(q.ids[0],180,161,0,3,clock%1,3);label('魁首 · '+(q.entrants?.[q.ids[0]]?.name||names(q.ids[0])),180,32,15,gold)}
 else q.duo.forEach((p,j)=>{let own=j===q.turn,t=Math.min(1,q.timer/.58),skill=q.hits%4>=2,x=(j?263:97)+(own?(j?-1:1)*(skill?25:123)*motion(t):0);doll(p.i,x,164,j?3:1,own?(skill?3:2):q.struck?4:0,own?t:Math.max(0,(t-.45)*1.8),2.05);label(p.name||names(p.i),j?282:78,22,13);bar(j?282:78,38,p.hp/p.max,'#8cfc8a',94);bar(j?282:78,43,(p.mp||0)/(p.maxMp||1),'#56caff',94);if(own&&p.spell)label(p.spell,180,64,12,gold)})
 c=ctx;$('duel').textContent=q.done?'比试结束，领取本届奖励，下一届按五十年周期开放。':'本轮参赛 · '+q.ids.map(i=>q.entrants?.[i]?.name||names(i)).join('、');$('matchlog').innerHTML=q.log.map(n=>para(n)).join('')
}
function prize(){let q=G.cup;if(!q?.done)return;let h=G.people[q.ids[0]],entry=q.entrants?.[q.ids[0]],live=h&&!h.fallen&&(!entry||lifeGen14(h)===entry.gen),lv=entry?.lv??h?.lv??0,rank=entry?.rank??step11(h),name=entry?.name??names(h.i);G.cup=null;cupDraft14=null;let extra=cupAwardPrivate24(q);cupNext24();
 if(live)h.crown=Math.min(5,(h.crown||0)+1);G.cups++;G.cupBook14??={};if(!G.cupBook14[lv]){G.cupBook14[lv]=true;unlock14(3,rank,'宗门大比')}G.insight+=10;let p=q.world??plane();if(p===plane())G.fame+=20;else if(G.pages?.[p])G.pages[p].fame=(G.pages[p].fame||0)+20;G.jade+=3;wonder(live?h:null,'灵髓 ×3',3,0,'大比夺魁','第 '+G.cups+' 届冠军');G.legend.unshift('第 '+G.cups+' 届 · '+name+' 夺魁，灵髓 ×3 入库'+extra);G.legend.length=Math.min(10,G.legend.length);log(G.legend[0]);save(true);tourney()
}

const lands9=['寒玉峰','天河塔','南天门','赤霞关','山门','桃花谷','赤铁岭','竹海','归墟港'],houses=['本宗','雪冥宫','离火教','百花宗','妖族'],yield9=['典籍 +5','参悟 +3','仙晶 +3','声望 +3','本山','草 +10','铁 +6','草 +6','妖核 +3'],roll=n=>Math.floor(Math.random()*n)
function initialize(){if(!G.over)G.over={owners:[1,1,4,2,0,3,2,4,3],rep:[0,20,10,30],state:[0,0,0,0],target:null,next:G.time+25,event:0,shard:0,sky:0,auction:null,roster:null,choice:0}
for(let e of [...G.bag,...G.people.flatMap(h=>h.gear||[])])if(e)stats(e)}
function heartbeat(){let w=G.over;if(!w||G.time<w.next)return;w.next+=25;worldEventTick14()
realmTerritory34()
for(let h of G.people)if(spouse14(h)&&(spouse14(h).world||0)===(h.world||0)&&dutyReady14(h)){h.bond=Math.min(10,(h.bond||1)+1);gain(h,3);let m=spouse14(h);if(m&&m.i==null)m.bond=h.bond}

if(w.state.includes(-1)&&!G.alarm&&Math.random()<.34)raidNow(2)
if(!G.novices.length||G.time%50<25)w.roster=null
$('luck').textContent=w.event==null?'奇遇':'奇遇 ◆'}
function near(i){return G.over.owners.some((v,k)=>!v&&Math.abs(i%3-k%3)+Math.abs(Math.floor(i/3)-Math.floor(k/3))==1)}
function conquest(){atlasMenu()}
function plot(i){let w=G.over,n=w.owners[i];panel(lands9[i],card('<b>'+houses[n]+' · '+yield9[i]+'</b>'+para(n?near(i)?'与我方领地接壤':'需先占领相邻地盘':'已驻守，收益自动入库')+group((n&&near(i)?btn(n==4||w.state[n]==-1?'派队攻占':'前往外交',n==4||w.state[n]==-1?'campaign('+i+')':'diplomacy()',true):'')+btn('返回九域','conquest()'))))}
function factionForSect14(d){return 1+(d%3)}
function humanFaction14(i){return Array.from({length:36},(_,d)=>d).filter(d=>factionForSect14(d)===i)}
function syncHumanDipl14(d){
 if(plane())return;let i=factionForSect14(d),ids=humanFaction14(i),allies=ids.filter(k=>G.treat14?.[k]&&grudge16(k)<30).length,war=ids.some(k=>grudge16(k)>=30);
 G.umbrellaPact14??={};if(war){G.over.state[i]=-1;delete G.umbrellaPact14[i];return}
 if(allies>=3&&G.over.state[i]!==-1){G.over.rep[i]=Math.max(60,G.over.rep[i]);G.over.state[i]=1;G.umbrellaPact14[i]=true}else if(G.umbrellaPact14[i]){G.over.state[i]=0;delete G.umbrellaPact14[i]}
}
function diplomacy(){let w=G.over;panel('宗门外交',group(btn('六州 · 访宗结盟','provinces14()',true)+btn('三界宗门争霸','worldFactionPanel28()',true))+para('灵石 '+G.cash+' · 友好达到 60 可结盟。人界九域三大势力分别统辖六州各宗：三支盟宗可形成九域联盟，重大仇怨则引发敌对。盟友可在远征时为全队增伤 5。交战期间会遭遇反攻。')+[1,2,3].map(i=>card('<b>'+houses[i]+' · '+['交战','中立','盟友'][w.state[i]+1]+'</b>　友好 '+w.rep[i]+track(w.rep[i],100)+group(w.state[i]==-1?btn('议和 80 灵石','dipl('+i+',3)'):w.state[i]==1?btn('解盟','dipl('+i+',4)'):btn('赠礼 30灵石','dipl('+i+',0)')+btn('结盟','dipl('+i+',1)',w.rep[i]>=60)+btn('宣战','dipl('+i+',2)')))).join('')+btn('查看九域','conquest()'))}
function dipl(i,a){let w=G.over;if(a==0){if(w.rep[i]>=100||!pay(30,0))return;w.rep[i]=Math.min(100,w.rep[i]+25)}if(a==1){if(w.rep[i]<60)return note('友好需达到 60');w.state[i]=1}if(a==2){w.state[i]=-1;w.rep[i]=0}if(a==3){if(w.owners[w.target]==i)return note('远征结束后方可议和');if(!pay(80,0))return;w.state[i]=0}if(a==4){w.state[i]=0;w.rep[i]=20}if(!plane()){for(let d of humanFaction14(i)){if(a===2){delete G.treat14?.[d];let r=(G.debt16??={})[d]??={v:0,after:0};r.v=Math.max(r.v,10)}if(a===3&&G.debt16?.[d])G.debt16[d].v=Math.min(10,G.debt16[d].v);if(a===4)delete G.treat14?.[d]} }save();diplomacy()}
function campaign(i){if(G.over.target!=null)return note('已有远征任务');G.over.target=i;G.auto=true;closePanel();note('下一支可用队伍将攻打'+lands9[i])}
function conquerWin(){let w=G.over;if(F.goal==9){w.sky++;w.shard+=8;G.fame+=25;let e=createItem(1,5);storeGear(e);wonder(G.people[F.team[0]],'仙器 · '+e.name,5,1,'九霄仙藏','天阙第 '+w.sky+' 重',e);note('仙界第 '+w.sky+' 重天已通关')}else{w.owners[F.goal]=0;G.fame+=12;note('攻占'+lands9[F.goal])}w.target=null}
function ascend(){if(G.open!==2||plane()!=2)return note('须先抵达仙界');campaign(9)}
function immortal(i){if(G.over.shard<4)return note('仙晶不足');G.over.shard-=4;G.people[i].imm=(G.people[i].imm||0)+1;sky();note('永久攻击 +3，气血上限 +10')}
function ties(){let list=discipleRows14();panel('道侣 · 同心',para('修士每五年自主择缘，按境界、道龄、情谊选择合适同道，支持与同州及盟宗外宗修士结缘。无需手工择侣或消耗宗门灵石。每25秒同修各得3修为；本宗道侣同队时按亲密增伤。')+list.map(h=>{let m=spouse14(h);return card('<div class=row>'+avatar(faces[h.i],'mini')+'<b>'+names(h.i)+'</b>'+btn('详情','profile('+h.i+',3)')+'</div>'+para(spouseText14(h))+(m&&m.i==null?btn('外宗道侣生平','outsider15('+m.id+','+h.i+')'):'') )}).join('')+para('外宗修士之间也会自主结缘，六州生平页可查；坐化、陨落、转世自动解除旧缘。'))}
const stories=[
 ['断桥下的幼狐','救治 · 3 草换灵兽足迹','寻药 · 草 +8'],['石壁剑痕','静悟 · 参悟 +6','拓本 · 典籍 +12'],['落雷奇石','采矿 · 玄铁 +9','引雷 · 天火符 +3'],['云游仙商','100 灵石购 4 仙晶','护送 · 灵草 +12'],['古炉余火','开炉 · 灵髓 +2','收火 · 妖核 +5'],
 ['古阵遗刻','研阵 · 参悟 +15','取拓本 · 典籍 +20'],['渡口救援','赠灵草5 · 声望 +15','协助搬运 · 玄铁 +8'],['修士遗府','寻残卷 · 同境功法残页2','取宝砂 · 淬砂 +4'],['妖潮预兆','通报山门 · 声望 +10','采灵材 · 妖核 +8'],['灵兽迁徙','留宿 · 灵草 +10','追踪 · 灵兽足迹 +2']
];
function eventState14(p=plane()){return realmOrdinaryState34(p)}
function worldEventTick14(){realmOrdinaryTick34()}
function fortune(){realmOrdinaryMenu34()}
function resolveLuck(k){resolveRealmLuck34(plane(),k)}
function sale(e){return 15+e.q*18+e.v}
const attrs=['攻击','气血','术伤','防御','暴击率','吸血'],variants=['流星刃','风雷袍','灵犀环','落霞弓','云纹甲','紫晶坠','镇海枪','碧鳞衣','白虹珠','鹤鸣剑','日轮甲','龙骨印','碎星镰','广寒衣','星辉戒','天罚斧','极光铠','神威铃']
function aff(q){let k=roll(6);return [k,(1+roll(2+q))*(k==1?4:1)]}
function stats(e){if(!e.base){let k=(e.k+(variants.includes(e.name)?2:1))%3;e.base=[[mainStat[e.k],e.v],[k,(e.q+1)*(k==1?5:1)],[3,1+roll(2)]];e.mods=[aff(e.q),aff(e.q)]}return e}
function fmt([k,v]){return runes15[k]+' '+v+'阶'}
function detail(e){return para((e.base||[]).filter(Array.isArray).map(fmt).join(' · '))+'<div class=sub>'+(e.mods||[]).filter(Array.isArray).map(fmt).join('　')+'</div>'}
function refine(i=focusId){profile(i)}
function travelArt(h,x,y){let d=h.dir==3?-1:1;c.save();c.translate(x,y);c.scale(d,1)
if(h.mount<0){for(let i=1;i<15;i++)box(-12-i*2,2*sin(i+G.time*9),2,1,'#99ffff');tile(-15,-2,31,3,'#85f5ed');box(-10,-2,27,1,cream);box(-9,-5,2,9,gold);box(16,-1,4,1,cream)}
else beastlet(h.mount,0,-4,1.55,G.time)
c.restore()}
function theme(){let s=$('title').textContent,e=document.querySelector('section');e.dataset.skin=/拍卖|洗练|炼器|法器/.test(s)?'amber':/道侣|结缘|择侣|奇遇/.test(s)?'rose':/出征|护山|大比|攻占|外交/.test(s)?'red':/飞升|渡劫|秘境|灵根|功法/.test(s)?'night':/灵兽|御剑|收徒/.test(s)?'green':'jade'}
new MutationObserver(theme).observe($('title'),{childList:true})
let hunt=null
function huntPet(j){
if(!G.tracks[j])return note('击败对应区域妖兽，获得足迹')
if(G.pills[3]<(petBoss(j)?2:1))return note('先炼制诱灵丸')
hunt={j,start:clock,hits:0,shots:0,stamp:-10}
panel('追踪 · '+familiars[j],'<canvas id=catcher width=680 height=384 style="border-radius:12px"></canvas><div id=progress></div>'+para('灵兽进入金色法阵时点收网。三次中抓住两次，额外获得一级默契。')+group(btn('收网','net()',true)+btn('直接用丸捕捉','catchPet('+j+')')))
modal='hunt';showHunt()}
function animalX(){return 180+128*sin((clock-hunt.start)*2.15-1.5)}
function showHunt(){let el=$('catcher');if(!el)return;c=el.getContext('2d');c.setTransform(680/360,0,0,2,0,0);arenaBg(hunt.j%3,0,192)
stroke(180,114,43,0,7,gold,4);stroke(180,114,38,0,7,cream,1)
for(let j=0;j<8;j++){let u=j*P/4+clock;orb(180+43*cos(u),114+43*sin(u),3,gold)}
beastlet(hunt.j,animalX(),121,2.6,clock);label(familiars[hunt.j]+' · '+hunt.hits+'/2',180,21,14);c=ctx;$('progress').textContent='剩余收网次数 '+(3-hunt.shots)}
function net(){if(modal!='hunt'||clock-hunt.stamp<.5)return;hunt.stamp=clock;hunt.shots++;if(Math.abs(animalX()-180)<=43)hunt.hits++
if(hunt.hits==2){let j=hunt.j;catchPet(j);let p=G.pets[j];p.trust=Math.min(5,1+(p.trust||0));summon(j);note('捕获成功 · 默契 +1')}else if(hunt.shots>=3){work(3);note('灵兽溜走了，足迹与药丸已保留')}}
function feature(){
let t=$('title').textContent,s=document.querySelector('section'),d=$('feature')
if(!d){d=document.createElement('div');d.id='feature';s.insertBefore(d,$('content'))}
let data=/宗门 ·|开山收徒/.test(t)?['门下修士',G.people.filter(h=>!h.fallen).length+' 人','声望 '+G.fame+'　典籍 '+G.scroll,1]:/出征|护山/.test(t)?['战线',G.fronts.filter(f=>f.team.length).length+' 队在外','山门耐久 '+G.gate+'　总胜 '+G.wins,2]:/万宝录/.test(t)?['传世收藏','古宝 · 通天 · 玄天','三界秘宝 · 认主传承',1]:/万宝/.test(t)?['可用资金',G.cash+' 灵石','行囊 '+G.bag.length+' / 72',2]:/飞升仙界/.test(t)?['九霄天阙',G.over.sky+' 重天','仙晶 '+G.over.shard,1]:/道侣/.test(t)?['情缘录',G.people.filter(h=>{let m=spouse14(h);return m&&(m.i==null||h.i<m.i)}).length+' 对','同队触发亲密加成',0]:/灵兽/.test(t)?['万兽图鉴',Object.keys(G.pets).length+' / 30','已派遣 '+G.bonds.filter(j=>j>=0).length+' 只',0]:/洞府 · 法器/.test(t)?['战利品',G.found+' 件','玄铁 '+G.ore+'　妖核 '+G.core,2]:null
d.hidden=!data;if(!data)return;d.innerHTML='<canvas width=680 height=140></canvas><div><small>'+data[0]+'</small><br><strong>'+data[1]+'</strong></div><span>'+data[2]+'</span>'
let old=c;c=d.firstChild.getContext('2d');c.scale(2,2);if(fieldImage.naturalWidth)c.drawImage(fieldImage,0,fieldImage.height/3*data[3],fieldImage.width,fieldImage.height*.23,0,0,340,70);c=old}
new MutationObserver(feature).observe($('title'),{childList:true})

const trades='灵植师 炼丹师 炼器师 符箓师 阵法师 驭兽师 灵厨 酿酒师 矿工 伐木工 渔夫 猎人 商人 医师 建筑师 裁缝 鉴宝师 寻宝师 占卜师 传功师 灵兽繁育师 傀儡师'.split(' '),shops='梯田 丹炉 剑庐 符坊 阵眼 兽栏 膳房 酒窖 灵矿 木场 渔港 猎营 商会 医馆 工营 绣坊 宝阁 探营 星台 书院 育兽园 机关阁'.split(' '),goodsL='灵芽 丹砂 剑胚 灵符 阵盘 驯兽印 鱼羹 灵酒 矿石 原木 鲜鱼 兽皮 商票 药散 木板 锦袍 宝鉴 古物 星图 心得 灵蛋 傀儡'.split(' '),needs=[[],[0],[8,14],[0,9],[2,3],[20],[10,0],[0],[ ],[],[],[],[7,15],[1],[9],[11],[17],[18],[3],[16],[10,11],[2,4]],qty=[6,3,3,4,2,2,3,2,5,5,4,4,2,2,4,2,2,2,2,2,2,1]
const ways='勤勉 豪爽 好学 健谈 谨慎 好战'.split(' '),effects=['工时缩短','消费多付两枚初品灵石，心情更好','修炼多得 5','交友进展更快','休息恢复更快','出战伤害 +5']
const luck=['天生神力','丹道奇才','剑心通明','天生剑骨','万兽亲和','气运之子','大器晚成','绝世风华','玄铁之躯','回春灵体','仙帝转世','混沌圣体','灵泉之子','商道奇才','逍遥客','孤峰剑意','吞天灵体','百工巧手','渔隐','林间客','生财有道','文曲入命','星火燎原','灵兽之友'],benefits=['攻击威力 +12%','炼丹产量翻倍','技能伤害 +8','攻击 +12','驯兽产量翻倍','工作有概率得仙晶','金丹后攻击 +16','交友亲密翻倍','气血 +35','施法回复 10','修炼 +18','攻击 +14，气血 +30','种植双倍','跑商双倍','休息时间减半','攻击 +8','每次攻击吸血 3','每批多产一份','钓鱼双倍','伐木双倍','工坊贡献 +5','修炼 +7','技能伤害 +12','繁育双倍']
const has=(h,i)=>h.bio?.luck.includes(i),temper=h=>h.bio?.type,limitPeople=()=>18+rankHighest27()*6,occupiedNovices14=()=>G.people.slice(6).filter(h=>!h.fallen||h.departed).length
const randName=()=>['沈陆周顾白林楚云叶许程江黎姬夏孟姜苏唐温秦萧柳花谢赵','晴诗星墨景念清知竹晚望霁江月灵北千南沐青若怀远长','雪舟川渊竹卿风澜霜野荷珩玉离尘明羽君瑶宁辞秋岚歌'].map(s=>s[roll(s.length)]).join('')
function makeBio(i){let a=[];for(let n=1+roll(3)+(roll(12)==0?2:0);a.length<n;){let v=roll(24);if([10,11].includes(v)&&roll(6))continue;if(!a.includes(v))a.push(v)}
return {grade:qualityRoot(),name:randName(),luck:a,type:roll(6),bone:35+roll(66),mind:35+roll(66),root:roll(6),trade:i??roll(22),color:roll(360),hair:roll(6),hat:roll(6),age:18+roll(31),origin:['山野','商户','散修','世家','渔村','书香门第'][roll(6)]}}
function person(h,b){h.bio??=b||makeBio([0,8,1,10,2,9][h.i]);h.life??={food:90,energy:90,joy:72,friends:{},xp:Array(22).fill(0),notes:[],policy:0,runs:0};awaken(h);soul(h);return h}
function populate(){G.stock??=qty.map((v,i)=>needs[i].length?2:6);G.made??=Array(22).fill(0);G.salesL??=0;G.workLog??=[]
G.towns.forEach(t=>{if(t.lots.length==64)return;let v=Array(64).fill(null);t.lots.forEach((b,i)=>{if(b)v[(i<12?i>>2:i<16?3:4)*8+i%4+2]=b});let slots=[18,19,20,21,26,27,28,29,10,11,12,13,17,22,25,30,34,35,36,37,9,14,...v.map((_,i)=>i)];for(let k=8;k<30;k++){let n=slots.find(i=>!v[i]);v[n]={k,l:1}}t.lots=v})
G.people.forEach(h=>person(h));syncHeroes()}
function birth(){let b=makeBio();while(G.people.some(h=>h.bio?.name===b.name))b.name=randName();return {id:roll(12),bio:b}}
function chips(b){return b.luck.map(j=>'<span class="fate q'+(j==10||j==11?3:j%3)+'">'+luck[j]+'</span>').join('')}
function recruit(refresh=false){if(occupiedNovices14()>=limitPeople())return note('请先提升宗门等级');if(refresh&&!pay(10,0))return;if(refresh||!G.batch)G.batch=[birth(),birth(),birth()]
panel('山门寻访',fortuneCard19()+group(btn('普通寻访 · 10 灵石','ordinary19()')+btn('弟子名册','roster()'))+group(btn('自动纳天骄 · 每人50气运','autoRecruit14(10,3)',true)+btn('自动纳极品 · 每人200气运','autoRecruit14(10,4)'))+para('现有 '+G.cash+' 灵石　占用名额 '+occupiedNovices14()+'/'+limitPeople()+'（含可轮回弟子）。新入门修士统一由人界外峰开始培养，按真实境界历练再飞升。')+G.batch.map(({id,bio:b},i)=>card('<div class=row>'+avatar({id,hue:b.color},'mini')+'<div style="flex:1"><b>'+badge11(b)+b.name+' · '+rootLine(b)+'</b><br>'+spirits[id][0]+' / '+trades[b.trade]+'</div>'+btn('纳徒 45','hire('+i+')',true)+'</div>'+para('潜力 '+(b.bone+b.mind)+' · '+b.age+' 岁 · '+b.origin+' · '+ways[b.type]+'　根骨 '+b.bone+'　悟性 '+b.mind)+chips(b)+para(b.luck.map(v=>benefits[v]).join(' · ')))).join(''));save()}
function hire(j){if(!G.batch?.[j]||occupiedNovices14()>=limitPeople()||!pay(45,0))return;let {id,bio}=G.batch[j],p={id,bio,gift:id%3,teacher:id%6,job:id%3,xp:0,rank:0};G.novices.push(p);G.batch=null;addFighter(p);let h=G.people.at(-1);person(h,bio);birthGem(h);initBag15(h);auto14(h,true);syncHeroes();h.hp=hpmax(h);if(h.bio.grade>=3)wonder(h,h.bio.grade===4?'天骄入世':gradesR[h.bio.grade],h.bio.grade+1,9,'天才入门','天赋 '+traits[h.feat]);chapter(h,'拜入山门，开始研习'+trades[bio.trade]);profile(h.i)}
function remember(h,s){h.life.notes.unshift(Math.floor(G.time)+'秒　'+s);h.life.notes.length=Math.min(8,h.life.notes.length);log(names(h.i)+' · '+s)}
function facilities(j){return true}
function missing(j){return needs[j].find(v=>!G.stock[v])}
function supply(j){if(!facilities(j))return -1;let m=missing(j);return m==null?j:supply(m)}
function patrolNeeds22(h){
 if(!G.auto||(h.world||0)!==plane()||h.life?.policy===1||h.life?.locked||!canTakeTask14(h)||h.hp<hpmax(h)*.65||cap11(h)<wildBounds20()[0]||G.travel!=null||G.next14!=null)return false;
 let potential=G.people.filter(u=>!u.fallen&&(u.world||0)===plane()&&u.life?.policy!==1&&!u.life?.locked&&!u.bindPending13&&!veinGuardBusy14(u)&&!puppetBusy14(u)&&u.line==null&&cap11(u)>=wildBounds20()[0]).length,limit=patrolLimit36();if(potential<1)return false;
 let q=rankPatrolLocal25();if(q&&rankPatrolHealthy25(h,q)&&G.time-(h.lastPatrol22??-999)>12){let count=G.queue.filter(i=>i!==h.i&&rankPatrolHealthy25(G.people[i],q)).length+G.people.filter(u=>u!==h&&u.mode==='归位'&&rankPatrolHealthy25(u,q)).length;if(count<limit)return true}
 let active=G.fronts.slice(0,capacity()).filter(f=>f.team.length).length,needed=Math.max(0,Math.min(limit,(capacity()-active)*limit));if(!needed)return false;
 let waiting=G.queue.filter(i=>i!==h.i&&G.people[i]?.mode==='候队'&&canTakeTask14(G.people[i])&&G.people[i].hp>=hpmax(G.people[i])*.65).length+G.people.filter(u=>u!==h&&u.mode==='归位'&&canTakeTask14(u)&&u.hp>=hpmax(u)*.65).length;
 // Keep one team moving. After a fight disciples get time for normal cultivation / work.
 return waiting<needed&&(G.time-(h.lastPatrol22??-999)>24||G.focus.includes(h.i));
}
function lifeStart(h){if(waitBind14(h))return;if(patrolContext23===null&&patrolWorld23(h)!==plane()&&!remotePatrolBusy23(h)&&h.mode!=='做工'&&h.mode!=='赴工'){h.path=[];h.mode='本界休整';return}if(h.fallen||h.pillJob22||(injured(h)||h.deep19)||h.rolling||puppetBusy14(h)||veinGuardBusy14(h))return;
let u=h.life
if(patrolNeeds22(h)){gather(h);return}
if(u.energy<35){u.energy=100;h.mode='小憩';h.timer=has(h,14)?1:temper(h)==4?1.3:2.5;return}
let want=h.bio.trade
if(!u.locked&&u.runs%2){let opts=trades.map((_,i)=>i).filter(i=>facilities(i)&&missing(i)==null);opts.sort((a,b)=>G.made[a]-G.made[b]||G.stock[a]-G.stock[b]);want=opts[roll(Math.min(3,opts.length))]??want}
if(!u.locked&&u.runs%3==2){let pending=orderItems().filter((j,k)=>G.stock[j]<quota(k));if(pending.length)want=pending[roll(pending.length)]}if(u.runs===1&&h.bio.trade<=2&&!u.locked)want=h.bio.trade;if(!u.locked&&G.rule&&u.runs%3===1)want=G.rule;if(!u.locked&&realmLifeState34().realms[plane()].focus===1)want=[0,8,10,19][u.runs%4];let j=supply(want);if(j<0){j=trades.findIndex((_,i)=>facilities(i)&&missing(i)==null)}
if(j<0)return visit(h,0);h.task=j;route(h,'赴工',road(h,...door(j+8,h)))}
function startWork(h){if(patrolWorld23(h)===plane()&&rankPatrolDestination25()){h.mode='闲逛';h.timer=.75;return}let j=h.task;if(!facilities(j)||missing(j)!=null)return lifeStart(h)
needs[j].forEach(i=>G.stock[i]--);h.mode='做工';h.dir=1;h.timer=h.shift=5.6-(h.life.joy>=85?.5:0)-(temper(h)==0?1:0)-Math.min(1,h.life.xp[j]*.08);h.anim=0}
function output(h){let j=h.task,u=h.life,n=qty[j]+(peak17(h)==1?Math.ceil(G.peaks17[1]/2):0)+(h.blood==5?1:0)+Math.min(3,Math.floor(u.xp[j]/4))+(has(h,17)?1:0)+Math.min(3,Math.max(0,G.lv[j+8]-1))
if(has(h,({0:12,1:1,5:4,9:19,10:18,12:13,20:23})[j]))n*=2
civil12(h,0);if(special13(h,"万窍织念录"))G.insight++;if(roll(100)<sectBuff13(h,9))n*=2;n=rankCraftYield27(h,n);u.xp[j]++;u.runs++;u.energy-=18;u.joy=Math.max(0,u.joy-6);u.food-=22;G.stock[j]+=n;G.made[j]+=n
initLifeStone14();G.salesL+=7+Math.min(10,u.xp[j])+(has(h,20)?5:0)
if(has(h,5)&&!roll(6))G.over.shard++
let actions=[()=>G.herb+=3,()=>G.herb+=2,()=>G.ore+=2,()=>G.runes[roll(4)]++,()=>G.gate=Math.min(100,G.gate+5),()=>G.pills[3]++,()=>u.food=100,()=>u.joy=100,()=>G.ore+=3,()=>G.ore+=2,()=>G.core++,()=>G.core++,()=>G.insight+=3,()=>G.people.forEach(v=>{if(v.hp)patchHP13(v,15)}),()=>G.insight+=2,()=>G.quench+=2,()=>G.insight+=2,()=>G.quench+=2,()=>G.insight++,()=>G.scroll+=5,()=>G.tracks[plane()*10+G.zone]++,()=>G.scroll+=8];actions[j]();practiceCraft(h,j)
if(j==10&&roll(100)<(has(h,18)?15:3)){G.jade++;log(names(h.i)+' 钓得灵髓')}
let s=trades[j]+' · '+goodsL[j]+' +'+n;remember(h,s);G.workLog.unshift(names(h.i)+'　'+s);G.workLog.length=Math.min(18,G.workLog.length);effect(h,'+'+n+goodsL[j],gold);h.mode='闲逛';if(!waitBind14(h))visit(h,0)}
function social(h){let a=G.people.filter(v=>v!=h&&!v.fallen&&!injured(v)&&!v.rolling&&!puppetBusy14(v)&&!veinGuardBusy14(v)&&!v.deep19&&v.line==null&&v.y<330&&v.hp&&v.mode!='返村').sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))
let v=a[0];if(!v)return studyAt(h);h.friend=v.i;route(h,'访友',road(h,v.x+(v.x>180?-17:17),Math.round((v.y-50)/80)*80+50))}
function greet(h){let v=G.people[h.friend];if(!v||v.fallen||injured(v)||v.rolling||puppetBusy14(v)||v.deep19||veinGuardBusy14(v)||v.line!=null||Math.hypot(v.x-h.x,v.y-h.y)>65)return studyAt(h)
h.mode='交谈';h.timer=2.5;h.dir=h.x<v.x?1:3
for(let [a,b] of [[h,v],[v,h]]){civil12(a,2);let u=a.life;u.friends[b.i]=Math.min(100,(u.friends[b.i]||0)+(temper(a)==3?8:4)*(has(a,7)?2:1));u.joy=Math.min(100,u.joy+10)}
effect(v,'♥','#ff9cb4');remember(h,'与'+names(v.i)+'谈论'+['剑法','灵田收成','山外见闻','修行心得'][roll(4)])}
function studyAt(h){visit(h,(h.round+h.i)%2?4:1)}
function leisure(h){let u=h.life;u.food=100;u.joy=Math.min(100,u.joy+(temper(h)==1?8:3));if(G.stock[6]>(orderItems()[0]==6?quota(0):0)){G.stock[6]--;u.energy=Math.min(100,u.energy+15)}
if(h.job===0&&h.round%2==1)return visit(h,[2,3,5][h.i%3]);social(h)}
function schedule(h){let u=h.life;if(u.policy==1||!G.auto||u.policy==0&&G.people.length>9&&u.runs%2==1&&!G.focus.includes(h.i))lifeStart(h);else gather(h)}
function setTrade(i,j){let h=G.people[i];h.bio.trade=j;if(h.i>=6&&G.novices[h.i-6].bio)G.novices[h.i-6].bio.trade=j;h.life.locked=true;policy(i,1);note('已排班，下轮专职生产')}
function policy(i,v){if(G.people[i].fallen)return memorial(i);let h=G.people[i];h.life.policy=v;h.life.locked=v==1;if(h.mode=='候队'&&v!=2){G.queue=G.queue.filter(n=>n!=i);lifeStart(h)}profile(i,1)}
function roster(){peopleMenu()}

const fishNames19=['青纹灵鲫','月鳞鲤','寒潭玉鳟','赤霞灵鳗','星砂银鱼','龙须金鲤']
function fishingMenu(){
G.fishing19??={level:0,casts:0,rare:0,records:[]};let a=G.fishing19
panel('听涛钓鱼台',card('<b>临水垂钓 · '+(a.level?'已建 '+a.level+' 阶':'尚未修建')+'</b>'+para('钓鱼台可安排渔夫驻守，也可由掌门亲自垂钓。鱼获进入百业库存，稀有鱼可用于炼材与宗门订单。')+para('累计垂钓 '+a.casts+' 次 · 稀有鱼获 '+a.rare+' 条')+para('鱼获：'+fishNames19.map((n,i)=>n+' ×'+(a.records[i]||0)).join('　')))+group(btn(a.level?'升级钓鱼台 · '+(80*a.level)+' 灵石':'修建钓鱼台 · 80 灵石','buildFishing19()',a.level<5))+group(btn('垂钓一次 · 8 灵石','castFishing19()',a.level>0)+btn('连续垂钓五次 · 35 灵石','castFishing19(5)',a.level>0))+group(btn('安排渔夫','showTrade(10)')+btn('百业库存','ledger()')+btn('返回宗门','hub()')))
}
function buildFishing19(){G.fishing19??={level:0,casts:0,rare:0,records:[]};let a=G.fishing19;if(a.level>=5)return note('钓鱼台已满阶');let cost=80*(a.level||1);if(!pay(cost,0))return note('灵石不足');a.level++;save();fishingMenu();note('钓鱼台提升至 '+a.level+' 阶')}
function castFishing19(n=1){let a=G.fishing19;if(!a?.level)return note('先修建钓鱼台');n=Math.max(1,Math.min(5,n));let cost=n===5?35:8;if(!pay(cost,0))return note('灵石不足');let got=[];for(let t=0;t<n;t++){a.casts++;let luck=Math.min(45,4+a.level*5);let j=Math.random()*100<luck?2+Math.floor(Math.random()*4):Math.floor(Math.random()*2);let qty=1+(a.level>=3?1:0);a.records[j]=(a.records[j]||0)+qty;G.stock[10]+=qty;if(j>=2){a.rare+=qty;G.fishRare19=(G.fishRare19||0)+qty}got.push(fishNames19[j]+' ×'+qty)}save();fishingMenu();note('收竿：'+got.join('、'))}

const rewards='灵草 灵草 玄铁 符箓 修补山门 诱灵丸 恢复饱腹 提振心情 玄铁 玄铁 妖核 妖核 参悟 全员治疗 参悟 淬砂 参悟 淬砂 参悟 典籍 灵兽足迹 典籍'.split(' ')
function industry(i=-1){panel('百业工坊',group(btn('听涛钓鱼台','fishingMenu()',true)+btn('寻访','recruit()')+btn('排班','roster()')+btn('产销簿','ledger()')+btn(fulfilled()?'订单 ◆':'订单','orderBoard()',fulfilled()))+para(i<0?'点职业看独立动作、原料和去向。缺料先补上游。上下游工坊相邻，各加一级。':'为 '+names(i)+' 选择专职工种')+'<div class="grid professions">'+trades.map((v,j)=>btn('<span class=shop style="background-position:'+j%5*25+'% '+Math.floor(j/5)*25+'%"></span>'+v+'<small>'+goodsL[j]+' × '+G.stock[j]+(!facilities(j)?' · 缺工坊':'')+'</small>','showTrade('+j+','+i+')')).join('')+'</div>')}
function ledger(){initLifeStone14();panel('产销簿',group(btn('行会订单','orderBoard()')+btn('贡献兑换','contributionMenu22()',true))+card('累计工坊贡献 '+G.salesL+' 点'+para('可用于兑换限期材料和功法券，不可兑换灵石。中间品入库；货物交付不产生灵石。'))+G.workLog.slice(0,4).map(para).join('')+trades.map((n,j)=>card(goodsL[j]+' × '+G.stock[j]+'　累计产出 '+G.made[j]+group(btn('查看工序','showTrade('+j+')')))).join(''))}
function price(j){return [12,15,21,16,19,5].includes(j)?25:4+needs[j].length*4}
function sellOne(j){if(!G.stock[j])return note('库存不足');G.stock[j]--;ledger();note('货物已交付行会，不产生灵石')}
let previewJob=0,worker=0
function showTrade(j,i=-1){previewJob=j;worker=i<0?G.people.find(h=>h.bio.trade==j)?.i??j%G.people.length:i
let out=trades.map((_,k)=>needs[k].includes(j)?k:-1).filter(k=>k>=0)
panel(trades[j]+' · '+shops[j],'<canvas id=demo width=660 height=290></canvas>'+group(btn('‹ 上一业','showTrade('+(j+21)%22+','+i+')')+btn('总览','industry('+i+')')+btn('下一业 ›','showTrade('+(j+1)%22+','+i+')'))+card('<b>投入　'+(needs[j].map(k=>goodsL[k]+' ×1').join(' + ')||'自然采集')+'</b>'+para('每批 '+goodsL[j]+' ×'+qty[j]+' 起　附带 '+rewards[j])+para('去向　'+(out.map(k=>trades[k]).join('、')||'行会订单 / 出售'))+para('在岗　'+(G.people.filter(h=>h.task==j&&h.mode=='做工').map(h=>names(h.i)).join('、')||'暂无')))+group(btn('安排'+names(worker),'setTrade('+worker+','+j+')',true)+btn('另选修士','pickWorker('+j+')')));modal='demo';demo()}
function pickWorker(j){panel('安排'+trades[j],'<div class=grid>'+G.people.filter(h=>!h.fallen).map(h=>btn(names(h.i)+' · 熟练 '+h.life.xp[j],'setTrade('+h.i+','+j+')')).join('')+'</div>')}
function demo(){let e=$('demo');if(!e)return;c=e.getContext('2d');c.setTransform(2,0,0,2,0,0);arenaBg(0,0,150);drawShop(c,previewJob,91,125,125);workSprite(worker,previewJob,215,118,2.5,clock);c=ctx}
function workSprite(i,j,x,y,z,t){
c.save();c.translate(x,y);c.scale(z,z);let a=t*4.5,u=sin(a),v=cos(a),w=(u+1)*.5,b=pal[i][4],wood='#a56135',leaf='#66d862',blue='#84e6ff'
function line(x,y,X,Y,f,l=1){c.strokeStyle=f;c.lineWidth=l;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function stick(x,y){line(4,-8,x,y,ink,3);line(4,-8,x,y,wood,1.5)}
function shine(x,y){for(let r=0;r<5;r++)box(x+sin(r*5)*7*w,y-10*w+cos(r)*4,2,2,gold)}
function pot(f){tile(10,-7,12,7,wood);tile(9,-9,14,2,f);orb(16,-4,2,gold)}
function turn(){c.translate(14,-9);c.rotate(a)}
doll(i,0,0,1,0,t%1,1,true)
tile(5,-10+u*2,4,3,pal[i][0]);box(8,-10+u*2,2,2,skin)
switch(j){
case 0: tile(9,-3,16,3,wood);for(let k=0;k<3;k++){line(11+k*5,-3,11+k*5,-6-w*6,leaf,2);box(10+k*5,-7-w*6,4,2,leaf)}tile(6,-15,5,5,blue);for(let k=0;k<4;k++)box(11+k*2,-13+(t*18+k*4)%7,1,2,blue);break
case 1:pot('#ff752d');orb(16,-13+u*3,3,gold);shine(16,-13);box(11,-2,10,2,'#ff5522');break
case 2:tile(12,-5,10,4,'#545776');box(9,-7,15,2,'#ff6824');stick(12+u*3,-15+7*u);tile(9+u*3,-18+7*u,8,5,'#9996ac');if(w>.7)shine(15,-7);break
case 3:tile(9,-16,9,15,gold);line(11,-13,16,-10,'red');line(14,-15,14,-4,'red');stick(14+u*3,-10+v*5);break
case 4:for(let k=0;k<6;k++){let r=a*.5+k*P/3;line(16+cos(r)*11,-8+sin(r)*9,16+cos(r+2.09)*11,-8+sin(r+2.09)*9,blue);orb(16+cos(r)*11,-8+sin(r)*9,2,gold)}break
case 5:beastlet(0,19-u*4,-5-w*4,.8,t);orb(9,-11+u*3,2,gold);stroke(17,-10,9,a,a+3,b);break
case 6:stick(14,-7+u*3);stroke(17,-10+u*3,7,0,P,'#513740',3);for(let k=0;k<4;k++)orb(14+2*k,-8-9*Math.abs(sin(a+k*.6)),1.7,k%2?leaf:gold);break
case 7:pot('#d25133');tile(14,-15+u*2,3,6,wood);orb(16,-17+u*2,4,'#cd5b2d');box(16,-19+u*2,1,3,gold);break
case 8:tile(13,-7,10,7,'#636982');box(15,-9,5,4,blue);stick(14+u*3,-15+6*u);stroke(16+u*3,-12+6*u,6,3.4,5.9,cream,2);if(u>.5)shine(15,-5);break
case 9:tile(19,-18,4,17,wood);orb(20+u,-21,8,leaf);stick(12+w*6,-12+u*3);tile(12+w*6,-15+u*3,4,7,cream);box(16,-6+v*3,2,1,gold);break
case 10:box(9,-2,22,3,blue);stick(19,-24+u*5);line(19,-24+u*5,26,-4-7*w,cream);orb(26,-4-7*w,3,'#ff9732');box(21,-6-7*w,3,4,gold);break
case 11:tile(24,-15,2,14,wood);orb(24,-15,5,cream);orb(24,-15,3,'#e44529');stroke(5,-13,7,-1.4,1.4,wood,2);box(7+15*((t*1.5)%1),-15,7,1,ink);break
case 12:tile(10,-9,15,8,wood);for(let k=0;k<4;k++)box(11+k*3,-10-w*k*2,3,2,gold);orb(16+u*6,-18+v*3,3,gold);break
case 13:pot(leaf);stick(15+u*3,-12);box(15,-23-w*4,2,8,leaf);box(12,-20-w*4,8,2,leaf);break
case 14:for(let k=0;k<4;k++){box(10,-3-k*3,13,2,wood);box(9,-4-k*3,1,3,gold)}tile(9,-18+u*5,14,3,'#ffbd74');break
case 15:tile(10,-14,14,12,'#eb779e');for(let k=0;k<5;k++)box(11+2*k,-10,1,3,cream);line(10,-12,18+u*5,-15+v*6,cream);box(17+u*5,-16+v*6,1,8,ink);break
case 16:tile(13,-8,7,7,blue);stroke(17+u*4,-11,5,0,7,gold,2);stick(14+u*4,-8);shine(17,-8);break
case 17:tile(11,-7,13,7,wood);tile(11,-9-w*7,13,3,gold);orb(17,-6-6*w,3,blue);break
case 18:orb(16,-10,8,'#39256a');turn();for(let k=0;k<4;k++){c.rotate(P/2);tile(4,-1,6,2,gold)}orb(0,0,2,cream);break
case 19:tile(10,-15,14,10,cream);box(17,-15,1,10,ink);box(11,-15,Math.round(6*w)+1,9,gold);for(let k=0;k<3;k++)box(19,-13+k*3,4,1,ink);orb(16,-20+v*3,2,b);break
case 20:tile(10,-4,13,4,wood);orb(17+u*2,-9,6,cream);box(16+u*2,-11,3,3,'#ffafca');if(w>.7)shine(18,-12);break
case 21:tile(13,-18,10,8,wood);box(15,-16,6,2,blue);tile(14,-9,8,7,gold);turn();for(let k=0;k<5;k++){c.rotate(P*.4);box(2,-1,3,2,ink)}orb(0,0,3,'#a2b6bb');break}
c.restore()}

const requests=[[6,7,13],[5,20,10],[21,4,2],[19,16,17],[12,15,7],[13,3,1]]
function orderItems(){return requests[(G.delivered||0)%6]}
function quota(i){return [4,3,4][i]+Math.min(6,Math.floor((G.delivered||0)/6))}
function fulfilled(){return G.year>=(G.orderNext22||0)&&orderItems().every((j,i)=>G.stock[j]>=quota(i))}
function orderBoard(){let n=G.delivered||0
panel('行会订单 · '+['春宴开席','灵兽远行','机关守城','藏经修复','商队启程','驰援药谷'][n%6],card('<b>第 '+(n+1)+' 单　报酬 '+(10+Math.min(20,n))+' 贡献 ＋ 2 仙晶</b>'+para('自由排班会协助备货；交付时扣除对应库存，下一单五年后到达。')+((G.orderNext22||0)>G.year?para('下一单开启：'+G.orderNext22+'年'):''))+orderItems().map((j,i)=>card('<b>'+goodsL[j]+'　'+G.stock[j]+' / '+quota(i)+'</b>　'+(G.stock[j]>=quota(i)?'已备齐':'缺 '+(quota(i)-G.stock[j]))+group(btn(trades[j]+' ›','showTrade('+j+')')+btn('安排生产','pickWorker('+j+')')))).join('')+group(btn('产销簿','ledger()')+btn(fulfilled()?'交付订单':'等待备货','deliver()',fulfilled())))}
function deliver(){if(G.year<(G.orderNext22||0))return note('下一单尚未到达');if(!fulfilled())return note('还需补充库存');let n=G.delivered||0;orderItems().forEach((j,i)=>G.stock[j]-=quota(i));G.over.shard+=2;G.salesL+=10+Math.min(20,n);G.orderNext22=G.year+5;G.delivered=n+1;log('订单完成 · 获得 2 仙晶');save();orderBoard();note('交付成功，下一单五年后送达')}

needs.forEach((list,j)=>list.forEach(i=>pairs.push([i+8,j+8])))
let zoom=1,left=0,points=new Map,gesture=null,atlas=new Image
atlas.src='@@ASSET:image-12.webp@@';const shopStyle=document.createElement("style");shopStyle.textContent=".shop{background-image:url("+atlas.src+")}";document.head.appendChild(shopStyle)
atlas.onload=()=>{paint();draw()}
function drawShop(q,j,x,y,w=74){if(!atlas.naturalWidth)return;let d=atlas.width/5;q.drawImage(atlas,j%5*d+3,Math.floor(j/5)*d+3,d-6,d-6,x-w/2,y-w*.91,w,w*.91)}
function bound(){zoom=Math.max(.5,Math.min(2,zoom));left=Math.max(-180,Math.min(540-360/zoom,left));cam=Math.max(edit?-430:mapTop,Math.min((edit?650:mapEnd)-540/zoom,cam));$('scale').textContent=Math.round(zoom*100)+'%'}
function changeZoom(f,x=180,y=270){let old=zoom;zoom=Math.max(.5,Math.min(2,zoom*f));left+=x/old-x/zoom;cam+=y/old-y/zoom;bound();draw()}
function home(){left=-180;cam=edit?-430:mapTop;zoom=.5;follow=-1;draw()}
function point(e){let r=scene.getBoundingClientRect(),a=(e.clientX-r.left)*360/r.width,b=(e.clientY-r.top)*540/r.height,x=left+a/zoom,y=cam+b/zoom;if(!edit&&y<340){x=180+(x-180)/compact;y=340+(y-340)/compact}let n=units().findIndex((v,j)=>Math.abs(gridX(j)-x)<42&&Math.abs(gridY(j)-35-y)<40);return {a,b,x,y,n}}
function span(){let [a,b]=Array.from(points.values());return Math.hypot(a.a-b.a,a.b-b.b)||1}
scene.onpointerdown=e=>{scene.setPointerCapture(e.pointerId);let p=point(e);points.set(e.pointerId,p);gesture={...p,left,cam,z:zoom,dist:points.size>1?span():0,move:false,carry:edit&&units()[p.n]&&chosen<0}}
scene.onpointermove=e=>{if(!gesture||!points.has(e.pointerId))return;let p=point(e),g=gesture;points.set(e.pointerId,p)
if(points.size>1){changeZoom(g.z*span()/g.dist/zoom,g.a,g.b);g.move=true;return}
if(g.dist)return;let dx=p.a-g.a,dy=p.b-g.b;if(Math.hypot(dx,dy)>5)g.move=true
if(g.move){if(g.carry){hover=p.n;drag={...p,n:g.n,moving:true}}else{left=g.left-dx/zoom;cam=g.cam-dy/zoom;bound()}draw()}}
scene.onpointercancel=()=>{points.clear();gesture=drag=null;hover=-1}
scene.onpointerup=e=>{let g=gesture,p=point(e);points.delete(e.pointerId);if(!g||points.size)return;gesture=drag=null;hover=-1;if(g.dist)return
if(g.move){draw();return}
setTimeout(()=>mapTap(p.x,p.y,p.n),35)}
scene.onwheel=e=>{e.preventDefault();let p=point(e);changeZoom(e.deltaY<0?1.12:.89,p.a,p.b)}

const plane=()=>G.plane||0,planes=['人界','灵界','仙界'],tones=['#e5cc88','#86f6e8','#e5baff']
function landscape(q){
if(!fieldImage.naturalWidth)return
let d=fieldImage.height/3,k=(G.zone+plane()+(plane()?0:G.area14||0))%3
q.drawImage(fieldImage,0,d*k+4,fieldImage.width,d-8,-180,340,720,310)
let v=q.createLinearGradient(0,315,0,370);v.addColorStop(0,'#264a3300');v.addColorStop(.46,'#223b29eb');v.addColorStop(1,'#20392200');q.fillStyle=v;q.fillRect(-180,315,720,55)
q.fillStyle='#d7b574aa';q.beginPath();q.moveTo(164,311);q.lineTo(196,311);q.lineTo(217,376);q.lineTo(143,376);q.fill()
if(!plane())land14(q);if(plane()){q.fillStyle=plane()==1?'#3cd4c427':'#ad74ff38';q.fillRect(-180,-430,720,1080)}
}
function kings(){return G.fronts.filter(f=>f.phase=='交战'&&f.mob[0]?.type==2&&f.mob[0].hp>0)}
function slide(a,x,y,v){let dx=x-a.x,dy=y-a.y,r=Math.hypot(dx,dy);if(r>0){a.x+=dx*Math.min(1,v/r);a.y+=dy*Math.min(1,v/r)}}
function converge(dt){
 let all=kings();if(!all.length){G.linkSpot=null;G.linkSpots20={};return}
 for(let lv of new Set(all.map(f=>f.enemyLv))){
 let pack=all.filter(f=>f.enemyLv===lv),center=meet(pack);for(let [j,f] of pack.entries()){
 let m=f.mob[0],a=pack.length>1,ang=center.a+2*P*j/pack.length+G.time*.15;
 f.linkCenter20=center;let x=a?center.x+43*cos(ang):m.homeX+24*cos(ang*2),y=a?center.y+43*sin(ang):m.homeY+20*sin(ang*2);
 if(f.stun<=0)slide(m,x,y,dt*86)
 let prev=m.link;m.link=pack.some(g=>g!=f&&Math.hypot(g.mob[0].x-m.x,g.mob[0].y-m.y)<107)
 if(m.link&&!prev){log('同境妖王合阵 · 互护减伤 22%，合击增伤 25%');f.duo=1.5}
 if(m.link&&f.stun<=0&&(f.duo-=dt)<=0){
 let g=pack.find(g=>g!=f&&Math.hypot(g.mob[0].x-m.x,g.mob[0].y-m.y)<107)
 if(g){let target=g.team.map(i=>G.people[i]).filter(h=>h.hp).sort((a,b)=>a.hp-b.hp)[0]
 if(target){if(target.lv<f.enemyLv)target.hp=0;else hit12(target,enemyHit13(target,Math.max(2,14-formationDef20(target)),f));effect(target,'合击','#ff8865');animate(target,4,.38);m.chain=target.i;m.pulse=G.time}f.duo=3.5}}
 }}
}
function lineFX(a,b,col,w){c.beginPath();c.moveTo(a.x,a.y-24);c.lineTo(b.x,b.y-24);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function badge(f){
let m=f.mob.find(m=>m.hp);if(!m)return
if(m.link&&kings().filter(g=>g.enemyLv===f.enemyLv)[0]===f&&f.linkCenter20)label('同境妖王合阵',f.linkCenter20.x,f.linkCenter20.y-117,zoom<.7?16:12,gold,'#70222eee');if(m.link){for(let g of kings())if(g.enemyLv===f.enemyLv&&g.id>f.id&&Math.hypot(g.mob[0].x-m.x,g.mob[0].y-m.y)<107){lineFX(m,g.mob[0],'#ff703288',6);lineFX(m,g.mob[0],cream,1.6)}
if(G.time-m.pulse<.35)lineFX(m,G.people[m.chain],'#fc8258',4)
stroke(m.x,m.y-23,31,clock*4,clock*4+5.3,gold,2)}
let x=m.type==2?m.x:f.cx,y=m.type==2?m.y-69:f.cy-80
label(level11(f.enemyRank)+" · "+(m.link?titles[f.id]+'·'+bossName(f):titles[f.id]+' · '+opponent()),x,y,zoom<.7?12:10,m.link?'#ffdf95':cream,m.link?'#922e27ee':'#112c30e0')
if(zoom>.8)label('血 '+pretty13(m.hp)+' · 攻 '+pretty13(m.attack15||beast15(f.enemyRank,m.type).atk),x,y-14,10,'#ffe7b8');let p=G.bonds[f.id],u=G.people[f.team[0]]
wing17(f,m);if(p>=0){beastlet(p,u.x-27,u.y,1.1,G.time);if(G.time-f.petAt<.35)lineFX({x:u.x-27,y:u.y},m,gold,2)}
if(G.time-f.castAt<1)label(f.castName,x,y+23,13,gold)
}
function lure(){if(G.huntPair)return note('已布下引妖阵');if(G.people.filter(h=>!h.fallen&&h.life.policy!=1).length<6)return note('需要六名可出征修士')
G.auto=true;G.huntPair=2;closePanel();home();note('下两支巡山队引来妖王，尽量同时出发')}
function focusTeam(i){watch(i)}
function zap(i){F=G.fronts[i];if(F.phase=='交战')thunder();F=G.fronts[0];draw()}
function liveHud(){
let el=$('skybar'),s=planes[plane()]+' · '+lands[G.zone]+' · '+G.year+'年'
if(el.textContent!=s)el.textContent=s
let f=G.fronts.find(g=>g.warn>0&&g.phase=='交战')||G.fronts.find(g=>g.id==follow&&g.phase=='交战')||G.fronts.find(g=>g.phase=='交战')
let e=$('join');e.hidden=!f||edit;if(!f)return
let txt=(G.fronts.some(g=>g!=f&&g.phase=='交战')?btn('援','assist('+f.id+')'):'')+btn(titles[f.id]+'符','runeMenu('+f.id+')')+btn(f.warn>0?'打断 '+Math.ceil(f.warn)+'秒':f.charge>=100?'引天雷':'天雷 '+Math.floor(f.charge/10)*10+'%','zap('+f.id+')',f.charge>=100)+btn('撤','retreat('+f.id+')')
if(e.dataset.last!=txt){e.innerHTML=txt;e.dataset.last=txt}}
function streak(h){wing(h,h.x,h.y-16,true)}
function bossName(f){return [['赤角鹿王','焚天龙君','玄霜麟王'],['九尾灵尊','幽冥蛟王','碧鳞妖圣'],['太初麒麟','烛日金乌','混沌天龙']][plane()][(G.zone+(f.formWild??f.id))%3]}
function village(){zoom=1;left=0;cam=-75;follow=-1;draw()}

const gradesR=['伪灵根','三灵根','双灵根','天灵根','天灵根'],qualityRoot=()=>{let r=roll(100);return r<24?0:r<61?1:r<88?2:r<98?3:4}
const traits=['惊鸿','磐石','甘霖','破军','焚心','逐月'],talents=['施法追加 12 伤害','气血上限 +30','修行额外获得 20% 修为','普攻追加 9 伤害','每次施法恢复 12 气血','行进速度提高 25%']
function awaken(h){let b=h.bio;b.grade??=qualityRoot();if(h.i==0&&!h.rounds&&!b.elements){b.grade=4;b.bone=Math.max(b.bone,92);b.mind=Math.max(b.mind,90)}roots11(b);h.sub??=0;h.feat??=h.i<6?h.i:(h.i+b.mind+b.color)%6;h.world??=0;h.mount=h.lv>=3?-3:h.lv>=1?-1:null}
function migrateSky(){if(G.batch)G.batch.forEach(p=>p.bio.grade??=qualityRoot());if(G.version7)return;G.version7=true;G.open=0;G.plane=0
if(G.time>0){for(let h of G.people){h.world=h.lv>=9?2:h.lv>4?1:0;G.open=Math.max(G.open,h.world);if(h.lv>=1&&h.mount==null)h.mount=h.lv>=3?-3:-1}
G.plane=G.open;G.queue=[];clearFronts();G.people.forEach((h,j)=>{h.x=60+j%4*80;h.y=210;h.line=null;h.mode='闲逛';h.timer=.2;h.path=[];h.delay=0;h.pending=null})}}
const stage=h=>h.fallen?(h.departed?'坐化':'已陨落'):realm[h.lv]+['初期','中期','后期'][h.sub||0],needQi=h=>Math.round((96+58*h.lv+36*h.lv*h.lv)*(1+(h.sub||0)*(h.lv>=3?.95:.36))*(h.lv>=3?(1+(h.lv-2)*.75):1)),signature=(h,s)=>h.feat==0&&s?12:h.feat==3&&!s?9:0
function sealed(h){return !!block14(h)}
function chance(h){return h.lv==2?[.1,.3,1,80,98][h.bio.grade]:100}
function oddsText(h){return h.lv==2?gradesR[h.bio.grade]+' · 引雷成功后结婴率 '+chance(h)+'%。失败保留六成修为。':'成功引雷即可晋升。'}
function gain(h,n){
if(h.fallen||h.rolling||injured(h)||puppetBusy14(h))return 0
let rate=foundation13(h)*(1+rankHeroPerk27(h,4))*(1+sectBuff13(h,6)/100)*(h.i===G.star?1.2:1)*(h.blood==0?1.15:1)*[G.link14?1.4:.66,1.65,3.25][h.world||0]*(h.feat==2?1.2:1)*[.085,.65,1,1.42,1.7][h.bio.grade]
let exact=n*rate+(h.partial||0);n=Math.floor(exact);h.partial=exact-n;h.merit=(h.merit||0)+n;h.xp+=n
while(h.xp>=limit(h)){
if(sealed(h)||h.sub==2){h.xp=limit(h);if(h.warned!==stage(h)){h.warned=stage(h);log(names(h.i)+' · '+stage(h)+(trialReady(h)?'圆满，可渡劫':h.bio.grade===0?'伪灵根止于筑基':'圆满，查看三界'))}break}
let req=subCost14(h);if(!canSubStone14(req)||req.grade===0&&!autoStoneAllowed29(req.qty)){h.xp=limit(h);if(h.warned!=='sub_'+stage(h)){h.warned='sub_'+stage(h);log(names(h.i)+' · '+stage(h)+'圆满，待备齐'+stoneNames14[req.grade]+' ×'+req.qty+'突破小境界'+(req.grade===0&&fundingGoal29()?'（宗门正在筹备晋升/破界）':''))}break}takeSubStone14(req);h.xp-=limit(h);h.sub++;auto14(h);civil12(h,8);if(h.hp)h.hp=hpmax(h);effect(h,stage(h),gold);chapter(h,'耗'+stoneNames14[req.grade]+'×'+req.qty+'晋入'+stage(h))}
return n}
function summarySky(h){return card('<b>'+stage(h)+' · '+gradesR[h.bio.grade]+'</b>'+para('天赋「'+traits[h.feat]+'」 '+talents[h.feat])+track(h.xp,limit(h))+para(h.xp+' / '+limit(h)+'　'+planes[h.world]+'修士')+group(btn('三界','sky()')+(trialReady(h)?btn('渡劫','destiny('+h.i+')',true):'')))}

function shiftTo(i){if(i>G.open)return note('先让一人飞升至该界');if(active()){G.newPlane=i;closePanel();return note('小队回村后自动换界')}land(i);closePanel();home()}
function normal(h){return (h.world||G.link14)&&h.world<2&&h.lv==(h.world?8:4)&&h.sub==2&&h.xp>=limit(h)}
function illicit(h){return !normal(h)&&h.world<2&&h.lv>=(h.world?6:4)}
function borrowable(){return false}
function cross(i,r){let h=G.people[i];if(!h||realmWorkBusy34(h)||h.deep19||injured(h)||h.rolling||puppetBusy14(h)||veinGuardBusy14(h)||spar15||h.hp<=0)return note('请先解除驻守、铸造或休整');if(h.fallen||!(r?illicit(h):normal(h)))return
if(h.line!=null||h.mode=='返村'||(modal==='cup'&&G.cup&&!G.cup.done))return note('请等该修士归村、大比暂停后再尝试')
if(r&&!h.world&&pass17!==i)return risk(i);if(r&&h.world){if(G.people.filter(v=>!v.fallen).length<=1)return note('需一人留守宗门');if(G.scroll<30||!pay(300,0))return note('需要 300 灵石和 30 典籍');G.scroll-=30
if(roll(100)>=riskPct14(h)){drop16(h,"界隙");h.fallen=true;h.mode='陨落';h.hp=0;h.path=[];h.line=null;h.mortality=G.time;G.queue=G.queue.filter(n=>n!=i);G.focus=[];unlinkMate14(h,'此世终结');log(names(i)+' 偷渡失败，陨落于界隙');save();return memorial(i)}}
let first=r&&!h.world&&!G.link14;if(first)G.link14=true;G.queue=G.queue.filter(n=>n!==i);h.world++;if(isSupreme22(h.ancient)&&h.world===1)wonder(h,catalog[h.ancient].name,6,9,"至宝解封",mandateText[h.ancient-200]);wonder(h,planes[h.world],6,9,'飞升成功','灵脉贯通，仙骨 +2');G.open=Math.max(G.open,h.world);{let d=rankRegion27(h.world);if(d)initRankClock14(d)}if(plane()<h.world){if(active())G.newPlane=h.world;else land(h.world)}h.borrow=true;h.imm=(h.imm||0)+2;let s=names(i)+' 已入'+planes[h.world]+'，仙骨 +2';log(s);save();if(first)return announce14(i);sky();note(s)}
function memorial(i){if(G.people[i].departed)return fateBook(i);panel('英魂录 · '+names(i),card('<b>'+realm[G.people[i].lv]+' · '+(G.people[i].cause||'界隙')+'陨落</b>'+para('本世终止，储物袋下落可查江湖恩怨。'))+group(btn('查看遗物','ledger16()')+btn('返回三界','sky()')))}
function rewardedRevive(i){let h=G.people[i];if(!h?.fallen)return;h.fallen=false;h.x=180;h.y=290;h.mode='闲逛';h.hp=hpmax(h);h.timer=1;save();profile(i)}

const splitWords=s=>s.split(' '),charts=[
['青竹渡 赤炉岭 雪照关','寒玉峰 天河塔 南天门 赤霞关 山门 桃花谷 灵矿洞 竹海 归墟港','雪冥宫 离火教 百花宗','竹林小妖 赤焰山魈 赤角鹿王 火纹蜥 熔甲妖 焚天龙君 冰原狼 雪魄灵 玄霜麟王','青玉 灵芝 地火砂'],
['悬星谷 梦泽渊 幽月台','琉璃岛 玄晶窟 神木庭 霞光井 灵台 月魂林 灵泉眼 龙渊 天狐殿','青丘阁 星罗宫 万蛊门','萤灵蝶 夜瞳狐 九尾灵尊 雾蛟 暗鳞蟒 幽冥蛟王 碧羽鸾 寒泉鲛 碧鳞妖圣','魂晶 月露 龙髓'],
['丹霄台 瑶池阙 太虚宫','玉京城 昆仑巅 兜率宫 斩仙台 天阙 瑶池 蟠桃园 九重云 星河渡','紫霄道庭 昆仑仙宗 天河剑府','天禄 金纹猊 太初麒麟 赤羽鹤 逐日鸦 烛日金乌 星砂兽 白鳞虬 混沌天龙','道玉 蟠桃 星核']
].map(t=>t.map(splitWords))
const regional=['towns','zone','rankSince14','rankWins14','gate','ore','herb','core','tracks','stock','made','tech','grade','fame','depth','relic','sect','goods','orders','alarm','choice','delivered','batch','challengeLevel','huntPair','workLog'],politics=['owners','rep','state','target']
function snapshot(){let d={};for(let k of regional)d[k]=G[k]??null;for(let k of politics)d[k]=G.over[k]??null;return d}
function applyNames(){
let [zones,nodes,factions,monsters]=charts[plane()]
lands.splice(0,3,...zones);lands9.splice(0,9,...nodes);houses.splice(1,3,...factions)
for(let j=0;j<3;j++)mobs[j]=monsters.slice(3*j,3*j+3)
}
function awakenWorld(){
G.goods??=[4,3,2];G.year??=1;G.seasons??=0;G.autopull??=true;initRankClock14()
if(!G.pages){
G.pages=[0,1,2].map(p=>{if(p==plane())return null
let d={...structuredClone(snapshot()),sect:['云根宗','听月灵宫','玉虚仙庭'][p],zone:0,rankSince14:null,rankWins14:[0,0,0],gate:100,herb:20,ore:6,core:2,tracks:Array(6).fill(0),tech:[0,0,0],grade:0,fame:0,depth:0,relic:[0,0,0],goods:[4,3,2],orders:[],alarm:null,choice:[],delivered:0,batch:null,challengeLevel:0,huntPair:0,workLog:[],rep:[0,10,20,15],state:[0,0,0,0],owners:[[1,1,4,2,0,3,2,4,3],[4,3,3,1,0,2,1,4,2],[3,2,4,3,0,1,4,2,1]][p],target:null,made:Array(22).fill(0),stock:qty.map((v,i)=>needs[i].length?2:6)}
d.towns=d.towns.map((_,z)=>{let lots=Array(64).fill(null),order=[0,1,2,5,3,4,7,...Array.from({length:22},(_,k)=>k+8)]
let cells=[2,3,4,5,10,11,12,13,18,19,20,21,26,27,28,29,34,35,36,37,9,14,17,22,25,30,33,38,42]

return {lots,wins:0,bossWins14:0}});return d})}
for(let p=0;p<=Math.min(2,G.open||0);p++){let d=p===plane()?G:G.pages?.[p];if(d)initRankClock14(d)}
applyNames();G.people.forEach(soul);for(let f of G.fronts){f.tier??=0;f.enemyLv??=0;f.aidCD??=0}
}
function land(i){
G.newPlane=null
if(i!==plane()){
captureRealmWork34(plane());let d=G.pages[i];G.pages[plane()]=snapshot();G.pages[i]=null
for(let k of regional)G[k]=d[k];for(let k of politics)G.over[k]=d[k]
G.plane=i;syncRealmChiefs34();initRankClock14();applyNames();prepareWorld();resetWild();G.travel=null;G.alarmAt=G.time+80;G.queue=[];particles=[];syncTown()
for(let h of G.people)if(!h.fallen&&!realmWorkBusy34(h)&&!remotePatrolBusy23(h)&&!h.pillJob22&&!(injured(h)||h.deep19)&&!h.rolling&&!puppetBusy14(h)&&!veinGuardBusy14(h)){h.x=60+h.i%4*80;h.y=210;h.line=null;h.path=[];h.timer=.3;h.mode='闲逛';h.hp=Math.min(hpmax(h),h.hp)}
}
promoteRemote23(i);syncTown();log('进驻'+planes[i]+' · '+G.sect);save()}
function atlasMenu(p=plane()){
let [places,ns,hs,ms,res]=charts[p],here=p==plane(),d=here?snapshot():G.pages[p]
panel('三界山河',group(btn('人界六州 · 切磋争榜','provinces14()',true)+btn('空间节点','node14()'))+group(planes.map((v,j)=>btn(v+(j>G.open?' · 预览':''),'atlasMenu('+j+')',p==j)).join(''))+
'<div class="atlas territories" style="background-position:'+p*50+'% center">'+ns.map((n,i)=>{let r=d.owners[i];return '<button class="flag f'+r+'" onclick="'+(here?'plot('+i+')':'note(\'请先进驻此界\')')+'">'+n+'<small>'+(r?hs[r-1]||'妖族':d.sect)+'</small></button>'}).join('')+'</div>'+
card('<b>'+d.sect+'　'+d.owners.filter(x=>!x).length+'/9 领地</b>'+para(res.map((s,j)=>s+' '+d.goods[j]).join('　'))+para(['人界 · 山野妖兽','灵界 · 妖王命中时吸血 40%','仙界 · 妖王命中时雷弧波及全队'][p]+'<br>'+places.join(' · ')+'<br>妖王　'+[2,5,8].map(j=>ms[j]).join('、')))+
group(here?btn('外交','diplomacy()')+btn('驻地行旅 · '+places.join(' / '),'regions()',true)+btn('炼化','resources()'):btn(p<=G.open?'进驻'+planes[p]:'查看飞升条件',p<=G.open?'shiftTo('+p+')':'stagesGuide()',true))+group(btn('飞升台','sky()',true)+btn('修行路线','stagesGuide()')+btn('三界历练','patrolOverview23()')+btn('宗门争霸','worldFactionPanel28('+p+')',true)+(here?btn('仙盟讨伐','allianceMenu34()',true):''))+para('每界独立经营驻地、工坊、宗门和外交。弟子按所属界域独立历练；灵石、典籍与随身法器共用。'))}
function resources(){let goods=charts[plane()][4];panel('界域珍材',para('灵髓 × '+G.jade+'　淬砂 × '+G.quench+'　玄铁 × '+G.ore+'　妖核 × '+G.core)+para('巡山得当地珍材，击败妖王或越阶获额外产出。每 25 秒按占领地区产出。')+goods.map((s,i)=>card('<b>'+s+' × '+G.goods[i]+'</b>'+para(['本界修士基础修为 +'+(12+plane()*10)+' 或当前突破所需的 0.35%（取较高值，受资质/宗门影响）','全宗延寿 '+(3+plane()*2)+' 年，最多延寿 60 年','凝成仙晶 × '+(1+plane())][i])+btn('炼化 3 份','refineLand('+i+')',G.goods[i]>=3))).join('')+card('<b>空间节点材料 · 获取途径</b>'+para('裂界石：秘境探索有概率获得。空痕砂：山野奇遇低概率获得。妖王髓：仅高境界妖王有机会掉落。材料极稀有，不会随普通巡山稳定产出。')+para('当前库存：裂界石 '+(G.pieces?.[0]||0)+' / 4 · 空痕砂 '+(G.pieces?.[1]||0)+' / 3 · 妖王髓 '+(G.pieces?.[2]||0)+' / 5'))+group(btn('九域','atlasMenu()')+btn('百业','industry()')))}
function refineLand(i){if(G.goods[i]<3)return note('珍材不足');G.goods[i]-=3;if(!i)G.people.filter(h=>!h.fallen&&(h.world||0)===plane()).forEach(h=>gain(h,Math.max(12+plane()*10,Math.round(limit(h)*.0035))));else if(i==1)for(let h of G.people){if(!h.fallen)h.extraYears=Math.min(60,(h.extraYears||0)+3+plane()*2)}else G.over.shard+=1+plane();save();resources()}

