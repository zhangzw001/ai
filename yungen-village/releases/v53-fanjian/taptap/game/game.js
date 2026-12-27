
const $=id=>document.getElementById(id),scene=$('scene'),ctx=scene.getContext('2d'),roles=[
["沈照川","剑修","一剑穿林，优先击破后排妖弓手。","在剑坪连胜两场后留下，开晨课让新人多得修为。","他一直在找一个能接住第三剑的徒弟。"],
["石敢","体修","架起拳罡，替血量最低的同伴挡下重击。","修好山门后留下。驻守时可在兽潮中保住一座建筑。","他要守住当年没能守住的渡口。"],
["苏青禾","丹修","以回春散救起首位倒下的队友，每次出行限一次。","药圃收成两次后留下，解锁筑基丹方。","她只采成熟的草药，还会给山里留一株。"],
["陆小篆","符修","贴定身符，打断首领第一次蓄力。","修好旧阵眼后留下，能提前一天预告雷劫。","她认得封山符上祖父的笔迹。"],
["闻百炼","器修","挥锤破甲，令剑修下一击穿透护盾。","交给他三块赤铁后留下，能把废旧法器熔回材料。","他把断剑一柄柄收好，记得每把剑的主人。"],
["白栖","御灵师","笛声安抚濒危妖兽，可放弃战利品换取契约。","在灵兽苑救治幼狐后留下，能派灵兽替村民运货。","她想证明山中的妖兽也在逃难。"]
]
,faces=["./asset-04.webp","./asset-05.webp","./asset-06.webp","./asset-07.webp","./asset-08.webp","./asset-09.webp"],build=['云来客栈','问道堂','丹香阁','百炼坊','聚灵台','青禾圃'],bx=[62,180,293,62,180,293],by=[165,165,165,278,278,278],moves=['穿云剑','金钟罡','回春诀','镇妖符','碎甲锤','灵狐引'],realm=['练气','筑基','金丹','元婴','化神','炼虚','合体','大乘','渡劫','真仙','金仙','道祖'],enemyNames=['竹林小妖','赤焰山魈','赤角鹿王']
let c=ctx

const ink='#291e32',cream='#fff6d8',gold='#ffc858',skin='#ffcd98',pal=[
['#f5ffff','#298bad','#28233a','#585374','#62ffff'],['#ef9c2d','#aa3330','#472737','#864734','#ffab38'],['#8ade88','#217b59','#432037','#844053','#85ff9b'],['#ffca38','#843932','#322245','#624186','#ffe65e'],['#596080','#303656','#e7dcde','#fffdee','#ff7650'],['#c58af2','#77459a','#e2cbff','#fffaff','#ec94ff']]
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
function tile(x,y,w,h,f){box(x-1,y-1,w+2,h+2,ink);box(x,y,w,h,f)}
function orb(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function stroke(x,y,r,a,b,f,l=1){c.strokeStyle=f;c.lineWidth=l;c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
const sin=Math.sin,cos=Math.cos,P=Math.PI
function doll(i,x,y,d,a,t,k=1,working=false){
let j=G.people[i]?.model;let [coat,trim,hair,hi,fx]=pal[i],side=d==1||d==3,back=d==2,walk=a==1,step=walk?sin(t*2*P):0,hit=a==4?sin(t*P):0,cast=a==3?Math.max(0,move42(i,t,true)):0,swing=a==2?move42(i,t):0,bob=walk?Math.abs(step)*2:sin(t*P*2)*.6,lean=swing*3-hit*3
let eq=G.people[i]?.gear||[];if(eq[1]){trim=colors[eq[1].set];coat=['#96ecd9','#ec7755','#8dc7ff','#90d4bb','#c5a3ed','#ffd389'][eq[1].set]}if(eq[0])fx=qcolor[eq[0].q]
aura42(i,x,y,k,false);c.save();c.translate(x,y);c.scale(d==3?-k:k,k);c.fillStyle='#21163865';c.beginPath();c.ellipse(0,0,8,2.4,0,0,7);c.fill()
hero40(i,side,back,fx,trim,coat,step,swing,cast,hit,false);if(cast){stroke(0,-5,12+cast*4,0,7,fx);for(let j=0;j<8;j++)box(14*cos(t*6+j*P/4),-5+5*sin(t*6+j*P/4)-cast*(j%3)*6,2,2,fx)}
for(let s of [-1,1]){let v=s*step;tile((side?v*4:s*3)-2,-5-(side?Math.max(0,v)*2:v*2),4,4,trim)}
c.translate(side?lean:0,-bob-cast*3+hit*2+(side?0:lean*(back?-1:1)*.45))
c.rotate((side?1:.55)*(swing*.20-hit*.26-cast*.08+step*.04))
if(i==5){for(let j=0;j<9;j++){tile(-6-j*.8,-5-j*1.23+step*1.5,4,4,j>5?cream:hair)}}
if(i==0||i==3||i==2||[2,4,6,9,11].includes(j)){tile(-9-step,-23,6,15,hair);box(-10-step,-14,2,7,hi)}
tile(-5,-13,10,9,coat);tile(-6,-7,12,3,coat);box(-6,-9,12,2,trim);box(-1,-9,2,2,gold);box(-3,-13,2,4,trim);box(-1,-11,3,2,cream)
if(i==1){box(-4,-13,8,4,skin);box(-4,-12,8,1,'#c47650')}
if(i==4)box(-4,-12,8,7,'#754130')
if(back)box(-4,-13,8,4,coat)
for(let r of [-1,1]){box(r*4,-8,1,4,trim);box(r*5,-5,1,1,gold);box(r*3,-7,1,2,cream)}
box(-2,-9,4,2,ink);box(-1,-9,2,1,gold);box(1,-8,1,3,gold)
if(i==0||i==2||i==3||i==5){for(let r=0;r<6;r++)box(-6-r,-10+r+sin(t*P*2+r*.5),2,2,r%2?coat:trim)}
if(i==1){box(-1,-12,1,3,'#bd7144');box(2,-13,2,1,gold)}
if(i==4){box(-3,-11,6,1,'#dfa774');box(-2,-10,1,3,gold)}
function arm(s){
c.save();c.translate(s*(side?2:5),-12);c.rotate(s*(cast*2.3+hit*1.3+(side?step*.65:.18*step)+(s==1?swing*(1.26+.18*((G.people[i]?school(G.people[i]):i)%4)):0)))
tile(-2,0,4,5,coat);box(-2,0,1,4,trim);box(1,0,1,3,cream);box(-2,3,4,2,trim);tile(-1,5,3,3,skin);box(-1,7,2,1,"#d88759");if(eq[4])box(-2,4,4,1,gold)
if(i==1){tile(-2,4,5,5,'#c16a29');box(-2,5,5,2,gold)}
c.restore()}
for(let j=0;j<4;j++){box(-5+j*3,-6,1,2,hi);box(-5+j*3,-4,2,1,trim)}box(-1,-10,2,2,fx)
for(let r=0;r<4;r++)box(-5+r*3,-6+(r%2),1,1,gold)
for(let side of [-1,1]){box(side*4,-10,1,4,trim);box(side*3,-8,1,1,cream);box(side*3,-5,1,1,gold)}
box(-1,-12,3,1,cream);box(0,-11,1,2,trim)
c.save();c.scale(.5,.5)
for(let s of [-1,1]){for(let n=0;n<6;n++){box(s*(7-n),-25+n,2,1,cream);box(s*(8-n),-24+n,1,1,trim);box(s*(3+n),-14+n%3,1,2,gold)}
box(s*6,-15,1,7,'#281a3e66');box(s*9,-10,1,2,cream)}
box(-2,-19,5,3,ink);box(-1,-19,3,2,gold);box(0,-18,1,1,fx);c.restore()
arm(-1);if(!working)arm(1)
if(a==2||a==3||walk){
let tail=walk?step:sin(t*P)
for(let r=0;r<2;r++){for(let k=0;k<9;k++){let v=sin(k*.5+6*t+r)*1.5
box(-4-k*(.6+tail*.64),-10+r*2+v+k*.5-tail*2,2,1.5,r?trim:coat)}}}
c.save();c.translate(side?1:0,-1);c.rotate(-hit*.28+swing*.12)
tile(-7,-24,14,10,hair);tile(-5,-26,10,2,hair);box(-5,-25,6,2,hi);box(-7,-22,2,2,hi)
if(!back){
let f=side?-2:-5;box(f,-21,side?9:10,7,skin);box(f+1,-14,side?6:8,1,skin);box(f,-21,side?9:10,1,'#ea925f')
for(let e of side?[4]:[-4,2]){box(e,-19,2,hit||cast?1:3,ink);box(e-1,-16,2,1,'#f48d76')}
box(f,-22,3,3,hair);box(f+3,-22,2,2,hair)
if(i==4){box(f,-16,10,3,hi);box(f+1,-13,7,2,hair);box(f+3,-11,3,2,hi);box(f,-20,8,1,hi)}
}else {box(-6,-20,12,5,hair);box(-4,-19,2,5,hi)}
if(i==0||i==4){tile(-4,-30,7,4,hair);box(-3,-30,3,2,hi);box(-5,-27,10,2,i?trim:'#55caed');if(!i){box(-11,-27,7,2,trim);box(-13,-26+step,4,2,fx)}}
if(i==1){for(let j=-6;j<7;j+=3)tile(j,-27-Math.abs(j%4),2,4,hair);box(-8,-24,16,3,'#ed4538');box(-13,-23+step,6,2,'#e5372d')}
if(i==2)for(let j of [-1,1]){tile(j*7-3,-27,6,6,hair);box(j*7-2,-25,4,4,'#ff77aa');box(j*7-1,-24,2,2,cream)}
if(i==3){tile(-5,-29,10,4,trim);box(-7,-26,14,2,gold);tile(-2,-28,4,4,cream);box(-1,-28,2,3,ink);box(-9,-25,2,8,gold)}
if(i==5)for(let j of [-1,1]){for(let l=0;l<6;l++){box(j*6-1-l*.5,-32+l,2+l,1,ink);if(l)box(j*6-l*.5,-32+l,l,1,l>3?'#ff91af':hi)}box(-8,-24,4,4,trim);box(-7,-23,2,2,gold)}
box(-6,-23,3,1,hi);box(-5,-22,2,1,hair);box(-7,-20,1,4,hi);if(!back){box(-7,-17,1,2,gold);box(-7,-15,1,1,fx)}
if(i>=6){let hat=G.people[i].bio?.hat||0;box(-6,-23,12,1,trim);for(let q=0;q<hat;q++)box(-5+q*2,-26-q%2,1,3,gold);box(-6,-20,1,4,fx)}
if(eq[3]){tile(-5,-27,10,2,gold);for(let x of [-4,0,4])tile(x-1,-29,2,3,qcolor[eq[3].q])}
if(eq[7])box(0,-12,2,2,qcolor[eq[7].q])
c.save();c.scale(.5,.5)
for(let u=0;u<6;u++){box(-11+u*4,-47+u%3,2,1,'#fff5e548');box(-10+u*4,-46+u%3,1,2,hi)}
if(!back){
let blink=(clock+i*.213)%3.6<.135
for(let e of side?[8]:[-8,4]){if(!cast&&!hit){box(e,-38,4,6,ink);box(e,-35,3,2,hi);box(e,-38,2,2,cream);if(blink){box(e,-38,4,6,skin);box(e,-35,4,1,ink)}}box(e-2,-32,4,1,'#e88570');box(e-1,-40,5,1,ink)}
box(side?10:-1,-30,2,1,'#be6353')
for(let z=0;z<3;z++){box(-13+z,-38+z*2,1,4,hi);box(-13+z,-37+z*2,1,1,cream)}
box(-13,-33,2,4,gold);box(-13,-28,2,3,fx)}
if(eq[3]){box(-8,-54,16,1,cream);box(-1,-57,2,4,cream)}
c.restore()
if(i>=6)headgear(j,hair,hi,trim,fx,step,back,side)
for(let j=0;j<4;j++){box(-6+j*2,-24+(j%2),1,1,hi);box(-6+j*3,-23,1,1,'#fff5d54f')}
if(!back){for(let e of side?[4]:[-4,2]){if(!hit&&!cast)box(e,-19,1,1,cream);box(e-1,-20,3,1,hair)}
box(side?5:0,-15,1,1,'#bd6d58')}
if(i==0||i==3||i==5){box(-8,-20,1,5,gold);box(-8,-16,1,2,fx)}
hero40(i,side,back,fx,trim,coat,step,swing,cast,hit,true);if(i==2||i==5){box(6,-24,2,2,gold);box(6,-22,1,5,cream)}
c.restore()
if(i!=1&&!working){
c.save();c.translate(6+swing*5,-5-cast*11-swing*7);c.rotate((a==2?.52-1.76*sin(P*t)+2.84*sin(P*t)*ease((t-.25)/.27):.52)+step*.12-cast*.65);
if(eq[0]){let tint=colors[eq[0].set];tile(-1,-19,3,20,tint);box(0,-19,1,15,cream);tile(-4,-3,9,2,gold);box(-1,-3,2,2,fx);box(0,-21,1,2,tint)}else if(i>=6)weapon(j,fx)
if(!eq[0]){
if(!i){tile(-1,-14,2,15,'#aeedff');box(0,-14,1,12,cream);tile(-3,-2,6,1,gold)}
if(i==2){tile(-1,-9,2,11,'#954835');tile(-2,-12,5,5,trim);box(-1,-11,3,3,fx)}
if(i==3){tile(-2,-8,5,9,'#ffdf54');box(0,-7,1,6,'#e63928');box(-1,-5,3,1,'#c22a25')}
if(i==4){tile(-1,-10,2,12,'#a46640');tile(-5,-14,10,6,'#67627b');box(-4,-14,8,2,'#cbcde0')}
if(i==5){tile(-1,-11,2,14,'#59b78a');for(let j=0;j<3;j++)box(-1,-10+j*4,2,1,gold)}
}c.restore()}
if(hit){c.globalAlpha=hit;for(let j=0;j<5;j++)box(cos(j*5)*14*hit,-13+sin(j*5)*15*hit,3,3,'#ff6455');box(-8,-13,16,2,cream)}
c.restore()
if(a==2||a==3){c.save();c.translate(x,y-13*k);c.scale(k,k);c.rotate([P/2,0,-P/2,P][d]);c.globalAlpha=sin(P*t)
if(a==2){stroke(0,0,13+8*t,-1.4+t,1.1+t*.5,fx,3);stroke(0,0,15+8*t,-1.2+t,.9+t*.5,cream,1)}
else {
if(i>=6){for(let r=0;r<3+(j%4);r++){let ang=t*6.28+r*6.28/(3+j%4);let dx=13+t*14+cos(ang)*10,dy=sin(ang)*12
if([2,5,7,9].includes(j))box(dx,dy,10,2,fx);else if([0,6,8].includes(j)){box(dx-2,dy,6,2,fx);box(dx,dy-2,2,6,cream)}else stroke(dx,dy,3+j%4,ang,ang+4,fx,2)}}
if(i==0)for(let j=-1;j<=1;j++){box(8+18*t,j*7,12,2,fx);box(20+18*t,j*7,2,1,cream)}
if(i==1){stroke(0,0,17,0,7,gold,3);stroke(0,0,22,0,7,gold)}
if(i==2)for(let j=0;j<4;j++){box(8+j*5,-12+j%2*22,7,2,fx);box(10+j*5,-14+j%2*22,2,6,fx)}
if(i==3)for(let j=-1;j<=1;j++){tile(10+15*t,j*11-3,5,8,gold);box(12+15*t,j*11-2,1,6,'red')}
if(i==4)for(let j=-1;j<=1;j++)stroke(0,0,15+j*5+t*12,-.7,.7,fx,2)
if(i==5){orb(17,0,7,cream);tile(18,-7,5,3,fx);tile(18,4,5,3,fx);box(20,-3,2,2,ink);box(20,2,2,2,ink)}
for(let j=0;j<3;j++){let u=10+t*19,v=sin(t*6+j*2)*9;orb(u,v,3,fx);orb(u,v,1.4,cream)}stroke(14,0,12*t,0,7,fx,2)}
c.restore()}
}

let G,fast=1,paused=false,modal='',particles=[],clock=0,focusId=0,act=1,dir=0,flashTimer
const names=i=>G?.people?.[i]?.rounds?G.people[i].bio.name:roles[i][0],limit=h=>needQi(h),hpmax=h=>vitality13(h),rawLife13=h=>135+14*h.lv+2*Object.keys(G.medals||{}).length+(h.blood==1?25:0)+Math.floor((h.bio?.bone||0)/4)+(has(h,8)?35:0)+(has(h,11)?30:0)+gear(h,1)+bonus(h,1)+(h.imm||0)*10+(h.tonic||0)*12+h.lv*17+(h.feat==1?30:0)+(h.sub||0)*6+(h.i==1?36:0)+G.lv[0]*6,alive=()=>F.team.map(i=>G.people[i]).filter(h=>h.hp>0)
function fresh(){particles=[];paused=false;edit=false;
G={v13:true,time:0,cash:0,herb:15,lv:[1,1,1,1,1,1],qi:[2,2,2],log:[],wins:0,kills:0,team:[],mob:[],phase:'待命',wait:0,auto:true,sales:0,queue:[],people:[],bonus:0}
G.open=0;G.version7=true;G.cautious45=true;foundation();for(let t of G.towns)t.lots=Array(64).fill(null);syncTown();initLoot();resetFronts();initialize();populate();for(let i=0;i<6;i++){let h={i,x:[90,150,222,50,200,280][i],y:i<3?290:210,hp:96,lv:0,xp:0,mode:'闲逛',path:[],timer:.3+i*.35,dir:0,action:0,anim:0,duration:1,job:0,round:0};G.people.push(h);h.hp=hpmax(h);person(h);h.hp=hpmax(h);lifeStart(h)}
populate();awakenWorld();startStory();initRoam();syncTown();init14();if(typeof initOnboarding45==='function')initOnboarding45();if(typeof chronicleEnsure45==='function')chronicleEnsure45();initAscentNotice46();initNotices47(true);left=-180;cam=-430;zoom=.5;log('山门初开 · 出征可引双王合阵');sendAll()
}
const slot41=typeof location==='object'?({'#branch1':1,'#branch2':2}[location.hash]||0):0;
const keyOf41=n=>n?'yun_changsheng41_'+n:'yun_deep19',key=keyOf41(slot41)
// 保存主键保持兼容；每次写入前核对读取过的主档，避免旧标签覆盖新进度。
let saveTimer14=0,saveWarn14=false,saveBoot14=true,saveConflict14=false,saveBaseline14=null,saveLast14=0,backupLast14=0,skipRecoveryBackup14=false;
function checkSaveConflict14(){
 if(saveBoot14||saveConflict14)return saveConflict14;
 try{if(localStorage.getItem(key)!==saveBaseline14){saveConflict14=true;paused=true;note('另一页面已更新此存档，本页暂停且停止写入；请导出本页或重新加载')}}catch{}
 return saveConflict14
}
function backupSave14(raw,force=false){
 if(!raw)return;
 if(!force&&Date.now()-backupLast14<60000)return;
 if(!validSave14(parseSave14(raw)))return;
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
function note(s){if(patrolContext23!==null||worldStep49)return;clearTimeout(flashTimer);$('note').textContent=s;$('note').hidden=false;flashTimer=setTimeout(()=>$('note').hidden=true,1800)}
function effect(h,s,f=cream){if(G.y42?.p2&&/^[+0-9−-]/.test(s))return;if(particles.length>(G.lowPower22?36:112))particles.shift();if(patrolContext23!==null)return;particles.push({x:h.x,y:h.y-33,s,f,age:0})}
function animate(h,a,duration){h.action=a;h.anim=duration;h.duration=duration}
function route(h,mode,path){Hall49.recordRoute(h,mode);h.mode=mode;h.path=path;h.timer=0;h.anim=0;h.action=0}
function road(h,x,y){return [[x,y]]}
function gather(h){let x=30+(Math.floor(h.i/3)%6)*60,y=[130,210,290][h.i%3];route(h,'归位',road(h,x,y))}
function ready(h){if(waitBind14(h))return;if((h.world||0)!==plane()||cap11(h)<wildBounds20()[0])return lifeStart(h);if(h.fallen||h.deep19||puppetBusy14(h)||veinGuardBusy14(h))return;if(autoTrial41(h)&&trialReady(h)&&h.line==null)return rollTrial(h);h.since=G.time;h.mode='候队';if(!G.queue.includes(h.i))G.queue.push(h.i);h.timer=3;h.dir=0}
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
F.allyUntil49=0;F.fight42=G.time;F.protect42=0;F.sponsored42=false;F.frost41=false;F.awake41=false;delete F.recap41;F.help=null;F.aidCD=0;F.redirect31=0;F.enemyRank=F.pack?.rank??F.enemyRank??0;F.tier=Number(F.enemyRank>Math.max(...F.team.map(i=>step11(G.people[i]))));F.enemyLv=Math.floor(F.enemyRank/3);let type=F.type,boss=type==2;F.petCD=1.2;F.ultTimer=2.8;F.warn=0;F.charge=0;F.phase='交战';F.stun=0;F.break=0;F.shield=0;F.toolGuard15=0;F.toolExpose15=0;F.toolDrain15=0;F.toolDrainUntil15=0
F.mob=Array.from({length:boss?1:3},(_,i)=>{let base=beast15(F.enemyRank,type),hp=Math.round(base.hp*threat()*(1+.15*F.tier)),attack15=Math.round(base.atk*enemyForce()*(1+.1*F.tier));return {type,attack15,x:boss?225:214+i%2*32,y:boss?448:400+44*i,hp,max:hp,cd:1.2+i*.57,hurt:0,attack:0,turn:i}})
F.team.forEach((id,j)=>{let h=G.people[id];h.mode='讨妖';h.ghost13=h.saved12=h.scribed=false;h.proc12=0;h.mandate21=0;h.cd=.32+j*.35;h.dir=1})
situate();deployFormation20(F);Ops42.aid(F);log(squad()+'遭遇'+opponent())
}
function endFight(win){
 if(patrolContext23===null&&F.remoteWorld23===plane()){
  reportPatrol37(plane(),F.team,win);delete F.remoteWorld23;
 }
 Ops42.ended(F,win);after41(F,win);rankPatrolOutcome25(F,win);if(win)loot17();
if(win){for(let id of F.team){let h=G.people[id];if(h.hp>0&&strikeOK(h)){civil12(h,6);if(F.type===2){civil12(h,7);if(h.lv===F.enemyLv&&special13(h,"蚀月归泉诀"))gain(h,20)}}if(!h.battles||F.type==2&&id===G.star)chapter(h,(F.team.length===1?'独自':'携手'+F.team.filter(u=>u!=id).map(names).join('、'))+'击退'+opponent())}if(F.tier>=1&&!G.challengeWon){G.challengeWon=true;wonder(G.people[F.team[0]],"天骄越境",4,0,"以弱胜强",squad()+" 完成挑战")}G.goods[G.zone]+=(1+F.tier)*(F.type==2?2:1);if(spoils16(F)){settle();reward()}else if(F.kind===1){settle()}G.wins++;let herbs=rankFieldMats27(F).herb;G.herb+=herbs;log('讨妖成功！灵草 +'+herbs);}
else{lose();log(squad()+'撤退，回村休整')}
F.finished=G.time;F.phase='回程';F.mob=[];F.team.forEach(id=>{let h=G.people[id];let down=h.hp<=0;if(down)harm13(h,15);h.lastLine=F.id;h.line=null;h.battles=(h.battles||0)+1;h.lastPatrol22=G.time;h.hp=Math.max(1,h.hp);h.buff=0;if(!down&&!F.escaped&&strikeOK(h))gain(h,win?14*(1+F.tier):5);if(down){h.hp=1;h.restUntil=G.time+6*Math.min(3,1+Math.floor(h.lv/4));h.path=[];h.pending=null;h.mode='养伤';G.queue=G.queue.filter(i=>i!==id);return}h.delay=h.slot*.52;route(h,'返村',[[180,367],[180,346],[180,290]])});F.team=[];F.wait=3
}
function fight(dt){let tally49=stat41(F);if(F.stun>0)tally49.control49=(tally49.control49||0)+Math.min(F.stun,dt);
let mob=F.mob.filter(m=>m.hp>0),party=alive()
if(mob.length&&party.length&&!groupOK(F)){log(squad()+" · 境界压制，主动撤离");F.escaped=true;endFight(false);F.escaped=false;return}
if(!party.length||!mob.length){endFight(!mob.length);return}
for(let h of party)if(h.pending&&(h.pending.timer-=dt)<=0){
let {id,dmg}=h.pending;h.pending=null
let m=F.mob[id];if(!m||!m.hp)m=F.mob.find(u=>u.hp)
if(m&&strikeOK(h)){if(patrolContext23===null){hitMark42(h,m);cue42(true)}let hit=Math.min(m.hp,Math.round(dmg*(m.link?.78:1)*(has41(h,1)&&m.type===2?1.09:1)));m.hp-=hit;let score=stat41(F);score.hero+=hit;if(hit>(score.max||0)){score.max=hit;score.name=names(h.i)}m.hurt=.32;effect(m,'−'+pretty13(hit),gold);if(!m.hp)G.kills++;else assist40(h,m)}
}
if(!F.mob.some(m=>m.hp)){endFight(true);return}
if(F.stun>0)stat41(F).stun+=Math.min(dt,F.stun);F.stun-=dt;F.shield-=dt;F.break-=dt;if(F.shield<=0)F.toolGuard15=0;if(F.break<=0)F.toolExpose15=0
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
dmg=bless(h,dmg,skill,party);if(skill)dmg=signatureSkill(h,m,party,dmg);dmg=cast13(h,skill,dmg);dmg=war12(h,m,dmg,skill,party);dmg=mandate(h,m,dmg,skill,party);dmg=Math.round(outgoing13(h,dmg,F)*Ops42.attack(F,h)*action15.power*(h.lv===F.enemyLv?1+(F.toolExpose15||0):1)*(m.type===2?formationBoss20(F):1)*pillAttack21(h,F));h.targetId=F.mob.indexOf(m);h.pending={id:h.targetId,dmg,timer:skill?.66:.385}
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
let worldStep49=0;function tick(dt){worldStep49++;try{worldTick49(dt)}finally{worldStep49--}}
function worldTick49(dt){
let old=G.time;economy(dt);G.time+=dt;realmLifeTick34();daily();worldTick(dt);roam(dt);walk16(dt)
if(Math.floor(old/14)!=Math.floor(G.time/14))G.herb+=G.lv[5]+G.qi[1];if(Math.floor(old)!=Math.floor(G.time)){reconcileGuards14();processBinds13();autoMineTick14();scanAscentNotice46();if(G.y42?.live49)scanNotices47()}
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
if(F.phase=="交战"){F.charge=Math.min(100,F.charge+dt*15);tickFormation20(F);bossTick(dt);fight(dt)}
if(F.phase=='回程'&&F.wait<=0)F.phase='待命'
}aidTick(dt);converge(dt);circle(dt);legacyDuel15(dt);ageTick(dt);autoCare(dt);tickRemotePatrol23(dt);sendAll();particles=particles.filter(p=>(p.age+=dt)<1.05)
}

function label(s,x,y,size=10,f=cream,bg='#112824d9'){cachedMapLabel43(s,x,y,size,f,bg)}
function labelRaw43(s,x,y,size=10,f=cream,bg='#112824d9'){
c.save();c.font='bold '+size+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
let w=c.measureText(s).width+11
if(bg){c.fillStyle=bg;c.strokeStyle='#ffe6a777';c.lineWidth=.65;c.beginPath();c.roundRect(x-w/2,y-size*.8,w,size*1.6,4);c.fill();c.stroke()}else{c.strokeStyle='#182922';c.lineWidth=2.5;c.strokeText(s,x,y)}
c.fillStyle=f;c.fillText(s,x,y+.5);c.restore()}
function bar(x,y,v,f,w=24){box(x-w/2-1,y-1,w+2,4,ink);box(x-w/2,y,Math.ceil(w*Math.max(0,v)),2,f)}
function beast(m){
if(m.type===2&&kings39.naturalWidth){
 let i=m.king39??bossId39(F);
 king39(i,m.x,m.y,m.rift?.76:1,clock,m.attack>0?1-m.attack/.48:-1,m.hurt||0);
 if(!m.rift){bar(m.x,m.y-61,m.hp/m.max,'#ff7350',48);if(F.stun>0)label('定',m.x,m.y-17,10,gold)}
 return
}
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
let q=move42(h.i,t),dx=m.x-x-(m.x<x?-23:23),dy=m.y-y,ranged=[8,9,10,12,15,17,3,5].includes(h.model!=null?h.model+6:h.i)
if(ranged){let w=ease((t-.16)/.31);if(t<.52){for(let k=0;k<6;k++)orb(x+(dx+18)*w-k*3,y-16+dy*w-12*sin(P*w),3-k*.38,k?f:cream)}dx=12;dy=0}
if(t>.19&&t<.46&&!ranged)for(let k=2;k>0;k--){c.save();c.globalAlpha=.14;let z=move42(h.i,t-k*.05);doll(h.i,x+dx*z,y+dy*z-6*sin(z*P),1,a,t,1.25);c.restore()}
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
if(h.mount!=null&&a===1&&h.lv>=1){
 fly39(h,x,y,clock);if(h.mount===-3)return;
 y+=(h.mount<0?-8:-18)+2*(h.mount<0?sin(clock*5+h.i):.65*sin(clock*8)+.45*Math.abs(cos(clock*4)));a=0
}else if(a===1||combat)feathers(h,x,y,combat?1.32:1.12,G.time);
if(combat&&h.mount==-1&&a==2){c.save();c.globalAlpha=sin(P*t);for(let j=-1;j<=1;j++){c.save();c.translate(x+24*t,y-18+j*12);c.rotate(j*.2);box(-11,-1,22,2,'#71edff');box(-6,-3,1,6,gold);box(9,-1,4,1,cream);c.restore()}c.restore()}
if(combat&&a==3){c.save();c.translate(x,y-18);c.globalAlpha=sin(t*P);for(let j=0;j<6;j++){c.rotate(P/3);stroke(0,0,24,t*6,t*6+.65,f,1.6);orb(cos(t*6)*24,sin(t*6)*24,2,cream)}c.restore()}
doll(h.i,x,y,h.dir,a,t,combat?1.32:1.12);Watch49.id(h,x,y,a,combat?1.32:1.12);aura42(h.i,x,y,combat?1.32:1.12,true)
if(combat){bar(x,y-36,h.mp/maxi15(h),'#63cfff');bar(x,y-32,h.sp/mind15(h),'#bf94ff');bar(x,y-40,h.hp/hpmax(h),'#75f298');if(F.shield>0||F.ward>G.time)stroke(x,y-14,21,0,7,'#ffe36c',1.5)}
else if(!h.path.length&&(zoom>.65||injured(h)))label(h.mode=='等候'?'集结':h.mode,x,y-42,9,'#fff5d6','#183732da')
}
function motion(t){return t<.19?-.09*ease(t/.19):t<.45?-.09+1.09*ease((t-.19)/.26):t<.55?1:1-ease((t-.55)/.45)}
function fieldDraw(){if(F.phase!='交战')return;if(far42()&&F.type!==2){badge(F);return}formationArt20(F);
for(let m of F.mob){if(!m.hp)continue
if(F.kind==2||F.kind==4&&F.type==1){let j=[1,3,4][m.turn%3];j=m.look??(m.look=j);c.save();c.filter='hue-rotate(315deg)';doll(j,m.x,m.y,3,m.hurt>0?4:m.attack>0?2:0,m.hurt>0?1-m.hurt/.32:m.attack>0?1-m.attack/.48:G.time%1,1.24);c.restore();if(m.rift)return;bar(m.x,m.y-40,m.hp/m.max,'#ff8465')}
else beast(m)
if(m.attack>0&&m.type===2&&G.people[m.target]){let h=G.people[m.target];burst39(bossId39(F),m.x,m.y-29,h.x,h.y-12,1-m.attack/.48)}else if(m.attack>0){let h=G.people[m.target];for(let j=0;j<7;j++){let u=Math.min(1,m.attack/.48+j*.045);orb(h.x+(m.x-h.x)*u,h.y-14+(m.y-h.y)*u-14*sin(P*u),3.7-j*.43,j?'#f85c38':'#ffe481')}}
if(m.hurt>0){let t=1-m.hurt/.32;for(let j=0;j<7;j++){let a=j*2.4;box(m.x+cos(a)*21*t,m.y-15+sin(a)*19*t,2,2,'#fff8b1')}}
if(G.time-F.bolt<.34){c.beginPath();c.moveTo(m.x-10,m.y-84);c.lineTo(m.x+7,m.y-50);c.lineTo(m.x-9,m.y-49);c.lineTo(m.x,m.y-12);c.strokeStyle='#82fcff';c.lineWidth=6;c.stroke();c.strokeStyle='white';c.lineWidth=2;c.stroke()}}
bossArt();badge(F)}
// Shared V50 projection. The canvas foreground stays in the exact same coordinate
// system as point(), mapTap() and camera42(). This adapter never serializes data.
function panorama51(){
 if(!window.Pavilion51)return false;
 const p=plane(), area=G.area14||0;
 const practice=!!(window.Jade52&&window.Jade52.active());
 const ok=window.Pavilion51.layout({blocked:!!(edit||spar15&&spar15.rift17),p:p,zone:(G.zone+p+(p?0:area))%3,region:G.zone,
   levels:G.peaks17||[1,1,1],peaks:peaks17,top:mapTop,z:zoom,left:left,cam:cam,
   sky:skies39,field:fieldImage,clock:clock,groups:practice?[]:(G.herds||[]),mark:G.mark,
   fronts:practice?[]:G.fronts.slice(0,capacity()),people:G.people,hits:practice?[]:marks42,low:G.lowPower22,slow:slow42,
   quiet:!!(G.y42&&(G.y42.p0||G.y42.p1))});
 if(!ok)return false;
 if(window.Jade52&&window.Jade52.active())return true;
 c.save();
 for(let j=0;j<3;j++){
   const a=peaks17[j],x=180+(a[0]-180)*compact,y=340+(a[1]-340)*compact;
   if(!inView42(x,y,190))continue;
   const id=G.staff[j],master=id>=0&&G.people[id]?names(id):'空缺',k=1/zoom;
   let size=Math.max(10,10.8*k);
   let px=x,py=y-(j===1?109:91);
   let text=a[2]+' · '+master;
   // At overview size the top left year chip and right controls need gutters.
   if(zoom<.76&&j===2)px-=15;
   if(zoom<.76&&j===1)py+=3;
   labelRaw43(text,px,py,size,a[3],'#0d272ced');
   if(zoom>1.08)labelRaw43(['洗剑池 · 聚灵阵','丹房 · 药园','育兽苑 · 试炼场'][j]+'  '+(G.peaks17[j]||1)+'阶',x,y+67,10,a[3],'#0c2129de');
 }
 if(!p&&inView42(180,380,120))labelRaw43(provinces[area]+'  ·  '+sig14[area],180,377,Math.max(11,10/zoom),'#ffe5ac','#10292adb');
 c.restore();
 return true
}
function visit51(j){
 if(edit||spar15)return;
 if(j===-1)return home();
 followed42=null;follow=-1;
 let x,y;
 if(j===3){
   let fs=G.fronts.slice(0,capacity()).filter(f=>f.team.length&&f.phase==='交战');
   let f=fs.find(f=>f.type===2)||fs[0]||G.fronts.slice(0,capacity()).find(f=>f.team.length&&f.phase==='出村');
   if(f)return watch(f.id);
   const m=G.herds.find(v=>v.id===G.mark)||G.herds.find(v=>v.type===2)||G.herds[0];
   x=m?m.x:180;y=m?m.y:594;zoom=1.28;
   note('暂无交战队伍，已定位到野外')
 }else{
   let a=peaks17[j];x=180+(a[0]-180)*compact;y=340+(a[1]-340)*compact;zoom=1.39
 }
 left=x-165/zoom;cam=y-218/zoom;bound();draw()
}
function smallHerd51(p){
 // A real creature from the existing pack rather than a row of anonymous dots.
 const m=p.mob[0];if(!m)return;
 c.save();c.translate(m.x,m.y);c.scale(1.19,1.19);c.translate(-m.x,-m.y);
 idleBeast43(m,p);c.restore()
}
function disciple51(h){
 if(!window.Pavilion51||!window.Pavilion51.active||h.rolling||h.deep19||h.y>=340)return fighter(h);
 if(h.y<250&&h.y>15&&(h.lv<1||h.mount==null||!h.path.length)){
   c.save();c.translate(h.x,h.y+2);c.fillStyle='#caffeee0';
   c.beginPath();c.ellipse(0,0,22,5.5,0,0,Math.PI*2);c.fill();
   c.fillStyle='#fff6d3';c.beginPath();c.ellipse(-4,-1,14,4,0,0,Math.PI*2);c.fill();c.restore()
 }
 if(zoom>=.84||h.line!=null)return fighter(h);
 let k=Math.min(1.52,.84/zoom);
 c.save();c.translate(h.x,h.y);c.scale(k,k);c.translate(-h.x,-h.y);fighter(h);c.restore()
}
window.relay51={redraw:()=>draw(),visit:visit51};
if(window.Pavilion51)window.Pavilion51.install();
if(typeof MutationObserver!=='undefined'){
const pauseLabel51=()=>{const b=document.getElementById('pause'),p=b.textContent.indexOf('▶')>=0;b.dataset.play=p?'1':'0';b.setAttribute('aria-label',p?'继续':'暂停')};
pauseLabel51();
new MutationObserver(pauseLabel51).observe(document.getElementById('pause'),{childList:true,characterData:true,subtree:true});
}
// Bind a compact two-sided readout to the same front that the player is following.
// Keep every actor, hit test, warning and retreat button on the map.
function duelFront51(){
 if(follow<0||spar15||edit)return null;
 const f=G.fronts[follow];return f&&f.phase==='交战'&&f.team.length?f:null
}
function readout51(){
 const el=$('duel51'),f=duelFront51(),m=f&&f.mob.find(v=>v.hp>0),on=!!m;
 if(el.hidden===on){el.hidden=!on;$('map').classList.toggle('tracking51',on)}
 if(!on)return;
 const hs=f.team.map(i=>G.people[i]).filter(Boolean),live=hs.filter(h=>h.hp>0&&!h.fallen);
 const text=(id,v)=>{const b=$(id);if(b.textContent!==v)b.textContent=v};
 const fill=(id,x)=>{const b=$(id),w='scaleX('+Math.min(1,Math.max(0,x||0)).toFixed(3)+')';if(b.dataset.width51!==w){b.style.transform=w;b.dataset.width51=w}};
 const sum=(list,key)=>list.reduce((n,h)=>n+Math.max(0,Number(key(h))||0),0);
 const hp=sum(hs,h=>h.hp),mp=sum(hs,h=>h.mp),max=sum(hs,h=>hpmax(h)),mana=sum(hs,h=>maxi15(h));
 const enemies=f.mob.filter(v=>v.hp>0),current=sum(enemies,v=>v.hp),full=sum(f.mob,v=>v.max);
 let title='',before=F;
 try{F=f;title=opponent()}finally{F=before}
 text('party51',titles[f.id]+' · 追战');
 text('task51',f.warn>0?'妖王蓄力 '+Math.ceil(f.warn)+' 秒':f.castName&&G.time-f.castAt<1.1?f.castName:level11(f.enemyRank)+' · '+title);
 const warning=f.warn>0?'1':'0';if($('task51').dataset.warning!==warning)$('task51').dataset.warning=warning;
 text('heroes51',hs.length===1?names(hs[0].i):'出战 '+live.length+'/'+hs.length);
 text('ally51','气血 '+Math.round(100*hp/Math.max(max,1))+'%');
 text('foe51',title+(f.mob.length>1?' ×'+enemies.length:''));
 text('damage51',pretty13(current)+'');
 text('stat51','攻击 '+pretty13(m.attack15||beast15(f.enemyRank,m.type).atk)+' · '+Math.ceil(100*current/Math.max(full,1))+'%');
 fill('hp51',hp/max);fill('mp51',mp/mana);fill('hit51',current/full);
 let next=G.fronts.find(u=>u.id!==f.id&&u.phase==='交战'&&u.team.length);
 if($('next51').hidden===!!next)$('next51').hidden=!next;
 if(next&&$('next51').dataset.line!==String(next.id)){$('next51').dataset.line=String(next.id);$('next51').onclick=()=>watch(next.id)}
}
function aim51(f,m){
 let target=duelFront51();if(!target)return false;
 if(target!==f){label(titles[f.id],m.x,m.y-68,9,'#ecddaa','#1d2f31bf');return true}
 if(f.castName&&G.time-f.castAt<.74)label(f.castName,m.x,m.y-76,11,gold,'#452c25ce');
 return true
}
function others51(){
 if(!duelFront51())return draw16();
 c.save();c.globalAlpha=.62;try{draw16()}finally{c.restore()}
}

function draw(){if(window.Jade52&&window.Jade52.paint())return;camera42();let renderStart43=typeof performance!=='undefined'?performance.now():Date.now();bound();
$('hint').hidden=!edit&&cam>0

const px43=setCanvasScale43();c=ctx;c.imageSmoothingEnabled=false;c.setTransform(px43,0,0,px43,0,0);c.clearRect(0,0,360,540);c.save();c.scale(zoom,zoom);c.translate(-left,-cam);if(!panorama51()){box(-180,340,720,1550,"#153731")
groundLayer43(px43);}
if(spar15?.rift17){F=G.fronts[0];scene15();c.restore();return}
readout51();wildArt();if(!plane()&&!spar15)others51();for(let f of G.fronts.slice(0,capacity())){F=f;fieldDraw()}
F=G.fronts[0]
for(let h of G.people.slice().sort((a,b)=>a.y-b.y))if(!h.fallen&&patrolWorld23(h)===plane()&&!remotePatrolBusy23(h)){F=G.fronts[h.line??0];if(spar15?.pair.some(v=>v.i===h.i)||h.y>=340&&!inView42(h.x,h.y,120))continue;if(far42()&&h.line!=null&&F.phase==="交战"&&G.star!==h.i)continue;echo(h);c.save();if(h.y<340)shrink();disciple51(h);c.restore()}
F=G.fronts[0];hits42();paintBursts39();aidRoute42();aidArt();liveHud();feed();if(spar15)scene15();else localDuel15()
for(let p of particles){if(far42()&&!/劫|阵|破招|援|陨落/.test(p.s))continue;c.save();if(p.y<315)shrink();label(p.s,p.x,p.y-p.age*21,11,p.f,null);c.restore()}
c.restore()
if(clock-lastMapUI43>=.15||lastMapUI43<0){lastMapUI43=clock;let money43=window.Jade52?window.Jade52.purse():'<b>初品 '+(G.stoneWallet14?.[0]||0)+'</b>　灵草 '+G.herb;if($('money').innerHTML!==money43)$('money').innerHTML=money43;hud();strip();}
noteRenderCost43((typeof performance!=='undefined'?performance.now():Date.now())-renderStart43)
}

const lands=['青竹渡','赤炉岭','雪照关'],mobs=[enemyNames,['火纹蜥','熔甲妖','焚天龙君'],['冰原狼','雪魄灵','玄霜麟王']],grades=['初立','山门','名门','大宗','仙宗','圣地'],namesB=['客栈','问道堂','丹阁','百炼坊','灵台','药圃','藏经塔','大殿'],gridX=n=>-114+84*(n%8),gridY=n=>[130,210,290,50,-30,-110,-190,-270][n>>3],town=()=>G.towns[G.zone],localWins=()=>town().wins,wild=()=>plane()?mobs[G.zone]:[sig14[G.area14||0],...mobs[G.zone].slice(1)],units=()=>town().lots,navHTML=$('nav').innerHTML
const backdrop=new Image
backdrop.src='./asset-10.webp'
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
function patrolSizeUI36(p=plane()){let n=patrolLimit36(p);return para('自动巡猎最多 '+n+' 人，固定与精英名单均按顺序取前 '+n+' 人。')+group([1,2,3].map(i=>btn(i===1?'单人':i===2?'双人优先':'三人优先','patrolSize36('+p+','+i+')',n===i)).join(''))}
function patrolSize36(p,n){if(![0,1,2].includes(p)||p>G.open||![1,2,3].includes(n))return;G.patrolLimit36??={};G.patrolLimit36[p]=n;save(true);p===plane()?formationMenu():squadPlanMenu34('patrol',p)}
function patrolFixed36(p){return [...new Set(G.focus)].map(i=>G.people[i]).filter(h=>h&&!h.fallen&&(h.world||0)===p&&h.life.policy!==1&&!h.life.locked&&remaining(h)>0).slice(0,patrolLimit36(p))}
function patrolWait36(pool,n){
 let potential=G.people.filter(h=>!h.fallen&&(h.world||0)===plane()&&h.life?.policy!==1&&!h.life?.locked&&!h.bindPending13&&!realmWorkBusy34(h)&&!h.deep19&&!h.rolling&&!injured(h)&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&h.line==null&&h.hp>=hpmax(h)*.65&&cap11(h)>=wildBounds20()[0]).length;
 // If there are genuinely fewer available than the preferred size, depart
 // immediately. When other disciples are en route/working, briefly wait to
 // form a safer team instead of eagerly dispatching every first arrival alone.
 return pool.length>=Math.min(n,Math.max(1,potential))||pool.some(h=>G.time-(h.since??G.time)>=(n>=3?8:4))
}
function pickTeam(){
 G.queue=[...new Set(G.queue)].filter(i=>{let h=G.people[i];return h&&patrolEligible23(h,plane(),true)&&h.mode==='候队'});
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
// V50: 固定待办入口。通知仅通过有持久身份的单次提示，不再替换入口文字。
let goal49=saveWarn14?'存档未落盘 · 导出':'宗门待办 · 点击查看 ›';if($('goal').textContent!==goal49)$('goal').textContent=goal49;
if(G.y42?.live49&&$('note').hidden)currentNotice47();
}
function thunder(){if(F.phase!='交战')return;if(!groupOK(F))return note('境界压制，无法引雷');if(F.charge<100)return note('灵力正在积蓄');F.charge=0;if(F.warn>0){F.warn=0;F.ultTimer=6;G.scroll+=3;log("天雷破招，典籍 +3");note("破招成功 · 典籍 +3")};F.stun=1.6;F.bolt=G.time
for(let m of F.mob)if(m.hp>0&&groupOK(F)){m.hp=Math.max(0,m.hp-squadHit13(F,(65+G.grade*9)*(1+rankHeroPerk27(F.team.map(i=>G.people[i]).filter(h=>h.hp>0&&strikeOK(h,F)).sort((a,b)=>b.lv-a.lv)[0],0))));effect(m,'天雷',gold);if(!m.hp)G.kills++}}
function oldPoint(e){let r=scene.getBoundingClientRect();let x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*540/r.height+cam;return {x,y,n:x<12||x>=348||y< -104||y>=296?-1:Math.floor((x-12)/84)+(y< -24?16:y<56?12:4*Math.floor((y-56)/80))}}
function buildMode(){summits17()}
function finish(){left=0;zoom=1;cam=-75;edit=false;drag=null;chosen=-1;$('nav').innerHTML=navHTML;save();draw()}
function bossTick(dt){if(window.Jade52)window.Jade52.guard(F);
let b=F.mob[0];if(b?.type!==2||!b.hp)return;bossAwake41(F,b)
if(F.warn>0){F.warn-=dt;if(F.warn<=0){
for(let h of alive()){bossPower41(F,b,h);queue39(bossId39(F),b.x,b.y-27,h.x,h.y-12);let damage=[16,30,21][G.zone];damage=Math.max(2,damage-formationUlt20(F));if(F.shield>0)damage=Math.floor(damage*.5)
damage=enemyHit13(h,damage,F);if(h.lv<F.enemyLv)h.hp=0;else hit12(h,damage);animate(h,4,.38);effect(h,'−'+pretty13(damage),'#ff995a');if(G.zone==2)h.cd+=1}
F.ultTimer=F.awake41?4.8:6;log(bossName(F)+' 使出'+spells39[bossId39(F)])}}
else if((F.ultTimer-=dt)<=0){F.warn=3;F.charge=100}}
function bossArt(){
if(F.phase!='交战'||F.warn<=0)return
let m=F.mob[0];if(!m?.hp)return
for(let h of alive()){
c.save();c.translate(h.x,h.y);c.scale(1,.42);stroke(0,0,23,0,7,'#84291f',2);stroke(0,0,23,-P/2,P*2*F.warn/3-P/2,'#ffdc63',3);c.restore()}
label(spells39[bossId39(F)]+' '+F.warn.toFixed(1)+'秒',m.x,m.y-90,12,cream,'#8e2719f2')}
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
function panel(title,html){dismissNotice47();renderPanel14(title,html)}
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
function claim(i){if(!Number.isInteger(i)||G.claims.includes(i)||!tasks()[i]?.[1])return;let r=questReward27(i);G.claims.push(i);if(typeof chronicleQuest45==='function')chronicleQuest45(i);G.fame+=r.fame;G.scroll+=r.scroll;G.insight+=r.insight;G.herb+=r.herb;save(true);sect(3);note(questRewardText27(i))}
function loot(i){if(!Number.isInteger(i)||i<0||i>2||!G.choice.length)return;G.choice.shift();if((G.relic[i]||0)<relicLimit27[i]){G.relic[i]++;note('镇宗秘宝已生效 · '+relicText27(i,G.relic[i]))}else{let n=12+plane()*12;G.insight+=n;note('该秘宝已满，转化参悟 +'+n)}save(true);sect(3)}
const apprentices=['温小满','秦铮','林霜','方逐月','乔离','顾松风','徐白露','燕青','祝灵芝','容雀','姜策','墨兰'],ranks=['外门','内门','真传'],jobs=['抄经','商贸','采药'],posts=['掌门','长老','执事']
function sect(t=0){tab=t;let a=G.grade,b=occupiedNovices14(),m=a+1
let s=group(['宗务','弟子','秘典','宗门令'].map((x,j)=>btn(x+(j==3&&G.choice.length?' ◆':''),'sect('+j+')',j==t)).join(''))+para('声望 '+G.fame+'　典籍 '+G.scroll+'　灵石折合 '+G.cash+'　草 '+G.herb+'　'+stoneSummary14())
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
function rankHuntFloor35(q){return Math.max(realmFloor37(q.p),q.support)}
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
 para((missing?'待达成 · ':'✓ ')+'晋升费用：'+need+' 枚初品灵石（宗门现有 '+have+' 枚'+(missing?'，尚缺 '+missing+' 枚':'')+'）')+(missing?smartSplitCard45(need):'')+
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
$('goal').onclick=e=>{e.stopPropagation();if(edit)return;if(saveWarn14)return askStore42();return inbox42()}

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
portraitSheet.src='./asset-11.webp';const atlasCSS=document.createElement("style");atlasCSS.textContent=".youth{background-image:url("+portraitSheet.src+")}";document.head.appendChild(atlasCSS)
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
let drop=createItem(null,F.kind?Math.max(1,grade):grade);G.found++;Hall49.rare(-1,drop.q);let owner=take18(drop,boss);Hall49.drop(drop,owner);if(drop.q>=3)wonder(owner||G.people[F.team[0]],quality[drop.q]+' · '+drop.name,drop.q,drop.k,'讨妖得宝',squad()+' 击退 '+opponent(),drop);let mats=rankFieldMats27(F);G.ore+=mats.ore;G.core+=mats.core
if(boss&&F.team.length){let h=G.people[F.team[roll(F.team.length)]];h.charm15++;chapter(h,"得离火符一张")}loot11(boss);if(stars40(id)===5){G.seals40[home40(id)]++;log('满星足迹折为 1 灵印')}else G.tracks[id]++;G.lastCatch=id;G.lastItem=drop
log((owner?names(owner.i)+' 入袋 ':'宝库收录 ')+quality[drop.q]+'·'+drop.name+(stars40(id)===5?'，满星足迹折印':'，发现'+familiars[id]+'足迹'))
}
function itemText(e){return '<span style="color:'+qcolor[e.q]+'">'+quality[e.q]+'·'+e.name+'〔'+sets[e.set]+'〕'+'</span> <small>'+'器纹评分 '+gearScore(e)+(spiritLevel35(e)?' · 器灵 '+spiritLevel35(e)+'阶':'')+'</small>'}
function workshopHero(i,t){let h=G.people[i];return card('<div class=row>'+btn('‹','work('+t+','+((i+G.people.length-1)%G.people.length)+')')+avatar(faces[i],'mini')+'<div style="flex:1"><b>'+names(i)+' · '+stage(h)+'</b><br><small>气血 '+pretty13(h.hp)+'/'+pretty13(hpmax(h))+'　修为 '+h.xp+'/'+limit(h)+'</small></div>'+btn('换人','selectHero('+t+')')+btn('›','work('+t+','+((i+1)%G.people.length)+')')+'</div>')}
function selectHero(t){panel('选择修士','<div class=grid>'+G.people.filter(h=>!h.fallen).map(h=>btn(avatar(faces[h.i],'mini')+names(h.i)+(trialReady(h)?' ◆':''),'work('+t+','+h.i+')')).join('')+'</div>')}
function work(t=0,i=focusId){if(t==3)return menu40();if(t==0)return profile(i);
if(!G.people[i]||G.people[i].fallen)i=priority()[0]?.i??0;focusId=i;let h=G.people[i],list=['人物','炼丹','炼器','灵兽','渡劫']
let s=group(list.map((n,j)=>btn(n,'work('+j+','+i+')',t==j)).join(''))+para('初品灵石 '+G.stoneWallet14[0]+'　灵草 '+G.herb+'　玄铁 '+G.ore+'　妖核 '+G.core+'　（其余品阶：'+stoneSummary14()+'）')
if(t<2)s+=workshopHero(i,t)
if(t==1){ensurePills21();let goals=pillGoals21(),buff=pillStatus21(h);s+=group(btn('掌门令 · 自动炼丹','ordersMenu()'))+card('<b>丹药储备 · 实效与服用策略</b>'+para('每种丹药独立药力冷却；炼丹根据缺口补库，自动服丹按修为、重伤、法力、神识和同境战斗判断。丹峰每升一阶节省一株灵草，至少消耗两株。')+para('当前气血 '+pretty13(h.hp)+'/'+pretty13(hpmax(h))+' · 法力 '+Math.round(h.mp||0)+'/'+maxi15(h)+' · 神识 '+Math.round(h.sp||0)+'/'+mind15(h)+(buff?' · 药力：'+buff:'')))+pills.map((n,j)=>{let r=pillRecipes21[j],open=pillRecipeOpen21(j),why=pillReason21(h,j);return card('<div class=row><b>'+n+' × '+G.pills[j]+'</b><small>储备目标 '+goals[j]+' · 已用 '+(G.pillStats21[j]||0)+'</small></div>'+para(r.desc)+para(pillStockText22(j)+(j===2||j===3?' · 固定药效':' · 优先服高品质，药效+12% / +25%'))+para(pillJobText22(j))+para('配方：'+herbs(j)+'灵草 · '+r.core+'妖核'+(open?'':' · 需'+realm[r.lv]+'修士'))+group((open?btn('炼制','brew('+j+')'):'')+(j===2||j===3?btn(j===2?'引劫':'捕兽','work('+(j===2?4:3)+')'):why?'<small>'+why+'</small>':btn('为'+names(i)+'服用','take('+i+','+j+')',true))))}).join('')}
if(t==2){s+=workshopCard35()+group(btn('为'+names(i)+'炼器 · 换人','selectHero(2)'))+group(btn('掌门令 · 自动炼器','ordersMenu()'))+forgeMenu()+para('妖器胚 × '+(G.blank18||0)+' · 讨妖得宝时普通妖兽有 35% 额外掉落，妖王必掉。每炉消耗 1 胚、5 玄铁、2 妖核、30 灵石。熟练度提升极品率，连续十一炉未出极品则下炉保底。')+card('已锻造 '+G.crafted[1]+' 件 · 保底 '+G.dry[1]+'/12'+track(G.dry[1],12))+kinds.map((n,j)=>card('<div class=row><b>'+(titleItem(j,G.forgeSet,G.over.alt))+' · '+n+'</b>'+btn('开炉','forge('+j+')',true)+'</div>'+para(desc15[j]+' · 至少良品'))).join('')+(G.lastForge?card('上次炼成　'+itemText(G.lastForge)+perf15(h,G.lastForge)+group(btn('查看袋子','work(0)'))):'')}
if(t==4){s+=group(btn('渡劫策略','ordersMenu()'));let ready=G.people.filter(trialReady)
s+=para('金丹及以上失败可能陨落，详情查看概率。小境界自动晋升，后期圆满需渡劫。经空间节点偷渡成功可打通人界灵脉。')+para('护劫丹 × '+G.pills[2]+'（渡劫自动消耗，成功率+12个百分点）　可用聚气丹加速修炼。')
s+='<details><summary>失败养伤与陨落概率</summary>'+realm.slice(0,11).map((v,n)=>'<p class=row><b>'+v+'</b><span>'+illYears[n]+' 年</span><span>失败后陨落 '+riskDeath[n]+'%</span></p>').join('')+para('仅大境界渡劫失败才判定陨落，最后一名在世弟子免死。每年 6 秒。')+'</details>'+group(btn('前往炼丹','work(1)'))+G.people.filter(h=>!h.fallen).sort((a,b)=>trialReady(b)-trialReady(a)||b.xp/limit(b)-a.xp/limit(a)).map(u=>card('<div class=row>'+avatar(faces[u.i],'mini')+'<div style="flex:1"><b>'+names(u.i)+'</b> · '+stage(u)+track(u.xp,limit(u))+'<small>'+u.xp+' / '+limit(u)+'　'+(injured(u)?'休养 '+leftYears(u)+' 年':u.rolling?'雷劫中':'已渡 '+(u.passed||0)+' 劫')+'</small></div>'+btn(injured(u)?'疗伤':'详情','destiny('+u.i+')',trialReady(u))+'</div>')).join('')}
panel('洞府 · '+list[t],s);save()}
const herbs=j=>pillCost21(j),forgeChance=()=>G.craft>=3?100:Math.min(70,10+G.lv[3]*5)
function brew(j){if(!startPillJob22(j,false))return;work(1);note('丹炉已开，返回宗门推进1年完成')}
function take(i,j){if(!usePill21(i,j))return;work(1,i)}
function forge(k){if(!G.blank18)return note('先讨妖取得妖器胚');if(!smith(null,k,false))return note('材料不足');work(2);note('已锻造 '+quality[G.lastForge.q]+G.lastForge.name)}
function catchPet(j){return catch41(j)}
function beastlet(j,x,y,k,t){companion40(j,x,y,k,t)}
function migrateOld(){
let old
try{old=JSON.parse(localStorage.getItem('yungen_realms_2'))}catch{}
if(!old||old.people?.length!==6||!Array.isArray(old.novices)||old.novices.length>12)return
G=old;initLoot();for(let p of G.novices)addFighter(p);log('已接续三境仙门进度，弟子加入历练');save()}

let F,cam=-75,pan=null,fieldImage=new Image(),lastTabs='',follow=-1
fieldImage.onload=()=>{paint();draw()};fieldImage.src='./asset-12.webp'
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
let raidNoticeAt46=-Infinity;
function raidNow(kind){if(G.alarm)return;G.alarm={kind,left:40,engaged:false};G.season++;log((kind==2?'敌宗入侵':'妖兽攻村')+'！下一队自动迎敌');
 // At 16× a string of genuine raids can occur in a few real seconds. Log every raid;
 // coalesce the toast for 20 real seconds without changing the encounter or defense.
 let now=Date.now();if(now-raidNoticeAt46>=20000||now<raidNoticeAt46){raidNoticeAt46=now;note('护山令 · '+types[kind]+'来袭')}}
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
function watch(i){followed42=null;if(edit)finish();closePanel();follow=i;if(i<0)return home();let f=G.fronts[i],m=f.mob[0], [x,y]=m?.link?[f.cx,f.cy]:m?.type==2?[m.x,m.y]:nest(f);zoom=m?.link?1.15:1.28;left=x-180/zoom;cam=y-300/zoom;draw()}
function mapTap(x,y,n){if(flags42(x,y))return;if(!plane()&&y>=340&&tap16(x,y))return;if(y>=340){let f=G.fronts.find(f=>f.phase=='交战'&&f.mob.some(m=>m.hp&&Math.hypot(x-m.x,y-m.y+32)<42));if(f)return focusTeam(f.id);return chooseHerd(x,y)}
let h=G.people.find(h=>!h.fallen&&h.world===plane()&&!remotePatrolBusy23(h)&&h.y<=350&&Math.hypot(h.x-x,h.y-16-y)<19);if(h)return profile(h.i)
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
function diplomacy(){let w=G.over;panel('宗门外交',group(btn('六州 · 访宗结盟','provinces14()',true)+btn('三界宗门争霸','worldFactionPanel28()',true))+para('初品灵石 '+G.stoneWallet14[0]+' · 友好达到 60 可结盟。人界九域三大势力分别统辖六州各宗：三支盟宗可形成九域联盟，重大仇怨则引发敌对。盟友可在远征时为全队增伤 5。交战期间会遭遇反攻。')+[1,2,3].map(i=>card('<b>'+houses[i]+' · '+['交战','中立','盟友'][w.state[i]+1]+'</b>　友好 '+w.rep[i]+track(w.rep[i],100)+group(w.state[i]==-1?btn('议和 80 灵石','dipl('+i+',3)'):w.state[i]==1?btn('解盟','dipl('+i+',4)'):btn('赠礼 30灵石','dipl('+i+',0)')+btn('结盟','dipl('+i+',1)',w.rep[i]>=60)+btn('宣战','dipl('+i+',2)')))).join('')+btn('查看九域','conquest()'))}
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
if(!petStock41(j)||stars40(j)>=5)return note('击败对应区域妖兽，获得足迹')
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
if(hunt.hits==2){catch41(hunt.j,true)}else if(hunt.shots>=3){work(3);note('灵兽溜走了，足迹与药丸已保留')}}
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
panel('山门寻访',fortuneCard19()+roots42()+group(btn('普通寻访 · 10 灵石','ordinary19()')+btn('弟子名册','roster()'))+group(btn('自动纳天骄 · 每人50气运','autoRecruit14(10,3)',true)+btn('自动纳极品 · 每人200气运','autoRecruit14(10,4)'))+para('可用初品灵石 '+G.stoneWallet14[0]+'　占用名额 '+occupiedNovices14()+'/'+limitPeople()+'（含可轮回弟子）。新入门修士统一由人界外峰开始培养，按真实境界历练再飞升。')+adRecruitIntro42()+recruitPolicyCard45()+G.batch.map(({id,bio:b},i)=>card('<div class=row>'+avatar({id,hue:b.color},'mini')+'<div style="flex:1"><b>'+badge11(b)+b.name+' · '+rootLine(b)+'</b><br>'+spirits[id][0]+' / '+trades[b.trade]+'</div>'+btn('纳徒 45','hire('+i+')',true)+'</div>'+para('潜力 '+(b.bone+b.mind)+' · '+b.age+' 岁 · '+b.origin+' · '+ways[b.type]+'　根骨 '+b.bone+'　悟性 '+b.mind)+chips(b)+para(b.luck.map(v=>benefits[v]).join(' · ')))).join(''));save()}
function hire(j,silent=false,deferSave=false){if(!G.batch?.[j]||occupiedNovices14()>=limitPeople()||!pay(45,0))return;let {id,bio}=G.batch[j],p={id,bio,gift:id%3,teacher:id%6,job:id%3,xp:0,rank:0};G.novices.push(p);G.batch=null;addFighter(p);let h=G.people.at(-1);person(h,bio);birthGem(h);initBag15(h);auto14(h,true);syncHeroes();h.hp=hpmax(h);if(h.bio.grade>=3)wonder(h,h.bio.grade===4?'天骄入世':gradesR[h.bio.grade],h.bio.grade+1,9,'天才入门','天赋 '+traits[h.feat]);chapter(h,'拜入山门，开始研习'+trades[bio.trade]);if(!silent)profile(h.i);else if(!deferSave)save()}
function remember(h,s){h.life.notes.unshift(Math.floor(G.time)+'秒　'+s);h.life.notes.length=Math.min(8,h.life.notes.length);log(names(h.i)+' · '+s)}
function facilities(j){return true}
function missing(j){return needs[j].find(v=>!G.stock[v])}
function supply(j){if(!facilities(j))return -1;let m=missing(j);return m==null?j:supply(m)}
function patrolNeeds22(h){
 if(!G.auto||(h.world||0)!==plane()||h.life?.policy===1||h.life?.locked||!canTakeTask14(h)||h.hp<hpmax(h)*.65||cap11(h)<wildBounds20()[0]||G.travel!=null||G.next14!=null)return false;
 let potential=G.people.filter(u=>!u.fallen&&(u.world||0)===plane()&&u.life?.policy!==1&&!u.life?.locked&&!u.bindPending13&&!veinGuardBusy14(u)&&!puppetBusy14(u)&&u.line==null&&cap11(u)>=wildBounds20()[0]).length,limit=patrolLimit36();if(potential<1)return false;
 let q=rankPatrolLocal25();if(q&&rankPatrolHealthy25(h,q)&&G.time-(h.lastPatrol22??-999)>12){let count=G.queue.filter(i=>i!==h.i&&rankPatrolHealthy25(G.people[i],q)).length+G.people.filter(u=>u!==h&&u.mode==='归位'&&rankPatrolHealthy25(u,q)).length;if(count<limit)return true}
 let active=G.fronts.slice(0,capacity()).filter(f=>f.team.length).length,needed=Math.max(0,Math.min(limit,(capacity()-active)*limit));if(!needed)return false;
 if(defaultRole45(h)==='produce'&&!G.mark&&!G.huntPair&&!G.alarm&&!G.focus.includes(h.i)){
  let availableElite=G.people.filter(u=>u!==h&&!u.fallen&&defaultRole45(u)==='cultivate'&&canTakeTask14(u)&&(u.world||0)===plane()&&u.hp>=hpmax(u)*.65&&cap11(u)>=wildBounds20()[0]).length;
  if(availableElite>=needed)return false;
 }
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
if(!u.locked&&u.runs%3==2){let pending=orderItems().filter((j,k)=>G.stock[j]<quota(k));if(pending.length)want=pending[roll(pending.length)]}if(u.runs===1&&h.bio.trade<=2&&!u.locked)want=h.bio.trade;if(!u.locked&&G.rule&&u.runs%3===1)want=G.rule;if(!u.locked&&realmLifeState34().realms[plane()].focus===1)want=[0,8,10,19][u.runs%4];want=shiftWork42(h,want);let j=supply(want);if(j<0){j=trades.findIndex((_,i)=>facilities(i)&&missing(i)==null)}
if(j<0)return visit(h,0);h.task=j;route(h,'赴工',road(h,...door(j+8,h)))}
function startWork(h){if(patrolWorld23(h)===plane()&&rankPatrolDestination25()){h.mode='闲逛';h.timer=.75;return}let j=h.task;if(!facilities(j)||missing(j)!=null)return lifeStart(h)
needs[j].forEach(i=>G.stock[i]--);h.mode='做工';h.dir=1;h.timer=h.shift=5.6-(h.life.joy>=85?.5:0)-(temper(h)==0?1:0)-Math.min(1,h.life.xp[j]*.08);h.anim=0}
function output(h){let j=h.task,u=h.life,n=qty[j]+(peak17(h)==1?Math.ceil(G.peaks17[1]/2):0)+(h.blood==5?1:0)+Math.min(3,Math.floor(u.xp[j]/4))+(has(h,17)?1:0)+Math.min(3,Math.max(0,G.lv[j+8]-1))
if(has(h,({0:12,1:1,5:4,9:19,10:18,12:13,20:23})[j]))n*=2
civil12(h,0);if(special13(h,"万窍织念录"))G.insight++;if(roll(100)<sectBuff13(h,9))n*=2;n=rankCraftYield27(h,n);u.xp[j]++;u.runs++;u.energy-=18;u.joy=Math.max(0,u.joy-6);u.food-=22;G.stock[j]+=n;G.made[j]+=n
initLifeStone14();G.salesL+=7+Math.min(10,u.xp[j])+(has(h,20)?5:0)
if(has(h,5)&&!roll(6))G.over.shard++
let actions=[()=>G.herb+=3,()=>G.herb+=2,()=>G.ore+=2,()=>G.runes[roll(4)]++,()=>G.gate=Math.min(100,G.gate+5),()=>G.pills[3]++,()=>u.food=100,()=>u.joy=100,()=>G.ore+=3,()=>G.ore+=2,()=>G.core++,()=>G.core++,()=>G.insight+=3,()=>G.people.forEach(v=>{if(v.hp)patchHP13(v,15)}),()=>G.insight+=2,()=>G.quench+=2,()=>G.insight+=2,()=>G.quench+=2,()=>G.insight++,()=>G.scroll+=5,()=>G.tracks[plane()*10+G.zone]++,()=>G.scroll+=8];actions[j]();practiceCraft(h,j);seasonTrade41(j,h);Y42.prod(h,j)
if(j==10&&roll(100)<(has(h,18)?15:3)){G.jade++;log(names(h.i)+' 钓得灵髓')}
let s=trades[j]+' · '+goodsL[j]+' +'+n;remember(h,s);G.workLog.unshift(names(h.i)+'　'+s);G.workLog.length=Math.min(18,G.workLog.length);effect(h,'+'+n+goodsL[j],gold);h.mode='闲逛';if(!waitBind14(h))visit(h,0)}
function social(h){let a=G.people.filter(v=>sameWorld41(h,v)&&v!=h&&!v.fallen&&!injured(v)&&!v.rolling&&!puppetBusy14(v)&&!veinGuardBusy14(v)&&!v.deep19&&v.line==null&&v.y<330&&v.hp&&v.mode!='返村').sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))
let v=a[0];if(!v)return studyAt(h);h.friend=v.i;h.friendGen41=v.rounds||0;route(h,'访友',road(h,v.x+(v.x>180?-17:17),Math.round((v.y-50)/80)*80+50))}
function greet(h){let v=G.people[h.friend];if(!sameWorld41(h,v)||(h.friendGen41??0)!==(v.rounds||0)||v.fallen||injured(v)||v.rolling||puppetBusy14(v)||v.deep19||veinGuardBusy14(v)||v.line!=null||Math.hypot(v.x-h.x,v.y-h.y)>65)return studyAt(h)
h.mode='交谈';h.timer=2.5;h.dir=h.x<v.x?1:3
for(let [a,b] of [[h,v],[v,h]]){civil12(a,2);let u=a.life;u.friends[b.i]=Math.min(100,(u.friends[b.i]||0)+(temper(a)==3?8:4)*(has(a,7)?2:1));u.joy=Math.min(100,u.joy+10)}
effect(v,'♥','#ff9cb4');remember(h,'与'+names(v.i)+'谈论'+['剑法','灵田收成','山外见闻','修行心得'][roll(4)])}
function studyAt(h){visit(h,(h.round+h.i)%2?4:1)}
function leisure(h){let u=h.life;u.food=100;u.joy=Math.min(100,u.joy+(temper(h)==1?8:3));if(G.stock[6]>(orderItems()[0]==6?quota(0):0)){G.stock[6]--;u.energy=Math.min(100,u.energy+15)}
if(h.job===0&&h.round%2==1)return visit(h,[2,3,5][h.i%3]);social(h)}
function schedule(h){let u=h.life;if(u.policy==1||!G.auto||u.policy==0&&G.people.length>9&&u.runs%2==1&&!G.focus.includes(h.i))lifeStart(h);else gather(h)}
function setTrade(i,j){let h=G.people[i];h.bio.trade=j;if(h.i>=6&&G.novices[h.i-6].bio)G.novices[h.i-6].bio.trade=j;h.life.locked=true;policy(i,1);note('已排班，下轮专职生产')}
function policy(i,v){if(G.people[i].fallen)return memorial(i);let h=G.people[i];h.life.policy=v;h.life.policyChosen45=true;h.life.locked=v==1;if(h.mode=='候队'&&v!=2){G.queue=G.queue.filter(n=>n!=i);lifeStart(h)}profile(i,1)}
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
atlas.src='./asset-13.webp';const shopStyle=document.createElement("style");shopStyle.textContent=".shop{background-image:url("+atlas.src+")}";document.head.appendChild(shopStyle)
atlas.onload=()=>{paint();draw()}
function drawShop(q,j,x,y,w=74){if(!atlas.naturalWidth)return;let d=atlas.width/5;q.drawImage(atlas,j%5*d+3,Math.floor(j/5)*d+3,d-6,d-6,x-w/2,y-w*.91,w,w*.91)}
function bound(){zoom=Math.max(.5,Math.min(2,zoom));left=Math.max(-180,Math.min(540-360/zoom,left));cam=Math.max(edit?-430:mapTop,Math.min((edit?650:mapEnd)-540/zoom,cam));$('scale').textContent=Math.round(zoom*100)+'%'}
function changeZoom(f,x=180,y=270){let old=zoom;zoom=Math.max(.5,Math.min(2,zoom*f));left+=x/old-x/zoom;cam+=y/old-y/zoom;bound();draw()}
function home(){followed42=null;left=-180;cam=edit?-430:mapTop;zoom=.5;follow=-1;draw()}
function point(e){let r=scene.getBoundingClientRect(),a=(e.clientX-r.left)*360/r.width,b=(e.clientY-r.top)*540/r.height,x=left+a/zoom,y=cam+b/zoom;if(!edit&&y<340){x=180+(x-180)/compact;y=340+(y-340)/compact}let n=units().findIndex((v,j)=>Math.abs(gridX(j)-x)<42&&Math.abs(gridY(j)-35-y)<40);return {a,b,x,y,n}}
function span(){let [a,b]=Array.from(points.values());return Math.hypot(a.a-b.a,a.b-b.b)||1}
scene.onpointerdown=e=>{scene.setPointerCapture(e.pointerId);let p=point(e);points.set(e.pointerId,p);gesture={...p,left,cam,z:zoom,dist:points.size>1?span():0,move:false,carry:edit&&units()[p.n]&&chosen<0}}
scene.onpointermove=e=>{if(!gesture||!points.has(e.pointerId))return;let p=point(e),g=gesture;points.set(e.pointerId,p)
if(points.size>1){changeZoom(g.z*span()/g.dist/zoom,g.a,g.b);g.move=true;return}
if(g.dist)return;let dx=p.a-g.a,dy=p.b-g.b;if(Math.hypot(dx,dy)>5)g.move=true
if(g.move){followed42=null;follow=-1;if(g.carry){hover=p.n;drag={...p,n:g.n,moving:true}}else{left=g.left-dx/zoom;cam=g.cam-dy/zoom;bound()}draw()}}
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
 if(m.link&&(f.stun>0||pack.some(v=>v!==f&&v.stun>0&&v.mob[0]?.link)))f.duo=Math.max(f.duo,1.5);
 if(m.link&&f.stun<=0&&(f.duo-=dt)<=0){
 let g=pack.find(g=>g!=f&&Math.hypot(g.mob[0].x-m.x,g.mob[0].y-m.y)<107)
 if(g&&g.stun<=0&&f.warn<=0&&g.warn<=0){let target=g.team.map(i=>G.people[i]).filter(h=>h.hp).sort((a,b)=>a.hp-b.hp)[0]
 if(target){if(target.lv<f.enemyLv)target.hp=0;else hit12(target,enemyHit13(target,Math.max(2,14-formationDef20(target)),f));effect(target,'合击','#ff8865');animate(target,4,.38);m.chain=target.i;m.pulse=G.time}g.duo=3.5;f.duo=3.5}}
 }}
}
function lineFX(a,b,col,w){c.beginPath();c.moveTo(a.x,a.y-24);c.lineTo(b.x,b.y-24);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function badge(f){
let m=f.mob.find(m=>m.hp);if(!m)return
if(m.link&&kings().filter(g=>g.enemyLv===f.enemyLv)[0]===f&&f.linkCenter20)label('同境妖王合阵',f.linkCenter20.x,f.linkCenter20.y-117,zoom<.7?16:12,gold,'#70222eee');if(m.link){for(let g of kings())if(g.enemyLv===f.enemyLv&&g.id>f.id&&Math.hypot(g.mob[0].x-m.x,g.mob[0].y-m.y)<107){lineFX(m,g.mob[0],'#ff703288',6);lineFX(m,g.mob[0],cream,1.6)}
if(G.time-m.pulse<.35)lineFX(m,G.people[m.chain],'#fc8258',4)
stroke(m.x,m.y-23,31,clock*4,clock*4+5.3,gold,2)}
let x=m.type==2?m.x:f.cx,y=m.type==2?m.y-69:f.cy-80
if(far42()){let p=badge42(f);if(!p)return;if(Math.abs(p.y-p.oy)>3){c.save();c.strokeStyle='#ffe4a796';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.ox,p.oy+24);c.stroke();c.restore()}label('⚑ '+titles[f.id]+(m.type===2?' · '+bossName(f):' · '+level11(f.enemyRank)),p.x,p.y,16,gold,'#173833f0');return}
if(aim51(f,m))return;label(level11(f.enemyRank)+" · "+(m.link?titles[f.id]+'·'+bossName(f):titles[f.id]+' · '+opponent()),x,y,zoom<.7?12:10,m.link?'#ffdf95':cream,m.link?'#922e27ee':'#112c30e0')
if(zoom>.8)label('血 '+pretty13(m.hp)+' · 攻 '+pretty13(m.attack15||beast15(f.enemyRank,m.type).atk),x,y-14,10,'#ffe7b8');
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
function village(){followed42=null;zoom=1;left=0;cam=-75;follow=-1;draw()}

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
let rate=realmPace37(h)*foundation13(h)*(1+rankHeroPerk27(h,4))*(1+sectBuff13(h,6)/100)*(h.i===G.star?1.2:1)*(h.blood==0?1.15:1)*[G.link14?1.4:.66,1.65,3.25][h.world||0]*(h.feat==2?1.2:1)*[.085,.65,1,1.42,1.7][h.bio.grade]
let exact=n*rate*baseRealm41(h)*Y42.clampGrant(h)*(has41(h,0)?1.08:1)*(h.world===2&&climate41(2).i===1?1.08:1)+(h.partial||0);n=Math.floor(exact);h.partial=exact-n;h.merit=(h.merit||0)+n;h.xp+=n
while(h.xp>=limit(h)){
if(sealed(h)||h.sub==2){h.xp=limit(h);if(h.warned!==stage(h)){h.warned=stage(h);log(names(h.i)+' · '+stage(h)+(trialReady(h)?'圆满，可渡劫':h.bio.grade===0?'伪灵根止于筑基':'圆满，查看三界'))}break}
let req=subCost14(h);if(!canSubStone14(req)||req.grade===0&&!autoStoneAllowed29(req.qty,0,true)){h.xp=limit(h);if(h.warned!=='sub_'+stage(h)){h.warned='sub_'+stage(h);log(names(h.i)+' · '+stage(h)+'圆满，待备齐'+stoneNames14[req.grade]+' ×'+req.qty+'突破小境界'+(req.grade===0&&fundingGoal29()?'（宗门正在筹备晋升/破界）':''))}break}takeSubStone14(req);h.xp-=limit(h);h.sub++;Y42.birthStep(h);auto14(h);civil12(h,8);if(h.hp)h.hp=hpmax(h);effect(h,stage(h),gold);chapter(h,'耗'+stoneNames14[req.grade]+'×'+req.qty+'晋入'+stage(h))}
return n}
function summarySky(h){return card('<b>'+stage(h)+' · '+gradesR[h.bio.grade]+'</b>'+para('天赋「'+traits[h.feat]+'」 '+talents[h.feat])+track(h.xp,limit(h))+para(h.xp+' / '+limit(h)+'　'+planes[h.world]+'修士')+group(btn('三界','sky()')+(trialReady(h)?btn('渡劫','destiny('+h.i+')',true):'')))}

function shiftTo(i){if(i>G.open)return note('先让一人飞升至该界');if(active()){G.newPlane=i;closePanel();return note('小队回村后自动换界')}land(i);closePanel();home()}
function normal(h){return (h.world||G.link14)&&h.world<2&&h.lv==(h.world?8:4)&&h.sub==2&&h.xp>=limit(h)}
// The notice is keyed to the same identity and source world, not map view or XP polling.
function ascentNoticeKey46(h){return lifeGen14(h)+':'+(h.world||0)}
function initAscentNotice46(){
 if(G.ascentNoticeVersion46===1)return;
 // Existing saves with a ready hero already received the old persistent notice.
 for(let h of G.people)if(!h.fallen&&normal(h))h.ascentNotice46=ascentNoticeKey46(h);
 G.ascentNoticeVersion46=1;
}
function scanAscentNotice46(){
 let ready=G.people.filter(h=>!h.fallen&&normal(h)&&h.ascentNotice46!==ascentNoticeKey46(h));
 if(!ready.length)return;
 for(let h of ready){h.ascentNotice46=ascentNoticeKey46(h);log(names(h.i)+' · 飞升条件已达成')}
 note((ready.length===1?names(ready[0].i):ready.length+' 名弟子')+' · 飞升条件已达成，前往三界飞升台');save(true);
}
function releaseGuardForAscent46(h){
 if(!veinGuardBusy14(h))return false;
 G.veinGuards14=G.veinGuards14.filter(i=>i!==h.i);
 G.veinGuardManual14=(G.veinGuardManual14||[]).filter(i=>i!==h.i);
 // Do not refund mined ore or reset the already-started layer cooldown.
 if(G.vein14?.jobs22)delete G.vein14.jobs22['h'+h.i];
 h.veinAutoSkip46=G.time+6;h.mode='闲逛';h.path=[];h.pending=null;h.delay=h.anim=0;h.timer=.3;G.focus=G.focus.filter(i=>i!==h.i);
 log(names(h.i)+' · 飞升前自动交接灵脉，保留驻守目标');
 return true;
}
function illicit(h){return !normal(h)&&h.world<2&&h.lv>=(h.world?6:4)}
function borrowable(){return false}
function cross(i,r){let h=G.people[i];if(!h||h.fallen||!(r?illicit(h):normal(h)))return;if(realmWorkBusy34(h)||h.deep19||injured(h)||h.rolling||puppetBusy14(h)||(r&&veinGuardBusy14(h))||spar15||h.hp<=0)return note('请先结束闭关、铸造或休整；偷渡需解除驻守')
if(h.line!=null||h.mode=='返村'||(modal==='cup'&&G.cup&&!G.cup.done))return note('请等该修士归村、大比暂停后再尝试')
if(r&&!h.world&&pass17!==i)return risk(i);if(r&&h.world){if(G.people.filter(v=>!v.fallen).length<=1)return note('需一人留守宗门');if(G.scroll<30||!pay(300,0))return note('需要 300 灵石和 30 典籍');G.scroll-=30
if(roll(100)>=riskPct14(h)){farewell41(h,'偷渡失败');drop16(h,"界隙");release40(h);h.fallen=true;h.mode='陨落';h.hp=0;h.path=[];h.line=null;h.mortality=G.time;G.queue=G.queue.filter(n=>n!=i);G.focus=[];unlinkMate14(h,'此世终结');log(names(i)+' 偷渡失败，陨落于界隙');save();return memorial(i)}}
if(!r)releaseGuardForAscent46(h);let first=r&&!h.world&&!G.link14;if(first){G.link14=true;record41('通天','人界灵脉贯通 · 化神初期上限解除，灵气倍率由 0.66 提至 1.4',h)}G.queue=G.queue.filter(n=>n!==i);h.world++;Y42.afterCross(h,first);record41("飞升",names(h.i)+" 飞升至"+planes[h.world],h);if(isSupreme22(h.ancient)&&h.world===1)wonder(h,catalog[h.ancient].name,6,9,"至宝解封",mandateText[h.ancient-200]);wonder(h,planes[h.world],6,9,'飞升成功','灵脉贯通，仙骨 +2');G.open=Math.max(G.open,h.world);{let d=rankRegion27(h.world);if(d)initRankClock14(d)}if(plane()<h.world){if(active())G.newPlane=h.world;else land(h.world)}h.borrow=true;h.imm=(h.imm||0)+2;let s=names(i)+' 已入'+planes[h.world]+'，仙骨 +2';log(s);save();if(first)return announce14(i);sky();note(s)}
function memorial(i){if(G.people[i].departed)return fateBook(i);panel('英魂录 · '+names(i),card('<b>'+realm[G.people[i].lv]+' · '+(G.people[i].cause||'界隙')+'陨落</b>'+para('储物袋下落可查江湖恩怨。')+adOffer42('revive',i))+group(btn('查看遗物','ledger16()')+btn('返回三界','sky()')))}
function rewardedRevive(i){return requestAd42('revive',i)}

const splitWords=s=>s.split(' '),charts=[
['青竹渡 赤炉岭 雪照关','寒玉峰 天河塔 南天门 赤霞关 山门 桃花谷 灵矿洞 竹海 归墟港','雪冥宫 离火教 百花宗','竹林小妖 赤焰山魈 赤角鹿王 火纹蜥 熔甲妖 焚天龙君 冰原狼 雪魄灵 玄霜麟王','青玉 灵芝 地火砂'],
['悬星谷 梦泽渊 幽月台','琉璃岛 玄晶窟 神木庭 霞光井 灵台 月魂林 灵泉眼 龙渊 天狐殿','青丘阁 星罗宫 万蛊门','萤灵蝶 夜瞳狐 九尾灵尊 雾蛟 暗鳞蟒 幽冥蛟王 碧羽鸾 寒泉鲛 碧鳞妖圣','魂晶 月露 龙髓'],
['丹霄台 瑶池阙 太虚宫','玉京城 昆仑巅 兜率宫 斩仙台 天阙 瑶池 蟠桃园 九重云 星河渡','紫霄道庭 昆仑仙宗 天河剑府','天禄 金纹猊 太初麒麟 赤羽鹤 逐日鸦 烛日金乌 星砂兽 白鳞虬 混沌天龙','道玉 蟠桃 星核']
].map(t=>t.map(splitWords))
const regional=['expedition41','camp41','survey41','cleared41','towns','zone','rankSince14','rankWins14','gate','ore','herb','core','tracks','stock','made','tech','grade','fame','depth','relic','sect','goods','orders','alarm','choice','delivered','batch','challengeLevel','huntPair','workLog'],politics=['owners','rep','state','target']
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
function resources(){let goods=charts[plane()][4];panel('界域珍材',(!adTargetWhy42('supply',plane())?card('<b>可选 · 宗门补给</b>'+adOffer42('supply',plane())):'')+para('灵髓 × '+G.jade+'　淬砂 × '+G.quench+'　玄铁 × '+G.ore+'　妖核 × '+G.core)+para('巡山得当地珍材，击败妖王或越阶获额外产出。每 25 秒按占领地区产出。')+goods.map((s,i)=>card('<b>'+s+' × '+G.goods[i]+'</b>'+para(['本界修士基础修为 +'+(12+plane()*10)+' 或当前突破所需的 0.35%（取较高值，受资质/宗门影响）','全宗延寿 '+(3+plane()*2)+' 年，最多延寿 60 年','凝成仙晶 × '+(1+plane())][i])+btn('炼化 3 份','refineLand('+i+')',G.goods[i]>=3))).join('')+card('<b>空间节点材料 · 获取途径</b>'+para('裂界石：秘境探索有概率获得。空痕砂：山野奇遇低概率获得。妖王髓：仅高境界妖王有机会掉落。材料极稀有，不会随普通巡山稳定产出。')+para('当前库存：裂界石 '+(G.pieces?.[0]||0)+' / 4 · 空痕砂 '+(G.pieces?.[1]||0)+' / 3 · 妖王髓 '+(G.pieces?.[2]||0)+' / 5'))+group(btn('九域','atlasMenu()')+btn('百业','industry()')))}
function refineLand(i){if(G.goods[i]<3)return note('珍材不足');G.goods[i]-=3;if(!i)G.people.filter(h=>!h.fallen&&(h.world||0)===plane()).forEach(h=>gain(h,Math.max(12+plane()*10,Math.round(limit(h)*.0035))));else if(i==1)for(let h of G.people){if(!h.fallen)h.extraYears=Math.min(60,(h.extraYears||0)+3+plane()*2)}else G.over.shard+=1+plane();save();resources()}

const clans=splitWords('青鸾 玄武 金乌 白泽 螭龙 苍鹿'),bloodEffects=['修行 +15%','气血 +25','攻击 +5','额外寿元 15 年','技能 +10','做工增产 1']
function soul(h){h.blood??=(h.bio.root+h.i)%6;h.rounds??=0;h.lineage??=[];h.extraYears??=0}
const spanYears=h=>[100,220,520,1000,2000,3200,5200,7600,8000,16000,32000,64000][h.lv]+(h.blood==3?15:0)+(h.extraYears||0),remaining=h=>spanYears(h)-h.bio.age
// 道侣由社会生活推进：本宗身份用弟子编号+世数，外宗身份用NPC编号+代数，避免继任者继承婚姻。
function lifeGen14(h){return h.i!=null?(h.rounds||0):(h.gen||0)}
function mateRef14(h){return {kind:h.i!=null?'home':'peer',id:h.i!=null?h.i:h.id,gen:lifeGen14(h)}}
function resolveMateRef14(ref){if(!ref)return null;let h=ref.kind==='home'?G.people[ref.id]:ref.kind==='peer'?G.npcs15?.[ref.id]:null;return h&&lifeGen14(h)===ref.gen?h:null}
function sameMateRef14(a,b){return !!a&&!!b&&a.kind===b.kind&&a.id===b.id&&a.gen===b.gen}
function rawMate14(h){if(h.partner14)return resolveMateRef14(h.partner14);return h.i!=null&&h.mate!=null?G.people[h.mate]:null}
function spouse14(h){if(!h||h.fallen)return null;let m=rawMate14(h);return m&&m!==h&&!m.fallen&&rawMate14(m)===h?m:null}
function spouseName14(h){return h.i!=null?names(h.i):h.name}
function spouseSect14(h){return h.i!=null?G.sect:h.sect}
function spouseText14(h){let m=spouse14(h);return m?'道侣 '+spouseName14(m)+' · '+(m.i!=null?'本宗':m.sect)+' · 同心 '+(h.bond||1):'未结缘 · 自主寻觅'}
function bondLog14(h,msg){if(h.i!=null)chapter(h,msg);else chron15(h,msg)}
function unlinkMate14(h,reason='情缘已尽'){
 let m=rawMate14(h),reciprocal=m&&rawMate14(m)===h;
 if(reciprocal){delete m.partner14;delete m.mate;delete m.bond;m.matchAfter14=G.year+8;if(!m.fallen)bondLog14(m,'与'+spouseName14(h)+' '+reason)}
 delete h.partner14;delete h.mate;delete h.bond;h.matchAfter14=G.year+8;
}
function reconcileMates14(){
 let all=[...G.people,...(G.npcs15||[])];
 // 旧档双方数值 mate 互认即保留；失效、孤立、跨世记录及时清理，不误认外宗继任者。
 for(let h of all)if(h.partner14||h.mate!=null){let m=spouse14(h);if(!m)unlinkMate14(h);else {h.partner14=mateRef14(m);if(h.i!=null&&m.i!=null)h.mate=m.i;else delete h.mate;h.bond=Math.max(1,Math.min(10,h.bond||1))}}
}
function socialReady14(h){return !!h&&!h.fallen&&h.hp>0&&!h.deep19&&!injured(h)&&!h.rolling&&!h.pillJob22&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&h.line==null&&h.mode!=='返村'}
function matchReady14(h){return !!h&&!h.fallen&&h.bio.age>=18&&remaining(h)>12&&!spouse14(h)&&G.year>=(h.matchAfter14||0)&&(h.i!=null?socialReady14(h):(h.rest||0)<=0&&h.study19==null)}
function closeKin14(a,b){let ar=mateRef14(a),br=mateRef14(b),ap=a.ancestors14||a.parents14||[],bp=b.ancestors14||b.parents14||[];return ap.some(ref=>sameMateRef14(ref,br))||bp.some(ref=>sameMateRef14(ref,ar))||ap.some(x=>bp.some(y=>sameMateRef14(x,y)))}
function matchCompatible14(a,b){return a!==b&&!closeKin14(a,b)&&matchReady14(a)&&matchReady14(b)&&(a.world||0)===(b.world||0)&&Math.abs(a.lv-b.lv)<=1&&Math.abs(a.bio.age-b.bio.age)<=Math.max(50,30+Math.max(a.lv,b.lv)*65,Math.min(spanYears(a),spanYears(b))*.18)}
function matchScore14(a,b){return 100-Math.abs(a.bio.age-b.bio.age)/(1+Math.max(a.lv,b.lv)*.4)-Math.abs(a.lv-b.lv)*12+(a.i!=null&&b.i!=null?((a.life.friends[b.i]||0)+(b.life.friends[a.i]||0))/2:0)+(a.i!=null&&b.i==null?(b.id>=288?realmAffinity23(a,b)*.6:G.treat14?.[b.id>>3]?30:0):0)}
function formMate14(a,b){if(!matchCompatible14(a,b))return false;
 a.partner14=mateRef14(b);b.partner14=mateRef14(a);a.bond=b.bond=1;a.mateYear14=b.mateYear14=G.year;
 if(a.i!=null&&b.i!=null){a.mate=b.i;b.mate=a.i}else{delete a.mate;delete b.mate}
 bondLog14(a,'与'+spouseSect14(b)+' · '+spouseName14(b)+'结为道侣');bondLog14(b,'与'+spouseSect14(a)+' · '+spouseName14(a)+'结为道侣');news15(spouseSect14(a)+' · '+spouseName14(a)+' 与 '+spouseSect14(b)+' · '+spouseName14(b)+'结缘');return true
}
function annualMates14(){
 reconcileMates14();if(G.year%5!==0)return;
 let living=G.people.filter(matchReady14),peers=G.npcs15||[],localArea=G.area14||0;
 // 每十年优先一次外宗结缘；同州或盟宗、无敌对恩怨。同门则择最相投者。
 if(G.year%10===5){let pair=null,score=-Infinity;for(let h of living)for(let n of peers)if(n.id>=288?(n.world||0)===(h.world||0):(n.id/48|0)===localArea||G.treat14?.[n.id>>3])if(grudge16(n.id>>3)<30&&matchCompatible14(h,n)){let q=matchScore14(h,n);if(q>score){pair=[h,n];score=q}}if(pair)formMate14(...pair)}
 let pair=null,score=-Infinity;for(let i=0;i<living.length;i++)for(let j=i+1;j<living.length;j++)if(matchCompatible14(living[i],living[j])){let q=matchScore14(living[i],living[j]);if(q>score){score=q;pair=[living[i],living[j]]}}if(pair)formMate14(...pair);
 // 外宗自身也自然结缘：每15年每州至多一对，允许跨宗但在同一州交往。
 if(G.year%15===0)for(let area=0;area<6;area++){let pool=peers.slice(area*48,area*48+48).filter(matchReady14),best=null,q=-Infinity;for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)if(matchCompatible14(pool[i],pool[j])){let v=matchScore14(pool[i],pool[j])+((pool[i].id>>3)!=(pool[j].id>>3)?8:0);if(v>q){q=v;best=[pool[i],pool[j]]}}if(best)formMate14(...best)}
 if(G.year%15===0)for(let world=1;world<=2;world++){let pool=peers.filter(n=>n.id>=288&&n.world===world&&matchReady14(n)),best=null,score=-Infinity;for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)if(matchCompatible14(pool[i],pool[j])){let q=matchScore14(pool[i],pool[j]);if(q>score){best=[pool[i],pool[j]];score=q}}if(best)formMate14(...best)}
 save()
}
function discipleRows14(sort=G.rosterSort14||'realm',pool=G.people){
 let a=pool.filter(h=>h&&!h.fallen);let cmp={realm:(a,b)=>step11(b)-step11(a)||b.xp/limit(b)-a.xp/limit(a),power:(a,b)=>combatRating33(b)-combatRating33(a),talent:(a,b)=>b.bio.grade-a.bio.grade||(b.bio.bone+b.bio.mind)-(a.bio.bone+a.bio.mind),age:(a,b)=>a.bio.age-b.bio.age,life:(a,b)=>remaining(a)-remaining(b),progress:(a,b)=>Number(trialReady(b))-Number(trialReady(a))||b.xp/limit(b)-a.xp/limit(a),join:(a,b)=>a.i-b.i}[sort];return a.sort((a,b)=>(cmp||((a,b)=>step11(b)-step11(a)))(a,b)||a.i-b.i)
}
function rosterSort14(sort,sectTab=false){if(!['realm','power','talent','age','life','progress','join'].includes(sort))return;G.rosterSort14=sort;save();return sectTab?sect(1):peopleMenu()}
function rosterControls14(sectTab=false){return group([['realm','境界↓'],['power','战力↓'],['talent','资质↓'],['age','道龄↑'],['life','剩余寿元↑'],['progress','修炼进度↓'],['join','入门顺序']].map(([k,v])=>btn(v,"rosterSort14('"+k+"',"+sectTab+")",(G.rosterSort14||'realm')===k)).join(''))}
function ageTick(dt){G.seasons+=dt;let newYear=false;if(G.seasons>=6){newYear=true;G.seasons-=6;G.year++;if(window.Jade52)window.Jade52.year();G.fortune19++;year17();season14();marketTick22()
for(let h of G.people)if(!h.fallen){h.bio.age++;if(puppetBusy14(h)){advancePuppet14();continue}if(h.deep19){year19(h);continue}autoLearn14(h);let baseIn14=h.bio.grade>=3?(h.lv<2?14:10):h.bio.grade===0?3:5,upkeep14=Math.max(1,h.lv+1);if(autoStoneAllowed29(upkeep14)&&marketCost22(upkeep14)){gain(h,baseIn14)}else{gain(h,Math.max(1,Math.floor(baseIn14*0.25)))}if(trialReady(h)&&autoTrial41(h)&&h.line==null&&!h.path.length&&h.mode!=="做工"&&h.mode!=="返村")rollTrial(h);if(remaining(h)==10)log(names(h.i)+' 仅余十年寿元，可炼材延寿')}}
for(let h of G.people)if(!h.fallen&&remaining(h)<=0&&h.line==null)depart(h);if(newYear){reconcileTraining32();realmAffinityTick23();annualMates14();personalAnnual24();cupReminder24();dynastyRecruit45()}}
function depart(h,why='寿尽坐化'){farewell41(h,why);personalAccount24(h);if(h.pillJob22){Y42.decade(h.world||0).broken++;delete h.pillJob22;log('丹炉 · 主持修士坐化，炼制中止')}delete h.bindPending13;if(puppetBusy14(h)){G.puppetJob14=null;log('机关阁 · 主持弟子坐化，铸造停止')}delete h.deep19;drop16(h,"坐化");
let i=h.i;G.focus=G.focus.filter(j=>j!=i);G.queue=G.queue.filter(j=>j!=i)
unlinkMate14(h,'此世终结')
h.lastRealm=stage(h);h.restUntil=0;delete h.riftRecovery14;h.rolling=null;release40(h);h.fallen=true;h.departed=true;h.mode='坐化';h.hp=0;h.path=[];h.pending=null;h.delay=0;h.anim=0;h.line=null
h.lineage.push('第'+G.year+'年 · '+names(i)+' '+h.lastRealm+'坐化，享年'+h.bio.age+'岁');log(h.lineage.at(-1));save()}
function family(){panel('轮回殿',card('<b>开山 '+G.year+' 年</b>'+para('游戏内每 6 秒过一年，暂停和离线不计时。突破可增长寿元。寿尽时自动坐化，出战者归队结算。')+group(btn('炼材延寿','resources()')+btn('寻访','recruit()')))+G.people.slice().sort((a,b)=>Number(!!b.departed)-Number(!!a.departed)||remaining(a)-remaining(b)).map(h=>card('<div class=row>'+avatar(faces[h.i],'mini')+'<div style="flex:1"><b>'+names(h.i)+' · '+clans[h.blood]+'</b>'+para(h.fallen?h.mode:stage(h)+'　余 '+remaining(h)+' 年')+'</div>'+btn(h.departed?'重修':h.fallen&&!adReviveWhy42(h)?'英魂 · 还魂':'命簿','fateBook('+h.i+')',h.departed)+'</div>')).join(''))}
function fateBook(i){let h=G.people[i];if(h.fallen&&!h.departed)return memorial(i)
panel('命簿 · '+names(i),card('<b>'+clans[h.blood]+'血脉　'+bloodEffects[h.blood]+'</b>'+para('第 '+(h.rounds+1)+' 世 · '+(h.lastRealm&&h.departed?h.lastRealm:stage(h))+'　'+h.bio.age+' / '+spanYears(h)+' 岁')+track(h.bio.age,spanYears(h))+para('本命 '+traits[h.feat]+' · '+gradesR[h.bio.grade]))+
(h.departed?card('<b>转世轮回</b>'+para('免费转世。重随机姓名、根骨、天命与灵根，保留血脉和一项旧天命。回到练气初期。')+btn('转世投胎','secondLife42('+i+',0)',true))+card('<b>夺舍重修</b>'+para('消耗 3 仙晶，夺取无主灵躯。保留天命、灵根和记忆，回退两个大境界。')+btn('夺舍 · 3 仙晶','secondLife42('+i+',1)')):group(btn('传承血脉','descend('+i+')',true)+btn('延寿','resources()')+btn('主动坐化','askEnd('+i+')')))+
para('重修保留本命、根基伤势、功法与百业熟练度。越境功法暂时封存。')+h.lineage.slice(-8).reverse().map(para).join('')+btn('轮回殿','family()'))}
function askEnd(i){let h=G.people[i];if(h.line!=null||modal==="cup"&&G.cup&&!G.cup.done)return note('需先结束战斗和大比')
panel('主动坐化',card('<b>'+names(i)+' · '+stage(h)+'</b>'+para('立即结束此世，解除道侣、编队关系。重修会损失境界，无法撤销。')+group(btn('继续此世','fateBook('+i+')',true)+btn('确认坐化','endNow('+i+')'))))}
function endNow(i){let h=G.people[i];if(!h.fallen&&h.line==null){depart(h,'主动坐化');fateBook(i)}}
function reborn(i,v,auto42=false){
let h=G.people[i];if(!h.departed)return;personalAccount24(h);delete h.bindPending13
if(v&&G.over.shard<3)return note('仙晶不足，可交付行会订单')
unlinkMate14(h,'转世重修');
if(v)G.over.shard-=3
let old=names(i),oldPeer=personalKey24(h),past=h.bio,b=makeBio(past.trade)
if(v){b={...past,color:b.color,hat:b.hat,hair:b.hair};h.lv=Math.max(0,h.lv-2)}else{b.luck=[...new Set([past.luck[0],...b.luck])].slice(0,5);h.lv=0;h.feat=roll(6)}
b.age=18;h.bio=b;release40(h);h.rounds++;delete h.policy41;delete h.lastMatch42;delete h.road42;delete h.storm41;delete h.path41;h.scars=0;delete h.parents14;delete h.ancestors14;h.seed14=false;delete h.riftRecovery14;h.pins14={};h.marks14={};h.fallen=h.departed=false;h.sub=h.xp=h.extraYears=0;h.warned=null;h.world=h.lv>=9?2:h.lv>=5?1:0;h.borrow=false;h.mount=h.lv>=3?-3:h.lv>=1?-1:null
if(i>=6){let p=G.novices[i-6];p.bio=b;if(!h.sigil?.bound)h.model=p.id=roll(12);syncHeroes()}else h.alias=b.name
resetSoul(h);h.mp=maxi15(h);h.sp=mind15(h);auto14(h,true);h.hp=hpmax(h);h.x=180;h.y=290;h.timer=.3;h.mode='闲逛';h.life.energy=h.life.food=100
h.life.friends={};delete h.affinityNext23;delete h.affinityBookAt23;delete h.marketGreet24;delete h.marketGreetLast24;for(let u of G.people){delete u.life.friends[i];if(u.marketGreetLast24?.peer===oldPeer)delete u.marketGreetLast24}
h.lineage.push(old+(v?' 夺舍重修':' 转世为 '+b.name));log(h.lineage.at(-1));record41('轮回',h.lineage.at(-1),h);if(!auto42){save();profile(i)}}
function descend(i){let h=G.people[i];panel('血脉传承',card('<b>'+names(i)+' · '+clans[h.blood]+'</b>'+para('花费 120 灵石迎入一位后人，必定继承本族血脉及一项天命。若已有道侣，后人从双亲各继承一项天命，血脉随机随一方。每世一人。')+group(btn('返回','fateBook('+i+')')+btn('迎入后人','heir('+i+')',true))))}
function heir(i){let h=G.people[i],mate=spouse14(h);if(!socialReady14(h)||remaining(h)<=20||mate&&((mate.world||0)!==(h.world||0)||remaining(mate)<=20||(mate.i!=null?!socialReady14(mate):mate.rest>0)))return note('双方需健康且余寿二十年以上');if(h.fallen||h.childAt===h.rounds||mate&&mate.childAt===lifeGen14(mate))return note('此世已传承');if(occupiedNovices14()>=limitPeople())return note('需提升宗门等级');if(!pay(120,0))return
let {id,bio}=birth();bio.name=names(i)[0]+bio.name.slice(1);bio.age=18;bio.origin='世家';bio.luck=[...new Set([h.bio.luck[0],...(mate?[mate.bio.luck[0]]:[]),...bio.luck])].slice(0,5)
let p={id,bio,gift:id%3,teacher:i,job:id%3,xp:0,rank:0};G.novices.push(p);addFighter(p);let u=person(G.people.at(-1),bio);birthGem(u);initBag15(u);auto14(u,true);u.parents14=[mateRef14(h),...(mate?[mateRef14(mate)]:[])];u.ancestors14=[...u.parents14,...(h.ancestors14||h.parents14||[]),...(mate?.ancestors14||mate?.parents14||[])].slice(0,14);u.blood=mate&&roll(2)?(mate.blood??(mate.bio.root+mate.id)%6):h.blood;u.hp=hpmax(u);h.childAt=h.rounds;u.lineage.push('传自 '+names(i)+(mate?' 与 '+spouseName14(mate):''));h.lineage.push('后人 · '+bio.name);if(mate){mate.childAt=lifeGen14(mate);if(mate.i!=null)mate.lineage.push('后人 · '+bio.name);else chron15(mate,'后人 · '+bio.name)}
log(bio.name+' 承袭'+clans[u.blood]+'血脉入宗');save();profile(u.i)}

function squadHP(f){return f.team.reduce((n,i)=>n+G.people[i].hp,0)/Math.max(1,f.team.reduce((n,i)=>n+hpmax(G.people[i]),0))}
function warRoom(){
panel('出征调度',(G.y42?.previous49?group(btn('恢复寻踪前的队员','Hall49.undo()')):'')+group(btn('阵法与策略','combat42()',true)+btn('争夺机缘','atlas42()'))+card('<b>'+rankPatrolText25()+'</b>'+btn('晋升驻地与优先设置','regions()',true))+group(btn('巡山','difficulty(0)',!G.challengeLevel)+btn('天骄挑战','difficulty(1)',G.challengeLevel==1))+
para('普通修士只能攻击同境及以下妖兽。天骄仅可在同一大境界内多跨一个小境界，挑战模式优先寻找此类猎物。野外同时保留低、中、高阶妖兽与两只妖王，1–3人按实际境界选择合阶目标。三人阵法仍需齐阵。无人破境则全队撤离。同境妖兽更强，请结队出战。')+
group(btn(G.auto?'暂停出征':'恢复出征','G.auto=!G.auto;warRoom()')+btn(G.autopull?'自动撤退 · 依策略':'仅手动撤退','G.autopull=!G.autopull;warRoom()',G.autopull))+
G.fronts.slice(0,capacity()).map(f=>card('<b>'+titles[f.id]+'队 · '+f.phase+'</b>　'+(f.team.length?f.team.map(names).join('、')+' · '+roleTeamText31(f.team):'等待可出战修士')+(f.phase=='交战'?track(squadHP(f),1)+para('阵法 '+forms20[f.form20||0].name+' · 敌方 '+level11(f.enemyRank)+(f.tier?' · 天骄越境':'')+(f.help!=null?'　支援 '+titles[f.help]:'') )+group(btn('定位','watch('+f.id+')')+btn('求援','assist('+f.id+')')+btn('撤退','retreat('+f.id+')')):''))).join('')+
'<details><summary>流派协作与自动搭配</summary>'+roleDescription31()+'</details>'+group(btn('三界独立历练','patrolOverview23()',true)+btn('双王引妖','lure()')+btn('编队','formationMenu()')+btn('秘境与守村','fieldMenu()')))}
function difficulty(n){G.challengeLevel=n;save();warRoom()}
function retreat(i,auto=false){let f=G.fronts[i];if(f.phase!='交战')return;F=f;f.escaped=true;endFight(false);f.escaped=false;F=G.fronts[0];log(titles[i]+'队'+(auto?'气血告急，自动撤离':'已撤离'));if(!auto){closePanel();draw()}}
function assist(i){let f=G.fronts[i],g=G.fronts.filter(v=>v!=f&&v.phase=='交战'&&squadHP(v)>.25).sort((a,b)=>squadHP(b)-squadHP(a))[0]
if(!g)return note('需另一支交战且气血高于 25% 的队伍')
g.help=i;g.aidCD=0;closePanel();watch(i);note(titles[g.id]+'队正在驰援')}
function aidTick(dt){
for(let f of G.fronts){
if(f.phase!='交战')continue
if(G.autopull&&squadHP(f)>0&&squadHP(f)<Ops42.threshold(f)){retreat(f.id,true);continue}
let g=G.fronts[f.help]
if(!g||g.phase!='交战'){f.help=null;g=G.fronts.filter(v=>v!==f&&v.phase=='交战'&&squadHP(f)>.55&&Ops42.carrier(f,v)&&(squadHP(v)<.55||v.tier>f.tier)).sort((a,b)=>squadHP(a)-squadHP(b))[0];if(!g)continue;f.help=g.id}
if((f.aidCD-=dt)>0)continue
let h=Ops42.carrier(f,g),m=g.mob.find(m=>m.hp),u=g.team.map(i=>G.people[i]).filter(h=>h.hp).sort((a,b)=>a.hp-b.hp)[0];if(!m||!h||!u||!Ops42.support(f,g,dt))continue
f.aidCD=2.8;f.aidAt=G.time;f.arc=[h.x,h.y-20,m.x,m.y-15];f.shield=Math.max(0,f.shield-.4)
injure(m,18+4*h.lv,h);patchHP13(u,12);effect(u,titles[f.id]+'援护','#8affec');animate(h,3,.6)
}}
function aidArt(){
for(let f of G.fronts){if(!f.arc||G.time-f.aidAt>.65)continue
let [x,y,X,Y]=f.arc,t=(G.time-f.aidAt)/.65
c.save();c.globalCompositeOperation='lighter';for(let j=0;j<16;j++){let v=Math.max(0,t-.016*j);c.globalAlpha=(1-j/16)*.94;orb(x+(X-x)*v,y+(Y-y)*v-54*sin(v*P),5-.23*j,j?'#18d7bb':cream)}c.restore()}}
function wing(h,x,y,light){
let p=h.path[0];if(!p)return
let a=Math.atan2(p[1]-h.y,p[0]-h.x),f=colors[root(h)],t=G.time*10
c.save();c.translate(x,y);c.rotate(a)
c.save();c.globalCompositeOperation='lighter'
for(let j=0;j<3;j++){c.beginPath();let g=c.createLinearGradient(-78,0,5,0);g.addColorStop(0,f+'00');g.addColorStop(.78,f+'c0');g.addColorStop(1,'white')
c.strokeStyle=g;c.lineWidth=light?5-j:2.2-j*.5
for(let k=0;k<=36;k++)c.lineTo(-k*(light?2.3:1.65),sin(t+k*.33+j*2)*(k*.21+1)+(j-1)*2);c.stroke()}
for(let k=0;k<12;k++){let v=(t*4+k*13)%72;c.globalAlpha=1-v/72;box(-v,cos(k*8+t*.4)*(5+v*.15),4,1.4,cream)}
c.restore()
if(light){let g=c.createRadialGradient(0,0,1,0,0,20);g.addColorStop(0,'white');g.addColorStop(.38,f);g.addColorStop(1,f+'00');orb(0,0,20,g);c.scale(1.9,.65);orb(0,0,6,'white');for(let j=0;j<2;j++)stroke(0,0,11+j*3,t*.5+j*P,t*.5+j*P+2,f,1.5)}
else{c.beginPath();c.moveTo(-14,-3);c.lineTo(14,-2);c.lineTo(25,0);c.lineTo(14,2);c.lineTo(-14,3);c.closePath();c.fillStyle='#eaffff';c.fill();c.strokeStyle='#276981';c.stroke();box(-22,-1,10,2,gold);box(-15,-6,2,12,gold);box(-12,0,27,1,'#51b9dc')}
c.restore();if(light)label(names(h.i),x,y-23,9,f)}

function guide22(){
 let living=G.people.filter(h=>!h.fallen),next=attention(),tasks22=living.filter(h=>dutyLabel22(h)!=='空闲');
 panel('掌门手册 · 从这里开始',card('<b>当前优先事项</b>'+para(next?next[0]:'宗门运转正常，可查看进阶考核。')+(next?btn('马上前往',next[1],true):btn('宗门进阶','sect()',true)))+card('<b>一、灵石与修士</b>'+para('新宗门没有现成灵石，只有灵脉开采产生灵石。进入灵脉→开采浅层，返回宗门推进模拟，冷却后再采。安排驻守可自动采集。')+group(btn('灵脉采集','veinMenu14()',true)+btn('驻守管理','veinGuardMenu14()')+btn('弟子名册','peopleMenu()')))+card('<b>二、修炼与结契</b>'+para('按弟子境界、天赋安排功法和任务；修为圆满也需满足丹药、灵石等条件。绑定预约需弟子空闲后执行。')+group(btn('修行路线','stagesGuide()')+btn('藏经阁','manual()')+btn('本命与任务','peopleMenu()')))+card('<b>三、晋升与破界</b>'+para('宗门晋升按真实境界、战绩和经营年数考核；元婴圆满后试采极品灵脉，用一枚极品灵石购买太初露再赐给弟子。化神后探索空间节点。')+group(btn('晋升考核','sect()')+btn('太初露','sectShop14()')+btn('空间节点','node14()')))+card('<b>四、运行状态 · '+tasks22.length+' / '+living.length+' 人有任务</b>'+tasks22.slice(0,12).map(h=>para(names(h.i)+' · '+dutyLabel22(h))).join('')+group(btn('查看全部','peopleMenu()')+btn('掌门令','ordersMenu()')))+card('<b>五、存档与画质</b>'+para('面板内时间暂停；关闭后继续。进度保存在浏览器内，请定期导出。高清模式保留原始1080×1620地图画布及完整特效；流畅模式仅供卡顿设备手动选择，不改变寿元、战斗和收益。')+group(btn('存档管理','saveManager14()')+btn('画质 · '+(G.lowPower22?'流畅':'高清'),'renderQualityMenu44()',true)))+btn('返回宗门','closePanel()',true))
}
function renderQualityMenu44(){panel('画质设置',card('<b>当前画质 · '+(G.lowPower22?'流畅':'高清')+'</b>'+para('高清为默认，保留 1080×1620 地图与完整动画；流畅供部分旧设备手动开启，适度降低渲染分辨率和环境特效，不改变玩法、战力、寿元、收益或存档。')+group(btn('高清 · 原始细节',"setRenderQuality44('high')",!G.lowPower22)+btn('流畅 · 低性能设备',"setRenderQuality44('smooth')",!!G.lowPower22)))+group(btn('返回宗门','hub()')+btn('返回地图','closePanel()')))}
function setRenderQuality44(mode){if(!['high','smooth'].includes(mode))return;G.renderQuality44=mode;G.lowPower22=mode==='smooth';document.body.classList.toggle('lowPower22',G.lowPower22);save(true);renderQualityMenu44()}
function toggleLowPower22(){setRenderQuality44(G.lowPower22?'high':'smooth')}

function hub(){
let next=null,dew=null;panel('宗门事务',deskCard41()+fold42('开山、后继与成长奖励',starterCard45()+group(btn('宗门后继 · 补招','recruitPolicyMenu45()',true)+btn('万灵成长','spiritMilestoneMenu45()')+btn('百年千年纪事','chronicleMenu45()',true))+group(btn('画质 · '+(G.lowPower22?'流畅':'高清'),'renderQualityMenu44()',true)))+index41()+'<details class=fold41 id=affairs41><summary>全部宗门事务</summary>'+group(btn('掌门决策中心','decisionCenter34()',true)+btn('三界天鉴','gallery39()')+btn('音乐设置','musicMenu34()'))+group(btn('三界宗门经营','realmLifeMenu34()',true)+btn('百年千年机缘','realmEventsMenu34()')+btn('仙盟讨伐','allianceMenu34()'))+group(btn('弟子私产总览','personalRoster24()',true)+btn('私人遗产','personalEstates24()'))+group(btn('掌门手册 · 新手指引','guide22()',true))+(next?card('<b>掌门当前目标</b>'+para(next[0])+btn('前往处理',next[1],true)):'')+(dew&&next?.[1]!=='dewGuide14('+dew.i+')'?card('<b>化神机缘 · '+names(dew.i)+'</b>'+btn('准备太初露','dewGuide14('+dew.i+')',true)):'')+group(btn('材料获取图鉴','sourceBook14()',true)+btn('机关阁傀儡','puppetMenu14()',true))+group(btn('闭关 · '+G.people.filter(h=>h.deep19).length,'deepMenu19()',true)+btn('寻访 · '+G.fortune19+' 气运','recruit()'))+links16()+rankLinks15()+group(btn('妖兽图鉴 · 分境界','bestiary15()'))+group(btn('灵脉采集','veinMenu14()',true)+btn('珍材商店','sectShop14()')+btn('古宝商店','shopAncient14()',true)+btn('六州论道','provinces14()',true)+btn('空间节点','node14()')+btn('藏经阁','manual(0)'))+gateStrip()+group(btn('掌门令','ordersMenu()',true)+btn('宗门仙史','historyPage()',true))+card('<b>'+G.sect+' · '+grades[G.grade]+'</b>　声望 '+G.fame+para('典籍 '+G.scroll+'　仙晶 '+G.over.shard+'　灵草 '+G.herb+'　灵石 '+G.cash+'（'+stoneSummary14()+'）'))+[
['经营',['三峰议事','summits17()'],['万灵榜','menu40()'],['百业工坊','industry()'],['听涛钓鱼台','fishingMenu()'],['行会订单','orderBoard()'],['珍材炼化','resources()']],
['修士',['开山收徒','recruit()'],['道侣','ties()'],['轮回殿','family()']],
['修炼',['渡劫','work(4)'],['飞升台','sky()'],['功法','manual(0)']],
['天下',['宗门外交','diplomacy()'],['拍卖','auction()'],['奇遇','fortune()'],[cupBadge24(),'tourney()']],
['管理',['宗门升级','sect()'],['任务奖励','sect(3)'],['分灵', "openPanel(\'qi\')"],['记录存档',"openPanel(\'log\')"]]
].map(([s,...items])=>'<h3>'+s+'</h3>'+group(items.map(([name,fn])=>btn(name,fn)).join(''))).join('')+'</details>')}
function attention(){
let living=G.people.filter(h=>!h.fallen),old=living.filter(h=>remaining(h)<=10).sort((a,b)=>remaining(a)-remaining(b))[0];
if(!living.length&&G.people.some(h=>h.departed))return ['宗门无人 · 立即转世重修','family()'];
// Invasion is announced once by raidNow(); active status remains in the defense and decision pages.
// Existing permanent inheritance and old news never outrank actual survival,
// ready ascension, breakthroughs or promotion.
if(old)return [names(old.i)+' · 余寿 '+remaining(old)+' 年','fateBook('+old.i+')'];
let q=dynastyStats45();if(q.live<4)return q.departed?['宗门后继 · 在世仅 '+q.live+' 人','family()']:['宗门后继 · 在世仅 '+q.live+' 人','recruitPolicyMenu45()'];
if(G.hunt16&&!plane())return ['追杀令 · '+sects14[G.hunt16.d],'ledger16()'];
let readyDew=G.people.find(needsDew14);if(readyDew)return [names(readyDew.i)+' · 元婴圆满 '+(G.seeds?'可赐太初露':canSubStone14(taichuPrice14)?'可购买太初露':'太初露缺1枚极品灵石 · 核心裂隙已开'),'dewGuide14('+readyDew.i+')'];
// Ascent is announced once per life and source realm; never monopolize the main hint.
if(rankRequirements14().ready)return ['宗门条件已达成 · 可晋升','sect()'];let funding=fundingTarget29();if(funding?.kind==='rank'&&funding.p!==plane()&&G.stoneWallet14[0]>=funding.fee)return [planes[funding.p]+' · '+grades[funding.n]+'条件已齐，进驻提交','shiftTo('+funding.p+')'];
if(!G.cash)return ['灵石告罄 · 前往灵脉采集','veinMenu14()'];
if(funding?.kind==='rank'&&funding.p===plane()&&G.stoneWallet14[0]<funding.fee)return ['晋升资金 · 尚缺 '+(funding.fee-G.stoneWallet14[0])+' 初品灵石','sect()'];
if(G.stoneWallet14[0]<45&&G.stoneWallet14[1]>0&&q.live-q.soon<Math.min(q.target,6))return ['补招需初品灵石 · 查看拆分与采集','veinMenu14()'];
if(G.veinAuto14!==false&&guardAutoQuota14()>G.veinGuards14.length&&!(G.puppets14||[]).some(p=>p.job==='vein'&&(p.dur14??100)>0))return ['灵脉缺驻守 · 正等待空闲弟子','veinGuardMenu14()'];
if(!G.node14&&G.pieces&&enough14()&&G.people.some(qual17))return ['碎片集齐 · 探明空间节点','node14()'];
if(!G.link14&&G.seeds&&living.some(h=>h.lv===3&&!h.seed14))return ['化神机缘 · 分配太初露','node14()'];
let n=living.filter(h=>trialReady(h)&&!autoTrial41(h)).length;if(n&&living.some(h=>trialReady(h)&&!h.rolling&&!h.deep19&&h.line==null))return [n+' 人可渡劫 · 查看风险','work(4)'];
if(G.cup||cupDue24())return [cupBadge24(),'tourney()'];
if(G.newUnlock)return ['新解锁 · '+grades[G.grade]+'特权','unlocks()'];
let starter=starterAttention45();if(starter)return starter;
if(q.live-q.soon<Math.min(q.target,6))return ['宗门后继 · 建议补招','recruitPolicyMenu45()'];
if(G.choice.length)return ['秘宝待选 × '+G.choice.length,'sect(3)'];
if(G.eggs40&&G.wins<10&&!G.guide41)return ['免费孵化 · 灵契','menu40()'];
let ready=spiritPending45().length;if(ready)return ['万灵成长 · 奖励待领 '+ready,'spiritMilestoneMenu45()'];
if(G.archive.length&&clock<(showing?.at??-10)+6)return ['新异象 · '+G.archive[0].type,'historyPage()'];
if(G.bags16?.some(b=>b.expire&&b.expire>G.time&&b.expire-G.time<=15))return ['江湖遗袋 · 即将被拾取','ledger16()'];
if(fulfilled())return ['行会订单可交付','orderBoard()'];
return ['修士 '+living.length+'　出征 '+G.fronts.filter(f=>f.team.length).length+' 队','warRoom()']}

function strip(){
let [s,fn]=['掌门决策','inbox42()'],str=btn(s+'  ›',fn,true)+btn('江湖','wild16()')+btn('战报','replay41()')+btn('出征','warRoom()')
if(lastTabs!=str){$('paths').innerHTML=str;lastTabs=str}
$('paths').hidden=edit;$('hint').hidden=!edit
}
let rosterTerm22='',rosterDuty22='all',rosterRealm22=-1;
function dutyLabel22(h){
 if(h.fallen)return h.mode;if(h.realmJourney34)return '机缘远行';if(h.pillJob22)return '丹炉';if(h.bindPending13)return '本命预约';if(h.deep19)return '闭关';if(h.rolling)return '渡劫';if(injured(h))return '疗伤';if(puppetBusy14(h))return '傀儡铸造';if(veinGuardBusy14(h))return '灵脉驻守';if(h.line!=null)return '出征';if(h.mode==='做工'||h.mode==='赴工')return '生产';return '空闲'
}
function rosterFilter22(){rosterTerm22=$('rosterTerm22').value.trim();rosterDuty22=$('rosterDuty22').value;rosterRealm22=Number($('rosterRealm22').value);peopleMenu()}
function rosterRows22(){return discipleRows14().filter(h=>(rosterDuty22==='all'||dutyLabel22(h)===rosterDuty22)&&(rosterRealm22<0||h.lv===rosterRealm22)&&(!rosterTerm22||(names(h.i)+' '+stage(h)+' '+trades[h.bio.trade]+' '+dutyLabel22(h)).includes(rosterTerm22)))}
function rosterSearch22(){return '<div class="filter22"><input id="rosterTerm22" placeholder="姓名 / 职业 / 境界" onchange="rosterFilter22()"><select id="rosterDuty22" onchange="rosterFilter22()">'+['all','空闲','丹炉','本命预约','闭关','渡劫','疗伤','傀儡铸造','灵脉驻守','出征','生产'].map(x=>'<option value="'+x+'" '+(rosterDuty22===x?'selected':'')+'>'+(x==='all'?'全部任务':x)+'</option>').join('')+'</select><select id="rosterRealm22" onchange="rosterFilter22()">'+['全部境界',...realm].map((x,i)=>'<option value="'+(i-1)+'" '+(rosterRealm22===i-1?'selected':'')+'>'+x+'</option>').join('')+'</select>'+btn('清除筛选',"rosterTerm22='';rosterDuty22='all';rosterRealm22=-1;peopleMenu()")+'</div>'}
function peopleMenu(){let rows=rosterRows22();panel('弟子名册 · '+rows.length+' 人',rankLinks15()+group(btn('开山收徒','recruit()',true)+btn('轮回殿','family()')+btn('道侣','ties()')+btn('培养总览','cultivationPlan34()',true))+rosterControls14()+rosterSearch22()+para('仅显示在世弟子。坐化、陨落记录见轮回殿。')+(!rows.length?para('没有符合筛选条件的在世弟子。'):'')+rows.map(h=>'<button class="personRow" onclick="profile('+h.i+')">'+medallion42(h)+'<span><b>'+(G.star===h.i?'★ ':'')+badge11(h.bio)+names(h.i)+'</b>　'+stage(h)+'<small>'+gradesR[h.bio.grade]+' · '+trades[h.bio.trade]+'　'+remaining(h)+' 年寿元</small><small>'+ratingLine33(h)+'</small><small>修为 '+Math.floor(h.xp*100/limit(h))+'%　法力 '+Math.floor(h.mp*100/maxi15(h))+'%</small><small>'+escape41(target42(h))+'</small>'+track(h.xp,limit(h))+(spouse14(h)?'<small>'+spouseText14(h)+'</small>':'')+'</span><em>'+(trialReady(h)&&dutyLabel22(h)==='空闲'?'可渡劫':dutyLabel22(h))+' ›</em></button>').join(''));$('rosterTerm22').value=rosterTerm22}

const mainStat=[0,1,2,1,0,3,2,1,4,2],gradesLoot=['凡品','良品','上品','极品','灵宝','仙器','神器'],oldLabel=quality.slice()
quality.splice(0,4,...gradesLoot);qcolor.splice(0,4,'#ced9d4','#7de4a4','#7bcaff','#d394ff','#ffb350','#ff6973','#fff397')
kinds.push('头冠','护腕','战靴','护符','项链','戒指','法宝')
affixes.splice(0,3,...mainStat.map(k=>attrs[k]))
function gearPic(k,q=0,more=''){return '<span class="gem '+more+'" style="--t:'+qcolor[q]+';background-position:'+((k%4)*100/3)+'% '+(Math.floor(k/4)*50)+'%"></span>'}
const toolVariant22=['','·炽锋','·归元'];
function titleItem(k,s,alt=false){return sets[s]+tools15[k]+toolVariant22[Number(alt)||0]}
function createItem(slot,level){let k=slot??roll(10),q=Math.min(6,level),s=slot==null?dropSet():G.forgeSet,v=[3,12,5,6,2,1,3,7,1,4][k]*(q+1)+G.zone+plane()*2
let variant22=roll(3);let e=stats({k,q,v,name:titleItem(k,s,variant22),variant22,set:s,id:++G.gid});return k===0?fitWeapon(e,slot==null?roll(8):school(G.people[focusId]||G.people[0])):e}
function gearScore(e){if(!e)return 0;let w=(k,n,a)=>Number.isInteger(k)&&a[k]&&Number.isFinite(n)?Math.max(0,n)*a[k]:0;return Math.round((e.etch||[]).reduce((x,v)=>x+(v?w(v.k,v.v,[6,1,4,6,5,6]):0),0)+[...(e.base||[]),...(e.mods||[])].filter(Array.isArray).reduce((v,[k,n])=>v+w(k,n,[6,1,4,6,4,7]),0))}
function resonance(a){let v=0;for(let s=0;s<6;s++){let n=a.filter(e=>e?.set===s).length;v+=n>=3?115:n==2?35:0}return v}
function strength(h){return Math.round(hpmax(h)+hitPower13(h)*4+scaled13(h,Math.min(180,mastery(h)*3+bonus(h,2)+gear(h,2))))}
function legacyStrength(h){let a=h.gear||[];return 135+h.lv*84+h.sub*25+boon(h,0)*5+boon(h,1)+boon(h,2)*4+boon(h,3)*4+mastery(h)*14+a.reduce((n,e)=>n+gearScore(e),0)+resonance(a)}
function diff(h,e){let a=h.gear||[],b=a.slice();b[e.k]=e;return Math.round(1000*(multiplier15({},e)-(a[e.k]?multiplier15({},a[e.k]):0)))}
function setOf(){return -1}
function bonus(h,k){return k===2?sectBuff13(h,2):0}
function storeGear(e){
if(G.bag.length>=72){let a=[...G.bag,e].filter(x=>!x.marketProtected22&&!x.lock&&!pending(x)&&!x.etch&&x.q<3).sort((a,b)=>gearScore(a)-gearScore(b))[0]
if(a){G.ore+=a.q+1;if(a===e)return;G.bag.splice(G.bag.indexOf(a),1)}
else if(e.q<3&&!e.marketProtected22&&!e.lock&&!pending(e)&&!e.etch){G.ore+=e.q+1;return}}
G.bag.unshift(e);G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q)}
function swap(h,j){let e=G.bag[j];if(!e||!canWear(h,e)||!canChangeGear22(h)||e.lock||pending(e))return;h.gear??=[];let old=h.gear[e.k];G.bag.splice(j,1);h.gear[e.k]=e;if(old)returnPersonalGear24(h,old);delete e.personalOwner24;h.hp=Math.min(h.hp,hpmax(h))}
// The cache only survives one synchronous care pass. Manual changes are never memoized.
function loadout49(){
 let scores=new WeakMap(),best=new Map();
 function value(e){if(!e)return 0;let v=scores.get(e);if(v===undefined){v=multiplier15({},e);scores.set(e,v)}return v}
 function find(h,k){
  let key=h.lv*10+k;
  if(best.has(key))return best.get(key);
  let win=null,score=-Infinity;
  for(let e of G.bag){
   if(!e||e.k!==k||e.lock||pending(e)||!canWear(h,e))continue;
   let v=value(e);if(v>score){score=v;win=e}
  }
  best.set(key,win);return win
 }
 return {value,find,changed(){best.clear()}}
}
function optimize(h,table=loadout49()){
 if(!canChangeGear22(h)||planControlsGear34(h))return;let gain=0
 for(let k=0;k<10;k++){
  let old=h.gear?.[k];
  if(planKeepsGear34(h,k)||h.keep15?.[k]||old?.etch||old?.lock||pending(old))continue;
  let e=table.find(h,k);if(!e)continue;
  let d=Math.round(1000*(table.value(e)-table.value(old)));
  if(d>0){gain+=d;swap(h,G.bag.indexOf(e));table.changed()}
 }
 return gain
}
function best(i){let h=G.people[i],before=combatRating33(h),v=organize42(h);profile(i);note(v?'整理完成 · '+ratingDeltaText33(combatRating33(h)-before):'当前搭配已合适')}
function equipParty(){let list=priority(),before=list.reduce((n,h)=>n+combatRating33(h),0);for(let h of list)optimize(h);save();vault();note('全员整理 · 总'+ratingDeltaText33(list.reduce((n,h)=>n+combatRating33(h),0)-before))}
function priority(){return G.people.filter(h=>!h.fallen).sort((a,b)=>Number(b.i==G.star)-Number(a.i==G.star)||strength(a)-strength(b))}
function lockAt(i,k){let e=G.people[i].gear[k];e.lock=!e.lock;save();slotView(i,k,chosenMod)}
function unwear(i,k){let h=G.people[i],e=h.gear[k];if(!e||!canChangeGear22(h))return note('须归峰后调整法器');if(e.lock||pending(e))return tell('请先解锁并处理候选');returnPersonalGear24(h,e);h.gear[k]=null;(h.keep15??={})[k]=true;save();h.hp=Math.min(h.hp,hpmax(h));profile(i)}
function putOn(i,j){let h=G.people[i],e=G.bag[j];if(!canWear(h,e)||!canChangeGear22(h)||e.lock||pending(e))return note("法器境界不足、锁定或弟子忙碌");if(h.gear?.[e.k]?.lock||pending(h.gear?.[e.k]))return popup().open?tell('请先解锁并处理候选'):note('请先解锁并处理候选');let before=combatRating33(h);swap(h,j);if(h.keep15)delete h.keep15[e.k];save();let message=names(i)+'已入袋 '+e.name+' · '+ratingDeltaText33(combatRating33(h)-before);if(trail.at(-1)?.key==="inspectItem"&&trail.length>1){stepBack();note(message)}else {profile(i);note(message)}}
function vault(filter=-1){panel('宝库 · '+G.bag.length+' 件',group(btn('万宝录','collection()',true)+btn('八脉寻宝','hunt12()')+btn('万灵榜','menu40()'))+group(btn('丹药 '+G.pills.reduce((a,b)=>a+b,0),'work(1)')+btn('炼器','work(2)')+btn('灵兽','work(3)')+btn('珍材','resources()'))+group(btn('全部','vault()',filter<0)+btn('极品以上','vault(3)',filter===3)+btn('全员优化','equipParty()')+btn('拍卖','auction()')+btn('拍卖待领取 '+market22().claims.length,'marketClaimsMenu22()',market22().claims.length>0))+para('战力对比以 '+(G.people[focusId]&&!G.people[focusId].fallen?names(focusId):'当前弟子不可用')+' 为参考；点击单件可看其他弟子。超过 72 件自动熔炼低分法器。极品、已淬炼、锁定及拍卖交割法器保留。')+'<div class=bagGrid>'+G.bag.filter(e=>e.q>=filter).sort((a,b)=>b.q-a.q).map(e=>btn(token15(e.k,e.q)+'<small>'+e.name+'</small><small>'+ratingDeltaTag33(gearRatingDelta33(G.people[focusId],e))+'</small>','inspectItem('+G.bag.indexOf(e)+')')).join('')+'</div>'+(!G.bag.length?card('弟子会自动收取合适的法器。每类可收一件，点击弟子查看。'):'')+group(btn('自动化设置','ordersMenu()')+btn('仙史图鉴','historyPage()')))}
function inspectItem(j){let e=G.bag[j];if(!e)return vault();normalizeGear30(e);panel(e.name,card(token15(e.k,e.q)+itemText(e)+detail(e))+perf15(G.people[focusId]||G.people[0],e)+group(btn(e.lock?'解锁':'锁定','G.bag['+j+'].lock=!G.bag['+j+'].lock;save();inspectItem('+j+')')+btn('回宝库','vault()'))+para('分配法器 · 替换后的战力变化')+priority().filter(v=>canWear(v,e)).sort((a,b)=>gearRatingDelta33(b,e)-gearRatingDelta33(a,e)).map(h=>btn(names(h.i)+' · '+ratingDeltaTag33(gearRatingDelta33(h,e)),'putOn('+h.i+','+j+')',gearRatingDelta33(h,e)>0)).join(' '))}

let sheetPage=0,showUntil=0,originX=0
const school=h=>h.i==null?h.k:h.i<6?[0,1,6,3,4,5][h.i]:[6,0,2,4,1,2,5,0,6,7,3,7][h.model],schoolName=splitWords('剑修 体修 法修 符修 阵修 御兽师 医修 魔修')
function slot(h,k){let e=h.gear?.[k],up=G.bag.some(x=>x.k==k&&canWear(h,x)&&!x.lock&&diff(h,x)>0)
return '<button class="socket '+(e?'':'vacant')+'" onclick="slotView('+h.i+','+k+')">'+(k===0&&e?icon11(e.job,e.q):gearPic(k,e?.q))+'<small style="color:'+(e?qcolor[e.q]:'#b4c6be')+'">'+(e?e.name:kinds[k])+'</small>'+(e?.lock?'<i>锁</i>':up?'<i>↑</i>':'')+'</button>'}
function flip(d){let rows=discipleRows14();if(!rows.length)return peopleMenu();let i=rows.findIndex(h=>h.i===focusId);return profile(rows[(i+d+rows.length)%rows.length].i,sheetPage)}
function profile(i,t=0){hideItem();
let h=G.people[i],b=h.bio,u=h.life;if(h.fallen)return memorial(i)
sheetPage=t;focusId=i;let s=group(['储物袋','修炼','天命','生平'].map((x,j)=>btn(x,'profile('+i+','+j+')',t===j)).join(''))
s+='<div class=who>'+btn('‹','flip(-1)')+'<div><b>'+(G.star===i?'★ ':'')+badge11(b)+names(i)+'</b>　'+schoolName[school(h)]+'<small>'+stage(h)+' · '+rootLine(b)+' · '+(injured(h)?(h.riftRecovery14?'闭关疗伤 ':'养伤 ')+leftYears(h)+' 年':h.mode)+'</small></div>'+btn('›','flip(1)')+'</div>'
if(!t)s+=group(btn(partner40(h)>=0?'灵契 · '+list40[partner40(h)]:'选择灵契','profileSpirit40('+i+')',true));if(!t)s+=(h.lv>=1?group(btn('遁法 · '+mountTitle39(h),'mountMenu39('+i+')',true)):'')+pouch15(h);
if(!t)s+='<details class=fold41 id=profileMore41><summary>战力、配装与培养详情</summary>';s+=ratingCard33(h)+planProfile34(h)+group(btn(titles14(i)||'切磋争榜','peers14('+(G.area14||0)+','+i+')',true)+btn('风云榜','hall14()'))
s+=para(spouseText14(h))+group(btn('结交录','realmContacts23('+i+')')+btn('私人灵石 · '+personalWallet24(h).reduce((n,q,j)=>n+q*stoneValues14[j],0)+(Object.values(personalAccount24(h).ancients||{}).some(n=>n>0)?' · 有私人古宝':''),'personalMenu24('+i+')',true));if(h.deep19)s+=progress19(h)
if(t==1)s+=senseCard19(h)+group(btn('境界数值与压制','balance13('+i+')'))+active12(h)+card('<b>'+stage(h)+' · '+planes[h.world]+'</b>'+vitals15(h)+para('本界宗门加成：'+rankHeroText27(h))+para(h.xp+' / '+limit(h)+'　'+trialInfo(h))+card('<div class=row><b>主修功法 · '+books[slot14(h,0)]+'</b>'+btn('本命法宝','shrine('+i+')',true)+'</div>'+para('辅修/神通：'+builds14(h).slice(1).map(j=>books[j]).join(' · '))+(h.sub<2?para('下阶小境界突破需 '+subCostText14(h)):para('已至'+realm[h.lv]+'后期，可准备大境界渡劫')))+para(ageText14(h))+group(btn('功法','manual('+i+')')+btn('服丹','work(1,'+i+')')))+card('<b>'+trades[b.trade]+'　熟练度 '+u.xp[b.trade]+'</b>'+para('饱腹 '+u.food+'　精力 '+u.energy+'　心情 '+u.joy)+group(['自由','生产','出征'].map((x,j)=>btn(x,'policy('+i+','+j+')',j==u.policy)).join('')+btn('转职','industry('+i+')')))
if(t==2)s+=card(rootExplain(b))+card('<b>'+clans[h.blood]+'血脉 · '+bloodEffects[h.blood]+'</b>'+para('根骨 '+b.bone+'　悟性 '+b.mind+'　'+roots[root(h)]+'主修')+para(ways[b.type]+' · '+effects[b.type])+'天赋 '+traits[h.feat]+' · '+talents[h.feat])+b.luck.map(v=>card('<b>'+luck[v]+'</b>　'+benefits[v]+(v===0?para('当前攻击 '+pretty13(hitPower13(h))+' · 天命贡献约 '+pretty13(Math.round(hitPower13(h)*.12/1.12))+'，不突破境界压制。'):''))).join('')+btn('传承与轮回','fateBook('+i+')')
if(t==3)s+=journalCard41(h)+card('<b>第 '+(h.rounds+1)+' 世　'+b.age+' 岁 · '+b.origin+'</b>'+para('历战 '+(h.battles||0)+' 场　渡劫 '+(h.passed||0)+' 次　'+spouseText14(h))+group(btn('命簿','fateBook('+i+')')+btn('道侣','ties()')+btn('仙史','historyPage()')))+[...(h.chapters||[]),...h.lineage].map(x=>card(x)).join('')+para('近日行踪')+u.notes.slice(0,4).map(para).join('')
if(!t)s+='</details>';s+='<div class="group actions">'+(undo42&&undo42.h===h&&undo42.t===G.time?btn('撤销整理','revert42('+i+')'):'')+btn('整理储物袋','best('+i+')')+btn(G.star===i?'★ 已关注':'重点培养','favorite('+i+')',G.star===i)+btn(injured(h)?'疗伤':normal(h)||borrowable(h)?'飞升台':'渡劫','destiny('+i+')',true)+'</div>'
let rows=discipleRows14();panel('弟子 · '+(rows.findIndex(h=>h.i===i)+1)+' / '+rows.length,s);save()
if(!t){modal='actor';showUntil=0;let e=$('man');e.onpointerdown=ev=>{originX=ev.clientX;e.setPointerCapture(ev.pointerId)};e.onpointerup=ev=>{let d=ev.clientX-originX;if(Math.abs(d)>30)flip(d<0?1:-1);else showUntil=clock+1.2};manDraw()}}
function favorite(i){G.star=G.star===i?-1:i;profile(i,sheetPage);note(G.star===i?'优先分宝、服丹，修行加速 20%':'已取消重点培养')}
function manDraw(){let h=G.people[focusId],e=$('man');if(!e)return
let old=c;c=e.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,200,270);let t=clock,f=colors[root(h)],v=showUntil>clock
c.save();c.translate(100,209);c.scale(1,.3);sigil(80,t*.5,f);c.restore()
for(let j=0;j<26;j++){let a=(j*9+t*24)%205;c.globalAlpha=sin(a/205*P);box(96+82*cos(j*3.19+t*.4),218-a,2,3,j%3?f:gold)}c.globalAlpha=1
if(h.lv>=3){c.save();c.globalAlpha=.19;doll(h.i,110,146,0,3,t%1,4.2);c.restore()}
feathers(h,100,204,4.8,clock);if(heroes40.naturalWidth&&!v)portrait40(h,97,211,182,t);else doll(h.i,100,204+2*sin(t*2),0,v?3:0,v?1-(showUntil-clock)/1.2:(t*.65)%1,4.8)
let petId=h.mount!=null&&h.mount>=0?h.mount:partner40(h);if(petId>=0)beastlet(petId,153,233,1.95,t)
if(h.lv||h.gear?.[0]){c.save();c.translate(100+68*cos(t*1.7),158+56*sin(t*1.7));c.rotate(t*1.7+P/2);tile(-2,-17,4,32,f);box(0,-17,1,31,cream);tile(-6,10,12,2,gold);c.restore()}
c=old}

const policyNames=splitWords('稳健发展 全力培养 征战天下'),illYears=[2,5,10,18,30,45,65,90,120,155,200,260]
const injured=h=>(h.restUntil||0)>G.time,leftYears=h=>Math.max(0,Math.ceil(((h.restUntil||0)-G.time)/6))
function startStory(){
ensurePills21();let old=!G.story9;G.gid??=0;G.star??=-1;G.rule??=0;G.opts??={dan:true,make:true,dress:true,storm:true,sell:true,sound:true,food:true}
G.archive??=[];G.medals??={};G.catalog??={};G.crafted??=[0,0];G.dry??=[0,0];G.reserve??=1;G.nextCare??=G.time+3;G.tallies??=Array(22).fill(0)
for(let h of G.people){h.gear??=[];h.chapters??=[]}
for(let e of [...G.bag,...G.people.flatMap(h=>h.gear)].filter(Boolean)){normalizeGear30(e);if(old&&e.q==3)e.q=5;e.id??=++G.gid;G.catalog[e.name]=e.q}
G.opts.food??=true;G.opts.dan??=true;G.story9=true;announces=[];showing=null;$('prizeBanner').hidden=true}
function ordersMenu(){panel('掌门令 · 自主经营',group(policyNames.map((v,i)=>btn(v,'G.rule='+i+';ordersMenu()',G.rule==i)).join(''))+card(['优先补库存，按需补充丹药和法器。','额外分派炼丹任务，按修为与伤势实际需求服丹。','额外分派炼器任务，优先补齐护具。'][G.rule]+para('自动炼制保留 '+(5*G.reserve)+' 草、'+(2*G.reserve)+' 铁、'+G.reserve+' 核、'+50*G.reserve+' 灵石。缺料时继续制作中间品。')+group([0,1,2].map((v,j)=>btn(['不留存','常规','高储备'][j],'G.reserve='+v+';ordersMenu()',G.reserve==v)).join('')))+
'<div class=grid>'+Object.entries({dan:'自动炼丹',make:'自动炼器',dress:'自动分宝',storm:'自动渡劫',sell:'出售余货',food:'自动服丹',catch:'自动捕兽',sound:'异象音效'}).map(([k,v])=>btn(v+' · '+(G.opts[k]?'开':'关'),"G.opts."+k+"=!G.opts."+k+";ordersMenu()",G.opts[k])).join('')+'</div>'+para('自动分宝跳过锁定物品。自动渡劫仅在回村休整后进行，有护劫丹时优先服用。自动服丹按修为、气血/普通伤势、法力、神识与同境首领需要服用，药力冷却期间不重复使用；秘境重伤禁止缩短。自动捕兽使用 1 份足迹和 1–2 枚诱灵丸。</p><p style="color:#ffac86">金丹起失败可能陨落，最后一名在世弟子免死；TapTap内符合条件者可自愿广告还魂。')+group(btn(G.safeStorm?'金丹起 · 手动确认 ⇄':'金丹起 · 自动冒险 ⇄','G.safeStorm=!G.safeStorm;save();ordersMenu()',G.safeStorm))+group(btn('百业 '+G.tallies.filter(Boolean).length+'/22','industry()')+btn('丹药 '+G.crafted[0],'work(1)')+btn('法器 '+G.crafted[1],'work(2)')));save()}
function rankRoll(h,z){
let xp=h?.life.xp[z+1]||0,r=roll(10000),luck=Math.min(1200,xp*35+G.lv[z?3:2]*45+(h&&has(h,z?17:1)?450:0))
let q=r<5+plane()*7?6:r<55+plane()*50?5:r<280+Math.floor(luck*.16)?4:r<780+luck||G.dry[z]>=11||z&&G.crafted[1]===1&&!G.firstRare?3:r<4600?2:1
G.dry[z]=q>=3?0:G.dry[z]+1;G.crafted[z]++;if(q>=3)G.firstRare=true;return q}
function mix(h,j,auto=true){
ensurePills21();if(!pillRecipeOpen21(j))return false;let need=herbs(j),n=pillRecipes21[j].core,res=auto?G.reserve:0,cap=auto?pillGoals21()[j]-G.pills[j]:Infinity;if(cap<=0||auto&&G.people.some(u=>!u.fallen&&u.pillJob22?.j===j))return false
if(auto&&(!Y42.autoMaterials('herb',need)||!Y42.autoMaterials('core',n)))return false
if(G.herb<need+res*5||G.core<n+res)return false
G.herb-=need;G.core-=n;return finishMix22(h,j,cap)}
function finishMix22(h,j,cap=Infinity){let q=rankRoll(h,0),num=Math.min(cap,1+(q>=3?q-2:0)+(h&&has(h,1)?1:0));addPill22(j,num,q);Y42.make(h,j,q,num);civil12(h,4,j)
let msg=quality[q]+pills[j]+' ×'+num
if(q>=3){G.bestPill=Math.max(G.bestPill||0,q);wonder(h,msg,q,11,'丹成异象','本炉额外凝丹，已收入宝库。上品药效+12%，极品+25%（护劫丹与诱灵丸固定效力）。')}else log((h?names(h.i):'掌门')+' 炼成 '+msg);return true}
function smith(h,k,auto=true){
if(!G.blank18||auto&&(!Y42.autoMaterials('ore',5)||!Y42.autoMaterials('core',2)))return false;let r=auto?G.reserve:0;if(G.ore<5+2*r||G.core<2+r||!canSubStone14({grade:0,qty:30+50*r}))return false
if(auto&&!autoStoneAllowed29(30,Math.max(50*r,lifeReserve29()))||!marketCost22(30))return false;G.blank18--;G.ore-=5;G.core-=2
let raw=rankRoll(h,1),makerLv=h?.lv??Math.max(0,...G.people.filter(u=>!u.fallen).map(u=>u.lv)),q=Math.min(raw,makerLv<1?2:makerLv<2?3:makerLv<5?4:makerLv<9?5:6),e=createItem(k,q);if(q<3&&raw>=3)G.dry[1]=Math.min(11,(G.dry[1]||0)+1);if(k===0&&auto)fitWeapon(e,school(priority()[0]));e.maker=h?names(h.i):'掌门';e.source18=e.maker+" · 妖器胚炼制";G.lastForge=e;storeGear(e);civil12(h,5)
Y42.make(h,e,q);if(q>=3){G.bestForge=Math.max(G.bestForge||0,q);wonder(h,quality[q]+' · '+e.name,q,e.k,'法器出炉','锻造者 '+e.maker,e)}else log(e.maker+' 炼成 '+e.name)
return true}
function practiceCraft(h,j){
G.tallies[j]++
if(j===1&&G.opts.dan){autoCraftPill21(h)}
if(j===2&&G.opts.make){let u=priority()[0],v=Array.from({length:10},(_,k)=>k).sort((a,b)=>gearScore(u.gear?.[a])-gearScore(u.gear?.[b]));smith(h,v[0])}

if(j==16&&G.bag.length){let e=G.bag.find(v=>!v.graded);if(e){e.graded=true;e.mods[0][1]++}}
if(j==19&&!h.fallen)gain(h,8)
if(G.opts.dress&&[2,10,15,17].includes(j))for(let v of priority())optimize(v)}
function odds(h){let v=[87,74,68,57,50,44,39,34,28,23,17][h.lv]??0
let raw=Math.min(97,v+(has41(h,3)?3:0)+sectBuff13(h,10)-Math.ceil((h.sigil?.loss||0)/2)+Math.floor((h.bio.bone-60)/6)+Math.min(12,(h.scars||0)*3)+Math.min(5,G.lv[4])+pillTrialBonus21());return Math.max(raw,Math.min(78,raw+W49.insight(h)))}
function trialInfo(h){return injured(h)?(h.riftRecovery14?'闭关疗伤 · 剩 ':'养伤中 · 剩 ')+leftYears(h)+' 年':h.rolling?'正在渡劫':sealed(h)?block14(h):forecast41(h)+' · 引雷 '+odds(h)+'%'+(G.pills[2]?'（含护劫丹）':'')+(h.lv==2?' · 另判结婴 '+chance(h)+'%':'')+' · '+warning(h)}
function destiny(i){let h=G.people[i];if(normal(h)||borrowable(h))return sky()
panel('天劫 · '+names(i),riskCard41(h)+card('<b>'+stage(h)+'</b>'+track(h.xp,limit(h))+para(trialInfo(h))+para('自动渡劫'+(autoTrial41(h)?'已开启':'暂不引雷')+'，失败保留六成修为。每个游戏年为 6 秒，养伤期间停止修炼、工作和出征。')+group(injured(h)?(h.riftRecovery14?btn('查看闭关疗伤','deepMenu19('+i+')',true):btn('服用血菩丹 · 疗伤','medicate('+i+')',true)):trialReady(h)?btn('引动天劫','checkRisk('+i+')',true):needsDew14(h)?btn('化神机缘 · 太初露','dewGuide14('+i+')',true):btn('服丹','work(1,'+i+')')))+group(btn('掌门令','ordersMenu()')+btn('回人物','profile('+i+')')))}
function medicate(i){let h=G.people[i];if(!h||!injured(h))return note('当前没有需要疗养的伤势');if(!usePill21(i,1,false,true))return;save(true);if(trail.length>1)stepBack();else profile(i,1)}
function beginStorm(i){let h=G.people[i];if(realmWorkBusy34(h)||h.deep19||h.rolling||h.line!=null||h.path.length||h.mode=='做工')return note('请等修士完成当前任务')
if(!trialReady(h))return note('尚未圆满');rollTrial(h);closePanel();zoom=1.35;cam=340+(h.y-340)*compact-280/zoom;left=180+(h.x-180)*compact-180/zoom;draw()}
function rollTrial(h){if(!trialReady(h)||!canTakeTask14(h))return;G.queue=G.queue.filter(i=>i!==h.i);h.rolling={p:odds(h),end:G.time+4.2};if(G.pills[2]>0){consumePill22(2);countPill21(2);log(names(h.i)+' 引动天劫，消耗护劫丹 ×1')}h.mode='渡劫';h.timer=6;h.dir=0;animate(h,3,4.2)}
function resolveStorm(h){
let p=h.rolling.p;h.rolling=null
if(roll(100)<p&&roll(10000)<chance(h)*100){
civil12(h,9);h.lv++;record41('突破',names(h.i)+' · '+h.bio.age+' 岁晋升'+realm[h.lv],h);(h.marks14??={})[h.lv]=h.bio.age;h.sub=h.xp=h.scars=0;Y42.birthStep(h);h.mp=maxi15(h);h.sp=mind15(h);h.warned=null;auto14(h,true);h.passed=(h.passed||0)+1;let rd=rankRegion27(h.world||0);if(rd)rd.fame=(rd.fame||0)+8*h.lv;h.hp=hpmax(h);if(h.lv==1)h.mount=-1;if(h.lv==3){h.mount=-3;try{wonder(h,names(h.i)+' 碎丹成婴',5,12,'元婴异象','霞光贯日，百里灵潮倒灌山门，宗门上下共睹大修士诞生。');if(rd)rd.fame+=20}catch{}}
wonder(h,stage(h),h.lv>=4?5:h.lv>=3?4:3,9,'渡劫成功',h.lv==1?'御剑与御兽已解锁':h.lv==3?'解锁化光飞行':'寿元增长至 '+spanYears(h)+' 岁',undefined,h.lv===3);lifeStart(h)
}else{if(doom12(h))return extinct(h);harm13(h,30);h.xp=Math.floor(limit(h)*.6);h.restUntil=G.time+6*years12(h);h.scars=(h.scars||0)+1;h.mode='养伤';h.hp=1;h.anim=0;chapter(h,'渡劫失败，养伤 '+years12(h)+' 年');delete h.lampRest21;effect(h,'天劫受伤','#ff9977')}
}
function healStorm(h){h.restUntil=0;delete h.riftRecovery14;h.hp=hpmax(h);chapter(h,'伤势痊愈，重返山门');lifeStart(h)}
function autoCare(dt){
if(G.time<G.nextCare)return;G.nextCare=G.time+3
autoPeakPills21();
for(let h of priority()){
autoPillCare21(h);
if(h.deep19||injured(h)||h.rolling||h.line!=null||h.path.length||(h.mode=='做工'||h.mode==='炼丹备药')||h.mode=='返村')continue
if(trialReady(h)&&autoTrial41(h))rollTrial(h)}
if(G.opts.dress&&G.bag.length){let table=loadout49();for(let h of priority())optimize(h,table)}
autoCatch();honors()}

let announces=[],showing=null,toneCtx
addEventListener('pointerdown',()=>{try{toneCtx??=new AudioContext();if(toneCtx.state=='suspended')toneCtx.resume()}catch{}},{passive:true})
function chime(q){if(adPending42||!toneCtx||!G.opts.sound||G.y42?.p6===false||document.hidden)return
for(let [i,hz] of [523,784,1046,1318,1568].slice(0,q>=5?5:3).entries()){let a=toneCtx,o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.105;o.type='sine';o.frequency.value=hz;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0001,.08*W49.volume(2)),t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+1);o.start(t);o.stop(t+1.1)}}
function chapter(h,s){if(h){h.chapters??=[];h.chapters.unshift(h.bio.age+'岁 · '+s);h.chapters.length=Math.min(60,h.chapters.length)}log((h?names(h.i)+' · ':'')+s)}
function wonder(h,title,q,k,type,desc,e,quiet47=false){if(q>=4)notice42(0,title);let v={id:++G.gid,hero:h?.i,who:h?names(h.i):G.sect,title,q,k,type,desc,e:e?.id,year:G.year,x:h?.x??180,y:h?.y??210}
chapter(h,type+' · '+title);G.archive.unshift(v);G.archive.length=Math.min(100,G.archive.length)
if(!quiet47&&patrolContext23===null&&!worldStep49&&(announces.length<4||q>=5||h?.i===G.star)){announces.push(v);announces.sort((a,b)=>b.q-a.q);announces.length=Math.min(6,announces.length)}}
function feed(){
let el=$('prizeBanner');if(!G.y42?.live49){if(!el.hidden)el.hidden=true;announces.length=0;showing=null;return}
if(showing&&clock-showing.at>4.6){el.hidden=true;showing=null}
if(!showing&&announces.length){let v=showing=announces.shift();v.at=clock;el.hidden=false;el.style.setProperty('--t',qcolor[v.q]);el.innerHTML=gearPic(v.k,v.q)+'<span><b>'+v.title+'</b><small>'+v.who+' · '+v.type+'　查看 ›</small></span>';chime(v.q)}
if(!showing)return
let {x,y,q,at}=showing,t=clock-at;if(t>3.5)return
c.save();if(y<340)shrink();c.translate(x,y);c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,sin(t/3.5*P))*.8
let col=qcolor[q],g=c.createLinearGradient(-34,0,34,0);g.addColorStop(0,col+'00');g.addColorStop(.45,col+'b0');g.addColorStop(.5,'white');g.addColorStop(.55,col+'b0');g.addColorStop(1,col+'00');box(-34,-280,68,280,g)
for(let i=0;i<38;i++){let u=(t*65+i*18)%145;orb(32*sin(i*13+t*2),-u,1+i%3,i%3?col:cream)}
c.scale(1,.35);sigil(45+t*10,t,col);c.restore()}
function prizeDetail(id){let v=G.archive.find(a=>a.id===id);if(!v)return historyPage();G.ack=id
let j=G.bag.findIndex(e=>e.id===v.e),u=v.e&&G.people.find(h=>h.gear?.some(e=>e?.id===v.e)),e=u?u.gear.find(e=>e?.id===v.e):G.bag[j]
let h=priority().filter(h=>!e||canWear(h,e)).sort((a,b)=>e?diff(b,e)-diff(a,e):0)[0]
panel(v.type,'<div class=celebrate style="--t:'+qcolor[v.q]+'">'+gearPic(v.k,v.q)+'<h2>'+v.title+'</h2>'+para('第 '+v.year+' 年 · '+v.who)+v.desc+'</div>'+(e?card(detail(e)+(u?'已由 '+names(u.i)+' 入袋':h?'推荐 '+names(h.i)+' · '+ratingDeltaText33(gearRatingDelta33(h,e)):'')):'')+group((v.type.includes('现世')&&catalog.some(a=>a.name===v.title)?btn('查看特性','review('+catalog.findIndex(a=>a.name===v.title)+')',true):v.type==='宗门解锁'?btn('查看解锁','unlocks()',true):u?btn('查看入袋','profile('+u.i+')',true):j>=0?btn('分分宝备','inspectItem('+j+')',true):v.hero!=null?btn('查看弟子','profile('+v.hero+')',true):'')+btn('宗门仙史','historyPage()')))}
const honorsList=['初入仙途','丹道宗师','神兵天降','逆天改命','一剑破万法','百兽之主','千年长生','举宗飞升','万世传承','三界至尊','百业兴旺'],goals=['一人筑基','炼成极品丹药','锻造仙器','双灵根成功结婴','天骄越一小境获胜','集齐六只灵兽','一人年满千岁','十人飞升灵界','一人历经十世','三界共占二十七域','二十二业全部开工']
function honors(){let a=G.people;let marks=[a.some(h=>h.lv>=1),G.bestPill>=3,G.bestForge>=5,a.some(h=>h.lv>=3&&h.bio.grade===2),G.challengeWon,Object.keys(G.pets).length>=6,a.some(h=>h.bio.age>=1000),a.filter(h=>h.world).length>=10,a.some(h=>h.rounds>=9),G.pages.every(d=>(d||G.over).owners.every(r=>!r)),G.tallies.every(n=>n>0)]
marks.forEach((yes,j)=>{if(yes&&!G.medals[j]){G.medals[j]=G.year;G.over.shard+=2;wonder(null,honorsList[j],4,11,'仙史留名','仙晶 +2 · 永久全宗气血 +2')}})}
function historyPage(t=0){G.ack=G.archive[0]?.id;panel('宗门仙史',group(['大事记','成就','图鉴'].map((s,i)=>btn(s,'historyPage('+i+')',i==t)).join(''))+(t===0?(G.archive.map(v=>'<button class=personRow onclick="prizeDetail('+v.id+')">'+gearPic(v.k,v.q)+'<span><b style="color:'+qcolor[v.q]+'">'+v.title+'</b><small>'+v.who+' · '+v.type+'</small></span>第 '+v.year+' 年</button>').join('')||para('极品出炉、越阶胜利、渡劫和飞升将收录于此。')):t===1?card('永久加成　全宗气血 +'+2*Object.keys(G.medals).length)+goals.map((s,i)=>card('<b>'+honorsList[i]+'</b>　'+(G.medals[i]?'第 '+G.medals[i]+' 年达成':'未达成')+para(s))).join(''):card('已收录 '+Object.keys(G.catalog).length+' 件 · 显示最高品质')+Object.entries(G.catalog).map(([n,q])=>'<p style="color:'+qcolor[q]+'">'+quality[q]+' · '+n+'</p>').join('')+para('百业图鉴 · 累计生产批次')+trades.map((s,j)=>btn(s+' ×'+G.tallies[j],'showTrade('+j+')')).join(' ')))}

function sigil(r,t,f){c.save();c.rotate(t);for(let j of [1,.82])stroke(0,0,r*j,0,2*P,f,1.4);c.strokeStyle=f;c.lineWidth=1.3;c.beginPath();for(let j=0;j<=8;j++)c.lineTo(r*.92*cos(j*P*.75),r*.92*sin(j*P*.75));c.stroke();for(let j=0;j<8;j++){c.rotate(P/4);box(r-2,-1,4,3,gold)}c.restore()}
function heavens(h){let t=4.2-h.rolling.end+G.time;c.save();c.translate(h.x,h.y)
for(let j=0;j<8;j++)orb(15*cos(j*4)*2,-84+6*sin(j*8+t),15,'#262443da')
if(t%1.3>.65){c.beginPath();c.moveTo(0,-84);for(let j=0;j<9;j++)c.lineTo(sin(j*17+t*46)*9,-80+j*8);c.strokeStyle='#9765ff';c.lineWidth=6;c.stroke();c.strokeStyle='white';c.lineWidth=2;c.stroke()}
label('渡劫 '+h.rolling.p+'%',0,-111,12,gold);c.scale(1,.45);sigil(30,t,'#e7c1ff');c.restore()}
function castArt(h,m,t){let a=school(h),f=colors[root(h)],x=m.x,y=m.y-15
c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,sin(P*t))*.88
if([1,4,6].includes(a)){x=h.x;y=h.y-10}
c.translate(x,y)
for(let j=0;j<10;j++)orb(30*cos(j*4+t),-t*35+15*sin(j*9),1+j%2,f)
if(a==0||a==3){for(let j=-2;j<=2;j++){c.save();c.rotate(j*.41);c.translate(0,-(1-ease((t-.1)/.65))*72);box(-2,-25,4,27,f);box(-1,-24,2,27,cream);box(-6,-24,12,2,gold);if(a==3){box(-5,-17,10,16,gold);box(0,-15,2,11,'#ac2324')}c.restore()}}
if(a==1){for(let j=0;j<3;j++)stroke(0,0,9+((t+j/3)%1)*35,-P, P,gold,2)}
if(a==2||a==7){for(let j=-1;j<=1;j++){c.beginPath();c.moveTo(j*24,-74);for(let n=0;n<10;n++)c.lineTo(j*(22-n*2)+sin(t*32+j+n*13)*8,-72+n*8);c.strokeStyle=a==7?'#bd51ff':f;c.lineWidth=4;c.stroke();c.strokeStyle='white';c.lineWidth=1;c.stroke()}}
if(a==4)sigil(38,4*t,f)
if(a==5){for(let j=-1;j<=1;j++)stroke(0,0,18+j*5,-3+t*4,-.7+t*4,'#ffb473',3)}
if(a==6){for(let j=0;j<7;j++){c.rotate(2*P/7);box(29,-4,3,10,'#6af692');box(26,0,9,2,cream)}}
c.restore()}
function signatureSkill(h,m,party,dmg){return schoolField31(h,m,party,dmg)}

const compact=.72,mapTop=340-770*compact,mapEnd=mapTop+1080
const fit=(v,l,r)=>Math.min(r,Math.max(l,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function shrink(){c.translate(180,340);c.scale(compact,compact);c.translate(-180,-340)}
function ground(){
if(backdrop.naturalWidth)c.drawImage(backdrop,((G.zone+plane()+(plane()?0:G.area14||0))%3)*512+2,0,508,1024,-180,edit?-430:mapTop,720,edit?800:340-mapTop)
realmGround39(plane(),clock);c.save();shrink();summitDraw17();c.restore()
if(fieldImage.naturalWidth){let k=(G.zone+plane()+(plane()?0:G.area14||0))%3,d=fieldImage.height/3;c.drawImage(fieldImage,0,k*d+3,fieldImage.width,d-6,-180,340,720,mapEnd-340)}
realmWild39(plane(),clock);if(!plane())land14(c);let gm=c.createLinearGradient(0,292,0,388);gm.addColorStop(0,'#1a3d3300');gm.addColorStop(.45,'#1d4235cc');gm.addColorStop(.55,'#1d4235cc');gm.addColorStop(1,'#193f2400');box(-180,292,720,96,gm);if(!plane())drawSectGate14(c);weather39(plane(),clock,mapTop,mapEnd)

}
function randomSite(){
let used=[...G.herds,...G.fronts.filter(f=>f.team.length&&f.cx!=null).map(f=>({x:f.cx,y:f.cy}))]
let p
for(let tries=0;tries<40;tries++){p={x:-85+roll(530),y:438+roll(plane()?343:238)+(!plane()?((G.area14||0)%3)*50:0)};if(used.every(g=>dist(g,p)>Math.max(112,177-tries*2)))break}
return p}
function hatch(type,rank=null,form=null){let p=randomSite(),a=Math.random()*P*2,group={...p,a,rank:rank==null?beastRank(type):fit(rank,...wildBounds20()),form:type===2?(form??(G.herds.some(g=>g.type===2&&g.form===0)?roll(3):0)):0,type,id:++G.wildId,born:G.time,tx:p.x,ty:p.y,next:G.time+2}
group.mob=Array.from({length:type===2?1:3},(_,n)=>{let r=type===2?0:26;return {x:p.x+r*cos(a+n*2.094),y:p.y+r*sin(a+n*2.094),type,hp:1,max:1,cd:1.25+n*.52,hurt:0,attack:0,turn:n}})
G.herds.push(group);return group}
function resetWild(){
G.herds=[];G.wildId=0;G.mark=null;G.refill=G.time+5;G.wildMap=plane()*3+G.zone;G.wildRankSerial20=[0,0,0];G.wildBands20=true
for(let n of [0,1,2,0,1,2,0])hatch(n)}
function initRoam(){
prepareWorld();if(!G.herds)resetWild();else if(!G.wildBands20){G.wildBands20=true;G.wildRankSerial20=[0,0,0];for(let p of G.herds)p.rank=beastRank(p.type);while(G.herds.length<7)hatch(refillType20())}
G.opts.catch??=true;G.opts.blink=true;G.opts.wings=true
G.safeStorm??=G.time>0
for(let f of G.fronts)if(f.team.length){f.angle??=Math.random()*P*2;f.cx??=180;f.cy??=570;if(['集结','出村'].includes(f.phase)&&!f.pack)takeHerd(f)}
}
function roam(dt){
if(G.wildMap!==plane()*3+G.zone)resetWild()
if(G.time>=G.refill&&G.herds.length<7){hatch(refillType20());G.refill=G.time+6}
for(let p of G.herds){if(p.next<G.time){p.next=G.time+4+roll(4);p.tx=fit(p.x+roll(151)-75,-93,455);p.ty=fit(p.y+roll(121)-60,422,790)}
slide(p,p.tx,p.ty,dt*11)
p.mob.forEach((m,n)=>{let a=p.a+n*2.094+sin(G.time*.5)*.7,r=p.type==2?0:27;slide(m,p.x+r*cos(a),p.y+r*sin(a),dt*18)})}}
function wildArt(){
let before=F
for(let p of [...G.herds,...G.fronts.filter(f=>f.pack).map(f=>f.pack)]){
if(!visibleMap43(p.x,p.y,120))continue; F={kind:0,id:p.form||0,stun:0};let marked=p.id===G.mark;if(!inView42(p.x,p.y,125))continue;if(far42()&&!marked&&p.type!==2){if(window.Pavilion51&&window.Pavilion51.active){smallHerd51(p)}else{for(let m of p.mob)box(m.x-2,m.y-2,5,5,"#ffd69a");}continue}
c.save();c.globalAlpha=fit((G.time-p.born)*2,.38,1)
for(let m of p.mob)if(visibleMap43(m.x,m.y,100))idleBeast43(m,p)
if(!duelFront51())label((marked?'追猎 · ':'')+level11(p.rank)+(p.type===2?' '+bossName(F):zoom>.8?' '+wild()[p.type]:''),p.x,p.y-(p.type===2?70:51),zoom<.7?16:10,marked?ink:cream,marked?gold:p.type===2?'#822638eb':'#132735cb')
if(!duelFront51()&&(marked||zoom>1.1)){let v=beast15(p.rank,p.type);label("血 "+pretty13(v.hp)+" · 攻 "+pretty13(v.atk),p.x,p.y-(p.type===2?84:65),10,gold)}if(marked){c.save();c.translate(p.x,p.y);c.scale(1,.55);sigil(53,G.time,gold);c.restore()}
c.restore()}
F=before}
function chooseHerd(x,y){
let p=G.herds.find(g=>g.mob.some(m=>Math.hypot(x-m.x,y-m.y+19)<32)||Math.hypot(x-g.x,y-g.y+68)<28)
if(!p)return
G.mark=G.mark===p.id?null:p.id;if(G.mark)G.auto=true
note(G.mark?'下一支巡山队追猎'+(p.type===2?bossName({id:p.form||0}):wild()[p.type]):'取消追猎');draw()}
function takeHerd(f){
 let q=f.rankHunt25, p=q?G.herds.filter(v=>v.type===q.type&&v.rank===q.floor&&canHunt20(f,v.rank)&&(!q.boss||v.form===0)).sort((a,b)=>a.rank-b.rank||a.born-b.born)[0]:!f.kind&&!f.forceBoss&&G.herds.find(v=>v.id===G.mark&&canHunt20(f,v.rank));
 if(q&&!p)p=hatch(q.type,q.floor,q.boss?0:null)
 // Marked prey is retained for a later capable team; an inappropriate team chooses legal prey.
 if(!p)p=G.herds.filter(v=>v.type===f.type&&canHunt20(f,v.rank)).sort((a,b)=>huntScore(f,a)-huntScore(f,b)||a.born-b.born)[0];
 // Generate a legal local target if all visible groups of the required kind are too high.
 if(!p)p=hatch(f.type,huntGoal20(f))
 if(p.id===G.mark)G.mark=null
 G.herds.splice(G.herds.indexOf(p),1);G.refill=G.time+3;f.enemyRank=p.rank;f.pack=p;f.formWild=p.form||0;f.type=p.type;f.cx=p.x;f.cy=p.y;f.angle=p.a;enterRace16(f,p)
}
function nest(f){return [f.cx??180,f.cy??590]}
function stance(f,j){let t=f.angle+j*2*P/3;return [f.cx+cos(t)*65,f.cy+sin(t)*54]}
function situate(){
let p=F.pack;F.pack=null
if(!p)return
F.mob=F.mob.map((m,j)=>Object.assign(p.mob[j],m,{x:p.mob[j].x,y:p.mob[j].y,homeX:p.mob[j].x,homeY:p.mob[j].y}))
}
function circle(dt){
for(let f of G.fronts){if(f.phase!='交战')continue
let foes=f.mob.filter(m=>m.hp),team=f.team.map(i=>G.people[i]).filter(h=>h.hp)
if(!team.length||!foes.length)continue
f.cx=foes.reduce((n,m)=>n+m.x,0)/foes.length;f.cy=foes.reduce((n,m)=>n+m.y,0)/foes.length
for(let [j,m] of foes.entries())if(!f.stun||f.stun<0){
if(m.type==2)continue
let h=team[(m.turn+j)%team.length],a=f.angle+j*2+G.time*.65
slide(m,fit(h.x+32*cos(a),-112,475),fit(h.y+28*sin(a),408,803),dt*22)}
for(let [j,h] of team.entries()){
let m=foes[(h.slot+Math.floor(h.strike/3))%foes.length],a=f.angle+h.slot*2.094+sin(G.time*.83+j)*.6+(G.time-f.started)*.24
let r=([0,1,7].includes(school(h))?40:69)+(m.type===2?11:0)
let x=fit(m.x+r*cos(a),-145,508),y=fit(m.y+.84*r*sin(a),395,828)
if(!h.anim&&dist(h,m)>98)blink(h,x,y,true)
slide(h,x,y,dt*(h.anim?15:86));h.dir=Math.abs(m.x-h.x)>Math.abs(m.y-h.y)*.65?(m.x<h.x?3:1):(m.y<h.y?2:0)
}
}}
function meet(pack){
 let lv=pack[0].enemyLv,ids=pack.map(f=>f.id+':'+f.started).join('-'),spots=G.linkSpots20??={};
 if(spots[lv]?.ids!==ids)spots[lv]={ids,x:pack.reduce((s,f)=>s+f.mob[0].x,0)/pack.length,y:pack.reduce((s,f)=>s+f.mob[0].y,0)/pack.length,a:Math.random()*P*2};
 return spots[lv]
}

const riskDeath=[0,0,3,5,8,12,16,20,24,28,32,36]
function deathRate(h){return G.people.filter(v=>!v.fallen).length<=1?0:riskDeath[h.lv]}
function warning(h){return '失败养伤 '+years12(h)+' 年'+(h.lv>=2?' · 失败后陨落 '+deathRate(h)+'%':'')}
function extinct(h){farewell41(h,'渡劫陨落');
let i=h.i;release40(h);h.fallen=true;drop16(h,'雷劫');h.cause='雷劫';h.mode='陨落';h.hp=0;h.path=[];h.line=null;h.mortality=G.time;h.anim=0;h.pending=null;G.queue=G.queue.filter(j=>j!=i);G.focus=G.focus.filter(j=>j!=i)
unlinkMate14(h,'此世终结')
chapter(h,realm[h.lv]+'后期未渡过雷劫，身陨道消');wonder(h,'天劫陨落',5,6,'雷劫','英魂已入册。可在江湖恩怨中寻回储物袋。');save()}
function checkRisk(i){let h=G.people[i];if(!deathRate(h))return beginStorm(i)
panel('生死天劫',card('<b>'+names(i)+' · '+stage(h)+'</b>'+para(trialInfo(h))+'<p class=warning>若陨落，仍会丢失储物袋、解除道侣及灵宠契约。TapTap内符合条件者可自愿观看广告还魂，本世限一次；寿尽或主动坐化不可还魂。</p>')+group(btn('暂缓','stepBack()',true)+btn('确认引雷','beginStorm('+i+')')))}
function returnGear(i){let h=G.people[i];if(!h.fallen)return;for(let e of h.gear||[])if(e){e.lock=true;storeGear(e)}h.gear=[];save();memorial(i)}
function autoCatch(){
if(!G.opts.catch||G.time<(G.catchAt||0))return
G.catchAt=G.time+7
let list=G.tracks.map((n,j)=>j).filter(j=>G.tracks[j]>0&&(G.pets[j]?.lv||0)<5&&G.pills[3]>=(petBoss(j)?2:1))
list.sort((a,b)=>(G.pets[a]?.lv||0)-(G.pets[b]?.lv||0)||b-a);let j=list[0]
if(j==null)return
G.tracks[j]--;consumePill22(3,petBoss(j)?2:1);countPill21(3,petBoss(j)?2:1);G.pets[j]??={lv:0,trust:0}
let p=G.pets[j];p.lv++;p.trust=Math.max(1,p.trust||0);caught12(j);seed40(j)
if(G.pet<0)G.pet=j
let s=familiars[j]+' · '+p.lv+' 星';if(p.lv===1||p.lv===5)wonder(null,s,j>=3?4:3,9,'御兽堂捕获','已自动驯服，前往万灵榜选择契主。');else log('自动捕获 '+s)
}
const styles=['流火金羽','青鸾灵翼','太虚星翼']
function leapKind(h){return h.lv>=4||h.bio.grade===4||has(h,10)||has(h,11)}
function wingsOf(h){return h.lv>=1||leapKind(h)?h.i%3:-1}
function blink(h,x,y,combat=false){
if(!leapKind(h)||h.nextBlink>G.time||dist(h,{x,y})<(combat?65:112)||h.delay>0)return false
h.flashStep={x:h.x,y:h.y,toX:x,toY:y,t:G.time};h.x=x;h.y=y;h.nextBlink=G.time+6;h.shifts=(h.shifts||0)+1;return true}
function echo(h){
let p=h.flashStep;if(!p)return
let t=(G.time-p.t)/.55;if(t>=1)return
let col=colors[root(h)];for(let [x,y] of [[p.x,p.y],[p.toX,p.toY]]){
c.save();if(y<340)shrink();c.translate(x,y-16);c.globalCompositeOperation='lighter';c.globalAlpha=1-t;sigil(8+24*t,5*t,col)
for(let j=0;j<14;j++){c.rotate(2*P/14);box(12+29*t,-1,12*(1-t),1.5,j%3?col:cream)}
c.restore()}}
function feathers(h,x,y,k,t){
if(!G.opts.wings||!h||wingsOf(h)<0||h.fallen)return
let n=wingsOf(h),[a,b,d]=[['#fff7bd','#ffb539','#dd4638'],['#e3ffff','#47f4e0','#2367aa'],['#f5e6ff','#d593fe','#6256cc']][n]
c.save();c.translate(x,y-12*k);c.scale(k,k)
for(let r of [-1,1]){c.save();c.scale(r,1);c.rotate(-.14+.21*sin(5*t+h.i))
for(let j=0;j<5;j++){
let len=16-j*1.45,yy=-15+j*5
for(let u=1;u<=len;u++){let v=u/len,z=yy*v+sin(v*P)*1.6;box(3+u,z,2,3.2,d);box(3+u,z,1.5,1.8,b);if(j<3)box(3+u,z-.5,1,1,a)}
box(len+4,yy,1.5,1.5,a)}
for(let j=0;j<4;j++)box(7+j*4,-10+sin(j*4+t*3)*7,1,1,a)
c.restore()}c.restore()}

const tierName=['普通','精良','稀有','绝品','天赐'],tierColor=['#c0d4d6','#82e7ac','#76caff','#e49fff','#ffcf66']
function affixRoll(q){
let r=roll(100),k=r<25?0:r<50?1:r<70?2:r<85?3:r<95?4:5
let n=roll(1000),s=n<10?4:n<60?3:n<200?2:n<500?1:0
let v=Math.floor(([1,3,5,8,12][s]+roll([2,2,3,4,5][s])+Math.floor(q/2))*[1,5,1.25,.85,.65,.55][k])
return [k,Math.max(1,v),s]}
let slotI=0,slotK=0,chosenMod=0
const currentItem=()=>slotK===10?G.people[slotI].sigil.gem13:G.people[slotI]?.gear?.[slotK],popup=()=>$('rinse')
function hideItem(){if(popup().open)popup().close()}
function closeSlot(){hideItem();if(slotK===10)return shrine(slotI);profile(slotI)}
function slotView(i,k,j=0){
let changed=!popup().open||slotI!==i||slotK!==k||chosenMod!==j
slotI=i;slotK=k;chosenMod=j
let h=G.people[i],e=currentItem(),s=chosenMod,trial=e?.rolls?.[s],at=popup().scrollTop,detailOpen=!changed&&Array.from(popup().querySelectorAll('details')).some(d=>d.open&&d.querySelector('summary')?.textContent.includes('基础词条洗练'))
let content='<div class="row rinseHead"><b>'+names(i)+' · '+kinds[k]+'</b>'+btn('完成','closeSlot()',true)+'</div>'
if(!e)content+=card('此处尚无法宝'+para('随队讨妖并夺得战利品，优先放入参战弟子的空位。也可用妖器胚炼制。')+btn('前往讨妖','hideItem();fieldMenu()',true))
if(e){
if(k<10)normalizeGear30(e);let r=charts[plane()][4][2]
content+=(k<10?perf15(h,e)+tools42(h,e)+toolPanel15(h,e):'')+'<div class=row>'+(k<10?token15(k,e.q):gearPic(k,e.q))+'<div style="flex:1">'+itemText(e)+'<small style="display:block">'+e.base.map(fmt).join(' · ')+'</small></div>'+btn(e.lock?'解锁':'锁定','lockAt('+i+','+k+')')+'</div>'+
polishView(e)+'<details '+(trial?.length||detailOpen?'open':'')+'><summary>基础词条洗练 · 另选一条</summary>'+group(e.mods.map((a,n)=>btn('词条 '+(n+1)+'　'+fmt(a)+(e.rolls?.[n]?.length?' ◆':''),'slotView('+i+','+k+','+n+')',s===n)).join(''))+
'<div class=stockline>玄铁 '+G.ore+'　妖核 '+G.core+'　仙晶 '+G.over.shard+'　'+r+' '+G.goods[2]+'</div>'+
(e.lock?para('法器已锁定，解锁后才可洗练或替换。'):trial?.length?'<p>选择一条替换「'+fmt(e.mods[s])+'」，其余候选将消失。<br><b>保存消耗 1 仙晶 + 1 '+r+'</b></p>'+trial.map(([k,v,t],n)=>'<button class=offer onclick="adopt('+n+')"><span style="color:'+tierColor[t]+'">'+tierName[t]+'</span><b>'+fmt([k,v])+'</b><span>'+ratingDeltaTag33(washRating33(h,e,s,[k,v,t]))+' · 保存 ›</span></button>').join('')+group(btn('放弃本批，保留原词条','discardAsk()')):para('每次消耗 2 玄铁、1 妖核。选定时另需 1 仙晶和 1 '+r+'。')+group([1,5,10].map(n=>btn('洗 '+n+' 次','batchRoll('+n+')',n===5)).join('')))+
'<details><summary>概率、数值与材料来源</summary>'+para('锋、岩、炎、玄、星、月六类器纹影响催动倍率、资源消耗、暴击与附加效果；不提供常驻属性。普通 50% · 精良 30% · 稀有 14% · 绝品 5% · 天赐 1%。')+para('仙晶来自行会订单或珍材炼化。'+r+'来自本界第三驻地讨妖或九域领地产出。候选随法器保存，关闭后仍可选择。')+'</details></details>'
}
let list=G.bag.filter(v=>v.k===k&&canWear(h,v)).sort((a,b)=>gearRatingDelta33(h,b)-gearRatingDelta33(h,a))
content+=group((e?btn('放回宝库 · '+ratingDeltaText33(gearRatingDelta33(h,null,k)),'unwear('+i+','+k+')'):'')+btn('前往炼器','hideItem();work(2,'+i+')'))+para('可替换法器 · 综合战力变化 · '+list.length+' 件')+list.map(v=>card(itemText(v)+detail(v)+perf15(h,v)+group(btn('入袋 · '+ratingDeltaText33(gearRatingDelta33(h,v)),'putOn('+i+','+G.bag.indexOf(v)+')',gearRatingDelta33(h,v)>0)))).join('')
popup().innerHTML=content+'<p id=advice hidden></p>';if(!popup().open)popup().showModal();popup().scrollTop=changed?0:at
}
function tell(s){$('advice').hidden=false;$('advice').textContent=s}
function batchRoll(n){
let e=currentItem();if(!e||e.lock||![1,5,10].includes(n)||e.rolls?.[chosenMod]?.length)return
if(G.ore<2*n||G.core<n)return tell('本批需要 '+2*n+' 玄铁和 '+n+' 妖核')
G.ore-=2*n;G.core-=n;e.rolls??={};e.rolls[chosenMod]=Array.from({length:n},()=>affixRoll(e.q));save();slotView(slotI,slotK,chosenMod)
}
function discardAsk(){tell('本批材料不退回。');$('advice').innerHTML+=btn('确认放弃','discardRolls()')}
function discardRolls(){delete currentItem().rolls[chosenMod];save();slotView(slotI,slotK,chosenMod)}
function adopt(n){
let h=G.people[slotI],e=currentItem(),v=e?.rolls?.[chosenMod]?.[n];if(!v||e.lock)return
if(G.over.shard<1||G.goods[2]<1)return tell('材料不足，候选已保留。需要 1 仙晶和 1 '+charts[plane()][4][2])
let before=combatRating33(h);G.over.shard--;G.goods[2]--;e.mods[chosenMod]=v.slice(0,2);delete e.rolls[chosenMod];h.hp=Math.min(h.hp,hpmax(h))
chapter(h,e.name+' 洗得'+tierName[v[2]]+' · '+fmt(v))
if(v[2]>=3)wonder(h,fmt(v),v[2]+1,e.k,tierName[v[2]]+'词条',e.name,e)
save();slotView(slotI,slotK,chosenMod);tell('已保存 '+fmt(v)+' · '+ratingDeltaText33(combatRating33(h)-before))}
function pending(e){return !!e?.try11||Object.values(e?.rolls||{}).some(a=>a?.length)}

const arms=splitWords('剑 拳套 法杖 符笔 阵盘 驭铃 药鼎 魔镰')
function roots11(b){
if(b.elements){if(b.elements.length===1&&b.grade>=3)b.grade=b.bone+b.mind>=165?4:3;return b.elements}
if(b.grade>=3)b.grade=b.bone+b.mind>=165?4:3
let a=[b.root],pool=[0,1,2,3,4].filter(j=>j!==b.root)
while(a.length<Math.max(1,4-b.grade))a.push(pool.splice(roll(pool.length),1)[0])
return b.elements=a}
function geniusTier14(b){if(!b)return 0;let e=roots11(b),sum=(b.bone||0)+(b.mind||0);return e.length===1&&b.grade>=3?(sum>=182?2:sum>=165?1:0):0}
function badge11(b){let t=geniusTier14(b);return t?'<span class="glint g4">✦'+(t===2?'极品天骄':'天骄')+'</span> ':''}
function rootLine(b){return roots11(b).map(n=>roots[n]).join('')+' · '+gradesR[b.grade]}
function rootExplain(b){return '<b>'+badge11(b)+rootLine(b)+'</b>'+para('潜力 '+(b.bone+b.mind)+'/200　修炼倍率 ×'+[.085,.65,1,1.42,1.7][b.grade])+para('单属性天灵根，根骨与悟性合计 165 为天骄、182 为极品天骄，只可在同一大境界内越一个小境界。四属性伪灵根修行缓慢，止于筑基后期。')}
function fitWeapon(e,k){return convert15(e)}
function gearMinLv22(e){return [0,0,0,1,2,5,9][e?.q??0]??Infinity}
function canWear(h,e){return !!h&&!h.fallen&&!!e&&Number.isInteger(e.k)&&e.k>=0&&e.k<10&&h.lv>=gearMinLv22(e)}
function canChangeGear22(h){return h&&!h.realmJourney34&&!h.fallen&&!h.deep19&&!h.rolling&&!injured(h)&&h.line==null&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&!spar15&&!riftActive14}
function prepareWorld(){
G.maxGrade12=Math.max(sect12(),...(G.pages||[]).map(d=>d?.grade||0))
G.hoard??=[];while(G.hoard.length<catalog.length)G.hoard.push(0);G.jade??=3;G.quench??=12;G.challengeLevel=Math.min(1,G.challengeLevel||0)
G.tracks=Array.from({length:30},(_,j)=>G.tracks[j]||0)
for(let h of G.people){birthGem(h);if(h.gear?.[0]?.job==null&&h.gear?.[0])fitWeapon(h.gear[0],school(h))}
for(let e of [...G.bag,G.over.auction?.item].filter(Boolean))if(e.k===0&&e.job==null)fitWeapon(e,({剑:0,刃:7,弓:5,枪:1,戟:1})[e.name.at(-1)]??0)
for(let p of G.herds||[])p.rank??=0
for(let f of G.fronts){if(f.pack)f.pack.rank??=0;f.enemyRank??=f.enemyLv*3||0}}
function daily(){
initLifeStone14();
let d=Math.floor(G.time*6)
if(G.day11===d)return;G.day11=d
for(let k=0;k<G.people.length;k++){let h=G.people[(k+d)%G.people.length];if(h.fallen)continue;birthGem(h)
let b=h.sigil;if(!b.bound||b.last>=d)continue
if(b.auto&&!injured(h)&&!h.rolling&&(b.left>0||spendLifeStone14(1))){if(!(b.left>0)){b.left=3;G.sales++}b.left--;b.heat=Math.min(100,b.heat+.25);b.days+=10;if(b.days%30===0)civil12(h,10)}
else b.heat=Math.max(0,b.heat-.12)
if(!b.heat&&d%36===0)harm13(h,5);h.hp=Math.min(h.hp,hpmax(h));b.last=d}}
function toggleDay(i){let s=G.people[i].sigil;s.auto=!s.auto;save();shrine(i)}
function warm(i){let s=G.people[i].sigil;if(s.heat>=100)return note('灵性已满');if(!pay(0,3))return;s.heat=Math.min(100,s.heat+20);save();shrine(i)}
const gateNeed={diplomacy:2},gates=['本命温养 · 古宝 · 万灵榜 · 基础拍卖 · 宗门大比','灵宝以上淬炼 · 古宝竞拍','锁定词条 · 外交','通天灵宝认主','十连淬炼','玄天至宝认主']
function gateStrip(){return group(btn(grades[G.grade]+' · 晋升','sect()',true)+btn('解锁路线','unlocks()'))+para(G.grade<5?'下阶 · '+gates[G.grade+1]:'圣地 · 全部开放')+group(btn('万宝录','collection()')+btn('万灵榜','menu40()'))}
function unlocks(n=-1){G.newUnlock=false;panel('宗门 · 解锁预告',group(btn('宗门晋升','sect()',true)+btn('驻地行旅','regions()')+btn('万宝录','collection()'))+gates.map((s,k)=>{let q=rankPlan14(k);return card('<b class="'+(G.grade>=k?'glint g3':'')+'">'+(G.grade>=k?'◆ 已开':'◇ 待开')+'　'+grades[k]+(n==k?'　← 所需':'')+'</b>' +para(s)+(q?rankPreview27(k):'')+(q&&k>G.grade?para('自动核实三界在世修士：主峰 '+rankStage14(q.prime)+'，辅佐 '+q.supportCount+' 名'+rankStage14(q.support)+'及以上 · 在世弟子 '+q.live+' / 新增 '+q.novices)+para('经营满 '+q.dwell+' 年 · '+q.zoneName+' 巡猎 '+q.wins+' 胜 / 首领 '+q.bosses+' 胜 · 声望 '+q.fame+' · 初品灵石 '+q.cash)+(k===5&&!plane()?para('须首次偷渡打通人界灵脉'):''):''))}).join(''))}
function wakeGate(n){unlock14(3);G.maxGrade12=sect12();G.newUnlock=true;wonder(null,grades[n]+' · '+gates[n],5,9,'宗门解锁',gates[n]);save()}

const relicTitles=['古宝','通天灵宝','玄天至宝'],minSect=[0,3,5]
const prefixes=splitWords('栖鹭 雾帆 桐雨 澄弦 松烬 碎萤 逐汐 眠砂 叠岫 鲛泪 藏虹 霁野 流瓷 渡鸦 霜鹿 栖曜 归雁 溯夜 织云 青冥 落鲸 回澜 苍桐 隐鳞 浮岚 晦朔')
const supreme=splitWords('问潮斩夜剑 崩岳擂天臂 雨歇悬河杖 执白绘世毫 七宿照墟盘 逐魂听海铃 岁木衔春炉 暮鸦摘辰镰 寒渊栖日剑 归雁引霄杖')
const catalog=Array.from({length:210},(_,i)=>{
let t=i>=200?2:i>=100?1:0,k=t==2?[0,1,2,3,4,5,6,7,0,2][i-200]:i%8
let p=i<50||i>=100&&i<108?0:i<83||i>=108&&i<148||i===201||i===204?1:2
let n=t==2?supreme[i-200]:prefixes[Math.floor(i/8)]+['裁风剑','裂石臂','流霞杖','点烟毫','定川盘','啼音铃','凝芳炉','采月镰'][k]
return {id:i,t,k,p,name:n,fx:(i+Math.floor(i/8))%6,v:[6,19,46][t]+p*3+Math.floor(i/8)%4}})
// Append rather than renumber the original unique treasures.
const addedAncientNames22=splitWords('青霞 寒岫 琉光 暮云 澜息 雪魄 赤霜 清漪 苍梧 枕月 流萤 烟篆 凝露 尘星 紫竹 逐潮 岩泉 悬露 霜翎 归泉 云阙 烛幽 碧岚 幽汐')
for(let j=0;j<24;j++){let k=j%8,p=Math.floor(j/8);catalog.push({id:210+j,t:0,k,p,name:addedAncientNames22[j]+['灵剑','护臂','星杖','符毫','阵盘','引铃','丹炉','灵镰'][k],fx:j%6,v:8+p*3,added22:true})}
const isSupreme22=id=>catalog[id]?.t===2,isUnique22=id=>!!catalog[id]?.t
const attr11=splitWords('锋纹 岩纹 炎纹 玄纹 星纹 月纹'),stat11=(k,v)=>attr11[k]+' '+v+'阶'
function extra11(a){return Math.round(a.v*[.65,4,.9,.22,.25,.2][a.fx])}
function boon(){return 0}
function owner11(id){return G.people.filter(h=>((!h.fallen||h.sigil?.bound)&&h.ancient===id)||(!h.fallen&&h.bindPending13?.id===id&&h.bindPending13.rounds===(h.rounds||0)&&!privateAncientCount24(h,id)))}
function bind11(id,i){
let h=G.people[i],a=catalog[id];if(h.fallen||h.deep19)return
if(h.sigil.bound||h.bindPending13)return note('本命不可更改；待结契可在本命页取消')
if(h.ancient===id){delete h.ancient}else return bindAsk13(i,id)
h.hp=Math.min(h.hp,hpmax(h));h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h));save();review(id,i)}
function review(id,i=-1){
let a=catalog[id],used=owner11(id),free=G.hoard[id]-used.length
panel(relicTitles[a.t]+' · 认主',card('<div class=crest>'+relicIcon39(a)+'<div><b class="glint g'+(2+a.t)+'">'+a.name+'</b>'+para(realmTag(a)+' · '+schoolName[a.k]+'专属 · '+(a.t?'本存档唯一':'可重复获得'))+'</div></div>'+para('认主后按特性条件触发')+record12(a)+relicShopPreview33(a)+para('持有 '+G.hoard[id]+'　闲置 '+free+'　'+grades[minSect[a.t]]+'认主')+para(a.t?(worldRelicOwner28(id)?'当前由'+worldFactionName28(worldRelicOwner28(id).world,worldRelicOwner28(id).faction)+'持有，全存档唯一，可前往争霸争夺。':'击败对应界域的妖王或空间节点首领有机会获得。'):'本界巡山、妖王掉落或宗门商店选购。'))+priority().filter(h=>school(h)===a.k).sort((u,v)=>(v.i===i)-(u.i===i)).map(h=>card('<b>'+names(h.i)+'</b>　'+(catalog[h.ancient]?.name||'未配宝')+para(soulText15(h,a))+relicPreview33(h,a)+group(h.sigil?.bound?btn(h.ancient===id?'本命 · 查看':'已有本命','shrine('+h.i+')'):h.ancient===id||privateAncientCount24(h,id)||free&&sect12()>=minSect[a.t]?btn('结为本命','bindAsk13('+h.i+','+id+')',true):''))).join('')+group(btn('返回上页','stepBack()')+btn('同门宝物','collection('+a.t+','+i+')')+btn('开山收徒','recruit()')))}
let relicTerm22='',relicPage22=0,relicSig22='';
function relicSearch22(t,i,p,have,kind){relicTerm22=$('relicWord22').value.trim();relicPage22=0;collection(t,i,p,have,kind)}
function collection(t=0,i=-1,p=-1,have=false,kind=0,page=null){
if(t>0||!t&&kind===3)kind=0
let sig=[t,i,p,have,kind].join(',');if(sig!==relicSig22){relicPage22=0;relicSig22=sig}
if(page!==null)relicPage22=page;
let h=G.people[i],list=catalog.filter(a=>(!relicTerm22||(a.name+' '+a.gift.title+' '+schoolName[a.k]+' '+realmTag(a)).includes(relicTerm22))&&a.t===t&&(!kind||a.gift.type===["","战斗","百业","专属"][kind])&&(p<0||source12(a,p))&&(!h||a.k===school(h))&&(!have||G.hoard[a.id]))
let show=(a,b=i,d=p,g=have)=>'collection('+[a,b,d,g,kind].join(',')+')'
let count=Math.max(1,Math.ceil(list.length/18));relicPage22=Math.max(0,Math.min(count-1,relicPage22));
let args=[t,i,p,have,kind].join(','),pager=group(btn('上一页','collection('+args+','+Math.max(0,relicPage22-1)+')')+para('第 '+(relicPage22+1)+' / '+count+' 页')+btn('下一页','collection('+args+','+Math.min(count-1,relicPage22+1)+')'));

panel('万宝录',group(btn('八脉寻宝 · 人界每脉双宝','hunt12()',true))+group(relicTitles.map((s,j)=>btn(s,show(j),t===j)).join(''))+group([...planes,'三界'].map((s,j)=>btn(s,show(t,i,j===3?-1:j),p===(j===3?-1:j))).join(''))+group(btn(h?schoolName[school(h)]+' · 看全部':'按当前弟子筛选',show(t,h?-1:focusId),!!h)+btn(have?'已拥有':'只看持有',show(t,i,p,!have),have))+giftList12(t,i,p,have,kind)+para((t?'本存档每件仅一份':'古宝可重复掉落')+' · '+grades[minSect[t]]+'认主 · 永久绑定，认主资格跨界保留')+
'<div class="filter22"><input id="relicWord22" placeholder="搜索宝物名称 / 特效 / 流派" onchange="relicSearch22('+args+')">'+btn('搜索','relicSearch22('+args+')')+btn('清除',"relicTerm22='';relicPage22=0;collection("+args+")")+'</div>'+pager+'<div class="book11">'+list.slice(relicPage22*18,(relicPage22+1)*18).map(a=>'<button class="'+(G.hoard[a.id]?'lit11':'')+'" onclick="review('+a.id+','+i+')">'+relicIcon39(a)+'<small>'+realmTag(a)+' · '+schoolName[a.k]+'</small><b>'+a.name+'</b><small class=gift12>'+a.gift.title+'</small>'+relicListRating33(a)+'<small>'+(G.hoard[a.id]?'◆ ×'+G.hoard[a.id]:worldRelicOwner28(a.id)?'外宗持有':'未得')+'</small></button>').join('')+'</div>'+(list.length?pager:para('暂无匹配宝物，试试其他筛选。')));$('relicWord22').value=relicTerm22}
function drop11(t,p,sure=false){
let list=catalog.filter(a=>a.t===t&&source12(a,p)&&(!t||!worldUniqueOwned28(a.id)))
if(!list.length)return false
let a=(sure&&list.find(v=>v.k===G.seek12))||list[roll(list.length)];G.hoard[a.id]++
if(t&&G.hoard[a.id]===1){notice42(1,a.name);Y42.state().rare=(Y42.state().rare||0)+1}if(t||G.hoard[a.id]===1)wonder(null,a.name,3+t,9,relicTitles[t]+'现世',planes[p]+' · '+schoolName[a.k]+'专属，前往宝库万宝录认主。')
else log('古宝 · '+a.name+' ×'+G.hoard[a.id])
return true}
function loot11(boss){
let p=plane(),lv=F.enemyLv??0;G.quench+=boss?6:2;if(boss||roll(10)===0)G.jade++
if(boss&&p===0&&lv>=2&&humanLoot12())return
if(boss&&p&&lv>=(p===1?5:9)&&roll(100)<(p===1?2:6)&&drop11(2,p))return
if(boss&&p&&lv>=(p===1?5:9)&&roll(100)<[10,19,27][p]&&drop11(1,p))return
if(roll(100)<(boss?45:F.type===1?20:10)||!G.wins)drop11(0,p)}
familiars.push(...splitWords('玉耳兔 灵火鸦 玄冰貂 青翼虎 云海鲸 赤霄隼 星纹豹 九色鹿 天河鲲 金睛猿 雷鸣鹏 月影蛟 玄武 灵虚凤 仙露白泽 太阳金乌 太阴玉蟾 九霄应龙 紫电狻猊 混沌饕餮 瑶池青鸾 焚世朱雀 镇天麒麟 太初神龙'))
const petZone=j=>j%10%3,petBoss=j=>j%10>=3&&j%10<=5||j%10===9
function track11(b){let a=familiars.map((_,j)=>j).filter(j=>Math.floor(j/10)===plane()&&petZone(j)===G.zone&&petBoss(j)===b);return a[roll(a.length)]}
function petPlace(j){return planes[Math.floor(j/10)]+' · '+charts[Math.floor(j/10)][0][petZone(j)]+(petBoss(j)?'妖王':'野怪')}
function petSkill(j){return ['群疗','灼烧','定身'][j%3]+([' · 护盾',' · 破甲',' · 引雷'][j%6-3]||'')+'　灵力 +'+petAmp(j)}
function petAmp(j){return Math.floor(j/10)*4+Math.floor(j%10/3)+(petBoss(j)?2:0)}
const mandateText=['斩界剑鸣 · 每三击增伤 42%，并对同阶敌群追加该击基础攻击的 16%','山岳镇身 · 每三击恢复自身 35 基础气血','悬河星坠 · 神通对同阶活敌追加 36 基础伤害','白毫封疆 · 神通定身 1.5 秒','七宿结界 · 神通施展全队护盾 3.5 秒','听海引灵 · 每三击重置灵兽冷却，并增伤 24%','春木回天 · 神通回复全队各 42 基础气血','摘辰断魂 · 目标半血以下增伤 48%','寒渊问道 · 普攻增伤 36%','引霄雷歌 · 神通增伤 34%，天雷充能 +25']
function mandate(h,m,n,skill,party){
if(!wearing(h,h.ancient)||!awakened(h)||!isSupreme22(h.ancient)||!strikeOK(h))return n
let j=h.ancient-200,fire=[h.strike%3===0,h.strike%3===0,skill,skill,skill,h.strike%3===0,skill,m.hp<m.max*.5,!skill,skill][j]
if(!fire||h.mandate21>G.time)return n
h.mandate21=G.time+5
if(j===0){for(let v of F.mob)if(v!==m&&v.hp)injure(v,n*.16,h);n*=1.42}
if(j===1)patchHP13(h,35)
if(j===2)for(let v of F.mob)if(v.hp)injure(v,36,h)
if(j===3)F.stun=Math.max(F.stun,1.5)
if(j===4)F.shield=Math.max(F.shield,3.5)
if(j===5){F.petCD=0;n*=1.24}
if(j===6)heal12(party,42)
if(j===7)n*=1.48
if(j===8)n*=1.36
if(j===9){n*=1.34;F.charge=Math.min(100,F.charge+25)}
effect(h,mandateText[j].split(' ')[0],gold)
return n}
const mark11=[
['0000000000aa','000000000aca','00000000acb','0000000acb','000000acb','00d00acb','00ddacb','000ddb','000bdd','00b00dd','0b','d'],
['00000dd0dd','0000dcddcad','00dddbddbad','0dcbdbddbad','0dbbbbbbbbd','0dbbdaaadbd','0dbdacadabd','00dbdaaabd','000dbbbbd','000dddddd','000dbbbbd','000dddddd'],
['00000aa','0000adca','0000accaa','0000adaada','00000daaba','000000dd','00000dd','0000dd','000dd','00dd','0dd','d'],
['000000000dd','00000000dd','0000000dbd','000000dbd','00000dbd','0000dbd','000ddd','00dedd','00acd','0acc','0ab','b'],
['0000dddd','00ddaaaadd','0daabddb aad'.replace(' ',''),'0dadbaabd ad'.replace(' ',''),'dabdcaaadb ad'.replace(' ',''),'dadaccccadad','dadaccccadad','dabdaaacdbad','0dadbaabdad','0daabddbaad','00ddaaaadd','0000dddd'],
['00000dd','0000daad','00000dd','000ddddd','00dacaaad','00dacbbbd','00dbbcaad','0dacaaaabd','ddbbbbbbbdd','0000ddd','00000d','0000aa'],
['000cc00cc','0d0acceca0d','0ddbbbbbddd','ddaaaaaaaaadd','d0dbbbbbbd0d','dddacccaaddd','00dacbbbad','00dbbaabbd','000dddddd','000d0000d','00dd0000dd'],
['00dddddd','0daccccadd','daabbbbbbdd','b000000dd0dd','000000dd000b','00000dd','0000dd','000dd','00dd','0dd','dd']]
const pix11={}
function icon11(j,q){
if(j==null||!mark11[j])return gearPic(0,q)
let key=j+'_'+q
if(!pix11[key]){
let a=document.createElement('canvas');a.width=a.height=18;let t=a.getContext('2d')
let s=mark11[j];for(let edge of [true,false])s.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='0')return
t.fillStyle=edge?'#071921':({c:'#fffad3',a:qcolor[q],b:'#43829c',d:'#efb353',e:'#ff8552'})[v]
t.fillRect(x+3-edge,y+3-edge,edge?3:1,edge?3:1)}));pix11[key]=a.toDataURL()}
return '<span class="gem" style="--t:'+qcolor[q]+';background-image:url('+pix11[key]+');background-size:100%;image-rendering:pixelated"></span>'}

const step11=h=>h.lv*3+(h.sub||0),cap11=h=>Math.min(3*h.lv+2,step11(h)+(h.bio.grade===4?1:0)),level11=r=>realm[Math.floor(r/3)]+['初','中','后'][r%3]
function realmFloor37(p){return [0,12,24][p]}
function wildBounds20(){return [realmFloor37(plane()),[G.link14?14:12,26,35][plane()]]}
function refillType20(){
 let target=[3,2,2],counts=[0,0,0];for(let p of G.herds)counts[p.type]++;
 return [0,1,2].sort((a,b)=>(target[b]-counts[b])-(target[a]-counts[a])||a-b)[0]
}
function beastRank(type){
 let [base,max]=wildBounds20(),ranks=G.people.filter(h=>!h.fallen&&patrolWorld23(h)===plane()).map(step11).filter(r=>r>=base).sort((a,b)=>a-b);
 let high=fit((ranks.at(-1)??base)+(type===2?1:0),base,max),spread=high-base,serial=G.wildRankSerial20??=[0,0,0],n=serial[type]++;
 // Cycle distinct rank bands, not just a random sample of the four highest disciples.
 // Bosses alternate lower and upper first, so both types remain represented from map entry.
 let band=(type===2?[0,2,1,0,2,1]:[0,1,2,0,2,1])[n%6];
 let lo=base+Math.floor(spread*band/3),hi=band===2?high:base+Math.floor(spread*(band+1)/3);
 return fit(lo+roll(Math.max(1,hi-lo+1)),base,max)
}
function canHunt20(f,rank){return f.team.length>0&&f.team.every(i=>{let h=G.people[i];return h&&!h.fallen&&h.hp>0&&cap11(h)>=rank})}
function huntGoal20(f){
 let ranks=f.team.map(i=>G.people[i]).filter(h=>h&&!h.fallen&&h.hp>0).sort((a,b)=>step11(a)-step11(b)),[base,max]=wildBounds20();
 let mid=ranks[Math.floor(ranks.length/2)],goal=mid?(G.challengeLevel?cap11(mid):step11(mid)):base;
 let cap=ranks.length?Math.min(...ranks.map(cap11)):base;return fit(goal,base,Math.min(max,cap))
}
function huntScore(f,v){
 let goal=huntGoal20(f),eligible=f.team.map(i=>G.people[i]).filter(h=>h&&!h.fallen&&h.hp>0&&cap11(h)>=v.rank).length;
 return (canHunt20(f,v.rank)?0:1000)+Math.abs(v.rank-goal)+(v.rank>goal?10:0)+(3-eligible)*4
}
function strikeOK(h,f=F){return !!h&&!h.fallen&&h.lv>=f.enemyLv&&cap11(h)>=f.enemyRank}
function groupOK(f){return f.team.some(i=>G.people[i].hp&&strikeOK(G.people[i],f))}

const rarity11=splitWords('凡火 灵焰 紫霄 金曜 赤极'),max11=[5,24,6,3,3,3],etchSum=a=>a.reduce((s,v)=>s+(v?.pct||0),0)
function roll11(e){
let r=roll(1000),tier=r<12?4:r<80?3:r<240?2:r<540?1:0
let low=[1,26,51,76,94,101],pct=low[tier]+roll(low[tier+1]-low[tier]),v=roll(100),k=v<24?0:v<47?1:v<67?2:v<83?3:v<93?4:5
return {k,v:Math.max(1,Math.ceil(max11[k]*(1+e.q*.1)*pct/100)),tier,pct}}
function etchCost(e){return 2+(e.pins||[]).filter(Boolean).length}
function polishView(e){
if(e.q<4)return para('灵宝、仙器、神器可淬炼。当前为'+quality[e.q]+'，可洗练基础词条。')
let pins=e.pins||[],old=e.etch||[],all=e.try11,idx=e.pos11||0,data=all?.[idx]||old
let points=etchSum(data),diff=points-etchSum(old),h=G.people[slotI],soul=slotK===10,change=all?etchRating33(h,e,data,soul):0
return fold42('淬炼概率与上限',para('五档强度依次为 1–25%、26–50%、51–75%、76–93%、94–100%，概率依次为 46%、30%、16%、6.8%、1.2%。锁定一条另耗 1 砂。选中后再保存消耗 1 髓。'))+'<div class=forge11><div class=top11><span>◆ 神兵淬炼 '+data.length+'/5</span><span>灵韵 '+points+(all?'<em style="color:'+(diff>=0?'#9fe8af':'#ff997d')+'">'+(diff>=0?' ↑ +':' ↓ ')+diff+'</em>':'')+'</span></div>'+
para('当前淬炼贡献 '+ratingDeltaTag33(currentEtchRating33(h,e,soul)))+(all?para('保存后 '+ratingDeltaTag33(change)+' · '+ratingNum33(combatRating33(h))+' → '+ratingNum33(combatRating33(h)+change))+ratingExactPreview33(h,change):para('随机淬炼完成后显示本组战力增减；未保存不生效。'))+Array.from({length:5},(_,j)=>{let a=data[j],pre=old[j];return '<div class="line11 '+(pins[j]?'pinned':'')+'">'+(a?'<span class="glint g'+a.tier+'">◆ '+rarity11[a.tier]+'</span><span><b class="g'+a.tier+'">'+stat11(a.k,a.v)+'</b>'+(all&&pre&&!pins[j]?'<small>原 '+stat11(pre.k,pre.v)+'</small>':'')+(all&&!pins[j]?'<small>单行 '+ratingDeltaTag33(etchRating33(h,e,Array.from({length:5},(_,k)=>k===j?a:old[k]).filter(Boolean),soul))+'</small>':'')+'</span><small>'+a.pct+'%</small>':'<small>◇ '+(j+1)+'</small><span>待淬炼</span><small>—</small>')+'<button '+(all||!a?'disabled':'')+' onclick="pin11('+j+')">'+(pins[j]?'解锁':'锁定')+'</button></div>'}).join('')+
'<div class=stock11>淬砂 '+G.quench+'　妖核 '+G.core+'　灵髓 '+G.jade+'</div>'+(!all&&G.grade?'<div class=stock11>每次 '+etchCost(e)+' 砂 1 核　保存另需 1 灵髓</div>':'')+
(e.lock?para('法器已锁定，解锁后可淬炼。'):G.grade<1?group(btn('晋升山门后开启 ›','hideItem();unlocks(1)',true)):all?group(btn('‹','page11(-1)')+btn((idx+1)+' / '+all.length+' · '+(change===Math.max(...all.map(v=>etchRating33(h,e,v,soul)))?'最高战力':'看最高战力'),'page11(0)')+btn('›','page11(1)'))+group(btn('放弃本批','tellDrop11()')+btn('保存本组 · '+ratingDeltaText33(change)+' · 1 灵髓','use11()',true)):group(btn('淬炼一次','fire11(1)',true)+btn('五连','fire11(5)')+btn(G.grade>=4?'十连':'仙宗 · 十连','fire11(10)')))+'</div>'+
'<details><summary>淬炼规则 · 材料与概率</summary>'+para('每次 '+etchCost(e)+' 淬砂、1 妖核，同时刷新所有未锁行。每锁一行多花 1 砂，最多四锁。名门开启锁定，仙宗开启十连。保存一整组消耗 1 灵髓。巡山得砂，击败妖王必得灵髓。')+para('百分数为该行灵韵，五行相加为总灵韵，并非实际增伤。凡火 46% · 灵焰 30% · 紫霄 16% · 金曜 6.8% · 赤极 1.2%。')+para('锋纹 24% · 岩纹 23% · 炎纹 20% · 玄纹 16% · 星纹 10% · 月纹 7%。器纹按实际催动倍率、法力神识消耗、暴击与对应器型特效结算，不是旧版的常驻攻击、气血或攻速属性。具体数值见单次催动面板。')+'</details>'}
function rerender11(){save();if(slotK===10)return polishSoul13(slotI);slotView(slotI,slotK,chosenMod)}
function pin11(j){
let e=currentItem();if(e.q<4||e.lock||e.try11||!e.etch?.[j])return
if(G.grade<2)return tell('晋升名门后可以锁定')
e.pins??=Array(5).fill(false)
if(!e.pins[j]&&e.pins.filter(Boolean).length>=4)return tell('至少保留一行用于淬炼')
e.pins[j]=!e.pins[j];rerender11()}
function fire11(n){
let e=currentItem();if(!e||![1,5,10].includes(n))return;let v=etchCost(e)*n
if(e.q<4||e.lock||e.try11||G.grade<1)return
if(n===10&&G.grade<4)return tell('仙宗开启十连')
if(G.quench<v||G.core<n)return tell('需要 '+v+' 淬砂、'+n+' 妖核')
G.quench-=v;G.core-=n;e.try11=Array.from({length:n},()=>Array.from({length:5},(_,j)=>e.pins?.[j]?e.etch[j]:roll11(e)));e.pos11=0;page11(0);chime(3)}
function page11(d){let e=currentItem(),a=e.try11;let scores=a.map(v=>etchRating33(G.people[slotI],e,v,slotK===10));e.pos11=d?(e.pos11+d+a.length)%a.length:scores.reduce((best,v,i)=>v>scores[best]||v===scores[best]&&etchSum(a[i])>etchSum(a[best])?i:best,0);rerender11()}
function tellDrop11(){tell('淬砂和妖核不退回。');$('advice').innerHTML+=btn('确认放弃','delete currentItem().try11;rerender11()')}
function use11(){
let e=currentItem(),h=G.people[slotI]
if(!e||e.q<4||!e.try11||e.lock||G.grade<1)return
if(!G.jade)return tell('灵髓不足，候选已保存')
let before=combatRating33(h);G.jade--;let a=e.try11[e.pos11];e.etch=a;delete e.try11;h.hp=Math.min(h.hp,hpmax(h))
let top=a.filter((v,i)=>!e.pins?.[i]).sort((a,b)=>b.pct-a.pct)[0]
if(top?.tier>=3)wonder(h,rarity11[top.tier]+' · '+stat11(top.k,top.v),top.tier+2,e.k,'神兵淬炼',e.name,e)
rerender11();tell('已保存 · 灵韵 '+etchSum(a)+' · '+ratingDeltaText33(combatRating33(h)-before))}

const combatWhen=['每场首次出手','每第三次出手','施法时','普攻时','攻击半血以下目标','对妖王出手','自身气血低于七成时出手','攻击满血目标','攻击已破甲或被定身目标','队友气血低于七成时出手','灵兽随行时出手','战至第六击起出手']
const lifeWhen=['完成一次生产','完成一次修炼','与同门交谈','进店消费','完成炼丹','完成炼器','参战获胜','随队击退妖王','突破小境界','渡劫成功','温养满每三十日','宗门成功捕兽']
const strokeTags=splitWords('初锋 三叠 引法 平澜 断潮 镇妖 残照 破晓 追风 守望 同心 久战')
const townTags=splitWords('巧手 静坐 清谈 行商 丹火 炉心 凯旋 猎王 悟道 飞雷 温玉 驯灵')
const warTags=splitWords('甘露 冰魄 铁壁 破军 星雷 疾风 归元 流火')
const homeTags=splitWords('聚财 采芝 玄砂 凝核 传经 养魂 招兽 绘符')
// High-grade named treasures use real percentage attributes and battle-only traits.
const relicTriggers26=['每场首次出手','每第三次出手','施法时','普攻时','目标气血低于一半时出手','自身气血低于七成时出手'];
const noRelicStats26=Object.freeze({atk:0,hp:0,mp:0,sp:0,mit:0});
function relicStats26(a,awake=true){
 if(!a||!a.t)return noRelicStats26;
 if(a.combat26)return a.combat26[Number(!!awake)];
 const v=a.id%4,k=a.k,hi=a.t===2;
 const base=hi?[.26,.22,.24,.22,.10]:[.12,.10,.11,.10,.045];
 const role=[[.045,0,0,.015,0],[0,.06,0,0,.035],[.025,0,.05,0,0],[.02,0,0,.045,0],[0,.04,0,.015,.025],[.025,.02,0,.02,0],[0,.045,.035,0,.015],[.05,0,.02,0,0]][k];
 const f=hi&&!awake?.74:1;
 return Object.fromEntries(['atk','hp','mp','sp','mit'].map((key,i)=>[key,Math.round((base[i]+role[i]+v*(i===4?.005:.008))*f*1000)/1000]))
}
function relicLiveStats26(h){let a=catalog[h?.ancient];return a?.t&&wearing(h,a.id)?relicStats26(a,awakened(h)):relicStats26(null)}
function relicPct26(v){return +(v*100).toFixed(1)+'%'}
function relicStatLine26(a,awake=true){
 let b=relicStats26(a,awake);
 return '攻击 +'+relicPct26(b.atk)+'　气血上限 +'+relicPct26(b.hp)+'　法力上限 +'+relicPct26(b.mp)+'　神识上限 +'+relicPct26(b.sp)+'　同境承伤 −'+relicPct26(b.mit)
}
function relicBaseSoul26(a){return a.t===2?.63+a.v*.015:a.t===1?.38+a.v*.014:.16+a.v*.012}
function highGift26(a){
 let hi=a.t===2,i=a.id-100,k=hi?[7,2,8,1,3,5,6,0,7,9][a.id-200]:i%10,
 j=hi?[1,2,2,2,2,1,2,4,3,2][a.id-200]:Math.floor(i/20),v=hi?(a.id-200)%3:i%20>=10?1:0;
 // Stronger than ordinary ancient effects; no economy, cultivation, trial or revival effect.
 let amount=Number(((hi?[38,1.45,3.5,3.6,32,.70,24,40,28,26]:[18,.85,2.1,2.4,20,.34,12,24,16,14])[k]*(1+v*.08)).toFixed(2));
 let what=['最低相对气血的存活队员回复 '+amount+' 基础气血','定身群敌 '+amount+' 秒','全队护盾至少持续 '+amount+' 秒','破甲至少持续 '+amount+' 秒','天雷充能 +'+amount,'全队攻击冷却缩短 '+amount+' 秒','全队存活者各回复 '+amount+' 基础气血','本次基础伤害提高 '+amount+'%','自身回复 '+amount+'% 法力','自身回复 '+amount+'% 神识'];
 return {war:true,j,k,s:hi?3:2,amount,title:(hi?'至宝·':'灵印·')+a.name+'·'+relicWar21[k],desc:relicTriggers26[j]+'，'+what[k]+'。冷却 '+(hi?3:4)+' 秒。',type:'战斗',high26:true}
}
function source12(a,p){return a.p===p||p===0&&a.t===2&&a.id<208}
function realmTag(a){return a.t===2&&a.id<208?'人界 / '+planes[a.p]:planes[a.p]}
function wearing(h,id){if(!Ops42.sigil(h))return false;let a=catalog[id];return !!a&&h&&(h.sigil?.dur==null||h.sigil.dur>0)&&!h.fallen&&h.ancient===id&&school(h)===a.k&&(h.i==null&&Number.isInteger(h.id)?worldRelicHolder28(worldRelicOwner28(id))===h:sect12()>=minSect[a.t])}
function awakened(h){return (h.world||0)>=1}
// Each tier has distinct trigger-and-effect pairings; all values reflect real handlers.
const relicWar21=['疗伤','定身','护盾','破甲','雷引','疾行','群愈','强击','回灵','凝神']
const relicHome21=['悟道','采芝','玄砂','凝核','传经','养魂','招兽','绘符','灵髓','玄铁']
const relicCombatTriggers21=[0,1,2,4,5],relicCivilTriggers21=[0,1,4,5,6,7,8,9,10,11]
function describe12(a){
let id=a.id
if(a.t)return highGift26(a)
let pos=id<100?id:id-108,idx=id-210,war=a.added22?idx%3!==2:pos<50,j=a.added22?(war?[0,1,2,4,5][Math.floor(idx/3)%5]:[0,4,5,7,8,10,9,11][Math.floor(idx/3)]):war?relicCombatTriggers21[Math.floor(pos/10)]:relicCivilTriggers21[Math.floor((pos-50)/5)],k=a.added22?(idx+Math.floor(idx/3))%10:war?pos%10:((pos-50)%5+(Math.floor((pos-50)/5)%2)*5),s=a.t?2:a.added22?1.25:1
let amount=Number(((war?[10,0.6,1.2,1.5,10,.18,6,12,7,4]:[1,2,2,1,2,6,1,1,1,2])[k]*s).toFixed(2))
if(!war)amount=Math.ceil(amount);
let what=war?['最低相对气血的存活队员回复 '+amount+' 基础气血','定身群敌 '+amount+' 秒','全队护盾至少持续 '+amount+' 秒','破甲至少持续 '+amount+' 秒','天雷充能 +'+amount,'全队攻击冷却缩短 '+amount+' 秒','全队存活者各回复 '+amount+' 基础气血','本次基础伤害提高 '+amount+'%','自身回复 '+amount+'% 法力','自身回复 '+amount+'% 神识']:['获得 '+amount+' 参悟','采得 '+amount+' 灵草','获得 '+amount+' 淬砂','凝结 '+amount+' 妖核','得到 '+amount+' 典籍','本命法宝灵性及自身精力各 +'+amount,'得到 '+amount+' 枚诱灵丸','随机一种符箓 +'+amount,'得到 '+amount+' 灵髓','得到 '+amount+' 玄铁']
let title=(war?strokeTags:townTags)[j]+'·'+(war?relicWar21:relicHome21)[k]
return {war,j,k,s,amount,title:(a.added22?'新藏·'+a.name+'·':a.t?'灵印·':'古纹·')+title,desc:(war?combatWhen:lifeWhen)[j]+'，'+what[k]+(war?'。冷却 '+(a.t?4:5)+' 秒。':'。'),type:war?'战斗':'百业'}}
for(let a of catalog){a.gift=describe12(a);if(a.t)a.combat26=[relicStats26(a,false),relicStats26(a,true)]}
function spark12(h){let a=catalog[h.ancient];G.echo12??={};G.echo12[a.id]=(G.echo12[a.id]||0)+1
if(G.time>=(h.glimmer12||0)){effect(h,a.gift.title,a.t===2?'#ffe184':a.t?'#a1f8f4':'#edbbff');h.glimmer12=G.time+2}}
function recover12(h,years=1){if(h.riftRecovery14)return;h.restUntil=Math.max(G.time,h.restUntil-years*6);if(!injured(h))healStorm(h)}
function civil12(h,j,x){
if(!h||!wearing(h,h.ancient)||catalog[h.ancient].t)return;
let a=catalog[h.ancient].gift
if(a.war===false&&a.j===j){
let n=a.amount
switch(a.k){case 0:G.insight+=n;break;case 1:G.herb+=n;break;case 2:G.quench+=n;break;case 3:G.core+=n;break;case 4:G.scroll+=n;break;case 5:h.sigil.heat=Math.min(100,h.sigil.heat+n);h.life.energy=Math.min(100,h.life.energy+n);break;case 6:G.pills[3]+=n;break;case 7:G.runes[roll(4)]+=n;break;case 8:G.jade+=n;break;case 9:G.ore+=n;break}
}else return
spark12(h)}
function caught12(j){for(let h of G.people)civil12(h,11,j)}
function quick12(party,n){for(let u of party)u.cd=Math.max(0,u.cd-n)}
function heal12(party,n){for(let u of party)if(u.hp>0)patchHP13(u,n)}
function war12(h,m,n,skill,party){
if(!wearing(h,h.ancient)||!strikeOK(h)||h.proc12>G.time)return n
let a=catalog[h.ancient].gift
if(a.war){
let fire=a.high26?[h.strike===1,h.strike%3===0,skill,!skill,m.hp<m.max/2,h.hp<hpmax(h)*.7]:[h.strike===1,h.strike%3===0,skill,!skill,m.hp<m.max/2,m.type===2]
if(!fire[a.j])return n
cast39(h,m,party);let v=a.amount
switch(a.k){case 0:heal12([...party].filter(u=>u.hp>0).sort((a,b)=>a.hp/hpmax(a)-b.hp/hpmax(b)).slice(0,1),v);break;case 1:F.stun=Math.max(F.stun,v);break;case 2:F.shield=Math.max(F.shield,v);break;case 3:F.break=Math.max(F.break,v);break;case 4:F.charge=Math.min(100,F.charge+v);break;case 5:quick12(party,v);break;case 6:heal12(party,v);break;case 7:n*=1+v/100;break;case 8:h.mp=Math.min(maxi15(h),(h.mp||0)+maxi15(h)*v/100);break;case 9:h.sp=Math.min(mind15(h),(h.sp||0)+mind15(h)*v/100);break}
}else return n
h.proc12=G.time+([5,4,3][catalog[h.ancient].t]);spark12(h);return n}
// Rift encounters use turn-based combat, not the normal field cooldown clock.
// Return only realm-safe attack/mitigation adjustments, with no save mutation.
function riftRelic21(h,z){
let a=catalog[h.ancient];if(!a||!wearing(h,a.id)||!riftCanStrike14(h,z))return {attack:1,mit:0}
let g=a.gift,attack=1,mit=relicLiveStats26(h).mit;
if(g.war){let s=a.t?1.5:1;attack+=([.025,.035,.015,.045,.035,.035,.025,.06,.025,.025][g.k])*s;mit+=([.025,.025,.04,0,0,.015,.035,0,.025,.015][g.k])*s}
if(a.t===2&&awakened(h)){attack+=.04;mit+=.02}
return {attack,mit:Math.min(.22,mit)}}
function hit12(h,dmg){if(Number.isFinite(dmg)&&dmg>0)dmg=Ops42.protect(h,F,dmg);if(has41(h,4)&&h.lv===F?.enemyLv)dmg*=.94;
if(!Number.isFinite(dmg)||dmg<=0)return;
dmg=Math.max(1,Math.round(dmg*(1-relicLiveStats26(h).mit)));
if(special13(h,"镇岳铜身"))dmg=Math.max(1,Math.round(dmg*.82));if(h.hp>0&&h.hp<=dmg&&special13(h,"魂灯替命术")&&!h.ghost13){h.ghost13=true;h.hp=Math.ceil(hpmax(h)*.2);effect(h,"魂灯续命",gold);return}
h.hp=Math.max(0,h.hp-dmg)}
function doom12(h){return roll(100)<deathRate(h)}
function years12(h){return Math.ceil(illYears[h.lv]*(has41(h,7)?.85:1))}
function relicScale(a,h){return a.t===2&&!awakened(h)?.55:1}
function relicAttributes26(a){
 if(!a.t)return '';
 return '<div class=spec15><b>认主战斗属性'+(a.t===2?' · 飞升解封后':'')+'</b>'+para(relicStatLine26(a))+para('神通共击：额外自身攻击 × '+relicPct26(relicBaseSoul26(a))+'（未含温养与淬炼）')+(a.t===2?para('人界未解封：'+relicStatLine26(a,false)+'；共击 × '+relicPct26(relicBaseSoul26(a)*.55)):'')+para('认主完好且达到宗门阶位才生效；同境减伤，不能跨大境界破防。')+'</div>'
}
function active12(h){let a=catalog[h.ancient]
if(!a)return ''
return '<div class="trait12"><b>'+a.name+' · '+a.gift.title+'</b>'+para(wearing(h,a.id)?a.gift.desc:'法宝破损或宗门阶位不足，效果暂停。')+para('当前认主贡献 '+ratingDeltaTag33(relicContribution33(h)))+(a.t?para((wearing(h,a.id)?'生效：':'未生效，预览：')+relicStatLine26(a,awakened(h))):'')+(a.t===2?para(awakened(h)?mandateText[a.id-200]+'；冷却 5 秒':'持有者飞升灵界后解封第二特性。'):'')+btn('查看法宝','review('+a.id+','+h.i+')')+'</div>'}
function record12(a){
let p=a.t===2&&a.id<208?'人界妖王亦可掉落，与上界共用唯一名额。':''
return relicAttributes26(a)+'<div class="trait12"><b class="glint g'+(a.t+2)+'">'+a.gift.title+'</b>'+para(a.gift.desc)+(a.gift.war||a.id>=100&&a.id<108||a.t===2?para('野外按秒触发；切磋、大比与秘境按回合折算，控制与加速转换为有上限的攻防效果，严格服从境界压制。'):'')+(a.t===2?'<b>飞升解封</b>'+para(mandateText[a.id-200]+'；冷却 5 秒，不突破境界压制。')+para('人界修士仅激活第一特性，共击威力按 55% 折算。持有者飞升灵界后恢复全部属性和共击加成。'+p):'')+'</div>'}
function hunt12(k){
if(k!=null){G.seek12=k;save()}
let s=G.seek12??-1
panel('人界 · 八脉寻宝',card('<b>已击退人界妖王 '+(G.kings12||0)+' 次</b>'+para('首胜必得一件通天灵宝，此后每次 10%。玄天至宝每次 1%，第 10 胜及第 40、80、120… 胜保底一次。只从未持有的宝物中抽取。')+para('仙府可佩灵宝，圣地可佩至宝。保底优先掉落所选流派。选择不影响普通随机掉率。')+group(btn('随缘','hunt12(-1)',s<0)+schoolName.map((n,j)=>btn(n,'hunt12('+j+')',s===j)).join('')))+schoolName.map((name,j)=>'<div class="pair12"><b>'+name+'</b>'+[100+(j+4)%8,200+j].map(id=>{let a=catalog[id];return '<button onclick="review('+id+')">'+icon11(j,a.t+4)+'<span>'+(G.hoard[id]?'◆ ':'')+a.name+'<small>'+a.gift.title+'</small></span></button>'}).join('')+'</div>').join('')+para('左列通天灵宝，右列玄天至宝。◆ 表示已获得。'))}
function humanLoot12(){
let n=G.kings12=(G.kings12||0)+1
let first=n===1,rare=n===10||n%40===0
let normal=(first||roll(100)<10)&&drop11(1,0,first)
let higher=(rare||roll(100)===0)&&drop11(2,0,rare)
return normal||higher}
function sect12(){return Math.max(G.grade,G.maxGrade12||0)}
function power12(a,h){return soulText15(h,a)}
function giftList12(t,i,p,have,kind){
return t>0?para('本阶全部为战斗特性'):group(['全部特性','战斗','百业','专属'].map((v,j)=>j===3&&!t?'':btn(v,'collection('+[t,i,p,have,j].join(',')+')',j===kind)).join(''))}

const classic13=[
'雨芽生息谱 星雀点锋 雾汀踏波 岚篁流刃 岩鳞护脉',
'岚篁列宿式 万窍织念录 暮雪封川 三泉回照 凝露剑衣 归鸟分锋',
'镇岳铜身 夜轮六相 冥河悬灯 绯沙换影 枕星入梦 紫翎逐电 碧瞳寻隙',
'魂灯替命术 蚀月归泉诀 五曜碎罡 霜铃拘魂 荒鼎抱山 逐风踏叶',
'金身烬羽 玉髓引炉 星砂淬骨 落樱剑幕 雷池献印',
'百兽藏形 青囊化瘴 寒渊听魄 大力岩鳞护脉',
'织梦归识 五泉藏元 斗柄引辰',
'缀星环宇 月轮裁云',
'鹤影登霄 玄关封狱',
'梵铃转世 烟河渡梦 四季听澜',
'枯枝逢雨 星火停晷',
'苍穹绘世篇'].map(splitWords)
const secret13={
雨芽生息谱:[1,6,'宗门日常静修后恢复自身 8% 气血'],岚篁列宿式:[0,0,'野外每三击追加 18% 剑芒。自铸鹿鸣听雪剑时提高至 42%'],万窍织念录:[4,9,'生产结束额外积累 1 参悟'],暮雪封川:[2,7,'野外施法令敌群定身 0.55 秒'],镇岳铜身:[4,1,'野外受到同境妖兽直击时再减伤 18%'],魂灯替命术:[5,5,'每场野战可抵挡一次同境妖兽致命直击，保留 20% 气血'],蚀月归泉诀:[3,8,'野外战胜同境妖王额外获得 20 基础修为'],五曜碎罡:[0,3,'野外施法时破甲 2.5 秒，天雷充能 +10']}
const branches13=splitWords('剑意 炼体 真元 护体 疾行 回春 聚气 破甲 吸纳 百工 护劫 御灵')
const units13=['攻击','气血','术伤','防御','攻速','施法自疗','修炼效率','施法破甲','攻击回血','生产加倍概率','引雷率','灵兽伤害']
const inc13=[2,8,3,1,2,3,5,.25,1,4,1,6]
const codex13=[]
const stems13=splitWords('秋水 照影 归墟 听潮 九华 长夜 碧落 红莲 白虹 伏龙 云海 冥河 海月 长风 无尘 天璇 星罗 神霄 碎岳 一炁 玄冰 太素 扶摇 琉璃 玉衡 凌霄 岁寒 飞瀑 落霞 空山')
const suffix13=splitWords('吐纳篇 洗髓诀 凝元法 观想经 化神录 虚空道典 融天功 镇界真解 九劫天书 仙阙宝箓 混元经 太初道章')
for(let r=0;r<12;r++)for(let k=0;k<30;k++){
let id=30*r+k,base=id<6,ref=!base&&classic13[r][k-(r?0:6)],title=base?books[k]:ref||stems13[k]+suffix13[r],fix=secret13[title]
let el=base?k:fix?.[0]??(k+5*r)%6,main=fix?.[1]??(k+3*r)%12,aux=(main+1+Math.floor(k/6)+r)%12
if(main===aux)aux=(aux+1)%12
codex13.push({id,title,el,main,aux,rank:3*r+(base||fix?0:k%3),kind:base?'基础':'云根',extra:fix?.[2]||''})
if(!base)books.push(title)}
function cast13(h,skill,n){
let l=sectBuff13(h,8)+(skill?sectBuff13(h,5):0)
if(l)patchHP13(h,l)
if(skill){
F.break=Math.max(F.break,sectBuff13(h,7))
if(special13(h,'暮雪封川'))F.stun=Math.max(F.stun,.55)
if(special13(h,'五曜碎罡')){F.break=Math.max(2.5,F.break);F.charge=Math.min(100,F.charge+10)}}
if(special13(h,'岚篁列宿式')&&h.strike%3===0){let full=made13(h,3);n*=full?1.42:1.18;effect(h,full?'列宿回锋':'岚篁流刃',gold)}
n=synergies14(h,n);return skill?cast14(h,n):n}

function birthGem(h){roots11(h.bio);if(!h.sigil?.bound){h.sigil={bound:false,heat:0,days:0,last:Math.floor(G.time*6)}}}
function resetSoul(h){
if(!h.sigil?.bound)delete h.ancient
birthGem(h);h.sigil.last=Math.floor(G.time*6)
}
function made13(h,k){return Ops42.sigil(h)&&h.sigil?.bound&&h.sigil.craft===k&&h.sigil.dur>0}
function foundation13(h){return 1-(h.sigil?.loss||0)/100}
function gemPower(h){if(!Ops42.sigil(h))return 0;let s=h.sigil;return s?.bound&&s.dur>0?Math.floor((5+Math.min(25,Math.sqrt(Math.max(0,s.days||0)/15)))*fit(s.heat||0,0,100)/100):0}
function harm13(h,n){
let s=h.sigil;if(!s?.bound||s.dur<=0||h.fallen)return
let old=s.dur;s.dur=Math.max(0,s.dur-n)
for(let b of [60,25,0])if(old>b&&s.dur<=b){s.loss+=b?8:14;chapter(h,s.name+' 受损，根基剩余 '+(100-s.loss)+'%');if(!b)wonder(h,s.name+' 破碎',4,9,'根基受创','法宝暂时失效，可在本命页修复，之后再重塑根基。')}
h.hp=Math.min(h.hp,hpmax(h));h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h))}
const recipes13=[
['星铸','神通附带星铸共击',6,2,1,0],
['磐山','神通共击时回复 8% 气血',8,2,1,0],
['玄心','神通共击时返还 8% 法力',10,4,2,1],
['鹿鸣听雪剑','剑修限定。神通共击，与岚篁列宿式共鸣，第三击激发列宿回锋',20,8,3,2]]
function recipeName(h,k){return k===3?recipes13[k][0]:recipes13[k][0]+roots[root(h)]+arms[school(h)]}
function recipeCost(k){let a=recipes13[k];return realm[a[5]]+'起 · '+a[2]+' 玄铁 '+a[3]+' 妖核 '+a[4]+' 灵髓'}
function relicStrip(h){birthGem(h);let s=h.sigil;return '<div class=gemline>'+btn(s.bound?'本命 · '+s.name+' '+s.dur+'%':h.bindPending13?'本命 · 已预约':'◇ 铸造 / 绑定本命','shrine('+h.i+')',!s.bound||s.loss>0)+btn('藏经阁','manual('+h.i+')')+'</div>'}
function design13(i){
let h=G.people[i];if(h.sigil.bound)return shrine(i)
panel('亲手铸造 · '+names(i),para('玄铁 '+G.ore+'　妖核 '+G.core+'　灵髓 '+G.jade+' · 讨妖获得')+recipes13.map((a,k)=>k===3&&school(h)!==0?'':card('<b>'+recipeName(h,k)+'</b>'+para(a[1])+para(recipeCost(k))+(relicRatingDelta33(h,-1,k)!=null?para('铸成 '+ratingDeltaTag33(relicRatingDelta33(h,-1,k))):para('尚未解锁 · 战力 +0点'))+group(btn('查看铸造','bindAsk13('+i+',-1,'+k+')',h.lv>=a[5])))).join(''))}
// 物权、流派、阶位与任务状态分离：符合条件的契约可以预约归峰，不会因为恰好出征或闭关而永久失败。
function bindEligibility13(h,id,k){
 if(!h||h.fallen)return '修士已坐化或陨落';
 if(h.sigil?.bound)return '已有永久本命，不可重复结契';
 if(h.deep19?.kind==='forge')return '正在闭关铸造本命';
 if(!Number.isInteger(id))return '无效宝物';
 if(id<0){
   let a=recipes13[k];if(!a||!Number.isInteger(k))return '无效铸造图谱';
   if(h.lv<a[5])return '铸造须达到'+realm[a[5]];
   if(k===3&&school(h)!==0)return '该法宝仅剑修可铸造';
   if(remaining(h)<=craftYears19(h,k))return '剩余寿元不足以完成铸造';
   let lack=[];if((G.ore||0)<a[2])lack.push('玄铁 '+((a[2])-G.ore));if((G.core||0)<a[3])lack.push('妖核 '+((a[3])-G.core));if((G.jade||0)<a[4])lack.push('灵髓 '+((a[4])-G.jade));if(lack.length)return '缺少材料：'+lack.join('、');
 }else{
   let a=catalog[id];if(!a)return '万宝录中无该宝物';
   if(school(h)!==a.k)return '流派不符：仅'+schoolName[a.k]+'可认主';
   if(sect12()<minSect[a.t])return '宗门须达到'+grades[minSect[a.t]]+'才可认主';
   if(h.ancient!==id&&!privateAncientCount24(h,id)&&(G.hoard[id]||0)<=owner11(id).filter(u=>u!==h).length)return '宝库无空闲该宝物：尚未获得、已认主或已被预约';
 }
 return ''
}
function bindBusy13(h){
 if(h.realmJourney34)return '机缘归峰后';
 if(h.deep19)return '闭关结束后';
 if(puppetBusy14(h))return '傀儡铸造完成后';
 if(veinGuardBusy14(h))return '撤离灵脉驻守后';
 if(injured(h)||h.restUntil||h.hp<=1)return '伤势痊愈后';
 if(h.rolling)return '渡劫结束后';
 if(h.line!=null||h.mode==='返村')return '出征归峰后';
 if(h.mode==='做工'||h.mode==='炼丹备药')return '当前生产完成后';
 if(modal==="cup"&&G.cup&&!G.cup.done||spar15||riftActive14)return '战斗或大比结束后';
 return ''
}
function canBind13(h,id,k){return !bindEligibility13(h,id,k)&&!bindBusy13(h)&&(!h.bindPending13||h.bindPending13.id===id&&h.bindPending13.k===k)}
function bindPendingText13(h){let p=h?.bindPending13;if(!p)return '';let a=p.id<0?recipeName(h,p.k):catalog[p.id]?.name||'宝物',why=bindEligibility13(h,p.id,p.k)||bindBusy13(h)||'已具备条件，恢复时间后执行';return '已预约「'+a+'」 · '+why}
function bindAsk13(i,id,k=-1){
 let h=G.people[i];if(!h||h.fallen)return note('修士已坐化或陨落');
 birthGem(h);if(h.sigil.bound)return shrine(i);
 let a=id>=0?catalog[id]:null,recipe=id<0?recipes13[k]:null;if(!a&&!recipe)return note('未找到该契约');
 let err=bindEligibility13(h,id,k),busy=bindBusy13(h),old=h.bindPending13,existing=old&&old.id===id&&old.k===k;
 panel('本命契约 · '+names(i),card(para('自制需闭关'+(k>=0&&id<0?craftYears19(h,k)+' 年':'数年')+'，已有古宝或灵宝可即刻绑定。终身不可更改，破损伤根。每日温养，可在袋内托修或暂缓。')+btn('暂缓选择','shrine('+i+')'))+card('<h3>'+(!a?recipeName(h,k):a.name)+'</h3>'+(!a?para(recipe[1])+para(recipeCost(k)):record12(a))+(relicRatingDelta33(h,id,k)!=null?para('完成结契 '+ratingDeltaTag33(relicRatingDelta33(h,id,k))):'')+'<p class=warning>结契后无法更换、放回宝库或移交。转世和夺舍也会继承。法宝受损会伤及根基。</p>'+para(h.ancient!=null&&id!==h.ancient?'原先临时认主的宝物将在结契时回到万宝录。':'')+para(err?'暂不可结契：'+err:old?bindPendingText13(h):busy?'当前须'+busy+'执行，可预约；所选宝物将预留，归峰后自动结契。':'资格满足，可立即结契。')+(!a?para('自铸预留意向，开工时才扣材料，须闭关 '+craftYears19(h,k)+' 年。'):''))+group(btn('暂不决定','stepBack()')+(old?btn('取消预约','cancelBind13('+i+')'):!err?btn(busy?'确认预约 · 自动执行':id<0?'闭关铸造 '+craftYears19(h,k)+' 年':'确认永久绑定','bindFinal13('+i+','+id+','+k+')',true):'')))
}
function cancelBind13(i){let h=G.people[i];if(!h?.bindPending13)return;delete h.bindPending13;save(true);shrine(i);note('预约已取消，宝库预留已释放')}
function executeBind13(h,id,k,show=false){
 if(!canBind13(h,id,k))return false;
 delete h.bindPending13;
 if(id<0){let a=recipes13[k],years=craftYears19(h,k);G.ore-=a[2];G.core-=a[3];G.jade-=a[4];delete h.ancient;start19(h,'forge',years,k,false,!show);save(true);return true}
 if(h.ancient!==id&&privateAncientCount24(h,id))privateAncientConsume24(h,id);h.ancient=id;finishBond19(h,id,k);save(true);if(show)shrine(h.i);return true
}
function bindFinal13(i,id,k){
 let h=G.people[i],err=bindEligibility13(h,id,k);if(err)return note(err);
 if(h.bindPending13)return note('已有本命预约，请在本命页取消后更换');
 let busy=bindBusy13(h);
 if(!busy)return executeBind13(h,id,k,true);
 h.bindPending13={id,k,rounds:h.rounds||0,year:G.year};log('本命契约 · '+names(i)+' 已预约，'+busy+'自动结契');save(true);shrine(i);note('已预约，请返回宗门推进时间；宝物预留，不会被其他人重复绑定')
}
function processBinds13(){
 for(let h of G.people){let p=h.bindPending13;if(!p)continue;
  if(h.fallen||p.rounds!==(h.rounds||0)||h.sigil?.bound||h.deep19?.kind==='forge'){delete h.bindPending13;save(true);continue}
  let err=bindEligibility13(h,p.id,p.k);
  if(err){if(err.startsWith('缺少材料'))continue;delete h.bindPending13;log('本命预约取消 · '+names(h.i)+' '+err);save(true);continue}
  if(!bindBusy13(h)){if(executeBind13(h,p.id,p.k,false)){if(p.id>=0&&h.mode==='等待结契')lifeStart(h);note(names(h.i)+' 已按预约'+(p.id<0?'开工铸造本命':'完成本命结契'))}}
 }
}
function finishBond19(h,id,k){
 if(!h||h.fallen||h.sigil?.bound)return;
 h.sigil={bound:true,craft:id<0?k:-1,name:id<0?recipeName(h,k):catalog[id].name,heat:65,days:0,dur:100,loss:0,auto:true,last:Math.floor(G.time*6)};
 h.hp=Math.min(h.hp,hpmax(h));wonder(h,h.sigil.name,5,9,'本命初成','魂契已定，此后不可更换。')
}
function mend13(i){
let h=G.people[i],s=h.sigil;if(!s.bound||h.fallen||h.line!=null||h.rolling)return note('需归村且不在渡劫中')
if(s.dur<100){if(G.ore<5||G.core<2)return note('需 5 铁 2 核');G.ore-=5;G.core-=2;s.dur=100}
else if(s.loss){if(G.jade<2||G.herb<10)return note('需 2 灵髓 10 草');G.jade-=2;G.herb-=10;s.loss=0}
save();shrine(i)}
function shrine(i){
let h=G.people[i],s=h.sigil
if(!s.bound)return panel(names(i)+' · 未结本命',(h.bindPending13?card('<b>本命预约进行中</b>'+para(bindPendingText13(h))+group(btn('取消预约','cancelBind13('+i+')')+btn('返回宗门继续','closePanel()',true))):h.deep19?.kind==='forge'?progress19(h):'')+card(ratingLine33(h)+'<p><b>大道一契，不可更改</b></p>'+para('自铸专属法宝，或从万宝录选择符合流派的古宝、通天灵宝或玄天至宝。结契后不可更换，转世保留。')+group(btn('自行铸造','design13('+i+')',true)+btn('从万宝录绑定','collection(0,'+i+',-1,true)')))+(h.ancient!=null?card('旧档临时认主 · '+catalog[h.ancient].name+group(btn('转为永久本命','bindAsk13('+i+','+h.ancient+')')+btn('归还宝库','bind11('+h.ancient+','+i+')'))):'')+rootExplain(h.bio))
panel(names(i)+' · 本命法宝',card('<div class=crest>'+icon11(school(h),5)+'<div><b class="glint g4">'+s.name+'</b>'+para('永久绑定 · 温养 '+s.days+' 日')+'</div></div>'+para('耐久 '+s.dur+'/100　根基 '+(100-s.loss)+'%　灵性 '+Math.floor(s.heat)+'%')+track(s.dur,100)+ratingLine33(h)+para('本命当前贡献 '+ratingDeltaTag33(relicContribution33(h)))+para(soulText15(h))+(s.loss?'<p class=warning>气血、攻击和修行效率受损 '+s.loss+'%，引雷率降低 '+Math.ceil(s.loss/2)+' 个百分点。</p>':'')+
group((s.dur<100?btn('修复 · '+ratingDeltaText33(soulChange33(h,{dur:100}))+' · 5 铁 2 核','mend13('+i+')',true):s.loss?btn('重塑根基 · '+ratingDeltaText33(soulChange33(h,{loss:0}))+' · 2 灵髓 10 草','mend13('+i+')',true):'')+btn(s.auto?'每日温养 · 开':'恢复温养','toggleDay('+i+')')+btn('补养 · '+ratingDeltaText33(soulChange33(h,{heat:Math.min(100,s.heat+20)}))+' · 3 草','warm('+i+')'))+para('每日温养，30 天预付 1 初品灵石，由宗门灵石库支付；自动日常支出按在世人数保留至少 20 初品灵石用于突破，晋升或首次破界条件已齐时还会优先备足费用，不挪用高阶灵石。余额不足暂停温养。灵性归零每年损耗 5 耐久，重伤败阵损失 15，渡劫失败损失 30。耐久降至 60、25、0 时分别损伤 8、8、14 点根基。破碎后特性暂停。'))+(s.craft>=0?card(recipes13[s.craft][1]):active12(h))+(isUnique22(h.ancient)?group(btn('本命淬炼','polishSoul13('+i+')',true)):'')+group(btn('回人物','profile('+i+')')+btn('境界压制','balance13('+i+')')))}
function polishSoul13(i){
let h=G.people[i],s=h.sigil
if(!s.bound||!s.dur||!(isUnique22(h.ancient)))return note('需绑定完好的通天灵宝或玄天至宝')
s.gem13??={q:isSupreme22(h.ancient)?6:5,k:9,name:s.name,id:++G.gid}
let d=popup(),at=d.open&&slotI===i&&slotK===10?d.scrollTop:0;slotI=i;slotK=10;chosenMod=0
d.innerHTML='<div class="row rinseHead"><b>'+s.name+' · 本命淬炼</b>'+btn('完成','closeSlot()',true)+'</div>'+polishView(s.gem13)+'<p id=advice hidden></p>'
if(!d.open)d.showModal();d.scrollTop=at}

const unit13=lv=>16*8**lv,scaled13=(h,n)=>Math.round(unit13(h.lv)*n)
function pretty13(v){
let i=v>=1e12?3:v>=1e8?2:v>=1e4?1:0
return i?+(v/(10000**i)).toFixed(2)+['','万','亿','兆'][i]:Math.round(v).toLocaleString('en-US')}
function vitality13(h,source=h){
let raw=rawLife13(h)+sectBuff13(h,1)
let base=Math.max(90,Math.min(500,(raw>275?275+Math.sqrt(raw-275)*8:raw)*(1+(h.sub||0)*.12))*foundation13(h))
return Math.round(scaled13(h,base)*(1+rankHeroPerk27(source,1))*(1+relicLiveStats26(h).hp))}
function force13(h,n,source=h){
let base=Math.max(14,Math.min(104,(n>56?56+Math.sqrt(n-56)*3:n)*(1+(h.sub||0)*.12))*foundation13(h)*(has(h,0)?1.12:1))
return Math.round(scaled13(h,base)*(1+rankHeroPerk27(source,0))*(1+relicLiveStats26(h).atk))}
function hitPower13(h){return force13(h,24+h.lv*5+power(h))}
function patchHP13(h,n){if(!h||h.fallen||h.hp<=0)return;if(h.riftRecovery14&&injured(h)){h.hp=1;return}h.hp=Math.min(hpmax(h),h.hp+scaled13(h,n))}
function enemyHit13(h,n,f){
if(f.enemyLv<h.lv)return 0
if(f.enemyLv>h.lv)return hpmax(h)
return scaled13(h,Math.max(2,n))}
function outgoing13(h,n,f){
if(!strikeOK(h,f))return 0
if(h.lv>f.enemyLv)return unit13(h.lv)*200
let r=step11(h)<f.enemyRank?.78:step11(h)>f.enemyRank?1.24:.92
return Math.round(force13(h,n)*r)}
function duel13(h,u,base){
if(h.lv<u.lv||cap11(h)<step11(u))return 0
if(h.lv>u.lv)return hpmax(u)
return Math.round(force13(h,base)*(step11(h)<step11(u)?.75:1))}
function squadHit13(f,n,h){
if(!f||!groupOK(f))return 0
h??=f.team.map(i=>G.people[i]).filter(v=>v.hp&&strikeOK(v,f)).sort((a,b)=>b.lv-a.lv)[0]
return h&&strikeOK(h,f)?scaled13(h,n):0}
function balance13(i){
let h=G.people[i]
panel('境界压制 · '+names(i),card('<b>'+stage(h)+'　'+(h.bio.grade===4?'天骄':'修士')+'</b>'+para('气血 '+h.hp.toLocaleString()+' / '+hpmax(h).toLocaleString()+'　攻击 '+hitPower13(h).toLocaleString())+para('本界宗门及镇宗秘典永久加成：'+rankHeroText27(h))+para('三界历练起点 · 人界练气初期 / 灵界化神初期 / 仙界渡劫初期')+para('最高可伤及 '+level11(cap11(h))+'期。高出一个大境界，低境攻击无效。高境命中可直接击败低境修士。')+para('组队只计算符合条件的出手者。灵兽、符箓、援军不能突破大境界。'))+para('每升一个大境界，换算倍率 ×8。功法已按境界折算，普通储物袋法器只影响催动效果；通天灵宝与玄天至宝认主后另乘战斗属性。下表为未计高阶本命宝的基础范围。金丹即结丹。')+realm.map((s,j)=>'<div class="row law13"><b>'+s+'</b><small>气血 '+pretty13(90*unit13(j))+'–'+pretty13(500*unit13(j))+'</small><small>攻 '+pretty13(14*unit13(j))+'–'+pretty13(104*unit13(j))+'</small></div>').join(''))}
function migrate13(){
if(G.v13)return
G.v13=true
for(let h of G.people){
h.hp=h.hp?Math.min(hpmax(h),scaled13(h,h.hp)):0
if(h.pending)h.pending.dmg=scaled13(h,h.pending.dmg)
for(let e of h.gear||[])if(e)legacy13(e)}
for(let e of G.bag)legacy13(e)
for(let f of G.fronts){for(let m of f.mob||[]){let k=unit13(f.enemyLv||0);m.hp*=k;m.max*=k;if(m.bolt)m.bolt.dmg=enemyHit13(G.people[m.bolt.id],m.bolt.dmg,f)}}
if(G.cup?.duo)for(let a of G.cup.duo){a.hp=scaled13(G.people[a.i],a.hp);a.max=hpmax(G.people[a.i])}}
function legacy13(e){
if(e.q>=4)return
if(e.try11){G.quench+=etchCost(e)*e.try11.length;G.core+=e.try11.length;delete e.try11}
if(e.etch){G.jade++;delete e.etch;delete e.pins}}

const roles14=['主修','辅修','神通'],sources14=['秘境','奇遇','拍卖','宗门传承']
const focus14=[[0,4,7],[1,3,8],[2,6,4],[7,2,10],[3,9,7],[11,6,9],[5,1,10],[8,0,2]]
const kinds14=['剑雨','灵焰','潮汐','护环','雷链','灵花','符阵','星落','裂空','飞羽','极光','游龙']
const skillTags14=splitWords('凝锋 固本 奔流 归藏 迅影 返生 问心 裂阵 取魄 巧炼 避劫 唤灵')
const entry14=Object.fromEntries(Array.from({length:18},(_,i)=>[i,'入门']))
for(let a of codex13){
let k=a.id%30,r=Math.floor(a.id/30)
a.slot=r?Math.floor(k/10):Math.floor(k/6)%3
a.trigger=(a.id*11+Math.floor(a.id/6))%5
a.bonus14=2+((a.id*23)%41)/10+r*.3
a.src=(r+k+Math.floor(k/8)*2)%4
a.pattern=(a.id*7+Math.floor(a.id/6))%12
a.form=(a.id*13+Math.floor(a.id/5))%7
a.family=(a.id+Math.floor(a.id/7))%8
a.spell=(a.id*7+Math.floor(a.id/12))%10
a.gain=1+Math.floor(a.id/30)*.09+(k%5)*.055
if(a.id<18){a.rank=0;a.el=k%6}
if(a.id<6){a.main=[0,6,5,2,3,4][k];a.aux=[4,1,3,7,10,2][k]}
if(a.id===6)a.el=1
if(a.id===7)a.el=0
if(a.id===31)a.slot=1
if(a.id===32||a.id===90||a.id===92)a.slot=2
if(a.id===30){a.src=0;a.el=0}
}
function study(h){h.skills??={};h.skills[root(h)]??=1;h.pins14??={}}
function known14(id){return !!(G?.shelf14?.[id]||entry14[id])}
function available13(h,id){return !!codex13[id]&&!h.fallen&&step11(h)>=codex13[id].rank&&(h.i==null?h.scrolls?.includes(id):known14(id))}
function slot14(h,k){
let j=h.i==null?h.focus?.[k]:[h.book,h.minor14,h.power14][k]
return h.skills?.[j]>0&&available13(h,j)&&codex13[j].slot===k?j:k?null:root(h)}
function depth14(h,j){return Math.max(1,Math.min(5,h.skills?.[j]||1))+Number((h.bio?.elements||[root(h)]).includes(codex13[j]?.el))}
function builds14(h){return [slot14(h,0),slot14(h,1),slot14(h,2)]}
function special13(h,name){return builds14(h).some(j=>j!=null&&books[j]===name)}
function raw14(a,k,l){
if(!a)return 0
let f=k===a.main?1:k===a.aux?.6:0
let z=inc13[k]*l*f*a.gain*[1,.75,.55][a.slot]
return k===7?Math.round(z*100)/100:f?Math.max(1,Math.round(z)):0}
const bookCaps14=[52,200,85,30,24,60,80,3,18,50,12,70];
function sectBuff13(h,k){
if(!h?.bio)return 0
let n=0
for(let j of builds14(h))if(j!=null)n+=raw14(codex13[j],k,depth14(h,j))
return Math.min(n,bookCaps14[k])}
function attributes14(h,a,l){
return [a.main,a.aux].map(k=>{
let n=Math.min(raw14(a,k,l),bookCaps14[k]),v=[0,1,2,3,5,8].includes(k)?pretty13(scaled13(h,n))+'（基础 '+n+'）':k===7?n+'秒':n+'%'
return units13[k]+' +'+v}).join('　')}
function score14(h,a){
let el=h.bio.elements.includes(a.el),jobs=focus14[school(h)]||[]
return (el?20:0)+(a.el===root(h)?6:0)+(jobs.includes(a.main)?17:0)+(jobs.includes(a.aux)?9:0)+(a.family===school(h)?14:0)+a.rank*(temper(h)===2?2.4:2)+(h.skills[a.id]||0)*3+(a.slot===2&&[0,2,5,6,7].includes(a.spell)?6:0)+(a.id===30&&made13(h,3)?36:0)+(a.main===9&&h.life.policy===1?13:0)+a.gain}
function set14(h,k,j){h[['book','minor14','power14'][k]]=j}
function auto14(h,force=false){
if(h.fallen||!G.shelf14)return
study(h);for(let k=0;k<3;k++)if(slot14(h,k)==null){let id=root(h)+6*k;h.skills[id]??=1;set14(h,k,id)}
let before=builds14(h);h.nextBooks19??=[]
let mark=[G.rev14,h.lv,h.sub,h.rounds,h.life.policy,h.sigil?.craft,h.bio.grade,school(h)].join('/')
if(mark!==h.chosen14||force){
h.nextBooks19=[];for(let k=0;k<3;k++){
if(h.pins14[k]&&slot14(h,k)===[h.book,h.minor14,h.power14][k]&&slot14(h,k)!=null)continue
let best=-1,id
for(let key of Object.keys(G.shelf14)){
let a=codex13[key];if(!a||a.slot!==k||!available13(h,a.id))continue
let v=score14(h,a);if(v>best){best=v;id=a.id}}
id=Y42.choose(h,k,id);if(id!=null){if(h.skills[id])set14(h,k,id);else h.nextBooks19.push(id)}
}
h.chosen14=mark
if(before.join()!==builds14(h).join()&&h.bio.age&&G.time>2)chapter(h,'择法 · '+builds14(h).map(j=>books[j]).join(' / '))
h.hp=Math.min(h.hp,hpmax(h))}}
function autoLearn14(h){
auto14(h);if(remaining(h)>4&&!runPlan34(h))plan19(h)}
function init14(){
G.fortune19??=50;G.area14??=0;G.shelf14??={...entry14};G.rev14??=1;G.pieces??=[0,0,0];G.seeds??=0;G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};G.veinEconomy14=true;initLifeStone14();G.stoneWallet14??=[Math.max(0,Math.floor(G.cash||0)),0,0,0];syncStoneWallet14()
if(!G.v14){for(let e of G.bag)if(e.job===0&&e.set!=null)fitWeapon(e,0);
G.v14=true;G.seasons=(G.seasons||0)/10
for(let h of G.people){
for(let j of Object.keys(h.skills||{}))if(h.skills[j])G.shelf14[j]??='旧藏'
if(h.gear?.[0]?.job===0&&h.gear[0].set!=null)fitWeapon(h.gear[0],0);if(h.sigil?.bound&&h.sigil.craft===3)h.sigil.name='鹿鸣听雪剑'
if(h.restUntil>G.time)h.restUntil=G.time+(h.restUntil-G.time)/10
if(h.lv>=4)h.seed14=true
}}
G.shelf14={...G.shelf14,...entry14}
for(let h of G.people)auto14(h,true);init15();migrateRankRewards27();reconcileGuards14()}
// Existing book IDs and shelf strings remain compatible. Source history records the actual acquisition.
const bookSources14=['秘境','奇遇','拍卖','宗门传承','野外残页','宗门大比','外宗交换','师承遗藏'];
function bookMaxRank14(){return Math.min([14,26,35][plane()],Math.max(2,...G.people.filter(h=>!h.fallen).map(step11))+2)}
function bookSourceNames14(a){return [...new Set([sources14[a.src],'野外残页','外宗交换',a.src===0?'宗门传承':'秘境'])]}
function pool14(src,maxRank=bookMaxRank14(),minRank=0,primaryOnly=false){
 return codex13.filter(a=>!known14(a.id)&&a.rank<=maxRank&&a.rank>=minRank&&(!primaryOnly||a.src===src));
}
function pick14(src,maxRank=bookMaxRank14(),minRank=0){
 let all=pool14(src,Math.min(35,maxRank),minRank),primary=all.filter(a=>a.src===src),a=primary.length&&roll(100)<75?primary:all;
 return a[roll(a.length)]?.id;
}
function receive14(j,source){
 if(!Number.isInteger(j)||!codex13[j]||known14(j))return false;
 let a=codex13[j],meta=typeof source==='string'?{source}:source||{};
 let from=meta.source||sources14[a.src];
 if(Number.isFinite(meta.rank)&&a.rank>meta.rank)return false;
 G.shelf14[j]=from;G.bookHistory14??={};G.bookHistory14[j]={...meta,source:from,year:G.year};G.rev14++;
 wonder(null,a.title,Math.min(6,3+Math.floor(j/90)),10,'藏经阁收录',roles14[a.slot]+' · '+level11(a.rank)+'期 · '+from);
 for(let h of G.people)auto14(h);return true;
}
function unlock14(n,maxRank=bookMaxRank14(),source=sources14[n]){let id=pick14(n,maxRank);if(!receive14(id,{source,rank:maxRank}))G.insight+=3;return id}
function pages14(){G.bookPages14??=Array(12).fill(0);return G.bookPages14}
function wildBook14(f){
 if(!f||f.kind||!Number.isInteger(f.enemyRank))return;
 let rank=f.enemyRank,lv=Math.floor(rank/3),p=pages14(),chance=[3,8,20][f.type]||0;
 G.wildBookPity14??=Array(12).fill(0);
 if(roll(100)<chance||++G.wildBookPity14[lv]>=30){G.wildBookPity14[lv]=0;p[lv]++;log(realm[lv]+'功法残页 +1')}
}
function riftBook14(r,z,add,firstClear=false){
 let rank=z.baseLv*3+2; r.bookPity14??=Array(12).fill(0); let i=z.baseLv;
 if(!firstClear&&roll(100)>=35&&++r.bookPity14[i]<3)return;
 r.bookPity14[i]=0;let id=pick14(0,rank,i*3)??pick14(0,rank);
 if(receive14(id,{source:'秘境',rank,zone:z.name}))add(books[id],1,'book',3);
 else{pages14()[i]+=2;add(realm[i]+'功法残页',2,'book',3)}
}
function exchangeBook14(lv){
 if(!Number.isInteger(lv)||lv<0||lv>11||pages14()[lv]<3)return note('残页不足');
 let rank=lv*3+2,id=pick14(4,rank,lv*3);if(id==null)return note('本境功法已集齐');
 pages14()[lv]-=3;receive14(id,{source:'野外残页',rank});save();manual(pupil13)
}
function lineage14(){
 if(G.grade<1)return note('需山门');let wait=(G.lineageNext14||0)-G.year;if(wait>0)return note('传承还需 '+wait+' 年');
 let rank=bookMaxRank14(),lv=Math.floor(rank/3),cost=lv<3?[4,15]:lv<7?[8,30]:[15,60];
 if(G.insight<cost[0]||G.scroll<cost[1])return note('需 '+cost[0]+' 参悟和 '+cost[1]+' 典籍');
 let options=G.lineageOptions14;if(!options||!options.every(id=>!known14(id)&&codex13[id]?.rank<=rank)){
  options=[];for(let slot=0;slot<3;slot++){let pool=pool14(3,rank).filter(a=>a.slot===slot);if(pool.length)options.push(pool[roll(pool.length)].id)}G.lineageOptions14=options;save();
 }
 if(!options.length)return note('当前可传承的功法已集齐');
 panel('祖师传法 · 三选一',para('传承消耗 '+cost[0]+' 参悟、'+cost[1]+' 典籍，间隔 '+(lv<3?10:20)+' 年。')+options.map(id=>card('<b>'+books[id]+'</b>'+para(roles14[codex13[id].slot]+' · '+level11(codex13[id].rank))+btn('选择此卷','claimLineage14('+id+')',true))).join(''))
}
function claimLineage14(id){
 let rank=bookMaxRank14(),lv=Math.floor(rank/3),cost=lv<3?[4,15]:lv<7?[8,30]:[15,60];
 if(G.grade<1||(G.lineageNext14||0)>G.year||!G.lineageOptions14?.includes(id)||known14(id)||!codex13[id]||codex13[id].rank>rank||G.insight<cost[0]||G.scroll<cost[1])return note('传承条件不符');
 if(!receive14(id,{source:'宗门传承',rank}))return;G.insight-=cost[0];G.scroll-=cost[1];G.lineageNext14=G.year+(lv<3?10:20);delete G.lineageOptions14;save();manual(pupil13)
}
function bookWays14(){return card('<b>功法残页兑换 · 同境三页一卷</b>'+pages14().map((v,lv)=>v?para(realm[lv]+' · '+v+' 页')+btn('兑换','exchangeBook14('+lv+')',v>=3):'').join('')+para('普通妖兽3%、精英8%、妖王20%，连续30胜必得一页；秘境首通一卷、后续35%且三胜保底。'))}
let pupil13=0,filter14=-1,own14=1,term14='',bookPage22=0,bookSig22=''
function manual(i=focusId){
let h=G.people[i];if(!h||h.fallen)h=G.people.find(u=>!u.fallen)
if(!h)return family()
pupil13=i=h.i;auto14(h,true)
panel('藏经阁 · '+Object.keys(G.shelf14).length+' / 360','<div class=row><b>'+names(i)+' · '+schoolName[school(h)]+' · '+stage(h)+'</b>'+btn('换人','chooseStudent()')+'</div>'+para(rootLine(h.bio)+'　'+h.bio.age+' 岁 · '+(h.auto19===false?'手动闭关':'自主闭关'))+progress19(h)+builds14(h).map((j,k)=>{let a=codex13[j];return '<button class="roll14" onclick="sutra13('+i+','+j+')"><em style="color:'+colors[a.el]+'">'+roles14[k]+'</em><span><b>'+a.title+' · '+h.skills[j]+'重</b><small>'+attributes14(h,a,depth14(h,j))+'</small></span>'+(h.pins14[k]?'锁定':'自主')+' ›</button>'}).join('')+group(btn('祖师传法 · 三选一','lineage14()',true)+btn('奇遇','fortune()')+btn('拍卖','auction()'))+bookWays14()+para('参悟 '+G.insight+'　典籍 '+G.scroll+'　新卷入藏、晋境后择优换法')+group(['全部',...roles14].map((v,k)=>btn(v,'filter14='+(k-1)+';manual('+i+')',filter14===k-1)).join(''))+group(['全图鉴','可修','未得'].map((s,k)=>btn(s,'own14='+k+';manual('+i+')',own14===k)).join(''))+'<input id="word14" placeholder="搜名称、五行、特性或来源" oninput="term14=this.value;list14()"><div id="list14"></div>')
$('word14').value=term14;list14()}
function list14(){
let h=G.people[pupil13],sig=[pupil13,filter14,own14,term14].join('|');if(sig!==bookSig22){bookPage22=0;bookSig22=sig}
let list=codex13.filter(a=>(filter14<0||a.slot===filter14)&&(!own14||(own14===1?available13(h,a.id):!known14(a.id)))&&(a.title+roots[a.el]+units13[a.main]+units13[a.aux]+a.extra+bookSourceNames14(a).join(' ')+kinds14[a.pattern]).includes(term14.trim()));let pages=Math.max(1,Math.ceil(list.length/24));bookPage22=Math.max(0,Math.min(pages-1,bookPage22));let pager=group(btn('上一页','bookPage22--;list14()')+para('第 '+(bookPage22+1)+' / '+pages+' 页')+btn('下一页','bookPage22++;list14()'));$('list14').innerHTML=list.length?pager+list.slice(bookPage22*24,(bookPage22+1)*24).map(a=>'<button class="roll14" onclick="sutra13('+h.i+','+a.id+')"><em style="color:'+colors[a.el]+'">'+roots[a.el]+'</em><span><b>'+a.title+'</b><small>'+level11(a.rank)+' · '+roles14[a.slot]+' · '+units13[a.main]+'</small></span>'+(known14(a.id)?available13(h,a.id)?'参悟':'待晋境':bookSourceNames14(a).join('/') )+' ›</button>').join('')+pager:para('未找到匹配功法，可切换全图鉴。')}
function sutra13(i,j){
let h=G.people[i],a=codex13[j],k=a.slot,l=h.skills[j]||0,now=slot14(h,k)===j,ok=available13(h,j),v=bookStudyCost14(h,j)
panel(a.title+' · '+roles14[k],compareBook42(h,j)+'<canvas class="sky14" width=580 height=190 id="art14" data-id="'+j+'"></canvas>'+card('<b>'+roots[a.el]+'系 · '+level11(a.rank)+'期 · '+kinds14[a.pattern]+'</b>'+para('偏向'+schoolName[a.family]+'　'+(known14(j)?'已收录 · '+G.shelf14[j]:'未收录 · '+bookSourceNames14(a).join(' / ')+' 获得')) +para('获取途径：'+bookSourceNames14(a).join(' / '))+para(names(i)+' · '+stage(h)+'　'+(l?l+'重':'未习')+(h.bio.elements.includes(a.el)?' · 同根 +1重':''))+para(attributes14(h,a,depth14(h,j)))+para(perkText14(a,h))+(a.extra?para(a.extra):'')+para('以上按当前境界折算，是本卷当前重数的基础换算值；气血/攻击经过角色曲线软上限，百分比与同类功法合计封顶。神通与主辅触发也随重数提升。野外按秒、切磋/大比/秘境按回合折算；生产、引雷、御兽仅对应场景生效。'))+(ok?group(btn(now&&h.pins14[k]?'恢复自主':l?'切换并锁定':'初学 · '+studyYears19(h,j)+' 年（免典籍）','pin14('+i+','+j+')',true)+(l&&l<5?btn('精研 '+studyYears19(h,j)+' 年 · '+v+'卷','train('+i+','+j+')'):'')):para(known14(j)?'境界尚不足':'先取得此卷方可修炼'))+group(btn('返回藏经阁','manual('+i+')')+btn('境界规则','balance13('+i+')')))}
function pin14(i,j){let h=G.people[i];if(!h||!codex13[j]||!available13(h,j))return note('功法未收录或境界不足');let k=codex13[j].slot;
if(h.deep19)return note('出关后再切换功法');if(!h.skills[j])return learn19(h,j,true);if(slot14(h,k)===j&&h.pins14[k])delete h.pins14[k];else{h.pins14[k]=1;h.skills[j]??=1;set14(h,k,j)}auto14(h,true);save();manual(i)}
function train(i,j){let h=G.people[i];if(!h)return;let l=h.skills[j]||0,v=bookStudyCost14(h,j)
if(!available13(h,j)||l>=5||G.scroll<v)return note('典籍不足或无法精研')
if(l)learn19(h,j,false,v)}

const pieces14=['裂界石','空痕砂','妖王髓'],counts14=[4,3,5]
// Human-world bottlenecks apply to earned cultivation, never to existing progress.
function realmPace37(h){
 if(h.world||G.link14||!h.lv||h.lv>=4||h.bio.age>=age14(h))return 1;
 return [1,.80,.50,.42][h.lv]
}
function age14(h){let best=h.bio.grade===4&&h.bio.bone+h.bio.mind>=182
return (best?[38,100,240,800]:h.bio.grade===4?[42,128,305,850]:h.bio.grade===3?[48,148,360,880]:[58,175,410,940])[h.lv]||0}
function block14(h){
if(h.world===0&&h.lv===4&&h.sub===0&&!G.link14)return '人界灵脉未通 · 化神后仍受环境压制'
if(h.sub!==2)return ''
if(h.lv===1&&!h.bio.grade)return '伪灵根 · 无法结丹'
if(h.lv===11)return '已至巅峰'
if(!h.world&&h.lv===4||h.world===1&&h.lv===8)return '圆满后飞升'
// 道龄只影响寿元与经历，不再作为突破门槛
if(!h.world&&h.lv===3&&!h.seed14&&!G.link14)return '缺化神机缘 · 需太初露'
return ''}
function ageText14(h){return '道龄 '+h.bio.age+' 岁 · 寿元 '+spanYears(h)+' 岁　'+(block14(h)||(realmPace37(h)<1?'人界积累期 · 修为收益 '+Math.round(realmPace37(h)*100)+'%，'+age14(h)+' 岁或灵脉打通后恢复，可提前突破':'突破不设固定年龄门槛'))}
function shard14(k,world=plane()){if(world||G.link14)return;let chance=k===0?32:k===1?10:(F?.type===2&&F.enemyLv>=3?7:0);if(!chance||roll(100)>=chance)return;G.pieces[k]++;if(G.pieces[k]<=counts14[k])log('稀有界隙材料 · '+pieces14[k]+' '+G.pieces[k]+'/'+counts14[k])}
function enough14(){return counts14.every((n,i)=>G.pieces[i]>=n)}
function fuse14(){if(!G.people.some(qual17))return note('须有人界化神修士领路');
if(!enough14()||G.rein14>=3||G.link14)return note('碎片不足或已稳固')
counts14.forEach((n,i)=>G.pieces[i]-=n)
if(!G.node14){G.node14=true;Y42.enter(G.people.find(qual17),'节点');log('发现空间节点 · 星坠峡')}else G.rein14=(G.rein14||0)+1
save();node14()}
function seed14(i){let h=G.people[i];if(h.fallen||h.lv!==3||h.seed14||!G.seeds||G.link14)return
G.seeds--;h.seed14=true;chapter(h,'太初露入体，已得化神机缘');save();node14()}
function riskPct14(h){return h.world?5:chance17(h)}
const stoneNames14=['初品灵石','中品灵石','高品灵石','极品灵石'],stoneValues14=[1,10,100,1000],veinChances14=[92,66,38,18],veinCooldown14=[8,14,22,32];
function syncStoneWallet14(){
if(!G)return;
G.stoneWallet14??=[Math.max(0,Math.floor(G.cash||0)),0,0,0];
let a=G.stoneWallet14=Array.from({length:4},(_,i)=>Math.max(0,Math.floor(G.stoneWallet14[i]||0))),actual=a.reduce((n,q,i)=>n+Math.max(0,q||0)*stoneValues14[i],0),target=Math.max(0,Math.floor(G.cash||0)),diff=actual-target;
if(diff>0){
 while(diff>0){
  for(let i=0;i<4&&diff>0;i++){let take=Math.min(Math.max(0,a[i]||0),Math.floor(diff/stoneValues14[i]));a[i]-=take;diff-=take*stoneValues14[i]}
  if(!diff)break;
  let i=a.findIndex((q,k)=>k>0&&q>0);
  if(i<0)break;
  a[i]--;a[i-1]=(a[i-1]||0)+10;
 }
}
else if(diff<0)a[0]=(a[0]||0)-diff;
G.cash=a.reduce((n,q,i)=>n+Math.max(0,q||0)*stoneValues14[i],0);
}
function stoneSummary14(){syncStoneWallet14();return stoneNames14.map((n,i)=>n+' ×'+(G.stoneWallet14?.[i]||0)).join('　')}
function highestLivingLv14(){return G.people?.reduce((m,h)=>!h.fallen&&h.lv>m?h.lv:m,0)||0}
function pioneerCore14(){return highestLivingLv14()<4&&!(G.grade>=5&&G.link14)&&!!G.people?.some(h=>!h.fallen&&h.lv===3&&h.sub===2&&h.xp>=limit(h))}
function veinUnlocked14(i){let lv=highestLivingLv14();return i===0||(i===1&&(G.grade>=1||lv>=2))||(i===2&&((G.grade>=3&&G.link14)||lv>=3))||(i===3&&((G.grade>=5&&G.link14)||lv>=4||pioneerCore14()))}
// 元婴圆满可尝试核心裂隙，解决第一次化神所需极品灵石的循环门槛。
// 探采一次最多1枚，连续8次未采出时保底；化神正式开采恢复普通核心产量。
function veinMiningTerms14(i,b){let pioneer=i===3&&pioneerCore14(),rng=[[50,80],[8,12],[2,4],[1,2]][i],p=pioneer?0:Math.max(0,Math.min(2,b.domain||0)),m=[[1,1,1,1],[1,1.15,1.5,2.2],[1,1.3,2,3.5]][p][i],cool=[[1,1,1,1],[1,.95,.87,.78],[1,.90,.75,.62]][p][i],extra=[[0,0,0,0],[0,3,5,8],[0,5,10,16]][p][i],yieldScale=b.yieldScale*m,cd=Math.max(2,veinCooldown14[i]*b.cdScale*cool),ch=Math.min(98,(pioneer?12:veinChances14[i])+b.chance+extra);return {pioneer,cd,ch,lo:pioneer?1:Math.max(1,Math.round(rng[0]*yieldScale)),hi:pioneer?1:Math.max(1,Math.round(rng[1]*yieldScale)),yieldScale,rng,domain:p}}
function veinMiningSuccess14(i,t,v){let success=Math.random()*100<t.ch;if(i===3&&!t.pioneer&&t.domain>=1){v.dry49=(v.dry49||0)+1;if(v.dry49>=6)success=true;if(success)v.dry49=0}if(t.pioneer){v.coreDry14=(v.coreDry14||0)+1;if(v.coreDry14>=8)success=true}if(i===3&&success)v.coreDry14=0;return success}
function veinMiningQty14(t){return t.pioneer?1:Math.max(1,Math.floor((t.rng[0]+Math.floor(Math.random()*(t.rng[1]-t.rng[0]+1)))*t.yieldScale+.5))}
function veinBonus14(guardCount,puppetCount){let pl=Math.max(1,Math.min(5,G.peaks17?.[1]||1));let gv=Math.min(4,(G.veinGuards14||[]).filter(id=>canGuard14(G.people?.[id])).length),gp=Math.min(4,(G.puppets14||[]).filter(p=>p.job==='vein'&&(p.dur14??100)>0).length);gv=guardCount??gv;gp=puppetCount??gp;let domain=Math.max(0,...(G.people||[]).filter(h=>!h.fallen&&((h.world===1&&h.lv>=4)||(h.world===2&&h.lv>=8))).map(h=>h.world));return {domain,peak:pl,chance:(pl-1)*3+gv*2+gp*3,cdScale:Math.max(.45,1-(pl-1)*.07-gv*.05-gp*.08),yieldScale:Math.min(2.6,Math.min(2,1+(pl-1)*.08+gv*.06+gp*.12)*(1+rankMining27()))}}
function veinMenu14(){
G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};syncStoneWallet14();
let v=G.vein14,b=veinBonus14(0,0),top=G.stoneWallet14[3]||0;
let rows=[0,1,2,3].map(i=>{
 let unlock=veinUnlocked14(i),t=veinMiningTerms14(i,b),left=Math.max(0,t.cd-(G.time-(v.last[i]??-999)));
 let desc=['浅层灵脉 · 灵气平稳，适合初学采矿','中层灵脉 · 岩层坚硬，需要更强修为','深层灵脉 · 元婴修士可开采',t.pioneer?'核心裂隙 · 元婴圆满试采，只产1枚极品':'核心灵眼 · 化神修士可正式开采'][i];
 let lock=i===1?'宗门升至一阶后开放':i===2?'元婴修士，或宗门三阶并贯通人界灵脉后开放':'有元婴后期圆满修士即可试采；化神或宗门五阶并贯通人界灵脉后正式开放';
 return card('<div class=row><b>'+stoneNames14[i]+'灵脉</b><small>'+(unlock?'已开放':'尚未贯通')+'</small></div>'+para(desc)+(i===3&&!t.pioneer&&t.domain>=1?para('灵仙两界 · 连续落空 '+(v.dry49||0)+' 次，第六次必定出矿。'):'')+para('正在驻守岗位 '+Object.values(v.jobs22||{}).filter(j=>j.layer===i&&j.until>G.time).length+' · 手动：')+para('成功率 '+t.ch+'% · 冷却 '+t.cd.toFixed(1)+' 秒 · 每次 '+t.lo+'～'+t.hi+' 枚 · 累计 '+(v.total[i]||0)+' 枚')+(t.pioneer?para('核心裂隙保底：连续未出 '+(v.coreDry14||0)+' / 8 次，第8次必出。'):'')+(unlock?(left>0?para('灵脉恢复中：'+left.toFixed(1)+' 秒'):btn('开采灵脉','mineVein14('+i+')',true)):para(lock)));
}).join('');
panel('灵脉采集 · 灵石唯一来源',card('<b>可用初品灵石 '+G.stoneWallet14[0]+' · 总折合 '+G.cash+'</b>'+para(stoneSummary14())+para('丹峰 '+b.peak+' 阶 · 手动采集基础加成：成功率 +'+b.chance+'% · 冷却 -'+Math.round((1-b.cdScale)*100)+'% · 产量 +'+Math.round((b.yieldScale-1)*100)+'%（含最高宗门阶位产量 +'+rankPct27(rankMining27())+'，另可升丹峰提升效率）')+para(top?'已可前往宗门商店购入太初露 ×'+top:'太初露需1枚极品灵石，其他品阶不能抵价。元婴后期圆满即可试采核心裂隙。')+para('自动采集仅维持各品阶经营储备：'+stoneNames14.map((n,i)=>n+' '+veinReserve14(i)+' 枚').join(' · ')+'。库存达到目标后暂停该层，消耗后恢复；手动开采不限库存。')+para(b.domain?'本宗已有实际驻留'+planes[b.domain]+'的合阶修士，贯通上界灵脉：中、高、极品层采矿的实际产量、成功率与冷却改善。仍需真实采集，无自动发放或拆分。':'上界灵脉增益待实际修士入驻；人界原始矿产及首次核心裂隙保底不变。')+para(fundingHint29()+' 自动消费经营底线 '+lifeReserve29()+' 初品。')+para('自动采矿每名弟子或傀儡同一时间仅可占一个矿层，矿层作业冷却完成后才能调岗。所有新灵石只从灵脉开采；普通花费仅支付初品，不自动拆分。兑换比 1 中品 = 10 初品，1 高品 = 10 中品，1 极品 = 10 高品。'))+smartSplitCard45()+group([1,2,3].map(i=>btn('拆分1 '+stoneNames14[i],'marketChange22('+i+')')).join(''))+group([1,2,3].flatMap(i=>[10,50].map(n=>btn('拆分'+n+' '+stoneNames14[i],'marketChange22('+i+','+n+')',false))).join(''))+rows+group(btn('驻守灵脉 ('+((G.veinGuards14||[]).length)+'人)','veinGuardMenu14()')+btn('自动采集：'+(G.veinAuto14!==false?'开':'关'),'toggleVeinAuto14()',G.veinAuto14!==false)+btn('材料图鉴','sourceBook14()'))+group(btn('珍材商店','sectShop14()')+btn('古宝商店','shopAncient14()')+btn('三峰议事','summits17(1)')+btn('返回宗门','hub()')));
}
function mineVein14(i){syncStoneWallet14();let v=G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};if(!Number.isInteger(i)||!veinUnlocked14(i))return note('尚未达到此阶灵脉的开采条件');let t=veinMiningTerms14(i,veinBonus14(0,0)),left=t.cd-(G.time-(v.last[i]??-999));if(left>0)return note('灵脉尚未恢复：'+left.toFixed(1)+' 秒');v.last[i]=G.time;v.tries[i]=(v.tries[i]||0)+1;if(!veinMiningSuccess14(i,t,v)){log('灵脉采集失败 · '+stoneNames14[i]+'灵脉');save(true);veinMenu14();return note('灵脉反噬，未能采得灵石；等待恢复后可再试')}let qty=veinMiningQty14(t);G.stoneWallet14??=[0,0,0,0];G.stoneWallet14[i]=(G.stoneWallet14[i]||0)+qty;G.cash=G.stoneWallet14.reduce((n,q,j)=>n+q*stoneValues14[j],0);syncStoneWallet14();v.total[i]=(v.total[i]||0)+qty;log('灵脉采集 · '+stoneNames14[i]+' ×'+qty+'（唯一灵石来源）');save(true);veinMenu14();note('采得 '+stoneNames14[i]+' ×'+qty)}
const taichuPrice14={grade:3,qty:1};
const sectShopItems14=[
 {key:'herb',name:'灵草',amount:25,grade:0,qty:100,minLv:0,desc:'炼丹、养伤与峰脉建设'},
 {key:'ore',name:'玄铁',amount:12,grade:1,qty:8,minLv:0,desc:'炼器、傀儡与阵材基础'},
 {key:'core',name:'妖核',amount:8,grade:1,qty:10,minLv:0,desc:'兽核精华，用于炼器与傀儡'},
 {key:'jade',name:'灵髓',amount:4,grade:2,qty:4,minLv:3,desc:'高阶法宝温养、淬炼与傀儡'},
 {key:'quench',name:'淬砂',amount:10,grade:2,qty:5,minLv:3,desc:'高阶法器与机关铸造'},
 {key:'scroll',name:'典籍',amount:25,grade:1,qty:12,minLv:1,desc:'藏经阁研习与宗门传承'},
 {key:'shard',name:'仙晶',amount:4,grade:1,qty:10,minLv:1,desc:'夺舍重修等机缘消耗'},
 {key:'voidCrystal14',name:'太虚晶',amount:1,grade:3,qty:3,minLv:4,desc:'极稀有空间珍材'},
 {key:'piece0',name:'裂界石',amount:1,grade:3,qty:2,minLv:4,desc:'定界盘材料，须有化神修士'},
 {key:'piece1',name:'空痕砂',amount:1,grade:3,qty:2,minLv:4,desc:'定界盘材料，须有化神修士'},
 {key:'piece2',name:'妖王髓',amount:1,grade:3,qty:2,minLv:4,desc:'定界盘材料，须有化神修士'}
];
function shopPriceText14(req){return req.qty+' 枚'+stoneNames14[req.grade]}
function shopItemQty14(a){if(a.key==='shard')return G.over?.shard||0;if(a.key.startsWith('piece'))return G.pieces?.[Number(a.key.slice(5))]||0;return G[a.key]||0}
function shopItemOpen14(a){return highestLivingLv14()>=a.minLv}
function shopStock22(key,cap,period){let m=market22(),r=Math.floor(G.year/period);let a=m.shop[key];if(!a||a.round!==r)a=m.shop[key]={round:r,left:cap};return a}
function shopTabs14(ancient=false){return group(btn('珍材商店','sectShop14()',!ancient)+btn('古宝商店','shopAncient14()',ancient)+btn('灵脉采集','veinMenu14()'))}
function sectShop14(){syncStoneWallet14();let top=G.stoneWallet14[3]||0;panel('宗门商店 · 珍材商店',shopTabs14(false)+card('<b>化神机缘 · 太初露</b>'+para('价格：1 枚极品灵石 / 瓶（不接受其他品阶抵价）')+para('库存：'+(G.seeds||0)+' 瓶 · 元婴后期圆满即可试采核心裂隙，正式化神后核心灵脉正常开放。')+para('当前极品灵石 '+top+' 枚 · '+stoneSummary14())+(top?btn('购买太初露 · 1 极品灵石','buyTaichu14()',true):para('极品灵石不足，无法购买。'))+adOffer42('dew'))+'<h3>各品阶材料</h3>'+sectShopItems14.map((a,i)=>card('<div class=row><b>'+a.name+' ×'+a.amount+'</b><small>持有 '+shopItemQty14(a)+'</small></div>'+para(a.desc)+(a.grade>=2?para('本期库存 '+shopStock22('mat'+i,3,10).left+' / 3 · 每十年补货'):'')+para('单份 '+shopPriceText14(a)+(shopItemOpen14(a)?'':' · 需'+realm[a.minLv]+'修士解锁'))+(shopItemOpen14(a)&&canSubStone14(a)&&(a.grade<2||shopStock22('mat'+i,3,10).left)?btn('购买一份','buySectMat14('+i+')',true):para(!shopItemOpen14(a)?'需'+realm[a.minLv]+'修士解锁':a.grade>=2&&!shopStock22('mat'+i,3,10).left?'本期已售罄，十年一期补货':'指定品阶不足：持有 '+(G.stoneWallet14[a.grade]||0)+' 枚'+stoneNames14[a.grade])))).join('')+group(btn('返回宗门','sect()')))}
function buyTaichu14(){if(!takeSubStone14(taichuPrice14))return note('需1枚极品灵石，其他灵石不可抵价');G.seeds=(G.seeds||0)+1;log('宗门商店：以1枚极品灵石购入太初露 ×1');save(true);sectShop14();note('已购入太初露 ×1')}
function buySectMat14(i){let a=Number.isInteger(i)?sectShopItems14[i]:null;if(!a||!shopItemOpen14(a))return note('商品未开放');let slot=a.grade>=2?shopStock22('mat'+i,3,10):null;if(slot&&!slot.left)return note('本期珍材售罄，十年一期补货');if(!takeSubStone14(a))return note('指定品阶灵石不足');if(slot)slot.left--;if(a.key==='shard'){G.over.shard=(G.over.shard||0)+a.amount}else if(a.key.startsWith('piece')){let p=Number(a.key.slice(5));G.pieces[p]=(G.pieces[p]||0)+a.amount}else G[a.key]=(G[a.key]||0)+a.amount;log('宗门商店：购入'+a.name+' ×'+a.amount);save(true);sectShop14();note('已购入'+a.name+' ×'+a.amount)}
function shopAncientPrice14(a){let premium=Math.max(0,a.v-[6,9,12][a.p]);return a.p===0?{grade:2,qty:8+premium}:a.p===1?{grade:3,qty:2+Math.floor(premium/2)}:{grade:3,qty:4+Math.floor(premium/2)}}
function shopAncientStatus14(a){
 if(a.t!==0)return relicTitles[a.t]+'为唯一宝物，仅展示，不出售';
 if(a.p!==plane())return '须实际进驻'+planes[a.p]+'后在本界商店购买';
 if(!shopStock22('ancient'+a.id,2,20).left)return '本期已售罄 · 二十年一期补货';
 let req=shopAncientPrice14(a);if(!canSubStone14(req))return '指定品阶不足 · 持有 '+(G.stoneWallet14[req.grade]||0)+' 枚'+stoneNames14[req.grade];
 return '';
}
function shopAncient14(k=-1,p=plane(),tier=0,stock=0,page=0){
 syncStoneWallet14();
 if(!Number.isInteger(k)||k<-1||k>=schoolName.length)k=-1;
 if(!Number.isInteger(p)||p<0||p>=planes.length)p=plane();
 if(![0,1,2].includes(tier))tier=0;
 if(![0,1,2].includes(stock))stock=0;
 let list=catalog.filter(a=>a.t===tier&&(tier?source12(a,p):a.p===p)&&(k<0||a.k===k)&&(!stock||(stock===1?a.t===0&&shopStock22('ancient'+a.id,2,20).left>0:(G.hoard[a.id]||0)>0)));
 let count=Math.max(1,Math.ceil(list.length/12));page=Math.max(0,Math.min(count-1,Number.isInteger(page)?page:0));
 let show=(kk=k,pp=p,tt=tier,ss=stock,nn=0)=>'shopAncient14('+[kk,pp,tt,ss,nn].join(',')+')';
 let pager=group((page>0?btn('上一页',show(k,p,tier,stock,page-1)):'')+para('第 '+(page+1)+' / '+count+' 页 · '+list.length+' 件商品')+(page<count-1?btn('下一页',show(k,p,tier,stock,page+1)):''));
 let rows=list.slice(page*12,(page+1)*12).map(a=>{
  let price=a.t===0?shopAncientPrice14(a):null,reason=shopAncientStatus14(a),owned=G.hoard[a.id]||0;
  let status=price?'单件 '+shopPriceText14(price)+' · 本期库存 '+shopStock22('ancient'+a.id,2,20).left+' / 2':'本存档唯一 · 非卖品';
  return card('<div class=crest>'+relicIcon39(a)+'<div><b>'+a.name+'</b>'+para(relicTitles[a.t]+' · '+schoolName[a.k]+' · '+realmTag(a)+' · 持有 '+owned)+'</div></div>'+record12(a)+relicShopPreview33(a)+para(status)+group(reason?para(reason):btn('购入古宝 · '+shopPriceText14(price),'buyShopAncient14('+[a.id,k,p,tier,stock,page].join(',')+')',true))+btn('查看宝物','review('+a.id+')'))
 }).join('');
 panel('宗门商店 · 古宝商店',shopTabs14(true)+card('<b>'+planes[p]+' · '+relicTitles[tier]+'</b>'+para('在此预览三界全部宝物。仅实际驻地的可重复古宝出售；通天灵宝、玄天至宝均非卖品，保持唯一。购买古宝按实际品阶支付，每二十年每件补货2份。')+para(stoneSummary14())+btn('万宝录','collection()'))+group(planes.map((n,i)=>btn(n+(i===plane()?' · 本界':''),show(k,i),p===i)).join(''))+group(relicTitles.map((n,i)=>btn(n+(i?' · 展示':''),show(k,p,i,0),tier===i)).join(''))+group([btn('全部流派',show(-1),k<0),...schoolName.map((n,j)=>btn(n,show(j),k===j))].join(''))+group([btn('全部库存',show(k,p,tier,0),stock===0),btn('有库存',show(k,p,tier,1),stock===1),btn('已拥有',show(k,p,tier,2),stock===2)].join(''))+pager+(rows||card('无匹配宝物'+para('切换三界、稀有度、流派或库存筛选可查看其它商品。')+btn('清除筛选',show(-1,p,0,0))))+pager+group(btn('返回宗门','sect()')));
}
function buyShopAncient14(id,k=-1,p=plane(),tier=0,stock=0,page=0){
 let a=Number.isInteger(id)?catalog[id]:null;
 if(!a||a.t!==0||a.p!==plane())return note('仅出售实际进驻界域的可重复古宝');
 let reason=shopAncientStatus14(a);if(reason)return note(reason);
 let slot=shopStock22('ancient'+id,2,20);if(!takeSubStone14(shopAncientPrice14(a)))return note('指定品阶灵石不足');
 slot.left--;G.hoard[id]=(G.hoard[id]||0)+1;log('宗门商店：购入古宝 '+a.name);save(true);
 shopAncient14(k,p,tier,stock,page);note('已购入 '+a.name+' ×1，前往万宝录认主')
}
function needsDew14(h){return !!h&&!h.fallen&&!h.world&&h.lv===3&&h.sub===2&&h.xp>=limit(h)&&!h.seed14&&!G.link14}
function dewGuide14(i){let h=G.people[i];if(!needsDew14(h))return destiny(i);
 syncStoneWallet14();let have=G.seeds||0,top=G.stoneWallet14[3]||0,can=have>0||canSubStone14(taichuPrice14);
 panel('化神机缘 · '+names(i),card('<b>'+stage(h)+' · 修为圆满</b>'+para('需一瓶太初露才能引动化神之劫。商店单价 1 枚极品灵石；库存 '+have+'。')+para('现有极品灵石 '+top+' 枚'+(can?'':'，前往已开放的核心裂隙试采，连续8次未出必得1枚。'))+(can?btn(have?'赐予太初露':'购买并赐予 · 1 极品灵石','buyAndGrantDew14('+i+')',true):btn('前往灵脉采集','veinMenu14()',true))+adOffer42('dew',i))+group(btn('查看修士','profile('+i+')')+btn('宗门','hub()')))}
function buyAndGrantDew14(i){let h=G.people[i];if(!needsDew14(h))return note('该修士当前无需太初露');
 if(!G.seeds){if(!takeSubStone14(taichuPrice14))return dewGuide14(i);G.seeds=(G.seeds||0)+1;log('宗门商店：以1枚极品灵石购入太初露 ×1')}
 if(!G.seeds)return note('太初露库存不足');seed14(i);save(true);destiny(i);note('已赐太初露 · 可引动化神天劫')}
function crossingGuide14(){
 if(G.link14)return '';
 let h=G.people.filter(v=>!v.fallen&&!v.world).sort((a,b)=>step11(b)-step11(a))[0];
 if(!h)return '';
 let ready=qual17(h),dew=h.lv===3&&!h.seed14,missing=pieces14.map((n,i)=>n+' '+(G.pieces[i]||0)+'/'+counts14[i]).join(' · ');
 return card('<b>首次破界路线 · 当前领路者 '+names(h.i)+'</b>'+para(stage(h)+' · '+Math.floor(h.xp/limit(h)*100)+'% 修为 · '+missing)+para('① 元婴后期圆满、备太初露，渡化神劫；② 收集三类材料，合定界盘；③ 化神单挑节点妖王；④ 击败后再判破界机缘。')+group((dew?btn('太初露准备','dewGuide14('+h.i+')',true):btn('修炼 / 渡劫','destiny('+h.i+')',!ready))+btn('材料图鉴','sourceBook14()')+(ready&&G.node14?btn('评估偷渡风险','risk('+h.i+')',true):'')))
}
function node14(){
let n=G.rein14||0
panel('空间节点 · '+(G.link14?'已贯通':G.node14?'星坠峡':'寻踪'),'<div class="gate14"><div class="ring14">'+(G.link14?'通':G.node14?'界':'寻')+'</div><b>'+(G.link14?'人界灵脉贯通 · 灵气仍仅为低浓度':G.node14?'裂隙稳固 '+n+' / 3　破界基础率 '+(18+10*n)+'%':'合成定界盘 · 探明坐标')+'</b></div>'+
(!G.link14?card(pieces14.map((s,k)=>'<div class=row><b>'+s+'　'+G.pieces[k]+' / '+counts14[k]+'</b>'+'</div>').join('')+(n<3&&G.people.some(qual17)?group(btn(G.node14?'再耗一套 · 破界基础率 +10%':'合成定界盘','fuse14()',enough14())):'')+para('在人界收集，化神后才能合盘探索。首次偷渡成功前，化神初期封顶。须化神领路，单挑战胜化神妖王后再判机缘。战败有七成陨落，破界失败有五成陨落，幸存养伤三十年。')):para('空间节点贯通后，人界灵气略有回升，但仍远低于灵界；化神不再受太初露硬性限制。'))+
fold42('碎片缺口与来源',pieces14.map((s,i)=>para(s+' 缺 '+Math.max(0,counts14[i]-G.pieces[i])+' · '+['人界秘境 32%','人界奇遇 10%','人界元婴以上妖王 7%'][i])).join(''))+crossingGuide14()+group(btn('三界飞升台','sky()')+btn('成长规则','stagesGuide()')+btn('本界外宗 / 结交','realmPeers14()'))+group(btn('进入星坠峡 · 十二境刷宝','openRiftMap14()',true))+para('十二境后期极限首领，建议同境后期六人组队；每副本滚动百年最多3次，同一修士同副本百年1次。胜利结算大量材料、极品以上法器、通天灵宝、玄天至宝及异虫；35%奇遇。此外围副本不同于化神偷渡单挑战。')+para('太初露 × '+G.seeds+' · 宗门商店1枚极品灵石购买，秘境与战斗不再掉落。')+group(btn('前往宗门商店','sectShop14()',true)+btn('灵脉采集','veinMenu14()')+btn('材料获取图鉴','sourceBook14()'))+G.people.filter(h=>!h.fallen&&!h.world).map(h=>card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para(ageText14(h))+group((h.lv===3&&!G.link14&&!h.seed14?btn('赐太初露','seed14('+h.i+')'):'')+(G.node14&&illicit(h)?btn('偷渡评估','risk('+h.i+')',true):'')+btn('详情','profile('+h.i+',1)')))).join(''))}
function risk(i){let h=G.people[i];if(!h.world)return brief17(h);
let p=riskPct14(h)
panel('裂隙偷渡 · '+names(i),card('<b>'+planes[h.world]+' → '+planes[h.world+1]+'</b>'+para('每次 300 灵石和 30 典籍，至少留一人。')+'<p class=warning>破界基础率 '+p+'%　陨落 '+(100-p)+'%</p>'+para('失败将陨落并损失储物袋；TapTap内符合条件者可自愿还魂，不能保证复活。确认冒险？'))+group(btn('放弃','stepBack()',true)+btn('确认冒死偷渡','cross('+i+',true)')))}
function announce14(i){let s=names(i)+' 偷渡成功，打通人界灵脉！';log(s);save();panel('三界通告','<div class=gate14><div class=ring14>通</div><b>'+s+'</b></div>'+para('人界灵脉略有复苏，但仍保持低浓度修行环境；解开化神初期限制，众生无需太初露也可尝试化神。')+group(btn('查看三界','sky()',true)))}
function stagesGuide(){panel('修行路线',card('<b>人界 · 每 6 秒一年</b>'+para('不设固定年龄门槛；是否突破只看修为圆满、灵根资质、功法与渡劫。人界灵气浓度约 1%，修行速度极慢，正常修士往往需数百年至千年。')+para('基础寿元 100 / 220 / 520 / 1000 / 2000 年，血脉和延寿另计。伪灵根不能结丹。人界灵气稀薄，元婴突破依赖长期积累、功法与机缘。'))+para('化神起可挑战节点妖王。首人成功后解除灵薄，化神后期圆满可正常飞升。灵界合体可偷渡，渡劫后期圆满可飞升仙界。')+group(btn('寻找节点','node14()',true)+btn('三界','sky()')))}
function sky(){panel('三界 · 飞升台','<div class=skyhead><b>'+planes[plane()]+'　修炼 ×'+[G.link14?1.4:.66,1.65,3.25][plane()]+'</b><br>人界'+(G.link14?'灵脉已通':'灵气浓度约 1% · 化神初期封顶')+'</div>'+group(planes.map((s,i)=>btn(s+(i>G.open?' · 封':''),'shiftTo('+i+')',i===plane())).join(''))+group(btn('空间节点','node14()',true)+btn('本界外宗 / 结交','realmPeers14()')+btn('三界历练','patrolOverview23()')+btn('路线','stagesGuide()')+btn('九霄','ascend()')+btn('仙盟天命','allianceMenu34()',true))+G.people.map((h,i)=>h.fallen?btn(names(i)+' · '+h.mode,'memorial('+i+')'):card('<b>'+names(i)+' · '+stage(h)+' · '+planes[h.world]+'</b>'+para(ageText14(h))+track(h.xp,limit(h))+group(btn('仙骨 · 4晶','immortal('+i+')')+btn('修炼','profile('+i+',1)')+(normal(h)?btn(veinGuardBusy14(h)?'飞升 · 自动交接灵脉':'飞升','cross('+i+',false)',true):illicit(h)?btn('偷渡','risk('+i+')'):'')))).join(''))}

const bookDepthScale14=l=>1+.10*(Math.max(1,Math.min(6,l||1))-1);
const artVal14=(a,l=1)=>Math.round((4+(a.id%17)*.25+Math.floor(a.id/30)*.55)*bookDepthScale14(l)*100)/100
const causes14=splitWords('气血低于一半 遭遇首领 同根共鸣 以多敌一 第三次出手')
function synergies14(h,n){
for(let j of builds14(h)){
let a=codex13[j];if(!a||a.slot===2)continue
if([h.hp<hpmax(h)*.5,F.type===2,h.bio.elements.includes(a.el),F.team.length>F.mob.filter(m=>m.hp>0).length,h.strike%3===0][a.trigger])n*=1+a.bonus14*bookDepthScale14(depth14(h,j))/100}
return n}
function perkText14(a,h){let n=artVal14(a,depth14(h,a.id)),s=pretty13(scaled13(h,n)),t=(n/12).toFixed(2)
return a.slot!==2?causes14[a.trigger]+'时，出手威力 +'+(a.bonus14*bookDepthScale14(depth14(h,a.id))).toFixed(1)+'% · '+kinds14[a.pattern]:'施法 · '+['增伤 '+n+'%','回复 '+s+' 气血','定身 '+t+' 秒','护盾 '+t+' 秒','充雷 '+n+'%（回合制回复法力）','破甲 '+(n/5).toFixed(2)+' 秒','全队回复 '+pretty13(scaled13(h,n/2)),'额外术伤 '+s,'狂怒 '+t+' 秒（回合制增伤）','护阵 '+t+' 秒（回合制减伤）'][a.spell]}
function bookPulse22(id,l=1){let a=codex13[id];if(!a||a.slot!==2)return null;let v=artVal14(a,l);return {id:a.id,spell:a.spell,v,t:v/12}}
function battleBook22(u,ctx){let n=1;for(let id of u.build22||[]){let a=codex13[id];if(!a||a.slot===2)continue;if([ctx.life<.5,ctx.boss,(u.elements22||[]).includes(a.el),ctx.allies>ctx.enemies,ctx.turn%3===0][a.trigger])n*=1+a.bonus14*bookDepthScale14(u.bookDepth22?.[id])/100}return Math.min(1.30,n)}
// One round adapter for tournament, PvP and rift. The underlying spell and magnitude
// are the same as cast14; seconds translate to bounded turn effects, not free extra turns.
function roundBook22(u,act,ctx){
let out={mult:battleBook22(u,ctx),heal:0,teamHeal:0,guard:0,expose:0,stun:0,mp:0,sp:0,extra:0},a=act.k===11?bookPulse22(u.book22,u.bookDepth22?.[u.book22]):null;
let b=u.bookStats22||[];out.mult*=1+Math.min(.24,(b[4]||0)/100);out.heal+=b[8]||0;if(act.k===11){out.mult*=1+Math.min(.25,(b[2]||0)*.005);out.heal+=b[5]||0;out.expose=Math.min(.15,(b[7]||0)*.045)}
if(a){let {spell,v,t}=a;switch(spell){case 0:out.mult*=1+v/100;break;case 1:out.heal+=v;break;case 2:out.stun=Math.min(.35,t*.24);break;case 3:out.guard=Math.min(.35,t*.24);break;case 4:out.mp=v/100;break;case 5:out.expose=Math.max(out.expose,Math.min(.24,v/65));break;case 6:out.teamHeal=v/2;break;case 7:out.extra=v;break;case 8:out.mult*=1+Math.min(.25,t*.15);break;case 9:out.guard=Math.min(.35,t*.20)}}
return out}
function bookGuard22(u){return Math.min(.24,(u.bookStats22?.[3]||0)*.008)}
function localRoundBook22(u,act,ctx){let e=roundBook22(u,act,ctx),h=u.i!=null?G.people[u.i]:null;
let a=catalog[u.relic22];if(a&&ctx.turn>=(u.relicNext22||0)){
 let g=a.gift,fire=[ctx.turn===1,ctx.turn%3===0,act.k===11,act.k!==11,ctx.enemyLife<.5,g.high26?ctx.life<.7:ctx.boss];
 if(g.war&&fire[g.j]){let v=g.amount;switch(g.k){case 0:e.heal+=v;break;case 1:e.stun=Math.max(e.stun,Math.min(.35,v*.22));break;case 2:e.guard=Math.max(e.guard,Math.min(.35,v*.18));break;case 3:e.expose=Math.max(e.expose,Math.min(.25,v*.10));break;case 4:e.mp+=v/100;break;case 5:e.mult*=1+v*.15;break;case 6:e.teamHeal+=v;break;case 7:e.mult*=1+v/100;break;case 8:e.mp+=v/100;break;case 9:e.sp+=v/100;break}u.relicNext22=ctx.turn+[5,4,3][a.t];e.relic=a.name}
}
if(a?.t===2&&u.awaken22&&ctx.turn>=(u.mandateNext26||0)&&[ctx.turn%3===0,ctx.turn%3===0,act.k===11,act.k===11,act.k===11,ctx.turn%3===0,act.k===11,ctx.enemyLife<.5,act.k!==11,act.k===11][a.id-200]){switch(a.id-200){case 0:e.mult*=1.42;break;case 1:e.heal+=35;break;case 2:e.extra+=36;break;case 3:e.stun=Math.max(e.stun,.28);break;case 4:e.guard=Math.max(e.guard,.35);break;case 5:e.mult*=1.24;break;case 6:e.teamHeal+=42;break;case 7:e.mult*=1.48;break;case 8:e.mult*=1.36;break;case 9:e.mult*=1.34;e.mp+=.25;break}u.mandateNext26=ctx.turn+5;e.relic=a.name}

if(h&&act.k===11){if(u.cupSoul14?.[0]??made13(h,1))e.heal+=Math.ceil((u.max||u.hp)/unit13(u.lv??h.lv)*.08);if(u.cupSoul14?.[1]??made13(h,2))e.mp+=.08}
return e}
function cast14(h,n){
let a=bookPulse22(slot14(h,2),depth14(h,slot14(h,2)));if(!a)return n
let {v,t}=a
switch(a.spell){case 0:n*=1+v/100;break;case 1:patchHP13(h,v);break;case 2:F.stun=Math.max(F.stun,t);break;case 3:F.shield=Math.max(F.shield,t);break;case 4:F.charge=Math.min(100,F.charge+v);break;case 5:F.break=Math.max(F.break,v/5);break;case 6:for(let i of F.team)if(G.people[i].hp)patchHP13(G.people[i],v/2);break;case 7:n+=v;break;case 8:F.rage=Math.max(F.rage||0,G.time+t);break;case 9:F.ward=Math.max(F.ward||0,G.time+t)}
return n}
function pattern14(q,a,x,y,t,r){
if(!a)return
q.save();q.translate(x,y);let j=a.id,n=4+a.form,u=t*6.283,f='hsl('+((j*137.508+38)%360)+' 96% 70%)',p=a.pattern
q.globalCompositeOperation='lighter';q.strokeStyle=f;q.fillStyle=colors[a.el];q.lineWidth=1.2;q.rotate(j+u*(1+j%4)*.25)
for(let i=0;i<n;i++){q.rotate(6.283/n);q.beginPath()
let d=r*(.7+.26*Math.sin(u+i*6.28/n)),b=r*.22
switch(p){
case 0:q.moveTo(0,d);q.lineTo(0,-b);q.lineTo(3,0);q.moveTo(-4,d*.8);q.lineTo(4,d*.8);break
case 1:q.moveTo(0,0);q.quadraticCurveTo(-d,d/3,0,d);q.lineTo(2,b);break
case 2:q.arc(0,b,d,.3,1.7);break
case 3:q.arc(0,0,d,0,1);break
case 4:for(let k=0;k<7;k++)q.lineTo(5*Math.sin(k*15+i+u*4),d*k/6);break
case 5:q.ellipse(0,d/2,b,d/2,0,0,6.284);break
case 6:q.rect(-b*.5,d,b,b);q.moveTo(-b,d);q.lineTo(b,d+b);break
case 7:q.arc(0,d,2,0,6.29);q.moveTo(0,d);q.lineTo(b,d+b);break
case 8:q.moveTo(-b,-d);q.lineTo(3,d);q.lineTo(-3,b);break
case 9:q.moveTo(0,0);q.quadraticCurveTo(b,d,b*2,d);q.lineTo(b,b);break
case 10:q.moveTo(0,0);q.lineTo(d,b);q.lineTo(d,-b);break
case 11:q.moveTo(0,0);q.bezierCurveTo(-d,b,d,b,0,r)}
q.stroke();q.fillRect(-1,d,2,3)}
q.restore()}
function tripleFx14(h,m,t){builds14(h).forEach((j,k)=>pattern14(c,codex13[j],k===2?m.x:h.x,(k===2?m.y:h.y)-12,t,12+k*6))}
function preview14(){if($("pk14")?.fight)return replay14($("pk14"));let e=$('art14');if(!e)return;let q=e.getContext('2d');q.clearRect(0,0,580,190);q.shadowBlur=10;q.shadowColor='#62fffc';q.lineWidth=3;pattern14(q,codex13[e.dataset.id],290,94,clock*.44,74)}

const provinces=splitWords('青萝州 鸣沙州 镜湖州 栖霞州 朔雪州 星陨州'),hues14=['#65d4ab','#ffc069','#62d5ed','#ff9985','#ceecff','#d3afff'],sects14=splitWords('竹溪楼 苍梧剑院 寒潭谷 松石门 听雨观 云栖宫 沙海阁 眠龙窟 驼铃寺 赤灯盟 风蚀堡 天砂宗 莲台水府 映星宫 渔火楼 秋汀庵 鱼龙宗 潮音院 烟岚阁 丹霞山 枫火殿 焚玉谷 朱雀台 照晚宗 雪螭洞 天霜院 断冰门 玄羽阁 北溟楼 寂雪宫 辰砂殿 长夜盟 天衡观 落星山 逐日门 紫微宫')
const sig14=splitWords('青鳞蛇 岩甲蝎 银须鲛 丹翎雀 雪原貂 星尾狐'),produce14=splitWords('灵草 玄铁 参悟 妖核 淬砂 灵髓')
function localLoot14(){
let a=G.area14||0,d=G.visits14??=Array(6).fill(0);d[a]++;for(let j=0;j<6;j++)if(G.treat14?.[6*a+j])G.scroll++
if(d[a]%[1,1,1,2,4,8][a]===0)G[['herb','ore','insight','core','quench','jade'][a]]+=[3,1,4,1,1,1][a]}
function land14(q){
let a=G.area14||0;q.save();q.fillStyle=hues14[a]+'25';q.fillRect(-180,340,720,mapEnd-340)
q.font='bold 17px serif';q.textAlign='center';q.fillStyle='#102425cd';q.fillRect(102,354,156,28);q.fillStyle=hues14[a];q.fillText(provinces[a]+' · '+sig14[a],180,374);q.restore()}
function provinces14(){
let a=G.area14||0
panel('人界 · 六州行旅',links16()+rankLinks15()+'<div class="six14">'+provinces.map((v,k)=>'<button onclick="peers14('+k+')" style="color:'+hues14[k]+';background-position:'+((k%3)*50)+'% '+(k<3?0:100)+'%"><b>'+v+(k===a&&!plane()?' ◈':'')+'</b><small>'+produce14[k]+' · '+(G.visits14?.[k]||0)+'胜</small></button>').join('')+'</div>'+para('点州名查看六宗、切磋或前往当地巡猎。各州共用山门，野外、特产与榜主各异。')+group(btn('同门切磋','peers14('+a+',-1,1)',true)+btn('称号榜','hall14()')+btn('驻地','regions()'))+card('<b>论道规矩</b>'+para('演武从满血开始，实耗法力、神识和符箓，点到为止。天骄至多逆战一小阶，绝不跨大境。击败同职业在位者即可夺魁，每十年外宗会挑战榜主。')))
for(let e of document.querySelectorAll('.six14 button'))e.style.backgroundImage='linear-gradient(#07172755,#031122df),url('+backdrop.src+')'}
function go14(a){
if(!plane()&&G.area14===a){closePanel();home();return}G.next14=a;closePanel();if(!active())enter14();else note('待本轮出征结束后转往'+provinces[a])}
function enter14(){
let a=G.next14;G.next14=null;if(plane())land(0);G.area14=a;resetWild();init16();home();log('入境 · '+provinces[a]);save()}
function local14(i){let h=G.people[i];return {...stats15(h),name:names(i),i,k:school(h),rank:step11(h),cap:cap11(h),hp:hpmax(h),atk:hitPower13(h),book:slot14(h,2),code:i+6,sect:G.sect}}
function rivals14(a,k){return Array.from({length:6},(_,j)=>rival14(a,j,k)).sort((x,y)=>y.rank-x.rank||y.atk-x.atk)}
function leader14(a,k){
let rec=(G.champ14??={})[a*8+k],h=G.people[rec?.i]
if(h&&!h.fallen&&rec.round===h.rounds)return local14(h.i)
let id=G.lords15?.[a*8+k];return id!=null?view15(G.npcs15[id]):rivals14(a,k)[0]}
function titles14(i){let h=G.people[i],k=school(h);if(!G.champ14)return ''
let n=provinces.filter((v,a)=>G.champ14[a*8+k]?.i===i&&leader14(a,k).i===i)
return n.length===6?'人界第一'+schoolName[k]:n.length?n[0]+'第一'+schoolName[k]+(n.length>1?' 等'+n.length+'冠':''):''}
function hall14(a=G.area14||0){
panel('风云榜 · '+provinces[a],roots42()+group(provinces.map((v,b)=>btn(v,'hall14('+b+')',b===a)).join(''))+para('六州同职全冠可获「人界第一」。每十年守擂一次，下一轮在第 '+(Math.floor(G.year/10)+1)*10+' 年。')+schoolName.map((s,k)=>{let u=leader14(a,k);return card('<b>'+provinces[a]+'第一'+s+'</b>'+para(u.name+' · '+u.sect+' · '+level11(u.rank)+'期')+historyOf42(u)+btn('论道','peers14('+a+','+(G.people.find(h=>!h.fallen&&school(h)===k)?.i??-1)+',0,'+k+')',u.i!=null))}).join('')+group(btn('六州','provinces14()')))}
function peers14(a=0,i=-1,inner=0,k=-1){
let h=G.people[i];if(!h||h.fallen)h=G.people.find(u=>!u.fallen)
if(!h)return family();i=h.i;if(k<0)k=school(h)
let king=leader14(a,k),list=inner?G.people.filter(u=>!u.fallen&&u.i!==i).map(u=>local14(u.i)):rivals14(a,k)
if(!inner&&king.i!=null&&king.i!==i)list.unshift(king)
panel(inner?'同门切磋':provinces[a]+' · 六宗论道',para('切磋不掉袋。'+(inner&&G.y42?.petsDuel?'双方均有契宠才可同阶协战。':'本场禁宠。'))+(!inner?'<div class="vista14" style="color:'+hues14[a]+'"><b>'+sig14[a]+'栖地 · '+produce14[a]+'</b>　'+btn(!plane()&&G.area14===a?'当前州域':'前往巡猎','go14('+a+')',true)+'</div>':'')+(!inner?localMap14(a,i):'')+group(btn('六州','provinces14()')+btn(inner?'外宗':'同门','peers14('+a+','+i+','+(1-inner)+')')+btn('称号榜','hall14('+a+')'))+para('出战 · '+schoolName[school(h)]+' '+names(i)+'　'+stage(h)+'　胜 '+(h.win14||0))+'<select class=sel14 onchange="peers14('+a+',+this.value,'+inner+')">'+G.people.filter(u=>!u.fallen).map(u=>'<option value='+u.i+(u.i===i?' selected':'')+'>'+names(u.i)+' · '+schoolName[school(u)]+' · '+stage(u)+'</option>').join('')+'</select>'+(!inner?para('夺魁需同职业对战榜主。普通修士与天骄一同成长。')+'<div class=jobs14>'+schoolName.map((s,b)=>btn(s,'peers14('+a+','+i+',0,'+b+')',k===b)).join('')+'</div>':'')+list.map(u=>card('<div class=row><b>'+(king.code===u.code&&!inner?'♛ ':'')+u.name+' · '+(u.i==null?u.sect:schoolName[u.k])+'</b>'+(u.i==null?btn('详情','outsider15('+u.id+','+i+')'):'')+btn(u.rank>cap11(h)?'试招':'切磋','match14('+[a,i,inner,k,u.code]+')',u.rank<=cap11(h))+'</div>'+para(level11(u.rank)+'期　'+(u.age?u.age+'岁 · ':'')+'气血 '+pretty13(u.hp)+'　攻 '+pretty13(u.atk)))).join(''));if(!inner)paint14(a)}
function localMap14(a,i){
return '<div class=chart14><canvas id=valley14 width=640 height=320></canvas>'+sects14.slice(6*a,6*a+6).map((s,j)=>'<button style="left:'+[18,51,81,19,48,81][j]+'%;top:'+[23,35,21,75,65,76][j]+'%" onclick="school14('+[a,j,i]+')">'+(G.treat14?.[6*a+j]?'盟 · ':'')+s+'</button>').join('')+'</div>'}
function paint14(a){
let e=$('valley14');if(!e||!backdrop.naturalWidth)return
let q=e.getContext('2d');q.drawImage(backdrop,a%3*512,80+Math.floor(a/3)*450,512,335,0,0,640,320)
q.fillStyle=hues14[a]+'35';q.fillRect(0,0,640,320);q.strokeStyle='#fff4c8';q.lineWidth=4;q.setLineDash([4,7]);q.beginPath();for(let [x,y] of [[114,72],[323,106],[518,68],[518,240],[307,206],[119,237],[114,72]])q.lineTo(x,y);q.stroke()}
function school14(a,j,i){
let h=G.people[i],d=6*a+j,r=G.rep14?.[d]||0
panel(provinces[a]+' · '+sects14[d],card('<b>'+(G.treat14?.[d]?'已结盟 · 巡猎额外得典籍':'同道声望 '+r+' / 3')+'</b>'+track(r,3)+para('首胜一名门人得 1 声望。战胜三人可缔结盟约，获宗门传承一卷，此后在本州每胜额外获得 1 典籍。')+(!G.treat14?.[d]?group(btn('缔结盟约','pact14('+[a,j,i]+')',r>=3)):group(btn('盟宗委托 / 换卷','allyTask14('+[a,j,i]+')',true))))+para('我方 · '+names(i)+'　'+stage(h)+'　'+schoolName[school(h)])+schoolName.map((v,k)=>{let u=rival14(a,j,k);return card('<div class=row><b>'+u.name+' · '+v+'</b>'+btn('详情','outsider15('+u.id+','+i+')')+btn(G.wins14?.[u.id]?'再战':'切磋','match14('+[a,i,0,k,j]+')',k===school(h))+'</div>'+para(u.age+'岁 · '+level11(u.rank)+'期 · '+books[u.book]+' · '+spouseText14(G.npcs15[u.id])))}).join(''))}
function pact14(a,j,i){if(!plane()&&G.over.state[factionForSect14(a*6+j)]===-1)return note('九域势力敌对，须先议和');if(grudge16(a*6+j)>0)return note("请先化解恩怨");
let d=6*a+j;if(G.treat14?.[d]||(G.rep14?.[d]||0)<3)return note('须战胜三名不同门人')
;(G.treat14??={})[d]=true;unlock14(3,step11(G.people[i]),'外宗交换');syncHumanDipl14(d);save();school14(a,j,i);note('与'+sects14[d]+'结盟')}

function allyTask14(a,j,i){let d=6*a+j,t=G.allyTask14?.[d]||0;
 panel(sects14[d]+' · 盟宗委托',card('<b>共同整理藏经</b>'+para('交付典籍15、灵草8；盟宗交换一卷不高于我方修士及对方持有的功法，额外参悟3。每20年一次。')+para('下次可交换：第 '+Math.max(t,G.year)+' 年')+(G.treat14?.[d]&&t<=G.year?btn('交付并交换','claimAllyTask14('+[a,j,i]+')',true):''))+btn('返回盟宗','school14('+[a,j,i]+')'))
}
function claimAllyTask14(a,j,i){
 let d=6*a+j,h=G.people[i],t=G.allyTask14??={};
 if(plane()||!h||h.fallen||!G.treat14?.[d]||grudge16(d)>=30||(t[d]||0)>G.year||G.scroll<15||G.herb<8)return note('委托条件不足');
 let ids=[...new Set(G.npcs15.slice(d*8,d*8+8).flatMap(n=>n.scrolls))].filter(id=>codex13[id]&&!known14(id)&&codex13[id].rank<=step11(h));
 let id=ids[roll(ids.length)]??pick14(3,step11(h));if(!receive14(id,{source:'外宗交换',rank:step11(h)}))return note('同境未收录的交换卷已集齐');
 G.scroll-=15;G.herb-=8;G.insight+=3;t[d]=G.year+20;save(true);allyTask14(a,j,i)
}
const tools15=splitWords('倒悬岫 眠星炉 绛翎焰 照汐鉴 囚岚绫 砾潮玺 震穹丸 甘霖盏 回鹤扇 碎隙锥'),types15=splitWords('山岳 宝鼎 异火 灵镜 灵索 印玺 雷珠 丹瓶 宝扇 飞梭')
const desc15=['镇压 · 短暂定身','吞灵 · 返还法力并疗伤','焚脉 · 后续两击灼烧','映月 · 减免下次来袭','拘魂 · 削神识与破甲','沙海 · 下次减伤','引雷 · 高额爆发','春生 · 大幅疗伤','疾风 · 额外回神','穿云 · 重击破甲']
const cost15=[44,32,40,35,36,37,56,34,32,48],sense15=[16,23,14,9,15,11,22,14,5,18]
kinds.splice(0,kinds.length,...types15)
const baseMp27=h=>(105+h.bio.mind*.7+step11(h)*12)*(1+h.lv*.38),baseSp27=h=>48+h.bio.mind*.38+step11(h)*6;
const maxi15=(h,source=h)=>Math.round(baseMp27(h)*(1+rankHeroPerk27(source,2))*(1+relicLiveStats26(h).mp)),mind15=(h,source=h)=>Math.floor((baseSp27(h)+(h.sense19||0))*(1+rankHeroPerk27(source,3))*(1+relicLiveStats26(h).sp))
function initBag15(h){
if(!h.bio)return
h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h));h.charm15??=3;h.gear??=[]
if(!h.pack15){h.pack15=true;for(let e of h.gear)if(e)convert15(e)
let n=1+(h.i%2);h.hp=Math.min(h.hp,hpmax(h))
h.pref15=h.i%3===0?0:n}}
function normalizeGear30(e){if(!e)return e;let valid=v=>Array.isArray(v)&&Number.isInteger(v[0])&&v[0]>=0&&v[0]<6&&Number.isFinite(v[1])&&v[1]>=0;if(!Array.isArray(e.base))e.base=[[mainStat[e.k]??0,Math.max(1,Number(e.v)||1)]];else if(e.base.some(v=>!valid(v)))e.base=e.base.filter(valid);if(!Array.isArray(e.mods))e.mods=[[3,1],[4,1]];else if(e.mods.some(v=>!valid(v)))e.mods=e.mods.filter(valid);return e}
function convert15(e){normalizeGear30(e);e.name=titleItem(e.k,e.set||0,e.variant22||0);delete e.job;return e}
function init15(){bystand15=null;
if(!G.v15){for(let e of [...G.bag,G.lastForge,G.lastItem,G.over.auction?.item])if(e)convert15(e);G.v15=true}
for(let h of G.people)initBag15(h)
initPeers15();init16();init17();if(!G.cache15)createCache15()}
function breathe15(h,dt){
if(!h.bio||h.fallen)return
if(!h.pack15)initBag15(h)
let calm=h.line==null
h.mp=Math.min(maxi15(h),h.mp+dt*maxi15(h)*(calm?.065:.012))
h.sp=Math.min(mind15(h),h.sp+dt*mind15(h)*(calm?.052:.005))}
function stats15(h){return {floor49:h.road42?.floors49,...(h.i!=null?baseTool15(h):{insight15:h.bio.mind*.002}),soul:hasSoul15(h)?soulFactor15(h):0,lv:h.lv,school31:school(h),relic22:wearing(h,h.ancient)?h.ancient:null,relicMit26:relicLiveStats26(h).mit,awaken22:awakened(h),book22:slot14(h,2),build22:builds14(h),bookDepth22:Object.fromEntries(builds14(h).filter(j=>j!=null).map(j=>[j,depth14(h,j)])),bookStats22:bookCaps14.map((_,k)=>sectBuff13(h,k)),elements22:h.bio?.elements||[],mp:h.mp,sp:h.sp,maxMp:maxi15(h),maxSp:mind15(h),baseMp27:Math.round(baseMp27(h)),baseSp19:Math.floor(baseSp27(h)),strain19:strain19(h),gear:h.gear,pref:h.pref15,off:h.off15||{},paper:h.charm15,policy:h.tactic15||0}}
// Every item has independent active-use attributes. Derived from stored runes and quality,
// so old saves, wash rolls and polish immediately use the same rules without rerolling.
const highGrade15=[0,0,0,0,.13,.28,.46],lineage15=['青竹 · 均衡','熔心 · 催动威力 +4%','霜华 · 定身 / 护盾延长 12%，非控制器降低神识消耗 3%','游龙 · 法力消耗 −5%','逐月 · 神识消耗 −6%','神霄 · 暴击率 +2个百分点']
function itemTraits15(e){
 let q=Number.isInteger(e.q)?fit(e.q,0,6):0,r=[0,0,0,0,0,0];
 for(let [k,v] of [...(e.base||[]),...(e.mods||[])].filter(v=>Array.isArray(v)))if(k>=0&&k<6)r[k]+=Math.max(0,Number(v)||0)/(k===1?4:1);
 for(let v of e.etch||[])if(v&&v.k>=0&&v.k<6)r[v.k]+=Math.max(0,Number(v.v)||0)/(v.k===1?4:1);
 let hi=highGrade15[q],v=e.variant22||0,f=e.set||0,strength=(1+hi)*(v===1?1.13:v===2?.94:1)*(f===1?1.04:1)*(1+Math.min(.10,r[0]*.0015))*(1+Math.min(.08,r[2]*.0012)),mp=(v===1?1.14:v===2?.78:1)*(1-Math.min(.38,hi*.48+r[1]*.0025))*(f===3?.95:1),sp=(v===1?1.12:v===2?.80:1)*(1-Math.min(.38,hi*.42+r[3]*.004))*(f===4?.94:f===2&&![0,3,4,5].includes(e.k)?.97:1)*(1-Math.min(.06,r[5]*.0015)),crit=Math.min(.32,.02+q*.011+hi*.15+r[4]*.004+(f===5?.02:0)),critPower=1.35+hi*.4;
 let spirit=spiritLevel35(e);strength*=1+.025*spirit;sp*=1-.02*spirit;
 return {strength,mp,sp,crit,critPower,heal:(e.k===1?.09:e.k===7?.24:0)*(strength+Math.min(.24,r[5]*.012)),
  mpReturn:e.k===1?.08*strength:0,spReturn:e.k===8?.25*strength:0,
  guard:e.k===3||e.k===5?Math.min(.68,.44+hi*.35+r[3]*.003):0,guardTime:1.8*strength*(f===2?1.12:1),
  stun:(e.k===0?.72*strength:e.k===4?.4*strength:0)*(f===2?1.12:1),expose:e.k===4||e.k===9?.24*(strength+Math.min(.2,r[2]*.01)):0,
  drain:e.k===4?Math.min(.35,.2*strength):0,burn:e.k===2?.32*strength:0};
}
function itemCosts15(u,k){
 let m=(u.baseMp27||u.maxMp)/160,s=(u.baseSp19||u.maxSp)/80*(u.strain19??1),e=u.gear?.[k],t=e?itemTraits15(e):{mp:1,sp:1};
 return [Math.ceil((cost15[k]??27)*m*t.mp),Math.ceil((sense15[k]??12)*s*t.sp)];
}
function choose15(u,turn,life,force=-1){
 let k=force;
 if(k===-1){
  if(u.policy===2&&u.paper>0&&turn===1)k=10;
  else if(u.policy!==1||u.mp>u.maxMp*.48||life<.35){
   let [reserve,focus]=itemCosts15(u,11);
   let list=(u.gear||[]).filter(e=>{if(!e||W49.skip(u,e)||u.off?.[e.k]||u.lv!=null&&u.lv<gearMinLv22(e))return false;let [a,b]=itemCosts15(u,e.k);let urgent=life<.35&&e.k===7;if(u.policy===1&&u.mp<=u.maxMp*.48&&!urgent)return false;return u.mp>=a+(urgent?0:reserve)&&u.sp>=b+(urgent||e.k===8?0:focus)}).sort((a,b)=>b.q-a.q||a.k-b.k);
   if(life<.35&&list.some(e=>e.k===7))k=7;
   else if(turn%2===1&&list.length)k=((life<.48&&list.find(e=>e.k===7))||(u.sp<u.maxSp*.35&&list.find(e=>e.k===8))||(u.mp<u.maxMp*.55&&list.find(e=>e.k===1))||list.find(e=>e.k===u.pref&&u.last15!==e.k)||roleToolChoice31(u,list,turn,life)).k;
   else if(turn%2===0&&(u.policy!==1||u.mp>u.maxMp*.48))k=11;
  }
 }
 if(k===10&&u.paper>0){u.paper--;return {k,name:'离火符',power:1.85}}
 if(k>=0&&k!==10&&(k===11||u.gear?.[k]&&!u.off?.[k]&&(u.lv==null||u.lv>=gearMinLv22(u.gear[k])))){
  let [a,b]=itemCosts15(u,k);
  if(u.mp>=a&&u.sp>=b){
   u.mp-=a;u.sp-=b;u.last15=k;
   let e=k===11?null:u.gear?.[k],traits=e?itemTraits15(e):null,power=e?multiplier15(u,e):1.38+u.soul,critical=!u.preview42&&!!traits&&Math.random()<traits.crit;
   if(traits){u.mp=Math.min(u.maxMp,u.mp+traits.mpReturn*u.maxMp);u.sp=Math.min(u.maxSp,u.sp+traits.spReturn*u.maxSp);if(critical)power*=traits.critPower;}
   return {k,power,name:(e?.name||'神通')+(critical?' · 暴击':''),traits,critical};
  }
 }
 u.mp=Math.min(u.maxMp,u.mp+.105*u.maxMp);u.sp=Math.min(u.maxSp,u.sp+(.12+(1-(u.strain19??1))*.2)*u.maxSp);
 return {k:-1,power:1,name:'回气'};
}
function invoke15(h){
 // Do not even consume resources or apply status for a suppressed caster.
 if(!strikeOK(h))return {k:-1,power:0,name:'境界压制'};
 let u=stats15(h);u.last15=h.last15;
 let cmd=h.next15??Ops42.smart(h,u);if(cmd===-1)Ops42.prepare(h,u);let act=choose15(u,h.strike+1,h.hp/hpmax(h),cmd);Ops42.noteAct(h,u,act,cmd);
 settleTool41(h,u,act);delete h.next15;h.mp=u.mp;h.sp=u.sp;h.charm15=u.paper;h.last15=u.last15;
 let k=act.k,t=act.traits;
 if(h.burn15>0){h.burn15--;act.power+=h.burnPower15??.32}
 if(k===11&&made13(h,1))h.hp=Math.min(hpmax(h),h.hp+Math.floor(hpmax(h)*.08));if(k===11&&made13(h,2))h.mp=Math.min(maxi15(h),h.mp+.08*maxi15(h));
 if(t){
  if(t.stun)F.stun=Math.max(t.stun,F.stun);
  if(t.heal)h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*t.heal));
  if(t.burn){h.burn15=2;h.burnPower15=t.burn}
  if(t.guard){F.shield=Math.max(F.shield,t.guardTime);F.toolGuard15=Math.max(F.toolGuard15||0,t.guard)}
  if(t.drain){F.ultTimer=Math.max(.1,(F.ultTimer||0)+t.drain*2);F.toolDrain15=Math.max(F.toolDrain15||0,t.drain);F.toolDrainUntil15=G.time+2}
  if(t.expose){F.break=Math.max(F.break,2.4*t.strength);F.toolExpose15=Math.max(F.toolExpose15||0,t.expose)}
 }
 h.fx15=k;effect(h,k===11?books[slot14(h,2)]:act.name,k===-1?'#83d7fb':'#ffd58e');return act;
}
function meter15(s,n,d,col){
let v=Math.min(100,Math.max(0,100*n/d))
return '<div class=meter15><span>'+s+'</span><strong>'+Math.floor(n).toLocaleString()+' / '+d.toLocaleString()+'</strong><div><i style="width:'+v+'%;background:'+col+'"></i></div></div>'}
function vitals15(h){return meter15('气血',h.hp,hpmax(h),'#76d293')+meter15('法力',h.mp,maxi15(h),'#54c9ff')+meter15('神识',h.sp,mind15(h),'#c694ff')+meter15('修为 '+Math.floor(100*h.xp/limit(h))+'%',h.xp,limit(h),'#ffca68')}
function pouchCost37(u,e){
 let [a,b]=itemCosts15(u,e.k);
 return '<span style="color:'+(u.mp<a||u.sp<b?'#ffad91':'#99dcec')+'">法 '+a+' · 识 '+b+'</span>'
}
function pouch15(h){
let i=h.i;initBag15(h)
let cost=stats15(h),[mp,sp]=itemCosts15(cost,11)
return '<div class=hero15><div><canvas id=man width=400 height=540></canvas></div><div>'+vitals15(h)+para('攻击 '+pretty13(hitPower13(h))+'　余寿 '+remaining(h)+' 年')+'</div></div>'+heroCard41(h)+group(btn('修行与寿元','career42('+i+')',true)+btn('地图定位','locateHero41('+i+')'))+'<details class=fold41 id=gearMore41><summary>储物袋 · 法力与催宝策略</summary>'+supplies42(h)+para(trialInfo(h)+'　'+ageText14(h))+relicStrip(h)+toolCard41(h)+
'<div class=row><b>储物袋 · '+h.gear.filter(Boolean).length+' / 10</b>'+btn('离火符 ×'+h.charm15,'paper15('+i+')',true)+'</div>'+
group(['均衡催宝','节省法力','先手用符'].map((s,j)=>btn(s,'G.people['+i+'].tactic15='+j+';profile('+i+')',(h.tactic15||0)===j)).join(''))+
'<div class=pack15>'+types15.map((v,k)=>{let e=h.gear[k];return '<button onclick="slotView('+i+','+k+')">'+(e?token15(k,e.q):token15(k,-1))+'<small>'+(e?e.name:v)+'</small><small>'+(e?h.off15?.[k]?'已停用':(k===h.pref15?'★':'')+(h.lv<gearMinLv22(e)?realm[gearMinLv22(e)]+'可用':pretty13(estimate15(h,e))):'取宝')+'</small>'+(e?'<small>'+ratingDeltaTag33(gearContribution33(h,e))+'</small><small>'+pouchCost37(cost,e)+'</small>':'')+'</button>'}).join('')+'</div>'+para('讨妖得宝，随队修士优先拾取。★ 优先催动，高阶法宝催动威力、效率与特殊效果更高；仅出手生效。自动催宝预留神通所需法力 '+mp+'、神识 '+sp+'。气血低于35%优先救急，回神法器可动用预留神识。')+'</details>'}
function token15(k,q){
 if(!Number.isInteger(k)||k<0||k>=10)return '';
 let empty=q<0;
 return '<span class="artifact38'+(empty?' empty38':'')+'" role="img" aria-label="'+types15[k]+(empty?' · 空位':'')+'" style="--gem38:'+(qcolor[q]||'#799595')+';background-position:'+((k%5)*25)+'% '+(k<5?0:100)+'%"></span>'
}
function paper15(i){let h=G.people[i];panel('离火符 · '+names(i),card('<b>余 '+h.charm15+' 张 · 一击 185% 威力</b>'+para('每次使用销毁一张，无需法力神识。先手用符策略每场自动用一张，切磋也会消耗。每张需 2 草和 1 典籍。')+para('灵草 '+G.herb+' · 典籍 '+G.scroll)+group(btn('画一张','write15('+i+',1)',true)+btn('画五张','write15('+i+',5)')+btn('下击用符','queue15('+i+',10)')))+btn('回储物袋','profile('+i+')'))}
function write15(i,n){if(G.herb<2*n||G.scroll<n)return note('材料不足');G.herb-=2*n;G.scroll-=n;G.people[i].charm15+=n;save();paper15(i)}
function queue15(i,k){let h=G.people[i];if(k===10&&!h.charm15)return note('请先画符');h.next15=k;hideItem();closePanel();note('已安排下次有效出手，法力不足将回气')}
function toolPanel15(h,e){let i=h.i,k=e.k,u=stats15(h);let costs=itemCosts15({...u,gear:{[k]:e}},k)
return (e.source18?para(e.source18):'')+card('<b>'+desc15[k]+'</b>'+para('催动最低 '+realm[gearMinLv22(e)]+' · '+['均衡','炽锋：高威高耗','归元：低耗长战'][e.variant22||0])+para('消耗法力 '+costs[0]+'（约 '+Math.round(costs[0]*100/maxi15(h))+'%） · 神识 '+costs[1]+'　可反复催动')+group(btn(h.pref15===k?'已优先':'优先催动','prefer15('+i+','+k+',1)',true)+btn((h.off15?.[k]?'启用':'停用')+' · '+ratingDeltaText33(combatRating33(h,{...h,off15:{...h.off15,[k]:!h.off15?.[k]}})-combatRating33(h)),'prefer15('+i+','+k+',0)') +btn('下击使用','queue15('+i+','+k+')')+btn('对比','hideItem();compare15('+i+','+k+')')))}
function prefer15(i,k,v){let h=G.people[i];h.off15??={};if(v){h.pref15=k;h.off15[k]=false}else h.off15[k]=!h.off15[k];save();slotView(i,k)}
const runes15=splitWords('锋纹 岩纹 炎纹 玄纹 星纹 月纹'),ratios15=[1.6,.85,1.48,1.16,1.32,1.25,2.25,.76,1.4,1.99]
function multiplier15(u,e){
let n=gearScore(e),t=itemTraits15(e)
return Math.round((ratios15[e.k]+e.q*.082+Math.min(.68,n/1030)+(u.insight15||0))*.68*t.strength*1000)/1000}
function baseTool15(h){return {insight15:(h.sense19||0)*.002+Math.min(.38,(h.bio.mind-30)*.002+sectBuff13(h,2)*.003)}}
function estimate15(h,e){return Math.round(hitPower13(h)*multiplier15(baseTool15(h),e))}
function perf15(h,e){let a=hitPower13(h),b=multiplier15(baseTool15(h),e),t=itemTraits15(e),u=stats15(h),[mp,sp]=itemCosts15({...u,gear:{[e.k]:e}},e.k),pct=n=>(n*100).toFixed(1)+'%',extras=[];
 if(t.heal)extras.push('恢复气血 '+pct(t.heal));if(t.mpReturn)extras.push('返还法力 '+pct(t.mpReturn));if(t.spReturn)extras.push('返还神识 '+pct(t.spReturn));if(t.guard)extras.push('减伤 '+pct(t.guard)+' / '+t.guardTime.toFixed(2)+'秒');if(t.stun)extras.push('定身 '+t.stun.toFixed(2)+'秒（回合战折算为护身）');if(t.expose)extras.push('破甲增伤 '+pct(t.expose));if(t.drain)extras.push('拘魂削神识 '+pct(t.drain)+'（野外/秘境折算抑制妖兽攻击）');if(t.burn)extras.push('后两击额外威力 '+pct(t.burn));
 return gearPreview33(h,e,true)+'<div class=spec15><small>'+names(h.i)+' · '+stage(h)+'　'+(canWear(h,e)?'单次催动':'未解封 · 达'+realm[gearMinLv22(e)]+'后可催动')+'</small><strong>'+pretty13(Math.round(a*b))+'</strong> <small>未暴击基础威力</small>'+para('自身攻击 '+pretty13(a)+' × '+pct(b)+' · '+desc15[e.k])+para('法力 '+mp+' · 神识 '+sp+' · 暴击率 '+pct(t.crit)+' · 暴击威力 '+pct(t.critPower))+para(lineage15[e.set||0]||lineage15[0])+para(extras.join('　')||'专注爆发，无附加效果')+para('锋、炎纹提高催动威力；岩纹降低法力消耗；玄、月纹降低神识消耗；星纹提高暴击率。部分器型兼获对应附加效果；不提供常驻属性。境界压制优先，无法跨大境界伤害。')+'</div>'}
function soulFactor15(h,a=catalog[h.ancient]){
let e=h.sigil?.gem13
return (a?relicBaseSoul26(a)*relicScale(a,h):[.42,.26,.3,.48][h.sigil?.craft]||.15)+gemPower(h)*.01+Math.min(.4,etchSum(e?.etch||[])*.0008)}
function soulText15(h,a=catalog[h.ancient]){let r=soulFactor15(h,a),attack=hitPower13(h);if(a&&h.ancient!==a.id)attack=attack/(1+relicLiveStats26(h).atk)*(1+relicStats26(a,awakened(h)).atk);return '本命共击 · 神通命中追加 '+pretty13(Math.round(attack*r))+'（自身攻击 × '+(r*100).toFixed(1)+'%）'}
function hasSoul15(h){return Ops42.sigil(h)&&!!(h.sigil?.bound&&h.sigil.dur>0&&(h.ancient!=null?wearing(h,h.ancient):h.sigil.craft>=0))}
function beast15(rank,type,w=localWins(),zone=G.zone,p=plane()){
let lv=Math.floor(rank/3),sub=rank%3,boss=type===2
let growth=unit13(lv)*(1+lv*.15)*[1,1.18,1.38][sub]
let hp=Math.round(([280,355,1700][type]+Math.min(w,8)*(boss?70:12))*growth*(1+zone*.45)*(1+p*.37))
let atk=Math.round(([49,62,83][type]+zone*15+Math.min(w,5)*2)*growth*(1+p*.16))
return {hp,atk}}
function bestiary15(){
panel('妖兽 · 境界图鉴',para('同一驻地同时刷新低、中、高阶普通妖兽、精英及妖王；各界保留自己的境界范围。按当前驻地、胜场与界域折算单只基础值。精英威压、秘境、合击另外结算。')+G.herds.map(g=>{let v=beast15(g.rank,g.type);return card('<b>'+level11(g.rank)+'期 · '+(g.type===2?bossName({id:g.form}):wild()[g.type])+'</b>'+para('气血 '+pretty13(v.hp)+'　攻击 '+pretty13(v.atk))+btn('追猎','G.mark='+g.id+';G.auto=true;closePanel()'))}).join('')+realm.map((s,l)=>'<details><summary>'+s+'</summary>'+[0,1,2].map(j=>card('<b>'+level11(3*l+j)+'期</b>'+[0,1,2].map(k=>{let v=beast15(3*l+j,k);return para(['普通','精英','妖王'][k]+'　血 '+pretty13(v.hp)+' · 攻 '+pretty13(v.atk))}).join(''))).join('')+'</details>').join(''))}
function compare15(i,k){let h=G.people[i],e=h.gear[k];if(!e)return profile(i)
panel('同宝异主 · '+e.name,para('相同法器在不同修士手中的单次基础威力。仅比较，不转移法器。')+priority().sort((a,b)=>estimate15(b,e)-estimate15(a,e)).map(u=>card('<div class=row><b>'+names(u.i)+' · '+stage(u)+'</b><b>'+pretty13(estimate15(u,e))+'</b></div>'+gearPreview33(u,e)+para('自身攻击 '+pretty13(hitPower13(u))+' × '+(100*multiplier15(baseTool15(u),e)).toFixed(1)+'%　悟性 '+u.bio.mind))).join('')+group(btn('回储物袋','profile('+i+')')))}

function chron15(n,s){n.history.unshift(n.bio.age+'岁 · '+s);if(n.history.length>20)n.history.pop()}
function news15(s){G.news15.unshift('第'+G.year+'年　'+s);if(G.news15.length>40)G.news15.pop()}
function peerGear15(k,q){return {k,q,name:titleItem(k,roll(6)),base:[[0,3*q+3],[1,10*(q+1)]],mods:[[2,2*(q+1)]]}}
function peerLearn15(n,j){
if(Number.isInteger(j)&&codex13[j]&&!n.scrolls.includes(j))n.scrolls.push(j)
for(let s=0;s<3;s++){
let best=-1,z
for(let id of n.scrolls){let a=codex13[id];if(!a||a.slot!==s||a.rank>step11(n))continue
let f=score14(n,a);if(f>best){best=f;z=id}}
if(z!=null){let old=n.focus[s]
if(old!=null&&!n.skills[z]){
if(!n.study19&&!n.rest&&G.year>=(n.studyAfter19||0)&&G.hunt16?.id!==n.id&&remaining(n)>studyYears19(n,z)+4){n.rest=studyYears19(n,z);n.studyAfter19=G.year+n.rest+8;n.study19=z;n.studyLevel19=1;n.mode='研习'+books[z];chron15(n,'闭关研习《'+books[z]+'》 '+n.rest+' 年')}
continue}
n.skills[z]??=1;n.focus[s]=z;if(old!=null&&z!==old)chron15(n,'改修'+roles14[s]+'《'+books[z]+'》')}}}
function newPeer15(id,gen=0){
let d=id>>3,a=d/6|0,j=d%6,k=id%8,b=makeBio()
b.grade=[4,2,1,3,2,0,1,2][(k+8-d%8)%8];b.bone=b.grade===4?83+roll(15):50+roll(32);b.mind=b.grade===4?83+roll(15):48+roll(35);delete b.elements;roots11(b)
let r=gen?0:(k===0?4+(d%4):k===1?2+(d%3):k===2?1+(d%2):0)
b.age=18+roll(7)+r*32
let name=gen?randName():'晏夏苏陆江温墨白叶周陶杜林宁顾钟秦沈谢洛宋赵姜黎'[id%24]+'晴渊知霜照落静辞澄飞绛玉'[Math.floor(id/24)]+'尘鹤羽音泉舟星南弦卿遥川'[(id*37+13)%12]
let n={id,name,gen,delay16:roll(b.grade===4?6:25),world:0,k,code:j,sect:sects14[d],bio:b,life:{policy:0},lv:Math.floor(r/3),sub:r%3,xp:0,skills:{},focus:[],scrolls:Array.from({length:18},(_,i)=>i),gear:[],history:[],wins:0,loss:0,raids:0,rest:0,seed14:r===12,charm15:3,mode:'闭关修炼'}
n.pref15=k%3
for(let z=1;z<=n.lv;z++)for(let l=0;l<3;l++)n.scrolls.push(30*z+l*10+roll(10))
peerLearn15(n);n.xp=roll(Math.ceil(limit(n)*.26));n.mp=maxi15(n);n.sp=mind15(n);chron15(n,'入'+n.sect+' · '+stage(n)+' · '+schoolName[k]);return n}
// Existing lifespan table is unchanged. Only the starting age distribution of high-world NPCs is corrected.
const realmPeerAgeBands23=[[1100,2600],[2200,4300],[3500,6500],[4800,7200],[6500,14000],[12000,28000],[24000,55000]];
function realmPeerAge23(lv,sub,grade){
 let [lo,hi]=realmPeerAgeBands23[Math.max(0,Math.min(6,lv-5))];
 // Later small realms skew older; gifted cultivators can be younger, never beyond the lifespan table.
 let f=(sub*.18)+(grade>=4?0:.12)+Math.random()*.52;
 return Math.round(lo+(hi-lo)*Math.min(1,f));
}
function migrateRealmPeerAge23(n){
 if(n.ageBand23)return;
 let [lo,hi]=realmPeerAgeBands23[Math.max(0,Math.min(6,n.lv-5))],old=n.bio.age;
 if(Number.isFinite(old)&&old<lo){
  // Shift every recorded age by the same offset, preserving years already elapsed and all other progress.
  let target=Math.min(spanYears(n)-1,lo+Math.floor((hi-lo)*(.08+(n.sub||0)*.15))+Math.max(0,old-(18+n.lv*45)));
  let delta=Math.max(0,target-old);n.bio.age+=delta;
  n.history=(n.history||[]).map(t=>typeof t==='string'?t.replace(/^(\d+)岁/,(_,a)=>(Number(a)+delta)+'岁'):t);
 }
 n.ageBand23=true;
}
// Stable additional NPC seats, separate from the 36 human sects. Each realm has 3 sects x 8 roles.
function newRealmPeer14(id,gen=0){
 let seat=id-288,home=1+Math.floor(seat/24),d=Math.floor(seat%24/8),k=seat%8,b=makeBio();
 b.grade=k===0?4:k===1?3:2;b.bone=65+roll(30);b.mind=65+roll(30);delete b.elements;roots11(b);
 let lv=home===1?5+(gen?0:k%4):9+(gen?0:k%3),sub=gen?0:k%3;
 b.age=realmPeerAge23(lv,sub,b.grade);
 let n={id,gen,ageBand23:true,name:randName(),homeWorld14:home,world:home,k,code:d,sect:charts[home][2][d],bio:b,life:{policy:0},lv,sub,xp:0,skills:{},focus:[],scrolls:Array.from({length:18},(_,i)=>i),gear:[],history:[],wins:0,loss:0,raids:0,rest:0,seed14:true,charm15:3,mode:'闭关修炼',pref15:k%10};
 for(let r=1;r<=lv;r++)for(let j=0;j<3;j++)n.scrolls.push(30*r+j*10+roll(10));
 peerLearn15(n);n.xp=roll(Math.max(1,Math.floor(limit(n)*.18)));n.mp=maxi15(n);n.sp=mind15(n);chron15(n,'入'+planes[home]+' · '+n.sect);return n;
}
function realmPeerTick14(){
 for(let p=1;p<=2;p++){
  let pool=G.npcs15.filter(n=>n.id>=288&&n.world===p&&!n.rest);
  let a=pool.filter(n=>(G.year+n.id)%5===0);
  for(let n of a){let rival=pool.filter(v=>v!==n&&v.sect!==n.sect&&Math.abs(v.lv-n.lv)<=1).sort((x,y)=>Math.abs(step11(x)-step11(n))-Math.abs(step11(y)-step11(n)))[0];
   if(!rival)continue;
   let win=pk14(view15(n),view15(rival),true).won;n.raids++;let w=win?n:rival,lev=Math.min(11,w.lv),id=30*lev+roll(30);peerLearn15(w,id);w.xp=Math.min(limit(w),w.xp+35);
   if(roll(100)<35){let e=peerGear15(roll(10),Math.min(6,3+roll(4)));if((w.gear[e.k]?.q??-1)<e.q)w.gear[e.k]=e}
   n.mode=charts[p][0][roll(3)]+' · '+(win?'争宝得胜':'败退');chron15(n,n.mode+' · 对手 '+rival.name);news15(planes[p]+' · '+n.name+'与'+rival.name+'争宝，'+w.name+'得胜');
  }
 }
}
function realmPeers14(p=plane(),only=0){
 let rows=G.npcs15.filter(n=>(n.world||0)===p&&(p!==0||only||(n.id/48|0)===(G.area14||0))&&(!only||realmAffinityMax23(n)>0)).sort((a,b)=>only?realmAffinityMax23(b)-realmAffinityMax23(a)||step11(b)-step11(a):step11(b)-step11(a)||b.wins-a.wins);
 panel(planes[p]+' · 外宗修士',group(btn('灵界','realmPeers14(1)',p===1)+btn('仙界','realmPeers14(2)',p===2)+btn('人界六州','provinces14()')+btn('人界修士','realmPeers14(0)',p===0))+group(btn('全部修士','realmPeers14('+p+',0)',!only)+btn('已结交','realmPeers14('+p+',1)',!!only))+para('修士随年岁修行、历练、争宝、突破及坐化。'+(plane()===p?'同界弟子可寻访论道，亦有自主结交机缘。':'尚未身处此界，仅可查阅生平，不可隔界结交。'))+(rows.length?'':para('暂无此界结交记录。'))+rows.map(n=>card('<b>'+n.name+' · '+n.sect+' · '+stage(n)+'</b>'+para('道龄 '+n.bio.age+' / '+spanYears(n)+'岁 · '+n.mode)+para(spouseText14(n)+' · '+(realmAffinityMax23(n)?'最高好感 '+realmAffinityMax23(n)+' / 100 · '+realmAffinityLabel23(realmAffinityMax23(n)):'尚未结交'))+btn('生平 / 结交',(n.id<288?'outsider15(':'realmPeerBio14(')+n.id+')'))).join(''))
}
function realmPeerBio14(id){let n=G.npcs15[id];if(!n||id<288)return realmPeers14();let v=view15(n);panel(n.name+' · '+n.sect,card('<b>'+planes[n.world]+' · '+stage(n)+'</b>'+para(n.bio.age+'/'+spanYears(n)+'岁 · '+spouseText14(n))+track(n.bio.age,spanYears(n))+para('攻击 '+pretty13(v.atk)+' · 气血 '+pretty13(v.hp)+' · 历练 '+n.raids+'次')+(worldRelicOwner28(n.ancient)?para('真实本命至宝 · '+catalog[n.ancient].name):'')+para(n.focus.map((j,k)=>roles14[k]+' '+books[j]+' '+n.skills[j]+'重').join(' / '))+para(n.gear.filter(Boolean).map(e=>quality[e.q]+'·'+e.name).join('、')||'暂无法宝'))+realmAffinityPanel23(n)+n.history.map(para).join('')+btn('本界外宗','realmPeers14('+n.world+')'))}
function initPeers15(){
G.news15??=[];G.npcs15??=Array.from({length:288},(_,id)=>newPeer15(id));G.lords15??={};G.skirmish15??=0;for(let id=288;id<336;id++){if(!G.npcs15[id])G.npcs15[id]=newRealmPeer14(id);else migrateRealmPeerAge23(G.npcs15[id])}
for(let z=0;z<48;z++)G.lords15[z]??=rivals14(z>>3,z%8)[0].id}
function view15(n){
let r=step11(n),l=builds14(n).reduce((s,j)=>s+(n.skills[j]||0),0)
let hp=Math.round((105+n.bio.bone*.38+r*13+12*n.lv+sectBuff13(n,1)+(n.bio.luck.includes(8)?35:0))*unit13(n.lv)*(1+relicLiveStats26(n).hp)),atk=Math.round((14+n.bio.mind*.055+r*2.45+l*.65+sectBuff13(n,0)+(n.bio.luck.includes(3)?12:0))*unit13(n.lv)*(has(n,0)?1.12:1)*(1+relicLiveStats26(n).atk))
return {...stats15(n),id:n.id,k:n.k,code:n.code,name:n.name,age:n.bio.age,sect:n.sect,rank:r,cap:cap11(n),hp,atk,book:slot14(n,2),wins:n.wins}}
function rival14(a,j,k){return view15(G.npcs15[48*a+8*j+k])}
function value15(u){return Math.round((u.hp+u.atk*4+u.maxMp+u.maxSp*2)*(1+Math.min(.1,(u.wins||0)*.002)))}
function yearPeer15(n){
n.bio.age++
if(remaining(n)<=0&&n.id>=288){unlinkMate14(n,'此世终结');let h=newRealmPeer14(n.id,n.gen+1);chron15(h,'承接'+n.name+'遗志');return G.npcs15[n.id]=h}
if(remaining(n)<=0){free16(n);let h=newPeer15(n.id,n.gen+1);chron15(h,'承接'+n.name+'遗志');let z=(n.id/48|0)*8+n.k;if(G.lords15[z]===n.id){let next=rivals14(z>>3,n.k).find(v=>v.id!==n.id);G.lords15[z]=next.id;news15(n.name+'寿尽，'+next.name+'暂代榜首')}/* first wins are credited per seat, not repeatedly for successors */return G.npcs15[n.id]=h}
if(n.rest>0){n.rest--;n.mode='闭关养伤';if(!n.rest&&n.riftRecovery34){delete n.riftRecovery34;chron15(n,'星坠峡伤势痊愈，出关')}
if(n.study19!=null){let j=n.study19;n.mode='研习'+books[j]+' · '+n.rest+'年'
if(!n.rest){if(available13(n,j)){n.skills[j]=Math.min(5,Math.max(n.skills[j]||0,n.studyLevel19||1));n.focus[codex13[j].slot]=j;chron15(n,'修成《'+books[j]+'》 '+n.skills[j]+'重')}delete n.study19;delete n.studyLevel19;n.mode='出关'}}
n.mp=maxi15(n);n.sp=mind15(n);return}
n.mp=Math.min(maxi15(n),n.mp+maxi15(n)*.36);n.sp=Math.min(mind15(n),n.sp+mind15(n)*.31);n.mode='闭关修炼'
if((G.year+n.id)%18===0&&G.year>=(n.studyAfter19||0)&&n.xp<limit(n)){let id=n.focus[roll(3)];if(available13(n,id)&&(n.skills[id]||0)<5&&remaining(n)>studyYears19(n,id)+4){n.rest=studyYears19(n,id);n.studyAfter19=G.year+n.rest+18;n.study19=id;n.studyLevel19=(n.skills[id]||0)+1;n.mode='精研'+books[id];return}}
let s=sectBuff13(n,6)
n.xp=Math.min(limit(n),n.xp+Math.round((6+n.bio.mind/13+(n.bio.luck.includes(10)?5:0))*realmPace37(n)*(1+s/100)*(n.world===2?2.5:n.world===1?1.25:G.link14?.35:.165)*[.085,.65,1,1.42,1.7][n.bio.grade]*(G.year<15?.6:1)))
if(n.xp<limit(n))return
if(n.id>=288&&n.world===1&&n.lv===8&&n.sub===2){n.world=2;n.sect=charts[2][2][n.code];n.mode='飞升仙界';chron15(n,'圆满飞升仙界');news15(n.name+'飞升仙界');return}
let block=block14(n);if(block){n.mode=block;return}
if(n.sub===2){
if(roll(100)>=Math.min(97,[94,81,75,63,50,45,40,35,30,25,20][n.lv]+sectBuff13(n,10))||roll(100)>=chance(n)){
n.rest=illYears[n.lv];n.xp=Math.floor(limit(n)*.6);chron15(n,'雷劫受创，静养'+n.rest+'年');return}
n.lv++;n.sub=0;news15(n.sect+' · '+n.name+'突破至'+stage(n))
}else n.sub++
n.xp=0;chron15(n,'突破 · '+stage(n));peerLearn15(n)}
function expedition15(d){
let j=d*8,team=G.npcs15.slice(j,j+8).filter(n=>!n.rest&&n.mp>maxi15(n)*.22).sort(()=>Math.random()-.5).slice(0,3)
if(team.length<3)return
let a=d/6|0,foe=G.npcs15[(6*a+(d+1+roll(5))%6)*8+roll(8)],capt=team.slice().sort((n,m)=>step11(m)-step11(n))[0],m=team[roll(3)],fight=roll(3)===0
if(fight&&foe.rest)return;let ok=fight?pk14(view15(capt),view15(foe),true).won:roll(100)<78
let scene=provinces[a]+['古窟','药谷','剑冢','雷池'][roll(4)]
for(let n of team){
n.mp=Math.max(0,n.mp-maxi15(n)*.22);n.sp=Math.max(0,n.sp-mind15(n)*.15)
n.mode=scene+' · '+(ok?'寻宝':'撤退');n.raids++;n.xp=Math.min(limit(n),n.xp+(ok?34:10))
if(n.raids%3===1||fight)chron15(n,'与'+team.filter(x=>x!==n).map(x=>x.name).join('、')+'赴'+scene+(fight?'争宝对阵'+foe.name:'')+(ok?'得胜':'退走'))}
if(fight){chron15(foe,'与'+capt.name+'争夺'+scene+'机缘，'+(ok?'惜败':'夺魁'));if(!ok)m=foe}
if(!ok&&!fight)return
let reward
if(roll(2)){let e=peerGear15(roll(10),Math.min(6,1+roll(2+m.lv)));if((m.gear[e.k]?.q??-1)<=e.q){m.gear[e.k]=e;reward=e.name}else{m.charm15++;reward='离火符'}}
else{let id=30*Math.min(4,m.lv+roll(2))+roll(30);peerLearn15(m,id);reward=books[id]}
chron15(m,'取得'+reward)
if(fight){news15(scene+'争夺 · '+m.name+'取得'+reward);G.skirmish15++}}
function rotate15(z,force=false){
let a=z>>3,k=z%8,king=leader14(a,k),ch=rivals14(a,k).find(u=>u.code!==king.code&&!G.npcs15[u.id].rest)
if(!ch)return
let res=pk14(ch,king,true)
if(res.won){delete G.champ14[z];G.lords15[z]=ch.id;let title=provinces[a]+'第一'+schoolName[k]
chron15(G.npcs15[ch.id],'击败'+king.name+'，夺得'+title);news15(ch.name+'取代'+king.name+'，成为'+title)
if(king.i!=null){let h=G.people[king.i];chapter(h,'守擂惜败，失去'+title);note(title+'易主')}}}
function season14(){
if(!G.npcs15)return
if(bystand15){let d=bystand15;while(!d.done)strike15(d);settle15(d,true);bystand15=null}
if(!G.cache15||G.year>=G.cache15.until)createCache15()
for(let n of G.npcs15)yearPeer15(n)
for(let d=G.year%4;d<36;d+=4)if(plane()||(d/6|0)!==G.area14)expedition15(d)
for(let a=0;a<6;a++){
let k=(G.year+a)%8,j=roll(6),l=(j+1+roll(5))%6,x=rival14(a,j,k),y=rival14(a,l,k)
if(!G.npcs15[x.id].rest&&!G.npcs15[y.id].rest){if(!plane()&&a===G.area14&&G.year%3===0){bystand15={...duelState15(x,y),a,x:roll(2)?38:318,y:416+roll(230)};continue}
let w=pk14(x,y,true).won;news15(provinces[a]+'论道 · '+(w?x.name:y.name)+'胜'+(w?y.name:x.name))}}
realmPeerTick14();worldFactionTick28();if(G.year%10===0)for(let z=0;z<48;z++)rotate15(z)}
function rankLinks15(){return group(btn('天骄榜','rank15(0)',true)+btn('宗门实力榜','rank15(1)')+btn('六州动态','log15()')+btn('三界修士 / 结交','realmPeers14()')+btn('宗门争霸','worldFactionPanel28()'))+cacheLink15()}
function log15(){panel('六州动态 · 第'+G.year+'年',group(btn('江湖恩怨','ledger16()'))+rankLinks15()+para('外宗每年修炼、轮队历练，同职业切磋，每十年争夺称号。')+G.news15.map(para).join('')+(!G.news15.length?para('开山第一年，静候各地传讯。'):''))}
function rank15(mode=0,a=-1,page=0){
let all=G.npcs15.filter(n=>n.id<288).filter(n=>a===-1||(n.id/48|0)===a).map(view15),own=G.people.filter(h=>!h.fallen).map(h=>({...local14(h.i),wins:h.win14||0,age:h.bio.age})),rows=[]
if(mode){for(let d=0;d<36;d++)if(a<0||a===(d/6|0))rows.push({name:sects14[d],list:all.filter(u=>(u.id>>3)===d),d})
rows.push({name:G.sect,list:own,d:-1});for(let r of rows){r.list.sort((x,y)=>value15(y)-value15(x));r.score=r.list.slice(0,8).reduce((s,u)=>s+value15(u),0)}}
else rows=all.filter(u=>G.npcs15[u.id].bio.grade===4).concat(own.filter(u=>G.people[u.i].bio.grade===4)).map(u=>({...u,score:value15(u)}))
rows.sort((x,y)=>y.score-x.score)
let ix=rows.findIndex(r=>mode?r.d===-1:r.i!=null),i=own[0]?.i||0
panel((mode?'宗门实力榜':'天骄榜')+' · '+(provinces[a]||'人界'),rankLinks15()+group(['全境',...provinces].map((s,k)=>btn(s,'rank15('+mode+','+(k-1)+')',a===k-1)).join(''))+para((mode?'各宗最强八人实力合计':'按气血、攻击、法力神识和战绩排序')+' · 含本宗')+(ix>=0?group(btn('本宗最高 #'+(ix+1)+'　'+rows[ix].name,'rank15('+mode+','+a+','+Math.floor(ix/12)+')',true)):'')+rows.slice(page*12,page*12+12).map((r,j)=>'<button class="rk15 '+(r.i!=null||r.d===-1?'mine15':'')+'" onclick="'+(mode?r.d===-1?'peopleMenu()':'school14('+[r.d/6|0,r.d%6,i]+')':r.i!=null?'profile('+r.i+')':'outsider15('+r.id+','+i+')')+'"><em>'+(page*12+j+1)+'</em><span><b>'+r.name+'</b><small>'+(mode?'首席 · '+(r.list[0]?.name||'暂无'):r.sect+' · '+level11(r.rank)+' · '+schoolName[r.k])+'</small></span>'+pretty13(r.score)+' ›</button>').join('')+group((page?btn('上一页','rank15('+[mode,a,page-1]+')'):'')+btn((page+1)+' / '+Math.ceil(rows.length/12),'rank15('+[mode,a,0]+')')+((page+1)*12<rows.length?btn('下一页','rank15('+[mode,a,page+1]+')'):'')))}
function outsider15(id,i=0){
if(id>=288)return realmPeerBio14(id);let n=G.npcs15[id],u=view15(n),b=n.bio,a=id/48|0,k=n.k
if(!G.people[i]||G.people[i].fallen)i=priority()[0]?.i??0
panel(n.name+' · '+n.sect,peerTools16(n)+card('<div class=row>'+avatar(faces[id%6],'mini')+'<b>'+stage(n)+' · '+schoolName[k]+'</b>'+btn('切磋','match14('+[a,i,0,k,n.code]+')',true)+'</div>'+para((leader14(a,k).id===id?provinces[a]+'第一'+schoolName[k]+' · ':'')+n.mode)+para('寿元 '+b.age+'/'+spanYears(n)+' · 历练 '+n.raids+'次 · '+n.wins+'胜 '+n.loss+'负')+para(spouseText14(n))+para('气血 '+pretty13(u.hp)+'　攻 '+pretty13(u.atk)+'　我方 '+names(i))+(worldRelicOwner28(n.ancient)?para('真实持宝 · '+catalog[n.ancient].name):'')+meter15('法力',n.mp,maxi15(n),'#5ccaff')+meter15('神识',n.sp,mind15(n),'#cc9df7')+meter15('修为',n.xp,limit(n),'#ffda8b'))+group(btn('访宗','school14('+[a,n.code,i]+')')+btn('选出战者','peers14('+[a,i,0,k]+')'))+card('<b>'+rootLine(b)+' · '+ways[b.type]+'</b>'+para('根骨 '+b.bone+'　悟性 '+b.mind)+b.luck.map(j=>para(luck[j]+' · '+benefits[j])).join(''))+card('<b>主辅神通</b>'+n.focus.map((v,j)=>para(roles14[j]+'　'+books[v]+' · '+n.skills[v]+'重')).join(''))+card('<b>储物袋 · 离火符 ×'+n.charm15+'</b>'+n.gear.filter(Boolean).map(e=>para(quality[e.q]+' · '+e.name+' · 威力 '+pretty13(Math.round(u.atk*multiplier15(u,e)))+'　'+desc15[e.k])).join(''))+realmAffinityPanel23(n)+'<h3>生平</h3>'+n.history.map(para).join(''))}
function legacyDuel15(dt){
let d=bystand15
if(!d)return
d.timer-=dt;d.elapsed+=dt
if(d.timer<=0){
if(!d.done)strike15(d)
else{settle15(d,true);news15('野外切磋 · '+d.pair[d.won?0:1].name+'战胜'+d.pair[d.won?1:0].name);bystand15=null}}}
function localDuel15(){
let d=bystand15;if(!d||plane()||G.area14!==d.a)return
c.save();c.translate(d.x,d.y);let l=d.last,p=l?Math.min(1,(d.elapsed-l.at)/.55):0
for(let [j,u] of d.pair.entries()){
let hit=l?.k===j,x=(j?1:-1)*(49-(hit?37:0)*sin(P*p)),y=7*sin(j*P+d.elapsed*2)
doll(u.id%6,x,y,j?3:1,hit?3:l?4:0,p,1.25)
bar(x,y-35,d.hp[j]/u.hp,'#ffca76',36);label(u.name,x,y-47,10,gold)
if(!hit&&l&&p<1)toolFx15(l.b,x,y,p)}
label('外宗切磋',0,21,11,'#ffe8bc');c.restore()}
function createCache15(){
if(G.cache15&&!G.cache15.used){let n=G.npcs15[G.cache15.id];let e=peerGear15(6,3);if((n.gear[6]?.q||0)<3)n.gear[6]=e;else n.charm15++;peerLearn15(n,Math.min(4,n.lv+1)*30+roll(30));chron15(n,'独得星落遗藏');news15(n.name+'带走星落遗藏')}
let a=G.area14||0,id=48*a+roll(48);G.cache15={id,a,until:G.year+8,used:false}}
function claimCache15(i){let b=G.cache15,n=G.npcs15[b.id]
if(!b||b.used||G.people[i].fallen)return log15()
match14(b.a,i,0,n.k,n.code);if(spar15)spar15.cache=true}
function cacheMenu15(){
let b=G.cache15;if(!b||b.used)return panel('星落遗藏','下一处遗藏将在第 '+(b?.until||G.year+1)+' 年出现。')
let n=G.npcs15[b.id]
panel('星落遗藏 · '+provinces[b.a],card('<b>'+n.sect+' · '+n.name+' · '+stage(n)+'</b>'+para('第 '+b.until+' 年关闭，胜者获得极品震穹丸和一卷秘境功法。失败或未赴约，对方带走宝物。')+btn('查看对手','outsider15('+n.id+')'))+priority().map(h=>card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para('法力 '+Math.floor(h.mp)+'　神识 '+Math.floor(h.sp))+btn('争夺','claimCache15('+h.i+')',cap11(h)>=step11(n)))).join(''))}
function cacheLink15(){let b=G.cache15;return b&&!b.used?group(btn('争夺星落遗藏 · 余 '+(b.until-G.year)+' 年','cacheMenu15()',true)):''}

let spar15=null,bystand15=null
function duelState15(x,y){return {pair:[x,y],hp:[x.hp,y.hp],timer:.65,elapsed:0,seq:0,turn:roll(2),done:false,log:[],angle:Math.random()*2*P}}
function strike15(d){
let k=d.turn,u=d.pair[k],v=d.pair[1-k],t=d.hp,cmd=k===0?d.cmd??-1:-1
if(!k)delete d.cmd
let blocked=u.cap<v.rank||Math.floor(u.rank/3)<Math.floor(v.rank/3),act=blocked?{k:-1,power:0,name:'境界压制'}:choose15(u,(u.hits=(u.hits||0)+1),t[k]/u.hp,cmd),b=act.k,a=act.traits
if(d.rift17&&u.beast17&&b===11){let resist=v.sp>=.6*v.maxSp;if(resist)v.sp-=.06*v.maxSp;else v.mp=Math.max(0,v.mp-.05*v.maxMp)}if(b===11)act.name=u.beast17?'吞霞裂空吼':books[u.book]
let same=!blocked&&Math.floor(u.rank/3)===Math.floor(v.rank/3),spell=same?localRoundBook22(u,act,{life:t[k]/u.hp,enemyLife:t[1-k]/v.hp,boss:!!v.beast17,allies:1,enemies:1,turn:u.hits||1}):{mult:1,extra:0};
Ops42.duel(d,k,u,v,same,spell);let n=blocked?0:Math.floor(u.rank/3)>Math.floor(v.rank/3)?v.hp:Math.round((u.atk*spell.mult+spell.extra*unit13(u.lv??Math.floor(u.rank/3)))*(act.power+(u.burn>0?(u.burnPower15??.32):0))*(u.rank<v.rank?.75:1)*(.92+Math.random()*.16)*(v.guard?1-(typeof v.guard==='number'?v.guard:.44):1)*(v.exposed?1+(typeof v.exposed==='number'?v.exposed:.24):1)*(1-(v.relicMit26||0))*(1-bookGuard22(v)))
if(!blocked){v.guard=false;v.exposed=false;if(u.burn>0)u.burn--}if(same){let scale=unit13(u.lv??Math.floor(u.rank/3));t[k]=Math.min(u.hp,t[k]+Math.round((spell.heal+spell.teamHeal)*scale));u.mp=Math.min(u.maxMp,u.mp+u.maxMp*spell.mp);u.sp=Math.min(u.maxSp,u.sp+u.maxSp*spell.sp);if(spell.guard||spell.stun)u.guard=Math.max(u.guard||0,spell.guard,spell.stun);if(spell.expose)v.exposed=spell.expose;}
if(a?.heal)t[k]=Math.min(u.hp,t[k]+Math.round(u.hp*a.heal))
if(a?.burn){u.burn=2;u.burnPower15=a.burn}
if(a?.guard||a?.stun)u.guard=Math.max(u.guard||0,a.guard||0,Math.min(.28,(a.stun||0)*.18))
if(a?.expose)v.exposed=a.expose
if(a?.drain)v.sp=Math.max(0,v.sp-v.maxSp*a.drain)
t[1-k]=Math.max(0,t[1-k]-n)
d.log.unshift(u.name+' · '+act.name+'　'+(n?pretty13(n):'未破防'));d.seq++;d.last={k,n,b,act,at:d.elapsed}
d.turn=b===0&&n&&!d.combo?k:1-k;d.combo=d.turn===k;d.timer=.64
if(!t[1-k]||d.seq>=48){d.done=true;d.won=t[0]/d.pair[0].hp>t[1]/d.pair[1].hp;d.timer=1.1}}
function settle15(d,auto=false){
for(let [i,u] of d.pair.entries()){
let n=u.id!=null?G.npcs15[u.id]:G.people[u.i],win=d.won===(i===0),s='与'+d.pair[1-i].name+'切磋 · '+(win?'胜':'负')+' · '+d.seq+'招'
if(!d.lethal16)n.lastMatch42={y:G.year,win,op:d.pair[1-i].name,same:u.rank===d.pair[1-i].rank};if(u.id!=null||!auto){n.mp=u.mp;n.sp=u.sp;n.charm15=u.paper}
if(u.id!=null){if(win)n.wins++;else n.loss++;n.xp=Math.min(limit(n),n.xp+8);chron15(n,s)}
else if(!auto){if(win)n.win14=(n.win14||0)+1;chapter(n,s)}}}
function pk14(x,y,auto=false){let d=duelState15(x,y);while(!d.done)strike15(d);if(auto)settle15(d,true);return d}
function match14(a,i,inner,k,code){
let h=G.people[i];if(!h||h.fallen)return peopleMenu();if(realmWorkBusy34(h)||veinGuardBusy14(h)||puppetBusy14(h))return note('修士正在生产、探索、驻守或铸造，请先结束任务')
if(bystand15){let d=bystand15;while(!d.done)strike15(d);settle15(d,true);bystand15=null}
let x=local14(i),y=code<6?rival14(a,code,k):local14(code-6)
if(y.id!=null&&G.npcs15[y.id].study19!=null)return note("对方闭关研习中");if(!free19(h)||h.hp<=0||y.i!=null&&(!free19(G.people[y.i])||G.people[y.i].hp<=0))return note('双方须结束历练、驻守、铸造、养伤或闭关后才能切磋');if(y.i===i||spar15)return
closePanel();if(edit)finish()
spar15={...duelState15(x,y),animals42:Ops42.matches([x,y]),a,i,inner,k,code,camera:[left,cam,zoom,follow]}
showSpar17()}
function showSpar17(){follow=-1;zoom=1.14;left=180-180/zoom;cam=595-270/zoom
document.body.classList.add('sparring');$('sparbar').innerHTML='<div id=score15></div>'+group(btn('催宝','order15(0)')+btn('离火符','order15(1)')+btn('回气','order15(2)')+btn('加速','spar15.quick=!spar15.quick'))+'<div id=turn15></div>';draw()}
function order15(j){let d=spar15,u=d.pair[0],k=[u.pref,10,-2][j]
if(j===0&&!u.gear[k])k=u.gear.find(e=>e)?.k
if(k==null||j===1&&!u.paper)return note('袋中没有此物')
d.cmd=k;if(d.rift17)save(true)}
function stepSpar15(dt){
let d=spar15;dt*=d.quick?3:1;d.elapsed+=dt;d.timer-=dt
if(d.timer<=0){if(d.done)return finish15(d);strike15(d);if(d.rift17)save(true)}
let x=d.pair[0]
$('score15').textContent=(d.lethal16?'生死战 · ':'')+d.pair.map((u,j)=>u.name+' '+Math.ceil(d.hp[j]/u.hp*100)+'%').join('　对　')
$('turn15').textContent='法 '+Math.floor(x.mp)+'　识 '+Math.floor(x.sp)+'　符 '+x.paper+'　'+(d.cmd!=null?'待发 · '+(d.cmd===10?'离火符':d.cmd===-2?'回气':x.gear[d.cmd].name):d.last?.act.name||'请指教')}
function finish15(d){if(d.rift17)return endRift17(d);
let {a,i,inner,k,code}=d,[x,y]=d.pair,h=G.people[i],t=''
settle15(d);spar15=null;document.body.classList.remove('sparring');[left,cam,zoom,follow]=d.camera
if(d.lethal16)return resolve16(d);
if(d.feud42!=null&&grudge16(d.feud42)>0){addDebt16(d.feud42,d.won?-15:-3);record41('止戈',sects14[d.feud42]+' 公开比试 · 仇怨 −'+(d.won?15:3),h)}
if(d.won){
if(!inner&&y.i==null&&!G.wins14?.[y.id]){(G.wins14??={})[y.id]=true;let z=a*6+code;G.rep14??={};G.rep14[z]=(G.rep14[z]||0)+1;t=y.sect+' · 声望 +1'}
if(!inner&&school(h)===k&&leader14(a,k).code===code){G.champ14[a*8+k]={i,round:h.rounds};t=provinces[a]+'第一'+schoolName[k];chapter(h,'夺得'+t);wonder(h,t,5,9,'六州夺魁','击败 '+y.name)}
}else if(!inner&&x.k===k&&leader14(a,k).i===i){delete G.champ14[a*8+k];if(y.id!=null)G.lords15[a*8+k]=y.id;else G.champ14[a*8+k]={i:y.i,round:G.people[y.i].rounds};t=y.name+'夺得'+provinces[a]+'第一'+schoolName[k]}
if(inner){let u=G.people[y.i];u.life.friends[i]=Math.min(100,(u.life.friends[i]||0)+1);h.life.friends[y.i]=Math.min(100,(h.life.friends[y.i]||0)+1)}
if(d.cache){G.cache15.used=true
if(d.won){let e=createItem(6,3);storeGear(e);unlock14(0);t+='　夺得遗藏 · '+e.name}
else{let n=G.npcs15[y.id];n.gear[6]=peerGear15(6,Math.max(3,n.gear[6]?.q||0));peerLearn15(n,30*Math.min(4,n.lv+1)+roll(30));chron15(n,'赢得星落遗藏');t+='　遗藏归'+n.name}}
let s=(d.won?x:y).name+'胜 · '+d.seq+'招';news15(x.name+'与'+y.name+'论道，'+s);save()
panel('切磋 · '+s,card('<b>'+(t||'点到为止，气血无损')+'</b>'+para(d.log[0])+para('剩余法力 '+Math.floor(x.mp)+'　神识 '+Math.floor(x.sp)+'　离火符 '+x.paper))+group(btn('继续论道','peers14('+[a,i,inner,k]+')',true)+(y.id!=null?btn('访宗','school14('+[a,code,i]+')'):'')+btn('返回地图','closePanel()'))+'<details><summary>逐招战报</summary>'+d.log.slice().reverse().map(para).join('')+'</details>')}
function toolFx15(k,x,y,t){
c.save();c.translate(x,y-20)
if(k===0){c.translate(0,-64*(1-t));for(let j=0;j<3;j++){let w=7+j*4;tile(-w,-24+j*9,w*2,10,['#d8f7c2','#579789','#376d72'][j])}stroke(0,4,8+t*28,0,7,gold,2)}
else if(k===1){tile(-11,-5,22,13,'#4ebda6');tile(-14,-7,28,4,gold);for(let j of [-9,6])tile(j,8,3,5,gold);sigil(23,t*3,'#89ffdd')}
else if(k===2||k===10){for(let j=0;j<18;j++)orb(14*sin(j*3+t*8),10-35*((j/18+t)%1),4-j%3,j%2?'#ff753f':gold)}
else if(k>=0)pattern14(c,codex13[k*7],0,0,t,25)
c.restore()}
function scene15(){
let d=spar15,t=d.elapsed,l=d.last,p=l?Math.min(1,(t-l.at)/.59):0,a=.33*sin(t*.86+d.angle)
c.save();c.fillStyle='#0b223840';c.fillRect(-180,mapTop,720,1100);c.translate(180,595)
c.save();c.scale(1,.58);sigil(121,t*.15,'#f1e9c090');c.restore()
for(let [j,u] of d.pair.entries()){
let atk=l?.k===j,sign=j?1:-1,delta=Math.sin(P*p),r=86+(atk?-69:11)*delta
let x=sign*r*cos(a),y=sign*r*sin(a)+9*sin(t*3+j)
c.save();if(u.id!=null){c.save();c.translate(x,y);c.scale(1,.3);stroke(0,0,24,0,7,hues14[u.id%6],2);c.restore()}
if(u.beast17){c.save();c.translate(x,y+12);c.scale(1.47,1.47);beast({type:2,x:0,y:0,hp:d.hp[j],max:u.hp,attack:atk&&p<1?.48*(1-p):0,hurt:!atk&&l&&p<.3?.3-p:0,turn:0,rift:true,king39:9});c.restore()}else doll(u.i??u.id%6,x,y,j?3:1,l&&p<1?atk?(l.b<0?2:3):4:0,p,2.1);c.restore()
label(u.name,x,y-79,12,j?'#ffceb6':'#d2ffdb')
bar(x,y-66,d.hp[j]/u.hp,j?'#ff9870':'#7af5bd',66);bar(x,y-61,u.mp/u.maxMp,'#63cbff',66);bar(x,y-56,u.sp/u.maxSp,'#ca93ff',66)
if(!atk&&l&&p<1){if(d.pair[l.k].beast17)burst39(9,-x,-y,x,y-22,p);else if(l.b===11)pattern14(c,codex13[d.pair[l.k].book],x,y-24,p,38);else toolFx15(l.b,x,y,p)
label(l.n?'−'+pretty13(l.n):'压制',x,y-94-20*p,14,'#ffe184')}
if(atk&&l&&p<1){label(l.act.name,x,y+18,11,gold);stroke(x-sign*24,y-25,28,t*5,t*5+3,'#bfffff',3)}}
c.restore()}

const siteNames16=['镜墟遗址','九叶星芝','赤髓晶脉'],colors16=['#c1a4ff','#8bffbc','#ffb179']
const spots16=()=>G.fields16[G.area14].spots,walkers16=()=>G.fields16[G.area14].teams
function init16(){
G.fields16??={};G.bags16??=[];G.debt16??={};G.dead16??=[];G.foes16??=[];G.tales16??=[];G.serial16??=0
let a=G.area14
if(G.previousArea16!==a){G.order16=null;G.previousArea16=a}
if(!G.fields16[a]){
let spots=[[-91,483],[429,579],[98,765]].map(([x,y],id)=>({x,y,id,ready:true,epoch:1}))
G.fields16[a]={spots,teams:[]}
for(let k=0;k<3;k++)walkers16().push(make16(k,k*2))}}
function make16(k,j){
let used=walkers16().filter(t=>t.k!==k).map(t=>t.d)
while(used.includes(6*G.area14+j))j=(j+1)%6
let d=6*G.area14+j,ids=Array.from({length:8},(_,i)=>8*d+i).filter(i=>!G.npcs15[i].rest).sort(()=>Math.random()-.5).slice(0,3)
return {d,k,ids,x:[-98,440,191][k],y:[391,755,519][k],mode:'巡游',time:1+k*1.4,round:0,dir:0}}
function find16(t){return t.ids.map(i=>G.npcs15[i]).filter(n=>!n.rest&&G.hunt16?.id!==n.id)}
function captain16(t){return find16(t).sort((x,y)=>step11(y)-step11(x)||y.bio.bone-x.bio.bone)[0]}
function goal16(t){return t.key==='m'?G.herds.find(p=>p.id===t.target):t.key==='s'?spots16()[t.target]:null}
function idle16(t,delay=3){t.key=null;t.progress=0;t.time=delay;t.mode='调息';t.round++}
function fieldName16(t){let p=goal16(t);return !p?t.mode:t.key==='m'?'讨伐'+(p.type===2?'妖王':wild()[p.type]):'争夺'+siteNames16[p.id]}
function plan16(t){
if(!find16(t).length||t.round>=2){Object.assign(t,make16(t.k,(t.d%6+1)%6));return}
let p=spots16().filter(p=>p.ready&&!walkers16().some(v=>goal16(v)===p)).sort((x,y)=>dist(t,x)-dist(t,y))[0]
if(t.round&&G.year>8&&!roll(3)){let other=walkers16().find(u=>u!==t&&u.key==="s"&&u.progress<.5);if(other)p=goal16(other)}
let m=G.herds.filter(v=>!walkers16().some(u=>goal16(u)===v)&&v.rank<=cap11(captain16(t))).sort((x,y)=>dist(t,x)-dist(t,y))[0]
if(!t.round&&t.k===0&&spots16()[0].ready)p=spots16()[0]
if(p&&(!m||t.k!==2&&(!t.round||roll(2)))){t.key='s';t.target=p.id}
else if(m){t.key='m';t.target=m.id}
else return idle16(t)
t.mode='赶路';t.progress=0}
function grant16(t,index,monster=false){
let party=find16(t);if(!party.length)return
let n=party[roll(party.length)],s=monster?'妖兽内丹':siteNames16[index]
if(monster&&goal16(t)?.type===2)n.kings42=(n.kings42||0)+1;if(!monster)n.rares42=(n.rares42||0)+1;
for(let h of party){h.raids++;h.xp=Math.min(limit(h),h.xp+(monster?23:31));h.mode='历练 · '+s;h.mp=Math.max(0,h.mp-maxi15(h)*.18);h.sp=Math.max(0,h.sp-mind15(h)*.1)}
if(index===0&&!monster){let pool=codex13.filter(x=>x.src===0&&x.rank<=step11(n)+3&&!n.scrolls.includes(x.id));if(pool.length)peerLearn15(n,pool[roll(pool.length)].id);if(n.lv===3&&!roll(18))n.seed14=true}
else if(index===1&&!monster)n.xp=limit(n)
else{let k=roll(10),e=peerGear15(k,1+roll(Math.min(5,n.lv+2)));Hall49.rare(t.d,e.q);if(!n.gear[k]||n.gear[k].q<e.q)n.gear[k]=e;else n.charm15++}
chron15(n,'与'+party.filter(x=>x!==n).map(x=>x.name).join('、')+'夺得'+s);news15(n.sect+' · '+n.name+'取得'+s)}
function closeSite16(p){p.ready=false;p.until=G.time+26+roll(15);if(G.order16===p.id&&p.id!==0){G.order16=null;log(siteNames16[p.id]+'已被外宗取走')}}
function walk16(dt){
if(plane())return
if(!G.fields16?.[G.area14])init16()
let parties=walkers16()
for(let p of spots16())if(!p.ready&&G.time>=p.until){p.ready=true;p.epoch++}
for(let t of parties){
if(!t.key){t.time-=dt;if(t.time<=0)plan16(t);continue}
let p=goal16(t),n=captain16(t);if(!n||!p||p.ready===false){idle16(t);continue}
let dx=p.x-t.x,dy=p.y-t.y,d=Math.hypot(dx,dy)
if(d>42){t.dir=Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?0:2;t.mode='赶路';slide(t,p.x,p.y,dt*(26+n.lv*8));continue}
let hunt=t.key==='m';t.mode=hunt?'斗法':'采集'
t.progress+=dt/(hunt?(p.type===2?17:9):p.id===0?15:11)
if(t.progress<1)continue
if(hunt){
if(cap11(n)>=p.rank&&roll(100)<(p.type===2?45:87)){
grant16(t,p.type,true);G.herds.splice(G.herds.indexOf(p),1);if(G.mark===p.id)G.mark=null;G.refill=G.time+4
}else chron15(n,'讨妖不敌，退回山门')}
else{
let team=G.fronts.find(f=>f.site16===p.id&&f.epoch16===p.epoch&&f.team.length)
if(team){team.race16={...t,ids:[...t.ids]};t.mode='争宝';t.progress=.95;continue}
grant16(t,p.id);closeSite16(p)}
idle16(t,5)}
if(G.time>=(G.nextField16||0)){G.nextField16=G.time+.35;fieldDuel16()}tickKarma16(dt)}
function enterRace16(f,p){
if(plane())return
if(f.site16!=null){
let z=spots16()[f.site16];f.epoch16=z.ready?z.epoch:-1
let dx=z.x-p.x,dy=z.y-p.y;p.x=f.cx=z.x;p.y=f.cy=z.y
for(let m of p.mob){m.x+=dx;m.y+=dy}}
let u=walkers16().find(t=>goal16(t)===p)
if(u){if(f.site16==null&&!f.kind){f.race16={...u,ids:[...u.ids]};u.mode='截猎';u.time=12;u.key=null;u.round++}
else idle16(u)}}
function spoils16(f){
if(plane()||f.kind>1)return true
let z=f.site16==null?null:spots16()[f.site16],t=f.race16
if(z&&z.ready&&z.epoch===f.epoch16){
t??=walkers16().find(v=>goal16(v)===z&&dist(v,z)<100);closeSite16(z)}
else if(z)return true
if(t&&captain16(t)){
let n=captain16(t),h=f.team.map(i=>G.people[i]).sort((a,b)=>step11(b)-step11(a)||hitPower13(b)-hitPower13(a))[0]
let result=pk14(local14(h.i),view15(n),true).won
let s=(z?siteNames16[z.id]:'妖兽战利品')+' · '+names(h.i)+'与'+n.name+'争夺，'+(result?'本宗得手':'外宗得手')
tale16(s);chapter(h,s);if(!G.treat14?.[t.d])addDebt16(t.d,result?4:2)
if(!result){grant16(t,z?.id??f.type,!z);return false}}
if(z){
if(z.id===0){G.insight+=8;G.scroll+=12}
if(z.id===1){G.herb+=15;for(let id of f.team)gain(G.people[id],65)}
if(z.id===2){G.jade+=2;G.ore+=15;G.quench+=4}
tale16('夺得'+siteNames16[z.id]);note('本宗夺得'+siteNames16[z.id])}
return true}
function pos16(t,j){return {x:t.x+[0,-24,24][j],y:t.y+(j?15:0)}}
function draw16(){
if(!G.fields16?.[G.area14])return
for(let p of spots16())if(p.ready){
c.save();c.translate(p.x,p.y);let f=colors16[p.id],t=G.time
c.save();c.scale(1,.48);sigil(28,t*.65,f);c.restore();c.translate(0,-12+sin(t*2)*3)
if(!p.id){stroke(0,-6,15,0,7,f,5);stroke(0,-6,10,0,7,cream,2);orb(0,-6,8,'#7e56be')}
else if(p.id===1){tile(-1,-10,3,17,f);for(let i=0;i<6;i++)orb(cos(i*P/3)*8,-10+sin(i*P/3)*7,5,f);orb(0,-10,5,gold)}
else for(let i=-1;i<=1;i++){c.save();c.translate(i*8,i*i*6);c.rotate(P/4);tile(-6,-6,12,12,f);box(-5,-5,6,3,cream);c.restore()}
if(!duelFront51())label(siteNames16[p.id],0,-41,zoom<.7?16:11,f);c.restore()}
for(let t of walkers16()){
if(!visibleMap43(t.x,t.y,100)||!find16(t).length)continue;if(far42()){chip42(t);continue}let target=goal16(t),k=t.mode==='赶路'?1:t.key?3:0
for(let j=t.ids.length-1;j>=0;j--){let n=G.npcs15[t.ids[j]],p=pos16(t,j)
if(n.rest||G.hunt16?.id===n.id)continue
npcDoll43((n.id+Math.floor(n.id/8))%6,p.x,p.y,t.dir,k,(G.time*1.7+j*.22)%1,1.27)
if(k===3&&target&&j===0){let v=(G.time*1.6)%1;orb(p.x+(target.x-p.x)*v,p.y-20+(target.y-p.y)*v,4,colors16[t.k])}}
if(!duelFront51())label(sects14[t.d]+(zoom>.75?' · '+t.mode:''),t.x,t.y-44,zoom<.72?16:11,grudge16(t.d)>=30?'#ff9784':colors16[t.k],'#131e37eb')
if(t.progress&&t.key)bar(t.x,t.y-33,t.progress,colors16[t.k],60)}
for(let b of G.bags16)if(b.area===G.area14){tile(b.x-10,b.y-17,20,16,'#a35732');box(b.x-7,b.y-20,14,5,gold);label('遗袋',b.x,b.y-33,14,gold)}
if(G.hunt16?.area===G.area14){let q=G.hunt16;doll(q.id%6,q.x,q.y,0,1,G.time%1,1.6);label('追杀 · '+G.npcs15[q.id].name,q.x,q.y-55,15,'#fff','#962d2d')}}
function tap16(x,y){
if(!G.fields16?.[G.area14])return false
let touch=p=>Math.hypot(x-p.x,y-p.y+20)<(zoom<.7?50:35)
if(G.hunt16?.area===G.area14&&touch(G.hunt16)){ledger16();return true}
let b=G.bags16.find(v=>v.area===G.area14&&touch(v));if(b){bag16(b.id);return true}
let t=walkers16().find(t=>touch(t)&&find16(t).length);if(t){party16(t.k);return true}
let z=spots16().find(v=>v.ready&&touch(v));if(z){place16(z.id);return true}
return false}
function links16(){return group(btn('野外争夺','wild16()',true)+btn('恩怨 · '+G.bags16.length+' 袋','ledger16()'))}
function wild16(){
if(plane())return panel('人界 · 野外争夺',para('外宗争夺发生在人界六州。')+group(btn('返回人界','shiftTo(0)',true)+btn('恩怨','ledger16()')))
panel(provinces[G.area14]+' · 野外争夺',links16()+group(btn(G.autoField16?'自动争宝 · 开':'自动争宝 · 关','G.autoField16=!G.autoField16;G.auto=true;save();wild16()',G.autoField16))+para('当前州三支外宗小队轮换历练。点地图上的队名、灵物或遗袋可互动。')+spots16().map(z=>card('<div class=row><b>'+siteNames16[z.id]+'</b>'+btn(z.ready?'前往争夺':Math.ceil(z.until-G.time)+'秒后再现','place16('+z.id+')',z.ready)+'</div>')).join('')+walkers16().map(t=>card('<div class=row><b>'+sects14[t.d]+'</b>'+btn('查看队伍','party16('+t.k+')')+'</div>'+para(fieldName16(t)+'　'+find16(t).map(n=>n.name).join('、')))).join('')+group(btn('换州','provinces14()')+btn('六州动态','log15()')+btn('三界修士 / 结交','realmPeers14()')))}
function party16(k){let t=walkers16()[k]
panel(sects14[t.d]+' · '+fieldName16(t),para('仇怨 '+grudge16(t.d)+' / 100　'+t.mode)+group(btn('追踪位置','locate16('+t.x+','+t.y+')')+btn('恩怨','ledger16()'))+find16(t).map(n=>card('<b>'+n.name+' · '+stage(n)+'</b>'+para(schoolName[n.k]+' · '+rootLine(n.bio))+group(btn('生平','outsider15('+n.id+')')+btn('切磋','match14('+[G.area14,priority()[0]?.i??0,0,n.k,n.code]+')')+btn('夺宝','ask16('+n.id+')')))).join('')+(goal16(t)?group(btn('争夺目标','intercept16('+k+')',true)):''))}
function locate16(x,y){followed42=null;closePanel();follow=-1;zoom=1.12;left=x-180/zoom;cam=y-270/zoom;draw()}
function intercept16(k){let t=walkers16()[k],p=goal16(t);if(!p)return wild16();if(t.key==='s')return place16(p.id);G.mark=p.id;G.auto=true;locate16(p.x,p.y);note('下一队优先截猎')}
function place16(k){
let z=spots16()[k];panel(siteNames16[k],card('<b>'+['遗址宝箱 · 8参悟 12典籍','灵草15 · 全队各得65基础修为','灵髓2 · 玄铁15 · 淬砂4'][k]+'</b>'+para('下一支1–3人巡猎队前去。若外宗先到，双方首席争胜。失去宝箱则空手而返。普通争宝不致死。')+group(btn('定位','locate16('+z.x+','+z.y+')')+(z.ready?btn('派队争夺','send16('+k+')',true):''))))}
function send16(k){if(!G.people.some(h=>!h.fallen&&(h.world||0)===plane()&&!veinGuardBusy14(h)&&!puppetBusy14(h)&&h.life.policy!==1))return note("至少一名可出征修士");let p=spots16()[k];if(!p.ready)return wild16()
if(G.order16!=null)return note("已有队伍等候出发")

G.order16=k;G.auto=true;locate16(p.x,p.y);note('已下令 · 等待可出征修士')}

function grudge16(d){return G.debt16?.[d]?.v||0}
function tale16(s){news15(s);log(s);G.tales16.unshift('第'+G.year+'年 · '+s);G.tales16.length=Math.min(35,G.tales16.length)}
function addDebt16(d,v){Hall49.oath(d,v);
let r=G.debt16[d]??={v:0,after:0}
if(v>0&&G.treat14?.[d]){delete G.treat14[d];tale16('与'+sects14[d]+'决裂')}
r.v=fit(r.v+v,0,100)
if(r.v>=30&&!r.after)r.after=G.time+14
if(r.v<30){r.after=0;if(G.hunt16?.d===+d)G.hunt16=null}syncHumanDipl14(d)}
function peerTools16(n){return group(btn('生死夺宝','ask16('+n.id+')')+btn('仇怨 '+grudge16(n.id>>3),'ledger16()'))}
function eligible16(h){return !veinGuardBusy14(h)&&!puppetBusy14(h)&&!h.fallen&&!h.rolling&&!(injured(h)||h.deep19)&&h.hp>0&&!h.world}
function ask16(id){
let n=G.npcs15[id],d=id>>3
if(plane()||(G.area14!==(id/48|0)&&G.hunt16?.id!==id))return panel('追踪 · '+n.name,para('目标在'+provinces[id/48|0]+'。抵达后可通过外宗详情发起追击。')+btn('前往该州','go14('+(id/48|0)+')',true))
if(n.rest>0&&G.hunt16?.id!==id)return panel('闭关避战',para(n.name+'正在闭关，余 '+n.rest+' 年。')+btn('返回','stepBack()'))
panel('生死夺宝 · '+n.name,card(para('师门仇怨 '+grudge16(d)+' · 生死战双方可能陨落，败者掉袋。盟友只协防野外妖王，不介入。普通切磋不掉袋。'))+card('<b>'+n.sect+' · '+stage(n)+'</b>'+para('储物袋　'+n.gear.filter(Boolean).map(e=>e.name).join('、')+'　符箓 '+n.charm15)+'<p class=warning>胜者夺袋，败者陨落；符合条件的本宗弟子可自愿广告还魂，外宗陨落不变。普通切磋没有此风险。</p>'+para('仇怨 '+grudge16(d)+'，满30触发追杀。'+(G.treat14?.[d]?'开战会撕毁盟约。':'')))+para('指定出手修士 · 按当前气血与法力出战')+priority().filter(eligible16).map(h=>card('<div class=row><b>'+names(h.i)+' · '+stage(h)+'</b>'+btn(cap11(h)<step11(n)?'无法破防':'评估风险','duel16('+id+','+h.i+')',cap11(h)>=step11(n))+'</div>'+para('气血 '+pretty13(h.hp)+' · 法力 '+Math.floor(h.mp)+' · 神识 '+Math.floor(h.sp)))).join('')+group(btn('放弃','closePanel()')))}
function duel16(id,i){
let h=G.people[i],n=G.npcs15[id],u=local14(i),v=view15(n)
if(!eligible16(h))return ask16(id)
panel('生死契 · 不可撤回',card('<b>'+names(i)+' 对 '+n.name+'</b>'+para(stage(h)+' · '+pretty13(h.hp)+' 血 / '+pretty13(u.atk)+' 攻')+para(stage(n)+' · '+pretty13(v.hp)+' 血 / '+pretty13(v.atk)+' 攻')+'<p class=warning>'+(u.cap<v.rank?'境界压制，无法伤及对方。':'')+'败者陨落并丢失储物袋。符合条件的本宗弟子可还魂，但不会返还遗物。胜者保留剩余气血，结仇 +40。'+(h.line!=null?'败北将使整队撤退。':'')+'</p>')+group(btn('放弃','stepBack()',true)+btn('确认生死战','begin16('+[id,i,n.gen]+')')))}
function begin16(id,i,gen){if(remotePatrolBusy23(G.people[i]))return note('该修士正在所属界域历练，请待归来');
let n=G.npcs15[id],h=G.people[i]
if(!eligible16(h)||n.gen!==gen||plane()||(G.area14!==(id/48|0)&&G.hunt16?.id!==id))return note('人选或目标已变化')
if(modal==='cup'&&G.cup&&!G.cup.done)return note('请先暂停宗门大比')
if(n.rest>0&&G.hunt16?.id!==id)return note("对方正在闭关养伤");if(G.people.filter(v=>!v.fallen).length<2)return note('宗门至少需一人留守')
match14(id/48|0,i,0,n.k,n.code);if(!spar15)return
spar15.animals42=null;spar15.lethal16=true;spar15.hp[0]=Math.min(h.hp,spar15.pair[0].hp)
if(G.hunt16?.id===id)G.hunt16=null}
function drop16(u,cause,held=null){
if(u.i!=null)legacyRecord34(u,cause);
let npc=u.i==null,name=npc?u.name:names(u.i),items=(u.gear||[]).filter(Boolean),paper=u.charm15||0
u.gear=[];u.charm15=0;delete u.next15
for(let e of items){delete e.personalOwner24;e.id??=++G.gid;e.set??=0;e.v??=e.base?.[0]?.[1]||1}
let b={id:++G.serial16,owner:name,cause,items,paper,area:G.area14,x:fit(u.x??180,-111,460),y:fit(u.y??590,395,795),year:G.year,held,hero:u.i}
if(npc){let t=walkers16().find(t=>t.ids.includes(u.id));b.x=t?.x??180;b.y=t?.y??590}
if(items.length||paper)G.bags16.push(b);else{tale16(name+" · "+cause+"，储物袋已空");return b}
tale16(name+' · '+cause+'，遗袋'+(held!=null?'落入'+G.npcs15[held].name+'之手':'可拾取'));return b}
function replace16(n){
if(n.partner14)unlinkMate14(n,'此世终结');
let id=n.id,z=(id/48|0)*8+n.k
if(G.lords15[z]===id){let next=rivals14(z>>3,n.k).find(u=>u.id!==id);G.lords15[z]=next.id;news15(next.name+'接任'+provinces[z>>3]+'第一'+schoolName[n.k])}
if(G.wins14)delete G.wins14[id]
let next=newPeer15(id,n.gen+1);chron15(next,'接替'+n.name+'入门');next.rest=2;G.npcs15[id]=next
for(let t of walkers16())if(t.ids.includes(id))idle16(t)
if(G.cache15?.id===id)G.cache15.used=true}
function fall16(h,n){farewell41(h,'遭 '+n.name+' 击杀');
if(h.line!=null){let prev=F;F=G.fronts[h.line];endFight(false);F=prev}
let i=h.i;release40(h);h.fallen=true;h.cause=n.name+'击杀';h.hp=0;h.mode='陨落';h.path=[];h.pending=null;h.line=null;h.mortality=G.time
G.queue=G.queue.filter(j=>j!==i);G.focus=G.focus.filter(j=>j!==i)
unlinkMate14(h,'此世终结')
chapter(h,'死于'+n.sect+n.name+'之手');G.foes16.push({name:names(i),id:n.id,gen:n.gen,killer:n.name,year:G.year});drop16(h,'斗法陨落',n.id)}
function free16(n){
unlinkMate14(n,'此世终结');
for(let b of G.bags16)if(b.held===n.id){b.held=null;b.area=n.id/48|0;tale16('寻回'+b.owner+'的遗袋')}
for(let f of G.foes16)if(f.id===n.id&&f.gen===n.gen&&!f.done)f.done=true
if(G.hunt16?.id===n.id)G.hunt16=null}
function resolve16(d){
let n=G.npcs15[d.pair[1].id],h=G.people[d.i],s=n.id>>3,dead=d.won?n.name:names(d.i),killer=d.won?names(d.i):n.name
let revenge=G.foes16.some(f=>!f.done&&f.id===n.id&&f.gen===n.gen)
addDebt16(s,40);G.debt16[s].target=d.won?d.i:null;G.debt16[s].after=G.time+16
if(d.won){
h.hp=Math.max(1,Math.min(hpmax(h),d.hp[0]));drop16(n,'生死战陨落');free16(n);replace16(n);chapter(h,'斩杀'+n.name+(revenge?'，为同门复仇':''))
if(revenge){G.fame+=30;G.insight+=10;wonder(h,'血仇得报',5,9,'复仇','声望 +30 · 参悟 +10')}}
else{chron15(n,'击杀'+dead+'，夺得储物袋');fall16(h,n)}
let s1=killer+'斩杀'+dead;G.dead16.unshift({name:dead,killer,year:G.year,sect:d.won?n.sect:G.sect});G.dead16.length=Math.min(50,G.dead16.length)
tale16(s1);save()
panel(d.won?revenge?'大仇得报':'夺宝得胜':'同门陨落',card('<b>'+s1+'</b>'+para(n.sect+'仇怨 '+grudge16(s)+' · 将派人追杀')+para(d.won?'遗袋留在战场，可拾取。':'遗袋被夺，击败凶手可取回。'))+group(btn(d.won?'拾取遗袋':'查看仇家','ledger16()',true)+(!d.won&&!adReviveWhy42(h)?btn('查看还魂条件','memorial('+h.i+')'):'')+btn('返回地图','closePanel()')))}
function bag16(id){
let b=G.bags16.find(v=>v.id===id);if(!b)return ledger16()
panel(b.owner+' · 遗落储物袋',card('<b>'+provinces[b.area]+' · 第'+b.year+'年</b>'+para('离火符 ×'+b.paper)+b.items.map(e=>para(itemText(e))).join(''))+(b.held!=null?btn('追踪凶手','ask16('+b.held+')',true):para('法器送入宝库并锁定，选择符箓接收人。')+group(priority().map(h=>btn('由'+names(h.i)+'拾取','pick16('+id+','+h.i+')')).join(''))))}
function pick16(id,i){
let k=G.bags16.findIndex(b=>b.id===id&&b.held==null),h=G.people[i];if(k<0||!h||h.fallen)return
let b=G.bags16.splice(k,1)[0];for(let e of b.items){e.lock=true;storeGear(e)}
h.charm15+=b.paper;chapter(h,'收起'+b.owner+'的遗袋');save();ledger16();note(b.items.length+'件法器入库 · 离火符 +'+b.paper)}
function tickKarma16(dt){
let q=G.hunt16
if(q){if(q.area!==G.area14){q.area=G.area14;q.arrive=null;q.x=-108;q.y=793}
let h=G.people[q.hero]
if(!h||h.fallen||h.world||q.gen41!=null&&q.gen41!==(h.rounds||0)||G.npcs15[q.id]?.rest){G.hunt16=null;let debt=G.debt16[q.d];if(debt){debt.after=G.time+120;if(h?.fallen||h?.world||q.gen41!==(h?.rounds||0))delete debt.target}tale16(sects14[q.d]+' 失去追击目标，停止追杀');return}
let p=h.y>350?h:{x:180,y:365};slide(q,p.x,p.y,39*dt)
if(dist(q,p)<35){if(!q.arrive){q.arrive=G.time;tale16(sects14[q.d]+'追兵已抵达山门');note('追兵已至 · 点江湖处理')}
if(G.time>q.arrive+18)raid16(q)}return}
for(let [d,r] of Object.entries(G.debt16)){
if(r.v<30||r.until42>G.year||r.after>G.time||Math.floor(d/6)!==G.area14)continue
let n=G.npcs15.slice(d*8,d*8+8).filter(n=>!n.rest).sort((x,y)=>step11(y)-step11(x))[0]
if(!n)continue
let victim=G.people[r.target];if(!victim||victim.fallen||victim.world)victim=priority().find(h=>!h.fallen&&!h.world);if(!victim)continue;G.hunt16={d:+d,id:n.id,area:G.area14,hero:victim.i,gen41:victim.rounds||0,x:roll(2)?-106:446,y:796};tale16(n.sect+'派'+n.name+'追杀本宗');note('追杀令 · '+n.name+'出动');break}}
function raid16(q){
let cash=Math.min(G.cash,60+grudge16(q.d)),cost=Math.min(G.scroll,5)
syncStoneWallet14();cash=Math.min(cash,G.stoneWallet14[0]);marketCost22(cash);G.scroll-=cost;G.hunt16=null;G.debt16[q.d].after=G.time+75;addDebt16(q.d,-12);tale16('追兵掠走 '+cash+' 灵石、'+cost+' 典籍后离开');save()}
function yield16(d){
let cost=grudge16(d)*4
panel('化解恩怨',card('<b>'+sects14[d]+' · 仇怨 '+grudge16(d)+'</b>'+para('支付 '+cost+' 初品灵石可消除仇怨并撤销该宗追杀。被夺的遗袋仍须追讨。持有 '+G.stoneWallet14[0]+' 初品灵石。'))+group(btn('返回','stepBack()')+btn('交付赔礼','peace16('+d+')',true)))}
function peace16(d){let cost=grudge16(d)*4;if(!cost||!pay(cost,0))return note('灵石不足');addDebt16(d,-100);tale16('与'+sects14[d]+'和解');save();ledger16()}
function ledger16(){
let q=G.hunt16,L=G.foes16.filter(f=>!f.done),rows=Object.keys(G.debt16).filter(d=>grudge16(d)).sort((x,y)=>grudge16(y)-grudge16(x))
panel('江湖 · 恩怨录',links16()+(q?card('<b class=red16>追杀令 · '+sects14[q.d]+' '+G.npcs15[q.id].name+'</b>'+para('目标 · '+names(q.hero)+'　可应战、和解或消耗一枚仙晶遁走。')+para(q.area!==G.area14?'追兵在'+provinces[q.area]:q.arrive?'距离掠夺约 '+Math.max(0,Math.ceil(q.arrive+18-G.time))+' 秒':'正在逼近 · 抵达后18秒掠夺物资')+group(btn('迎战','ask16('+q.id+')',true)+btn('和解','yield16('+q.d+')')+btn('遁走','resolveChase16()'))):'')+
(L.length?'<h3>未报之仇</h3>'+L.map(f=>card('<b>'+f.name+' · 殒于'+f.killer+'之手</b>'+group(btn('追踪复仇','ask16('+f.id+')',true)))).join(''):'')+
'<h3>遗落储物袋 · '+G.bags16.length+'</h3>'+G.bags16.map(b=>card('<div class=row><b>'+b.owner+' · '+b.items.length+'件'+(b.expire?' · '+Math.max(0,Math.ceil(b.expire-G.time))+'秒':'')+'</b>'+btn(b.held==null?'拾取':'追讨','bag16('+b.id+')',b.held==null)+'</div>')).join('')+
'<h3>宗门恩怨</h3>'+para('争宝积怨，生死战加40。满30派人追杀。未应战只损失物资，不会自动处决弟子。')+rows.map(d=>card('<div class=row><b>'+sects14[d]+'　'+grudge16(d)+'</b>'+btn('和解','yield16('+d+')')+'</div>'+track(grudge16(d),100))).join('')+
group(btn('陨落簿 · '+G.dead16.length,'history16()'))+'<h3>江湖纪事</h3>'+para('外宗互杀的遗袋保留45秒，本宗相关遗袋长期保留。')+G.tales16.slice(0,15).map(para).join('')+(!rows.length&&!G.tales16.length?para('山门初开，暂无仇家。'):''))}
function rivalWar16(a,b,p){
let x=captain16(a),y=captain16(b);if(!x||!y||x.id===y.id)return
let win=pk14(view15(x),view15(y),true).won,u=win?x:y,v=win?y:x
let tag=[a.d,b.d].sort((k,l)=>k-l).join('/'),ties=G.wars16??={},vow=ties[tag]
if(vow?.d===(u.id>>3)&&vow.gen===v.gen&&vow.id===v.id){
chron15(u,'在'+siteNames16[p.id]+'为同门复仇');delete ties[tag]}
if(G.year>8&&(!roll(5)||vow)&&!G.bags16.some(z=>z.held===v.id)&&!G.treat14?.[v.id>>3]){
let bag=drop16(v,'遭'+u.name+'截杀');bag.x=p.x+28;bag.y=p.y+50;bag.expire=G.time+45
if(bag.items.length>1){let e=bag.items.shift();if(!u.gear[e.k]||e.q>u.gear[e.k].q)u.gear[e.k]=e;else bag.items.push(e)}
chron15(u,'斩杀'+v.sect+v.name+'，争得'+siteNames16[p.id])
ties[tag]={d:v.id>>3,gen:u.gen,id:u.id};free16(v);replace16(v);G.dead16.unshift({name:v.name,killer:u.name,year:G.year,sect:v.sect});G.dead16.length=Math.min(50,G.dead16.length)
}else{chron15(v,'与'+u.name+'争宝落败');v.rest=1}
idle16(win?b:a,5)}
function fieldDuel16(){
for(let b of G.bags16)if(b.expire&&G.time>=b.expire){
let u=G.npcs15[48*b.area+roll(48)]
for(let e of b.items)if(!u.gear[e.k]||u.gear[e.k].q<e.q)u.gear[e.k]=e
u.charm15+=b.paper;chron15(u,'拾取了'+b.owner+'的储物袋');b.gone=true}
G.bags16=G.bags16.filter(b=>!b.gone)
for(let p of spots16()){
if(!p.ready)continue
let [a,b]=walkers16().filter(t=>goal16(t)===p&&t.progress>.08)
if(a&&b)rivalWar16(a,b,p)}}
function resolveChase16(){
let q=G.hunt16;if(!q)return ledger16()
let cost=Math.min(5,G.over.shard)
if(cost<1)return note('需一枚仙晶')
G.over.shard--;G.hunt16=null;G.debt16[q.d].after=G.time+96
tale16('以遁阵避开'+sects14[q.d]+'追兵，争得16年喘息');save();ledger16()}
function history16(){
panel('陨落簿 · 近五十人',links16()+G.dead16.map(v=>card('<b>'+v.name+' · '+v.sect+'</b>'+para('第 '+v.year+' 年　败于 '+v.killer))).join('')+(!G.dead16.length?para('尚未发生致命交锋。'):''))}

const peaks17=[[-40,-55,'剑峰','#b5ffd3'],[180,-240,'丹峰','#ffda93'],[400,-55,'栖灵峰','#abeaff']]
const peak17=h=>h.p17??h.i%3,members17=j=>G.people.filter(h=>!h.fallen&&peak17(h)==j)
function init17(){
if(!G.peaks17){
G.peaks17=[1,1,1];G.staff=[0,1,2];G.bugs17={};G.active17=-1
for(let t of G.towns)t.lots.fill(null)
if(!Object.keys(G.pets).length){G.pets[0]={lv:1,trust:1};G.bonds[0]=0;G.pet=0}
for(let h of G.people){let s=h.sigil;if(s?.bound){s.name=catalog[h.ancient]?.name??recipeName(h,s.craft);if(s.gem13)s.gem13.name=s.name}}
function rename(o){if(!o||typeof o!=='object')return;if(o.name&&o.k!=null&&o.q!=null&&o.k<10&&o.set!=null)convert15(o);for(let v of Object.values(o))if(typeof v==='object')rename(v)}
rename(G)
}
init40();chiefs17()
}
function chiefs17(){syncRealmChiefs34()}
function year17(){for(let p=0;p<=Math.min(2,G.open||0);p++){let d=rankRegion27(p);if(d&&realmResidents34(p).length)d.herb+=G.peaks17[1]+(p===0&&climate41(0).i===0?2:0)}
chiefs17()
for(let h of members17(0))if(!realmWorkBusy34(h)&&!h.deep19&&!injured(h)&&!h.rolling){gain(h,2*G.peaks17[0]);if(h.line==null)h.mp=Math.min(maxi15(h),h.mp+maxi15(h)*.05*G.peaks17[0])}
years40();year41()
}
function manage17(j,i,k){
chiefs17();let h=G.people[i],l=G.peaks17[j],a=G.people[G.staff[j]]
if(k===3){
let req=peakMatReq14(l);if(!a||l>=5||G.scroll<8*l||!hasPeakMats14(req)||!pay(110*l*l,0))return note('需峰主在任、'+peakMatText14(l)+'、典籍 '+(8*l)+' 及灵石 '+(110*l*l))
takePeakMats14(req);G.scroll-=8*l;G.peaks17[j]++;G.promoted17=true;log(peaks17[j][2]+' 晋升至 '+(l+1)+' 阶（消耗'+peakMatText14(l)+'）')
}else if(k===4){
if(!a||a.deep19||G.scroll<5||injured(a)||a.rolling||G['teach17'+j]>G.year)return note('峰主需健康，且备齐典籍')
let id=slot14(a,0),list=members17(j).filter(v=>(v.world||0)===plane()&&v!==a&&!realmWorkBusy34(v)&&!v.deep19&&!injured(v)&&!v.rolling)
if(!list.length)return note('峰中暂无可受教弟子')
G.scroll-=5;G['teach17'+j]=G.year+5;G.taught17=true
for(let v of list){gain(v,l*18);study(v);if(available13(v,id)){v.guide19=id;v.chosen14=null}}
note(names(a.i)+' 传授 '+books[id]+' · '+list.length+' 人受益')
}else if(!h||h.fallen||(h.world||0)!==plane()||realmWorkBusy34(h)||h===a)return
else if(k===j){if(!setRealmChief34(plane(),j,i,lifeGen14(h)))return note('须本界同峰修士');chapter(h,'接掌'+peaks17[j][2])}
else {h.p17=k;chiefs17();j=k}
save();summits17(j)}
function summits17(j=0){
chiefs17();let a=G.people[G.staff[j]],l=G.peaks17[j],wait=(G['teach17'+j]||0)-G.year
panel('三峰议事',group(peaks17.map((p,n)=>btn(p[2],'summits17('+n+')',n===j)).join(''))+
'<div class=gate14><div class=ring14 style="color:'+peaks17[j][3]+'">'+['剑','丹','灵'][j]+'</div><b>'+peaks17[j][2]+' · '+l+' 阶　峰主 '+(a?names(a.i):'空缺')+'</b>'+para('设施随峰晋升 · 无需营建')+'</div>'+
facilities18(j,l)+group(btn('万灵榜','menu40()',true)+btn('空间节点','node14()'))+
card('典籍 '+G.scroll+' 卷 · 初品灵石 '+G.stoneWallet14[0]+para(a?'每十二秒产出'+['典籍 '+(1+a.lv)+' 卷','灵脉采集效率提示（不自动产石）','灵草 '+(1+Math.floor(a.lv/2))+' 株'][j]+'。峰主主修「'+books[slot14(a,0)]+'」 · 每五年可传功一次。全峰同门基础修为 +'+(18*l)+'，下次修习此法少用两年。':'从其他峰调入弟子，自动接任峰主。')+group((a&&wait<=0?btn('传功 · 5 卷','manage17('+j+',-1,4)',true):wait>0?'冷却 '+wait+' 年':'')+(l<5?btn('晋升 · '+110*l*l+' 灵石 '+8*l+' 卷','manage17('+j+',-1,3)'):'满阶')))+
para('历练优先同峰结队。更换峰主后，原峰主可转峰。')+
members17(j).filter(h=>(h.world||0)===plane()).sort((x,y)=>Number(y===a)-Number(x===a)).map(h=>card('<div class=row><b>'+(h===a?'◆ 峰主　':'')+names(h.i)+' · '+stage(h)+'</b>'+btn('详情','profile('+h.i+')')+'</div>'+ (h===a?'':group(peaks17.map((p,k)=>btn(k===j?'任峰主':'转'+p[2],'manage17('+[j,h.i,k]+')',k===j)).join(''))))).join('')+group(btn('招收弟子','recruit()')+btn('百业分工','industry()')+btn('宗门','sect()')))}
const ridge17=[]
function cliff17(j){
let out=document.createElement('canvas');out.width=128;out.height=132
let q=out.getContext('2d'),seed=386+j,r=n=>((seed=seed*16807%2147483647)%n),b=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(Math.floor(64+x),Math.floor(67+y),w,h)}
let rock=['#213f44','#2d5357','#41666a','#698579','#95a184','#c7bf91'],leaves=[['#123f40','#18574b','#307758','#66a457','#b6d369'],['#703946','#a24946','#d96649','#f69a4b','#ffcf82'],['#443962','#794877','#ad699e','#e69cbe','#ffd8cc']][j]
for(let y=25;y<=34;y++)b(-42,y,86,6,'#354f3722')
for(let x=-49;x<50;x++){
let y=Math.round(16-12*(x/50)**2),d=(1-(x/50)**2)*(22+6*sin(x*.34)+r(8))
let k=Math.floor(2.3+1.1*sin(x*.61)+.63*sin(x*1.7)-x/36)
b(x,y-16,1,d+16,rock[Math.max(0,k)])
for(let m=0;m<6;m++)b(x,y+r(Math.floor(d)+1),1,1+r(4),rock[Math.max(0,k-1+r(3))])
b(x,y-7,1,r(7)+6,'#3e652f');b(x,y-4,1,r(4)+3,'#90af4c')
}
for(let y=-19;y<=15;y++){let w=Math.sqrt(1-((y+2)/18)**2)*50;b(-w,y,w*2,1,y>12?'#c8d475':'#759b4b')
for(let x=0;x<28;x++)b(r(Math.floor(w*2))-w,y,r(4)+1,1,['#8ebe51','#b0c95c','#6d9640','#597b3d'][r(4)])}
for(let n=0;n<60;n++){let a=n/9;b(13*cos(a)-r(4),6*sin(a),4,2,'#d8cd92')}
for(let n=0;n<5;n++){
let x=-39+n*19,y=-5-r(7),h=17+r(17)
b(x-2,y-h,5,h,'#3b3231');b(x-1,y-h,2,h-1,'#946639')
for(let t=0;t<4;t++){
let u=x+(t%2?1:-1)*(9-t*2),v=y-h+12-5*t
b(Math.min(x,u),v,Math.abs(x-u)+2,2,'#543c32')
for(let z=0;z<68;z++){let w=r(20)-10,l=r(9)-5;if(w*w+4*l*l>108)continue
b(u+w,v+l-4,4,3,leaves[Math.min(4,Math.max(0,Math.floor(2-l*.38+r(2)-1)))])}}}
for(let i=0;i<120;i++){let x=r(86)-43,y=r(12)+1;b(x,y,1,1,r(2)?'#f6f391':'#e49384')}
return out}
function summitDraw17(){
for(let [x,y] of peaks17)for(let i=0;i<42;i++){let t=i/42,a=x+(180-x)*t+26*sin(t*8),b=y+(244-y)*t
box(a-8,b,19,10,'#94753b33');box(a-7,b,15,7,'#f1d39190');box(a-5,b,6,3,'#ffefbcaa')}
for(let [j,[x,y,s,color]] of peaks17.entries()){
c.save();c.translate(x,y);c.imageSmoothingEnabled=false;c.drawImage(ridge17[j]??=cliff17(j),-128,-134,256,264)
for(let i=0;i<7;i++){let a=12+3*i;box(a,25,3,61-i*3,i%2?'#8cddf7ab':'#52b9d8aa');box(a,25+(G.time*57+i*35)%48,3,10,'#e4ffff')}
for(let k=0;k<12;k++)orb(77*sin(k*44+G.time*.3),18-(k*19+G.time*17)%80,2,color)
draw18(j,G.time);if(zoom>=.95)label(['洗剑池 · 聚灵阵','丹房 · 药园','育兽苑 · 试炼场'][j],0,43,14,color);label(s+' · '+(G.staff[j]>=0?names(G.staff[j]):'空缺'),0,-113,zoom<.75?24:16,color,'#102e32f2')
c.restore()}}
// Loaned/equipped weapons and the sect vault are never silently privatized.
 // One in four eligible surplus ordinary field drops can instead become a real
 // disciple-owned item. All high-value drops and useful empty-slot equipment
 // retain the existing allocation priority.
function personalLootOwner24(e,boss,f=F){
 if(!G.opts.dress||boss||f.kind||!e||e.q>2||e.lock||e.bound||pending(e)||e.etch)return null;
 let eligible=f.team.map(i=>G.people[i]).filter(h=>h&&!h.fallen&&h.hp>0&&strikeOK(h,f)&&canWear(h,e));
 if(!eligible.length||eligible.some(h=>!h.gear?.[e.k]||diff(h,e)>0))return null;
 let pool=eligible.filter(h=>personalGear24(h).length<8).sort((a,b)=>personalGear24(a).length-personalGear24(b).length||(a.personalLootAt24??-1)-(b.personalLootAt24??-1)||a.i-b.i);
 if(!pool.length)return null;
 G.personalLootTurn24=(G.personalLootTurn24||0)+1;
 if(G.personalLootTurn24%4!==0)return null;
 let owner=pool[0];personalGear24(owner).push(e);owner.personalLootAt24=G.year;G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q);
 e.source18='第 '+G.year+' 年 · '+planes[plane()]+' · '+names(owner.i)+' 私人战利品';
 chapter(owner,'余宝按约分配 · 私人法器 '+e.name);return owner
}
function take18(e,boss){
let h=F.team.map(i=>G.people[i]).filter(v=>!v.fallen&&v.hp>0&&!v.gear?.[e.k]&&!v.keep15?.[e.k]&&canWear(v,e)).sort((a,b)=>a.gear.filter(Boolean).length-b.gear.filter(Boolean).length)[0]
let blank=boss||roll(100)<35
if(blank)G.blank18=(G.blank18||0)+1
e.source18='第 '+G.year+' 年 · '+squad()+' 击退'+opponent()+' · '+(h?names(h.i)+'拾取':'缴入宝库')
if(h&&G.opts.dress){
h.gear[e.k]=e;G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q)
if(h.gear.filter(Boolean).length===1){h.pref15=e.k;chapter(h,'首次讨妖得宝 · '+e.name);note(names(h.i)+' 首获 '+e.name)}
}else{h=personalLootOwner24(e,boss);if(!h){e.source18='第 '+G.year+' 年 · '+squad()+' 击退'+opponent()+' · 缴入宝库';storeGear(e)}}
if(blank)log('讨妖所得 · 妖器胚 +1')
return h}
function facilities18(j,l){
let a=[['聚灵阵','每年基础修为 +'+2*l,'洗剑池','归峰每年回法 '+5*l+'%'],['药园','每年收获 '+l+' 株灵草','丹房','炼丹省 '+l+' 草，峰内每批产量 +'+Math.ceil(l/2)],['育兽苑','随行灵兽每年修为 +'+(2+l),'试炼场','灵兽每次同队获胜额外修为 +'+2*l]][j]
return '<div style="display:flex;gap:8px;margin:10px 0">'+[0,2].map(k=>'<div style="flex:1;background:#132c32;border:1px solid #42605e;border-radius:10px;padding:10px"><b style="color:'+peaks17[j][3]+'">'+a[k]+' · '+l+' 阶</b><div style="font-size:13px;margin-top:6px;line-height:1.5">'+a[k+1]+'</div></div>').join('')+'</div>'}
function draw18(j,t){
let a=peaks17[j][3]
c.save();c.translate(-48,-6)
box(-30,-3,60,8,'#473c31');box(-28,-7,56,8,'#ded8b7')
box(-24,-39,48,32,'#633637');box(-19,-34,38,25,'#efd094')
for(let x of [-16,-5,6,17]){box(x-4,-31,8,19,'#593330');box(x-3,-27,6,11,'#ffc160');box(x,-28,1,14,'#883e29')}
box(-9,-31,18,24,'#4e292d');box(-6,-28,12,21,'#26323b')
for(let n=0;n<3;n++)box(-11-n*3,-6+n*4,22+n*6,3,'#fff5d9')
for(let y of [-54,-39]){let w=y===-54?23:34
for(let i=-w;i<=w;i+=2){let v=Math.round(y-12+Math.min(14,Math.abs(i)*.69)-Math.max(0,Math.abs(i)-w+8)*.75)
box(i,v,3,8,'#372738');box(i,v,3,5,i%4?['#286287','#923c34','#304858'][j]:['#4799b0','#d46c38','#578386'][j]);box(i,v,3,2,a);box(i,v+7,3,2,'#fed282')}}
box(-2,-75,4,10,gold);orb(0,-76,4,gold)
for(let x of [-27,27]){box(x-1,-34,2,10,gold);box(x-4,-26,8,11,'#cf3d28');box(x-2,-25,4,8,'#ffb03e')}
c.translate(96,2);c.scale(1,.54)
if(j===0){orb(0,0,36,'#194b61');for(let n of [19,30,36])stroke(0,0,n,0,7,'#a4ffff',2)
for(let i=0;i<8;i++){let r=t*.48+i*P/4;orb(cos(r)*26,sin(r)*26,4,cream)}
c.scale(1,1/.54);box(-3,-53,6,51,'#b5eeff');box(-10,-43,20,4,gold);box(-1,-40,2,34,'#4390a7');orb(0,-54,4,gold)}
else if(j===1){box(-35,-31,70,62,'#844830')
for(let y=-25;y<=25;y+=16){box(-34,y,68,5,'#da9a50');for(let x=-26;x<=26;x+=13){box(x,y-9,3,11,'#aef188');box(x-5,y-6,11,4,'#6ebd38');orb(x,y-11,4,(x+y)%3?'#ffdd74':'#ffc4e0')}}}
else{orb(0,0,33,'#476557');stroke(0,0,32,0,7,'#fff3ae',3);for(let i=0;i<=8;i++){let x=36*cos(i*.39),y=-36*sin(i*.39);box(x,y-20,6,26,'#804f37');box(x,y-21,6,5,gold)}
c.scale(1,1/.54);beastlet(G.bonds.find(n=>n>=0)??0,0,9,1.55,t)}
c.restore()}

const insects17=splitWords('苔灯萤 青瓷螳 雪针蜂 铜鼓蝉 桃雾蝶 石髓蚕 金纹甲 流焰蚁 藏溪蛉 乌绡蛾 霜须蜉 逐雷蝎 暮潮虻 灵犀蛄 瑶池蜻 玉盏蛛 饮虹螳 星砂蜂 返魂蝉 百梦蝶 月髓萤 截光蜈 照夜蝎 仙酿蚕 织界蛾 千秋蜉 断岳甲 食日虻 扶桑蝉 幻海蝶')
const need17=p=>36+22*(p.r17||0)+6*(p.r17||0)**2
function loot17(){win40();
if(F.kind>1||Object.keys(G.bugs17).length&&roll(100)>=(F.type===2?75:F.kind===1?52:23))return
let k=plane()*10+roll(F.type===2||F.kind===1?10:7);if(stars40(k+30)>=5){G.seals40[plane()]++;return log('满星 '+insects17[k]+' · 灵印 +1')}let n=G.bugs17[k]=Math.min(5,(G.bugs17[k]||0)+1)
seed40(k+30)
let s='捕获异虫 · '+insects17[k]+' '+n+' 星';log(s);if(n===1)note(s)}
function bugRank22(k){let base=[0,5,9][Math.floor(k/10)]||0,cap=[4,8,11][Math.floor(k/10)]||4;return Math.min(cap*3+2,base*3+(G.bugs17[k]||1)*2-1)}

let pass17=-1
const qual17=h=>!h.fallen&&!h.world&&h.lv>=4,chance17=h=>18+10*(G.rein14||0)+(h.bio.mind>=90?6:0)+(h.bio.grade===4?4:0)
function guard17(h){return {...stats15(h),name:'裂穹吞霞犼',beast17:true,relic22:null,relicMit26:0,awaken22:false,book22:120,build22:[],hp:unit13(4)*380,atk:unit13(4)*54,rank:12,cap:12,book:120,k:0,gear:[],soul:0,policy:0,paper:0,mp:500,maxMp:500,baseMp27:500,sp:160,maxSp:160,baseSp19:160}}
function brief17(h){
if(!qual17(h))return note('须人界化神修士')
if(!G.node14)return node14()
let b=guard17(h)
panel('星坠峡 · '+names(h.i),para('吞霞预警 · 裂空吼消耗对手 5% 法力。留六成神识可用 6% 神识化解。')+'<div class=gate14><div class=ring14>劫</div><b>化神初期 · '+b.name+'</b>'+para('气血 '+pretty13(b.hp)+'　攻击 '+pretty13(b.atk))+'</div>'+card('<b>'+stage(h)+' · '+names(h.i)+'</b>'+para('气血 '+pretty13(h.hp)+'　攻击 '+pretty13(hitPower13(h))+'　法力 '+Math.floor(h.mp)+' / '+maxi15(h))+para('独自迎战，沿用当前气血与法力。48 招未击杀按战败结算。')+'<p class=warning>战败有 70% 概率陨落。</p>')+card('<b>胜后破界机缘 · '+chance17(h)+'%</b>'+para('基础 18% · 每次稳固 +10% · 悟性达 90 加 6% · 天骄加 4%')+'<p class=warning>破界失败有 50% 概率陨落。两关失利幸存者养伤 30 年，损失 30 点本命耐久。</p>')+group(btn('返回','stepBack()')+btn('赴险 · 300 灵石 30 卷','enter17('+h.i+')',true)))}
function enter17(i){
let h=G.people[i]
if(!h||spar15||!qual17(h)||!G.node14||!illicit(h))return note('须有人界化神与空间节点');if(veinGuardBusy14(h)||puppetBusy14(h))return note('修士正在驻守或铸造，请先解除任务')
if(h.line!=null||h.mode==='返村'||(injured(h)||h.deep19)||h.rolling||h.hp<=0||modal==='cup'&&G.cup&&!G.cup.done)return note('须归峰休整、大比暂停')
if(G.people.filter(v=>!v.fallen).length<2)return note('需留一人守宗')
if(G.scroll<30||!pay(300,0))return note('需 300 灵石与 30 典籍')
G.scroll-=30;closePanel()
let d=duelState15(local14(i),guard17(h));d.hp[0]=Math.min(h.hp,d.hp[0])
spar15={...d,i,rift17:true,camera:[left,cam,zoom,follow],chanceRoll17:roll(100)+1,deathRoll17:roll(100),lootRoll17:Math.random()*100};G.pendingRift17=spar15;save(true);showSpar17()}
function restoreRift17(){let d=G.pendingRift17;if(!d)return;if(!d.rift17||!G.people[d.i]||G.people[d.i].fallen){delete G.pendingRift17;save(true);return}spar15=d;showSpar17()}
function endRift17(d){
let i=d.i,h=G.people[i],u=d.pair[0],won=d.hp[1]<=0
if(typeof chronicleKing45==='function'&&won)chronicleKing45(9,0,12);
spar15=null;delete G.pendingRift17;document.body.classList.remove('sparring');[left,cam,zoom,follow]=d.camera
h.mp=u.mp;h.sp=u.sp;h.charm15=u.paper;h.hp=Math.max(1,d.hp[0])
let n=d.chanceRoll17??roll(100)+1
if(won&&(d.lootRoll17??Math.random()*100)<12){G.voidCrystal14=(G.voidCrystal14||0)+1;log('化神妖王战利品 · 「太虚晶」×1')}if(won&&n<=chance17(h)){chapter(h,'斩裂穹吞霞犼，机缘 '+n+' / '+chance17(h)+'，穿过星坠峡');pass17=i;try{return cross(i,true)}finally{pass17=-1;save(true)}}
let reason=won?'斩妖后破界失败 · 掷得 '+n+'，需 ≤ '+chance17(h):'未能击杀裂穹吞霞犼'
h.path=[];h.pending=null;h.delay=0;h.anim=0;G.queue=G.queue.filter(v=>v!==i);G.focus=G.focus.filter(v=>v!==i)
let shieldIdx=G.puppets14?.findIndex(p=>puppetRealm14(p)>=3&&p.job==='guard'&&(p.dur14??100)>0)??-1;let usedShield=false;if(shieldIdx>=0){G.puppets14.splice(shieldIdx,1);usedShield=true;log('机关阁元婴灵傀替 '+names(i)+' 挡下致命劫波，损毁一具')}if((d.deathRoll17??roll(100))<(usedShield?15:(won?50:70))){
farewell41(h,'星坠峡破界失败');drop16(h,'界隙');release40(h);h.fallen=true;h.cause='星坠峡';h.mode='陨落';h.hp=0;h.mortality=G.time
unlinkMate14(h,'此世终结')
chiefs17();chapter(h,reason+'，陨落星坠峡');log(names(i)+reason+'，身陨道消');save(true);return memorial(i)}
harm13(h,30);h.restUntil=G.time+180;h.hp=1;h.mode='养伤';chapter(h,reason+'，重伤归峰');save(true)
panel('星坠峡 · 劫后余生',card(names(i)+' · '+reason+para('已送回山中，静养三十年。'))+btn('回山','closePanel()'))}

function fortuneCard19(){return '<div class=gate14><div class=ring14>运</div><b>宗门气运　'+G.fortune19+'　·　每年 +1</b>'+para('单属性天灵根 · 根骨与悟性之和<br>165 起为天骄，182 起为极品天骄')+'</div>'+group(btn('天骄 · 50 气运','seek19(50)',G.fortune19>=50)+btn('极品天骄 · 200 气运','seek19(200)',G.fortune19>=200))+para('定向寻访将替换当前三人，首位保底对应品阶。纳徒另需 45 灵石。')}
function seek19(n){
if(![50,200].includes(n)||occupiedNovices14()>=limitPeople())return
if(G.fortune19<n)return note('气运不足，还需 '+(n-G.fortune19)+' 年')
let a=birth(),b=a.bio,sum=n===50?165+roll(17):182+roll(19)
b.bone=sum-100+roll(201-sum);b.mind=sum-b.bone;b.grade=4;delete b.elements;roots11(b);b.age=18+roll(10)
G.fortune19-=n;G.batch=[a,birth(),birth()];log('气运寻访 · '+b.name+'　潜力 '+sum);save();recruit()}
const strain19=h=>1-Math.min(.35,(h.sense19||0)/200+Math.max(0,h.bio.mind-65)/500)
const craftYears19=(h,k)=>Math.max(4,[7,9,12,20][k]-Math.floor((h.sense19||0)/15))
function studyYears19(h,j){
let a=codex13[j],l=h.skills?.[j]||0
return Math.max(2,5+Math.floor(a.rank/2)+2*l+(a.slot===2?2:0)-Number(h.bio.elements.includes(a.el))-Number(h.bio.mind>=85)-Math.floor((h.sense19||0)/20)-(h.guide19===j?2:0))}
function free19(h){return !realmWorkBusy34(h)&&!h.pillJob22&&!h.bindPending13&&!veinGuardBusy14(h)&&!puppetBusy14(h)&&!h.fallen&&!h.deep19&&!injured(h)&&!h.rolling&&h.line==null&&h.mode!=='返村'&&h.mode!=='炼丹备药'&&!(modal==='cup'&&G.cup&&!G.cup.done)&&!spar15}
function ready19(h,n){
if(h.mode==="做工"){note("请等本批生产完成再入关");return false}if(!free19(h)){note('须先出关、结束战斗或养伤归峰');return false}
if(remaining(h)<=n){note('余寿不足，请先延寿');return false}
return true}
function label19(d){return d.kind==='workshop35'?'天工阁 · '+(d.workshop35?.name||'定向炼器') : d.kind==='etch34'?'目标法宝淬炼':d.kind==='teach34'?'真传亲授 · '+books[d.j]:d.kind==='formation'?'阵法研习 · '+forms20[d.j].name:d.kind==='forge'?'铸造本命':d.kind==='sense'?'锤炼神识':d.kind==='qi'?'潜修':(d.l?'精研':'研习')+' · '+books[d.j]}
function start19(h,kind,n,j=0,pin=false,auto=false){
let d=h.deep19={kind,j,pin,l:h.skills?.[j]||0,n,start:G.year,end:G.year+n,auto}
h.mode='闭关';h.path=[];h.pending=null;h.anim=h.delay=0;h.dir=0;h.timer=1;G.queue=G.queue.filter(i=>i!==h.i)
let [x,y]=peaks17[peak17(h)];h.x=x-60+30*(Math.floor(h.i/3)%5);h.y=y+26+Math.floor(h.i/15)*10
chapter(h,label19(d)+'，闭关 '+n+' 年')
if(!auto){save();deepMenu19(h.i);note(names(h.i)+' 已入关，关闭窗口后时间继续')}}
function bookStudyCost14(h,j){let l=h.skills?.[j]||0;return l?(l+1)*(3+h.lv):0}
function learn19(h,j,pin,cost=0){
 if(!h||!available13(h,j)||(h.skills?.[j]||0)>=5)return note('功法未收录、境界不足或已圆满');
 let n=studyYears19(h,j);cost=bookStudyCost14(h,j);
 if(!ready19(h,n))return;if(cost>G.scroll)return note('典籍不足');
 G.scroll-=cost;start19(h,'book',n,j,pin);save(true)
}
function isolate19(i,n){let h=G.people[i];if(![3,5,10,30].includes(n)||!ready19(h,n))return
if(n===5&&(h.sense19||0)>=60)return note('神识已臻圆满')
if(n!==5&&h.xp>=limit(h))return note('修为已满，先看突破条件')
start19(h,n===5?'sense':'qi',n)}
function plan19(h){
if(h.mode==='候队'||h.xp>=limit(h)||h.bindPending13||!free19(h)||h.auto19===false||h.mode==='做工'||trialReady(h)||G.year<(h.after19||0)||G.year<4||G.focus.includes(h.i))return
// The camera must not decide who can study. Keep enough fighters in this world.
if(h.life?.locked||h.life?.policy===1||h.mode==='赴工'||!planCapacity34(h))return
let peers=G.people.filter(v=>!v.fallen&&patrolWorld23(v)===patrolWorld23(h)&&!v.life?.locked&&v.life?.policy!==1)
if(G.auto&&peers.filter(v=>v!==h&&!v.deep19&&!v.rolling&&!injured(v)&&!v.bindPending13&&!v.pillJob22&&!veinGuardBusy14(v)&&!puppetBusy14(v)&&v.hp>1).length<Math.min(peers.length,patrolLimit36(patrolWorld23(h))))return
// Keep the first eight-plus years available for ordinary skills, initial
// social meetings and patrols. Later a heavenly root periodically prioritizes
// actual cultivation instead of consuming every study slot on new books.
if(G.year>=16&&defaultRole45(h)==='cultivate'&&h.xp<limit(h)*.8&&remaining(h)>16&&(h.lessons19||0)%3===2)return start19(h,'qi',10,0,false,true)
let j=h.nextBooks19?.find(id=>!h.skills[id]&&available13(h,id)&&Y42.theory(h,id,true).points>0)
if(j==null&&((h.lessons19||0)%3===1||(h.sense19||0)===0)&&(h.sense19||0)<60&&remaining(h)>10)return start19(h,'sense',5,0,false,true)
j??=builds14(h).filter(id=>id!=null&&h.skills[id]<5&&Y42.theory(h,id,true).points>0).sort((a,b)=>h.skills[a]-h.skills[b])[0]
if(j!=null){let n=studyYears19(h,j),cost=bookStudyCost14(h,j);if(remaining(h)>n+4&&G.scroll>=cost){G.scroll-=cost;start19(h,'book',n,j,false,true)}}
else if(h.xp<limit(h)&&remaining(h)>15)start19(h,'qi',10,0,false,true)}
function year19(h){
let d=h.deep19
if(d.kind==='qi')gain(h,d.n===30?44:d.n===10?36:30)
else gain(h,6)
if(G.year<d.end)return
sharedStudy42(h,d);delete h.deep19;h.after19=G.year+8;h.lessons19=(h.lessons19||0)+1
let msg=label19(d)
if(d.kind==='formation')finishForm20(h,d);
if(d.kind==='workshop35')finishWorkshop35(h,d);
if(d.kind==='etch34')planEtchComplete34(h,d);
if(d.kind==='sense'){h.sense19=Math.min(60,(h.sense19||0)+10);h.sp=mind15(h);msg+=' · 神识 '+h.sp}
if(d.kind==='forge'){finishBond19(h,-1,d.j);msg+=' · '+h.sigil.name}
if(d.kind==='book'&&available13(h,d.j)){let j=d.j,k=codex13[j].slot;h.skills[j]=Math.min(5,(h.skills[j]||0)+1);Y42.studied(h,j);msg+=' '+h.skills[j]+'重'
if(h.guide19===j)delete h.guide19
if(d.pin){set14(h,k,j);h.pins14[k]=1}
auto14(h,true);recordPlanLesson34(h,d)}
chapter(h,'出关 · '+msg);log(names(h.i)+' 出关 · '+msg);if(!d.auto)note(names(h.i)+' 出关 · '+msg)
h.mode='闲逛';h.timer=.2;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h);effect(h,'出关',gold)}
function progress19(h){
let d=h.deep19
if(h.riftRecovery14&&injured(h))return card('<b>秘境重伤 · 闭关疗养</b>'+para('余 '+leftYears(h)+' 年，气血保持 1，闭关期满自动痊愈。关闭面板后时间继续。'));
return d?card('<b>'+label19(d)+'　余 '+(d.end-G.year)+' 年</b>'+track(G.year-d.start,d.n)+para('第 '+d.start+' 年入关 · 第 '+d.end+' 年出关')):''}
function senseCard19(h){
return card('<div class=row><b>神识 '+Math.floor(h.sp)+' / '+mind15(h)+'</b>'+btn('闭关修行','deepMenu19('+h.i+')',true)+'</div>'+para('锤炼 '+(h.sense19||0)+' / 60 · 催宝与神通神识消耗 −'+Math.round(100*(1-strain19(h)))+'% · 催宝倍率 +'+((h.sense19||0)*.2).toFixed(0)+' 个百分点'))}
function toggle19(i){let h=G.people[i];h.auto19=h.auto19===false;save();deepMenu19(i)}
function deepMenu19(i=focusId){
let h=G.people[i];if(!h||h.fallen)h=G.people.find(v=>!v.fallen);if(!h)return family();i=h.i
let z=h.sense19||0
panel('洞天闭关 · 第 '+G.year+' 年',group(btn('研修建议与应急出关','career42('+i+')'))+group(G.people.filter(v=>!v.fallen).map(v=>btn(names(v.i)+(v.deep19?' · '+(v.deep19.end-G.year)+'年':''),'deepMenu19('+v.i+')',v===h)).join(''))+
'<div class=gate14><div class=ring14>静</div><b>'+names(i)+' · '+stage(h)+'　余寿 '+remaining(h)+' 年</b>'+para('修为 '+h.xp+' / '+limit(h)+' · 神识 '+mind15(h))+'</div>'+progress19(h)+
group(btn('自动闭关 · '+(h.auto19===false?'关':'开'),'toggle19('+i+')',h.auto19!==false)+btn('修士录','profile('+i+',1)'))+
(h.riftRecovery14&&injured(h)?para('闭关疗伤期间不出征、不修炼、不生产。'):h.deep19?para('潜修、读书或炼神可以应急出关。期间不出征、不生产，寿元照常流逝。关闭面板后时间继续。'):
card('<b>潜修 · 逐年积累修为</b>'+para('每年基础修为 30 / 36 / 44，另计灵根与功法。圆满后需出关渡劫。')+group([3,10,30].map(n=>btn(n+' 年 · 余寿 '+(remaining(h)-n),'isolate19('+i+','+n+')')).join('')))+
group(btn('择法研习','manual('+i+')',true)+btn('本命法宝','shrine('+i+')')))+
card('<b>锤炼神识　'+z+' / 60</b>'+track(z,60)+para('每五年神识上限 +10，催宝倍率 +2 个百分点。每 20 点研习少一年，每 15 点铸造少一年。')+para('当前神识消耗降低 '+Math.round(100*(1-strain19(h)))+'%，普攻回复 '+Math.round(12+20*(1-strain19(h)))+'% 神识。')+(!h.deep19&&!injured(h)&&z<60?btn('锤炼 · 5 年','isolate19('+i+',5)',true):''))+
para('自动闭关优先修习新法，间隔至少八年，固定出征队免自动闭关。手动安排不受人数限制。入关后不可撤销。'))}
function draw19(h){
let d=h.deep19,t=G.time,x=h.x,y=h.y,f={book:'#ffe196',forge:'#ff9963',sense:'#bbadff',qi:'#86ffdf',formation:'#ffe297',workshop35:'#ffb77f',etch34:'#ffb777',teach34:'#bfe4ff'}[d.kind]
c.save();c.translate(x,y);c.scale(1,.35);stroke(0,0,21,t,t+5.8,f,2);stroke(0,0,16,-t,5-t,f,1);c.restore()
doll(h.i,x,y-3+sin(t*2)*2,0,0,0,1.05)
for(let a=0;a<5;a++)orb(x+sin(t*2+a*1.26)*18,y-(a*8+t*12)%41,1.7,f)
bar(x,y+5,(G.year-d.start)/d.n,f,30);if(zoom>.65)label('闭关 '+(d.end-G.year)+'年',x,y-43,11,f)}
function ordinary19(){if(!pay(10,0))return;G.batch=null;recruit()}

let trail=[],inside=false,restoring=false,panelRenderRoute14=null,lastPanelRoute14=null,panelSerial14=0
const screenRoute14=(key,args)=>key+':'+JSON.stringify(args);
function screenArgs14(key,a){
 switch(key){
  case 'menu40':return [a[0]??plane(),a[1]??0,a[2]??-1];case 'world41':return [a[0]??plane()];case 'sect':case 'summits17':return [a[0]??0];
  case 'vault':case 'industry':return [a[0]??-1];
  case 'manual':return [a[0]??focusId];
  case 'review':return [a[0],a[1]??-1];
  case 'rank15':return [a[0]??0,a[1]??-1,a[2]??0];
  case 'realmPeers14':return [a[0]??plane(),a[1]??0];
  case 'petRank':return [a[0]??plane()];
  case 'workshopMenu35':return [a[0]??4,a[1]??0,a[2]??0,a[3]??0];
  case 'shopAncient14':return [a[0]??-1,a[1]??plane(),a[2]??0,a[3]??0,a[4]??0];
  case 'collection':{let [t=0,i=-1,p=-1,have=false,kind=0,page=null]=a;if(t===2||!t&&kind===3)kind=0;return [t,i,p,have,kind,page??([t,i,p,have,kind].join(',')===relicSig22?relicPage22:0)]}
  // A paid refresh is an action, not a page identity. Back must never repeat it.
  case 'recruit':return [false];
  default:return a;
 }
}
function resetTrail(){trail=[];lastPanelRoute14=null;hideItem()}
function previousLabel(){$('previous').hidden=trail.length<2;$('previous').textContent='‹ 返回'}
function stepBack(){
 if(popup().open)return closeSlot()
 if(trail.length<2)return closePanel()
 trail.pop();let a=trail.at(-1);restoring=true;let old=panelRenderRoute14;panelRenderRoute14=a.id;
 try{window[a.key](...a.args);restoreView41(a);document.querySelector('section').scrollTop=a.scroll;lastPanelRoute14=a.id}finally{panelRenderRoute14=old;restoring=false;previousLabel()}
}
function swap52(j){window.Jade52.exchange(j)} function seek52(){window.Jade52.seek()} function book52(){window.Jade52.book()} function court52(){window.Jade52.court()} function heart52(){window.Jade52.heart()} function screens(){
 let views='book52 heart52 court52 seek52 swap52 kin42 feud42 options42 observation42 deck42 store42 domains42 atlas42 clans42 combat42 inbox42 memory42 career42 vault42 keepers41 chooseMaster41 epilogue41 seasonsMenu41 world41 evolution41 menu40 detail40 collect41 replay41 gallery39 mountMenu39 deepMenu19 summits17 spirit17 bugs17 history16 wild16 ledger16 ask16 duel16 bag16 party16 place16 yield16 compare15 cacheMenu15 bestiary15 rank15 outsider15 paper15 log15 school14 node14 provinces14 peers14 match14 hall14 balance13 bindAsk13 design13 sutra13 hunt12 foundationPlan unlocks collection shrine petRank review profile peopleMenu ordersMenu family historyPage destiny flyBook mountMenu hub atlasMenu diplomacy plot resources regions sky stagesGuide work vault inspectItem prizeDetail policyPanel recruit industry ledger showTrade pickWorker orderBoard fateBook askEnd descend ties choosePair fortune auction marketClaimsMenu22 marketHistory22 marketSell22 manual chooseStudent runeMenu warRoom fieldMenu formationMenu ruinMenu siegeMenu sect staff assign selectHero huntPet checkRisk risk memorial post newLot lot removeLot renameSect seeLinks tourney openPanel selectStudent sectShop14 shopAncient14 veinMenu14 contributionMenu22 realmPeers14 realmPeerBio14 realmContacts23 worldFactionPanel28 worldTeachMenu28 worldRelicMenu28 patrolOverview23 saveManager14 importSaveMenu14 guide22 veinGuardMenu14 puppetMenu14 sourceBook14 formStudyMenu20 dewGuide14 fishingMenu lineage14 personalMenu24 personalEstates24 personalRoster24 auctionAffinityMenu24 marketAttendees24 marketEnrollMenu24 marketPersonalMenu24 marketPrivateChoose24 marketPrivate24 marketLocalPrivateChoose24 marketLocalPrivate24 marketLocalGreetMenu24 workshopMenu35 spiritMenu35 procureMenu35'.split(' ')
 for(let key of new Set(views)){
  let fn=window[key];if(typeof fn!='function')continue
  window[key]=function(...args){
   if(gateNeed[key]>G.grade)return unlocks(gateNeed[key]);
   if(inside||restoring)return fn(...args);
   let section=document.querySelector('section'),prev=trail.at(-1),name=key;
   if(key==='openPanel'&&args[0]==='hero')return profile(focusId);
   if(key==='work'&&(args[0]||0)===0)return profile(args[1]??focusId);
   if(key==='profile'&&G.people[args[0]]?.fallen)return memorial(args[0]);
   if(key==='profile'&&args[1]==null)args[1]=0;
   if(key==='work'&&args[1]==null)args[1]=focusId;
   let invokeArgs=args;args=screenArgs14(name,args);if(name!=='recruit')invokeArgs=args;let id=screenRoute14(name,args),serial=panelSerial14,oldRoute=panelRenderRoute14;
   if(prev&&!$('cover').hidden&&prev.id===lastPanelRoute14){saveView41(prev);prev.scroll=section.scrollTop}
   inside=true;panelRenderRoute14=id;let result;
   try{result=fn(...invokeArgs)}finally{inside=false;panelRenderRoute14=oldRoute}
   // A failed action or a note is not a page transition.
   if(panelSerial14===serial||!modal||$('cover').hidden)return result;
   let idx=trail.findIndex(a=>a.id===id);
   if(idx>=0){let entry=trail[idx];trail.length=idx+1;restoreView41(entry);section.scrollTop=entry.scroll;entry.args=args}
   else{
    // A deliberate tab/filter/character change starts at the top, replacing the
    // current view of the same screen instead of clogging the Back stack.
    let current=trail.at(-1),sameView=current?.key===name&&(name!=='work'&&name!=='openPanel'||current.args[0]===args[0]);
    if(sameView)trail.pop();
    trail.push({id,key:name,args,scroll:section.scrollTop});if(trail.length>16)trail.shift()
   }
   lastPanelRoute14=id;previousLabel();return result
  }
 }
}
screens()
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal&&!popup().open){e.preventDefault();stepBack()}})

function speed(){fast=fast>=16?1:fast*2;$('spd').textContent=fast+'×'}
function pauseGame(){paused=!paused;$('pause').textContent=paused?'▶':'Ⅱ';hudClock22=-99;draw()}
function closePanel(){resetTrail();modal='';$('cover').hidden=true;save()}
const desc=['用餐恢复全部气血，每级提高 6 气血上限。','修炼时每级多得 2 修为。','购丹后，下次出征增伤 6 + 等级 × 3。','每升一级全队伤害 +2，进店磨兵额外增伤。','打坐时每级多得 2 修为。','每 14 秒及每次售药按等级产出灵草。']
function up(i){let n=G.lv[i];if(n>=6||!pay(60*n,3*n))return;G.lv[i]++;log(build[i]+' 已升至 '+(n+1)+' 级');openPanel('shop',i);save();draw()}
function qi(i,v){if(G.qi[i]+v<0||G.qi.reduce((a,b)=>a+b)+v>6)return note('先从其他地方收回灵气');G.qi[i]+=v;openPanel('qi')}
function hero(i){focusId=i;openPanel('hero')}
function pill(s,on,fn){return '<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+s+'</button>'}
const skillDesc=['穿云剑额外造成 13 基础伤害','金钟罡让全队减伤 10，持续 2.4 秒','回春诀为存活队友各恢复 17 气血','镇妖符使敌人停手 1.25 秒','碎甲锤让全队增伤 5，持续 3 秒','灵狐引额外造成 9 点伤害，自疗 13']
function openPanel(which,z=-1){
if(which=="shop")return buildMode();let title=({hero:'修士录',shop:'三峰议事',qi:'灵泉分流',raid:'山门讨妖',log:'三境村志',reset:'重开三境'})[which]
let body='',h=G.people[focusId],i=h.i
if(which=='hero')return profile(focusId)
if(which=='qi'){body='<p>共 6 点灵气，剩余 <b>'+(6-G.qi.reduce((a,b)=>a+b))+'</b>。先减后加，调整立即生效。</p>'+['洞府','药田','山林'].map((s,j)=>'<article><div class=row><b>'+s+'</b>'+pill('－',false,'qi('+j+',-1)')+G.qi[j]+pill('＋',true,'qi('+j+',1)')+'</div><p>'+['每次修炼额外获得 '+G.qi[0]*2+' 修为','每 14 秒额外产出 '+G.qi[1]+' 灵草','每次遭受攻击减伤 '+G.qi[2]*2][j]+'</p></article>').join('')}
if(which=='raid')return fieldMenu();if(which=='log')body=W49.logs()+book()+'<p>点山峰议事，点修士看详情。村外自动战斗胜利可得灵草。灵石只能通过灵脉采集入库。</p><article>灵石制后日常消费记录 <b>'+G.sales+' 灵石</b><br>完成 '+G.wins+' 次讨妖 · '+Math.floor(G.time)+' 秒</article><div class=group>'+pill('存档管理',false,'saveManager14()')+pill('重新开局',false,"openPanel('reset')")+'</div>'+G.log.slice(0,25).map(l=>'<p><small>'+l[0]+'s　</small>'+l[1]+'</p>').join('')
if(which=='reset')body='<p>当前进度将被新村覆盖，建议先导出存档。</p><div class=group>'+pill('取消',false,'closePanel()')+pill('确认重开',true,'if(!checkSaveConflict14()){backupSave14(saveBaseline14,true);particles=[];fresh();syncTown();closePanel();draw();save(true)}')+'</div>'
renderPanel14(title,body,which)
}
function manualSave(){save(true);try{let s=JSON.stringify(G);note(localStorage.getItem(key)===s?'进度已保存在此浏览器':'存档不可用')}catch{note('浏览器未开放本地存档')}}
function heal(){if(!alive().length||G.herb<3)return note('需要出征队伍和 3 灵草');G.herb-=3;alive().forEach(h=>patchHP13(h,40));closePanel();note('回春散已使用')}
// Simulation and painting have independent schedules. A slow rendered frame must not
// silently discard a fixed number of game ticks; keep only a bounded in-session debt.
// Absent/paused/modal/ad time is never counted, including a tab restored from background.
let last=null,lastPaint22=-99,simDebt45=0,simSpeed45=1,simWall45=0,simDone45=0,simReal45=1;
const simStep45=.025,simMaxDebt45=2.4,simMaxSteps45=96;
let riftActive14=false;
function clearSimClock45(resetFrame=false){
 simDebt45=0;simWall45=0;simDone45=0;simReal45=fast;simSpeed45=fast;
 let speedNode=$('spd');if(speedNode){let label=fast+'×',title='模拟时间 '+fast+' 倍；暂停、打开菜单或离开页面时停止推进';if(speedNode.textContent!==label)speedNode.textContent=label;if(speedNode.title!==title)speedNode.title=title}
 if(resetFrame)last=null;
}
function simAllowed45(){return !modal&&!paused&&!edit&&!riftActive14&&!spar15&&!saveConflict14&&!adPending42&&!document.hidden}
function advanceSim45(dt,budgetMs=12,wallDt=dt){
 if(!simAllowed45()){clearSimClock45();return 0}
 if(simSpeed45!==fast){clearSimClock45()}
 if(!Number.isFinite(dt)||dt<0||dt>.25){clearSimClock45();return 0}
 simDebt45=Math.min(simMaxDebt45,simDebt45+dt*fast)
 let start=performance.now(),steps=0;
 // Small fixed time steps preserve battle, cooldown, and aging thresholds exactly.
 // Run at least one owed tick, even on a very constrained CPU. Bound both the
 // number of ticks and elapsed CPU time; a catch-up never grows without limit.
 while(simDebt45+1e-8>=simStep45&&steps<simMaxSteps45&&simAllowed45()){
   tick(simStep45);simDebt45=Math.max(0,simDebt45-simStep45);steps++;
   if(performance.now()-start>=budgetMs)break;
 }
 if(!simAllowed45()){clearSimClock45();return steps*simStep45}
 simWall45+=Math.max(dt,wallDt);simDone45+=steps*simStep45;
 if(simWall45>=1){
   simReal45=simDone45/simWall45;simWall45=simDone45=0;
   const n=$('spd');if(n){let shown=Math.max(0,Math.round(simReal45*10)/10),limited=fast>=4&&simReal45<fast*.85;n.textContent=fast+'×'+(limited?' · '+shown+'×':'');n.title=limited?'设备性能限制：目标 '+fast+'×，近一秒实际 '+shown+'×。可切换流畅画质或降低倍速。':'目标 '+fast+'×；暂停或离开页面时不会计算离线进度'}
 }
 return steps*simStep45;
}
function loop(now){
 let raw=last===null?0:Math.max(0,(now-last)/1000);last=now;
 // A large RAF interruption denotes suspension rather than earned offline time.
 if(document.hidden||raw>1){clearSimClock45(true);requestAnimationFrame(loop);return}
 if(window.Jade52&&window.Jade52.step(raw,now)){clearSimClock45();requestAnimationFrame(loop);return}frame42(raw*1000);let dt=Math.min(.1,raw);clock+=dt;
 if(saveConflict14||adPending42){clearSimClock45();requestAnimationFrame(loop);return}
 // Keep every visual detail in HD. During high-speed backlog only paint cadence
 // can drop to 30 fps, while simulation still executes the same fixed ticks.
 let busy=fast>=4&&simDebt45>.25,paintNow=(!G.lowPower22&&!busy)||now-lastPaint22>=1000/30-1;
 if(paintNow)lastPaint22=now;
 if(riftActive14){clearSimClock45();stepRift14(dt);if(paintNow)drawRiftMap14();requestAnimationFrame(loop);return}
 if(paintNow&&modal&&show40>=0&&$('duo40'))paint40();if(paintNow&&modal&&reel39&&$('reel39'))paintGallery39();if(paintNow&&modal=='demo')demo();if(paintNow&&modal=='hunt')showHunt();if(modal=='cup')showCup(dt);if(paintNow&&modal=='actor')manDraw();if(paintNow&&modal)preview14()
 if(spar15&&!modal){clearSimClock45();stepSpar15(dt);if(paintNow)draw()}
 else if(simAllowed45()){advanceSim45(Math.min(.25,raw),Math.max(8,Math.min(20,raw*1000*.55)),raw);if(paintNow)draw()}
 else clearSimClock45();
 requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange',()=>clearSimClock45(true));
// 独立空间节点地图：全屏场景切换，暂停后台主循环并驱动裂隙动画。
// 原三个索引保持不变，绝不重置旧存档的首通、保底、冷却及未结算战斗。
const riftZones14=[
 {name:'灵泉窟',enemy:'泉眼妖王',baseLv:0,theme:0,drop:1,rate:22,pity:6,color:'#65d9c9'},
 {name:'幻影廊',enemy:'幻魇晶尊',baseLv:2,theme:1,drop:2,rate:18,pity:7,color:'#b89aff'},
 {name:'镇境兽巢',enemy:'镇境玄麟',baseLv:3,theme:2,drop:0,rate:14,pity:8,color:'#ffc46c'},
 {name:'寒霜古径',enemy:'霜牙兽王',baseLv:1,theme:5,drop:1,rate:25,pity:6,color:'#a0e7ff'},
 {name:'玄雷禁地',enemy:'裂雷荒君',baseLv:4,theme:1,drop:0,rate:28,pity:6,color:'#c9abff'},
 {name:'青冥幽谷',enemy:'苍木灵皇',baseLv:5,theme:3,drop:2,rate:30,pity:6,color:'#b6ef82'},
 {name:'烛霞宫',enemy:'烛霞炎圣',baseLv:6,theme:4,drop:0,rate:32,pity:5,color:'#ffae73'},
 {name:'雪寂天阶',enemy:'雪寂天猊',baseLv:7,theme:5,drop:1,rate:34,pity:5,color:'#8ccaff'},
 {name:'落日天阙',enemy:'劫烬尊皇',baseLv:8,theme:2,drop:2,rate:36,pity:5,color:'#ffd18a'},
 {name:'仙露灵境',enemy:'九霄碧龙',baseLv:9,theme:3,drop:0,rate:38,pity:4,color:'#afffd8'},
 {name:'紫辰星宫',enemy:'紫辰星君',baseLv:10,theme:1,drop:1,rate:40,pity:4,color:'#f0b1ff'},
 {name:'终墟神庭',enemy:'终墟玄祖',baseLv:11,theme:2,drop:2,rate:42,pity:4,color:'#ffe593'}
];
const riftBossHP14=[1800,2250,2900,3400,3800,4200,4700,4900,5100,5300,5450,5600],riftBossAtk14=[63,75,84,93,105,113,120,124,128,132,136,140];
const riftCooldown14=[6,12,18,9,22,24,26,28,30,32,34,36],riftRoundLimit14=16;
function riftRealmIndex14(lv){return lv<5?0:lv<9?1:2}
function riftLootTable14(lv){return {herb:48+16*lv,ore:18+8*lv,core:12+6*lv,jade:4+Math.floor(lv/2)*2,quench:12+5*lv,scroll:30+10*lv,insight:25+10*lv,xp:72+18*lv,gear4:lv<4?40:lv<9?50:56,gear5:lv<4?5:lv<9?13:23,gear6:lv<4?0:lv<9?2:6,unique:lv<4?12:lv<9?25:40,supreme:lv<4?.5:lv<9?2:6,bugs:Math.min(90,65+3*lv),void:lv>=3?3+.4*(lv-3):0,keyQty:1+Math.floor(lv/3),event:35}}
const riftWindow14=100,riftMaxEntries14=3,riftMaxPuppets14=2;
function riftState14(){
 let r=G.riftMap14??={zone:0,team:[],pity:[],wins:[],log:[],readyAt:[]};
 r.zone=Math.max(0,Math.min(riftZones14.length-1,Number.isInteger(r.zone)?r.zone:0));r.team??=[];r.log??=[];r.puppets??=[];r.entries14??=[];
 for(let k of ['pity','wins','readyAt','bugPity14']){r[k]??=[];while(r[k].length<riftZones14.length)r[k].push(0)}
 while(r.entries14.length<riftZones14.length)r.entries14.push([]);
 return r
}
function riftRecent14(r,zone){return (r.entries14[zone]||[]).filter(e=>G.year-e.year<riftWindow14)}
function riftUses14(r,zone){return riftRecent14(r,zone).length}
function riftHeroEntry14(r,zone,i){return riftRecent14(r,zone).find(e=>e.ids.includes(i))}
function riftEntryWait14(r,zone){let a=riftRecent14(r,zone);return a.length>=riftMaxEntries14?Math.max(0,Math.min(...a.map(e=>e.year))+riftWindow14-G.year):0}
function riftRecordEntry14(r,zone,ids){r.entries14[zone]=riftRecent14(r,zone);r.entries14[zone].push({year:G.year,ids:[...new Set(ids)]})}
function riftPuppetEligible14(p,z){return p&&p.job==='guard'&&(p.dur14??100)>0&&puppetRealm14(p)>=z.baseLv}
function riftPuppetStats14(p,z){let lv=puppetRealm14(p),u=unit13(lv),max=u*(150+20*lv);return {id:p.uid14,name:p.name,lv,max,hp:Math.max(1,Math.round(max*p.dur14/100)),atk:lv>z.baseLv?u*160:u*(28+lv*2.5)}}
function riftPuppets14(r,z){return ensurePuppets14().filter(p=>r.puppets.includes(p.uid14)&&riftPuppetEligible14(p,z)).slice(0,riftMaxPuppets14)}
function riftTogglePuppet14(id){let r=riftState14();if(riftBusy14())return note('交战中不能更换傀儡');let p=ensurePuppets14().find(p=>p.uid14===id);if(!riftPuppetEligible14(p,riftZones14[r.zone]))return note('傀儡需护山待命、完好且境界相符');if(r.puppets.includes(id))r.puppets=r.puppets.filter(i=>i!==id);else if(r.puppets.length<riftMaxPuppets14)r.puppets.push(id);else return note('最多携带两具傀儡');save();renderRiftMap14()}
function riftCanStrike14(h,z){return h.lv>z.baseLv||h.lv===z.baseLv&&cap11(h)>=z.baseLv*3+2}
function riftAttackPower14(h,z){return !riftCanStrike14(h,z)?0:h.lv>z.baseLv?unit13(h.lv)*200:Math.round(Math.max(12,h.i==null?view15(h).atk:hitPower13(h))*riftRelic21(h,z).attack)}
function riftEligible14(h){return canTakeTask14(h)&&h.hp>1}
function riftAlive14(){return G.people.filter(riftEligible14)}
function riftZoneEligible14(h,zone){return riftEligible14(h)&&riftCanStrike14(h,riftZones14[zone])&&!riftHeroEntry14(riftState14(),zone,h.i)}
function riftZoneParty14(r){return riftAlive14().filter(h=>riftZoneEligible14(h,r.zone))}
// 地图坐标固定为 900 × 650，触屏输入按 canvas 实际显示尺寸换算。
const riftMapW14=900,riftMapH14=650,riftBossPos14={x:698,y:332};
let riftWalk14=null,riftPos14={x:184,y:494},riftRoundClock14=0,riftVisual14=1,riftSpeed14=1,riftSceneClock14=0,riftResult14=null;
function riftBusy14(){return !!riftState14().battle||!!riftState14().lootPending14||!!riftWalk14?.attack}
function riftResetView14(){riftWalk14=null;riftPos14={x:184,y:494};riftRoundClock14=0;riftVisual14=1;riftSpeed14=1;riftResult14=null}
function riftGo14(x,y,attack=false){if(!riftActive14||riftState14().battle)return;riftResult14=null;riftWalk14={x:Math.max(170,Math.min(730,x)),y:Math.max(270,Math.min(485,y)),attack};renderRiftMap14()}
function riftCanvasTap14(e){if(!riftActive14||riftState14().battle)return;let a=$('riftMapArt').getBoundingClientRect();if(a.width<=0||a.height<=0)return;let x=(e.clientX-a.left)*riftMapW14/a.width,y=(e.clientY-a.top)*riftMapH14/a.height;if(!Number.isFinite(x)||!Number.isFinite(y))return;if(Math.hypot(x-riftBossPos14.x,y-riftBossPos14.y+45)<105)return riftChallenge14();if(Math.hypot(x-258,y-297)<65&&riftDiscoveryCanScout45(riftState14()))return riftScout45();riftGo14(x,y)}
function riftToggleSpeed14(){riftSpeed14=riftSpeed14===1?2:1;renderRiftMap14()}
function resumeRift14(){let r=riftState14(),b=r.battle;if(b){settleRiftBattle14(!b.finished);if(r.lootPending14)return}r.lootPending14=false;$('riftLootPage14').hidden=true;riftWalk14=null;riftActive14=false;$('riftWorld').hidden=true;document.body.classList.remove('rift-open');closePanel();save(true);home()}
function riftEnemyStats14(team,zone,puppets=[],discovery=null){
 let z=riftZones14[zone],u=unit13(z.baseLv),d=riftDiscoverySpec45(discovery);
 // 固定境界曲线，完全不随玩家攻击力同步增长；高境界回低阶秘境可以碾压。
 let enemyHp=Math.round(u*riftBossHP14[z.baseLv]*1.07*(d?.hp||1)),enemyAtk=Math.round(u*riftBossAtk14[z.baseLv]*(d?.atk||1));
 let partyPower=team.reduce((n,h)=>n+riftAttackPower14(h,z),0)+puppets.reduce((n,p)=>n+riftPuppetStats14(p,z).atk,0),rounds=partyPower?Math.ceil(enemyHp/partyPower):Infinity;
 let effectiveLife=team.reduce((n,h)=>n+Math.max(0,riftMemberHP34(h)),0)+puppets.reduce((n,p)=>n+riftPuppetStats14(p,z).hp,0),risk=(Math.max(0,rounds-1)*enemyAtk)/Math.max(1,effectiveLife);
 let tag=rounds<=2?'境界碾压':rounds>riftRoundLimit14?'战力不足':rounds<=8&&risk<.65?'均衡':'险战';
 return {enemyHp,enemyAtk,enemyLv:z.baseLv,partyPower,rounds,tag};
}
function openRiftMap14(){
 closePanel();riftResetView14();ensurePuppets14();let r=riftState14(),alivePeople=riftZoneParty14(r);r.puppets=riftPuppets14(r,riftZones14[r.zone]).map(p=>p.uid14);
 r.team=r.team.filter(i=>alivePeople.some(h=>h.i===i));
 if(!r.team.length)r.team=balancedTeam31(alivePeople,Math.min(6,alivePeople.length),true).map(h=>h.i);riftTrimGuests34(r);
 riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();if(r.lootPending14&&r.lastLoot14)showRiftLoot14(r.lastLoot14);save(true);
}
function closeRiftMap14(){resumeRift14()}
function riftLeave14(){resumeRift14();if(!riftActive14)note('已撤离星坠峡，材料保留，宗门时间继续')}
function riftSetZone14(i){if(riftBusy14())return note('探索交战中，请先结束或撤离');let r=riftState14(),speed=riftSpeed14;riftResetView14();riftSpeed14=speed;r.zone=Math.max(0,Math.min(riftZones14.length-1,i));r.puppets=riftPuppets14(r,riftZones14[r.zone]).map(p=>p.uid14);r.team=r.team.filter(id=>riftZoneEligible14(G.people[id],r.zone));r.guests34=[];if(!r.team.length)riftBestTeam14();else{save();renderRiftMap14()}}
function riftToggleHero14(i){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),h=G.people[i];if(!riftZoneEligible14(h,r.zone))return note('该修士忙碌、境界不足或百年内已出战');riftResult14=null;let at=r.team.indexOf(i);if(at>=0)r.team.splice(at,1);else if(r.team.length+riftGuestParty34(r).length<6)r.team.push(i);else return note('最多选择六名修士（含援手）');riftTrimGuests34(r);save();renderRiftMap14()}
function riftBestTeam14(){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),alivePeople=riftZoneParty14(r);riftResult14=null;r.team=balancedTeam31(alivePeople,Math.min(6-riftGuestParty34(r).length,alivePeople.length),true).map(h=>h.i);riftTrimGuests34(r);save();renderRiftMap14();note('已编入同境协作 '+r.team.length+' 人')}
function riftHealTeam14(){if(riftBusy14())return note('探索交战中不可整队回春');let r=riftState14(),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(!team.length)return note('请先编入出战修士');if((G.herb||0)<3)return note('灵草不足 3 株');G.herb-=3;team.forEach(h=>h.hp=Math.min(hpmax(h),h.hp+Math.round(hpmax(h)*.45)));save(true);renderRiftMap14();note('已耗 3 灵草整备出战队伍气血')}
function renderRiftMap14(){
 let r=riftState14(),z=riftZones14[r.zone],loot=riftLootTable14(z.baseLv),alivePeople=riftZoneParty14(r),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone)),b=r.battle,busy=riftBusy14();
 if(b){team=b.ids.map(riftMember34).filter(Boolean);alivePeople=team.filter(h=>h.i!=null)}else{alivePeople=riftAlive14().filter(h=>riftCanStrike14(h,z));team=team.concat(riftGuestParty34(r))}let pets=riftPuppets14(r,z),disc=b?b.discovery45:riftDiscoveryChoice45(r),st=team.length?riftEnemyStats14(team,r.zone,pets,disc):null;
 $('riftZones14').innerHTML=riftZones14.map((v,i)=>({v,i})).sort((a,b)=>a.v.baseLv-b.v.baseLv).map(({v,i})=>'<button '+(busy?'disabled ':'')+'class="'+(i===r.zone?'on':'')+'" onclick="riftSetZone14('+i+')">'+realm[v.baseLv]+' · '+v.name+'<small>'+v.enemy+' · 后期极限<br>'+'百年 '+riftUses14(r,i)+'/3 次 · '+(riftEntryWait14(r,i)?'余 '+riftEntryWait14(r,i)+' 年':riftZoneParty14({zone:i}).length?'可挑战':'暂无合阶修士')+'</small></button>').join('');
 $('riftRoster14').innerHTML=riftDiscoveryControls45(r,z,busy)+(alivePeople.map(h=>{let used=!b&&riftHeroEntry14(r,r.zone,h.i),selected=!used&&r.team.includes(h.i),sub=used?'已出战 · '+(used.year+riftWindow14-G.year)+' 年后可再来':stage(h)+' · '+schoolName[school(h)]+'／'+role31(h).name+' · 血'+Math.round((b?.ids.includes(h.i)?b.hp[b.ids.indexOf(h.i)]:h.hp)/Math.max(1,hpmax(h))*100)+'%';return '<button '+(busy||used?'disabled ':'')+'class="'+(selected?'on':'')+'" onclick="riftToggleHero14('+h.i+')">'+avatar(faces[h.i],'mini')+'<span>'+(used?'锁 ':selected?'✓ ':'＋ ')+names(h.i)+'<small>'+sub+'</small></span></button>'}).join('')||'<p>暂无可出战修士；同境后期或中期天骄，亦可更高境界挑战；百年内已参战者不再入选。</p>');

 $('riftRoster14').innerHTML+=para('当前协作 · '+roleTeamText31(team))+'<details><summary>流派协作说明</summary>'+roleDescription31()+'</details>'+riftFormControls22(r,team,busy)+riftPresetControls34(r,busy)+riftRouteControls34(r,z,busy)+riftGuestControls34(r,busy);
 $('riftLimits14').textContent='滚动100年：本区域已进入 '+riftUses14(r,r.zone)+' / 3 次'+(riftEntryWait14(r,r.zone)?' · '+riftEntryWait14(r,r.zone)+' 年后恢复名额':' · 同一修士只能进本区域1次')+'。抵达首领才消耗名额，战败和撤退也计次。';
 $('riftPuppets14').innerHTML=ensurePuppets14().filter(p=>p.job==='guard'&&puppetRealm14(p)>=z.baseLv).map(p=>'<button '+(busy||!p.dur14?'disabled ':'')+'class="'+(r.puppets.includes(p.uid14)?'on':'')+'" onclick="riftTogglePuppet14('+p.uid14+')">'+(r.puppets.includes(p.uid14)?'✓ ':'＋ ')+p.name+'<small>'+realm[puppetRealm14(p)]+' · 耐久 '+Math.round(p.dur14)+'%</small></button>').join('')||'<p>暂无合阶护山傀儡；机关阁可铸造或将采矿傀儡撤回。</p>';
 $('riftInfo14').innerHTML=['裂界石','空痕砂','妖王髓'].map((n,i)=>'<article><b>'+n+'</b><br>'+G.pieces[i]+' 枚 · 合盘需 '+counts14[i]+'</article>').join('')+'<article><b>太虚晶</b><br>'+(G.voidCrystal14||0)+' 枚</article>';
 $('riftCaption14').textContent=b?'第 '+b.round+' / 16 回合 · '+riftPhaseTitle34(z,b.phase34||riftPhase34(b))+' · '+riftDiscoveryEnemy45(z,b.discovery45)+' · '+Math.ceil(Math.max(0,b.mob)/b.enemyMax*100)+'% 气血':riftWalk14?.attack?'队伍正在靠近妖兽 · 抵达后自动交战':riftResult14?(riftResult14.won?'胜利 · 战利品已入库，请看下方战报':'已撤回 · 重伤弟子须回宗闭关，请看下方战报'):(riftDiscoverySpec45(disc)?.name||'后期极限首领')+' · 建议同境六人 · '+(st?'难度：'+st.tag+' · 至少 '+(Number.isFinite(st.rounds)?st.rounds:'不可')+' 回合':'选择同境界修士')+' · 点击地图移动';
 $('riftMeta14').textContent='出战 '+(b?b.ids.length:team.length)+'/6 · 灵草 '+(G.herb||0)+' · 时间暂停 · '+(b?'交战中':r.readyAt[r.zone]>G.time?'回宗刷新 '+Math.ceil(r.readyAt[r.zone]-G.time)+' 秒':'区域可探索');
 $('riftDrops14').innerHTML='<b>本区掉落 · 百年限次，材料库存不封顶</b><br>必得：灵草 '+loot.herb+' · 玄铁 '+loot.ore+' · 妖核 '+loot.core+' · 灵髓 '+loot.jade+' · 淬砂 '+loot.quench+' · 典籍 '+loot.scroll+' · 参悟 '+loot.insight+'<br>'+pieces14[z.drop]+' ×'+loot.keyQty+' 必得，额外一份 '+z.rate+'%（首通/3胜保底）<br>普通法器必得极品以上：灵宝 '+loot.gear4.toFixed(1)+'% · 仙器 '+loot.gear5.toFixed(1)+'% · 神器 '+loot.gear6.toFixed(1)+'%<br>万宝录：通天灵宝 '+loot.unique+'% · 玄天至宝 '+loot.supreme.toFixed(1)+'%（不重复） · 异虫 '+loot.bugs+'%（3胜保底）'+(loot.void?' · 太虚晶 '+loot.void.toFixed(2)+'%':'')+'<br>额外奇遇 '+loot.event+'% · 遗府、仙草、功法、虫卵等<br>探查地图可另选一次奇遇首领，与普通首领共用本区百年次数，额外战利品仅胜利入库。';
 $('riftFight14').disabled=busy||riftEntryWait14(r,r.zone)>0;$('riftBest14').disabled=busy;$('riftHeal14').disabled=busy;$('riftSpeed14').textContent='战斗 '+riftSpeed14+'×';
 $('riftLog14').innerHTML=(r.log.slice(-5).reverse().map(x=>'• '+x).join('<br>')||'点击地面移动，点击妖兽或「挑战妖兽」追击。胜利后材料和宝物即时入库，无材料库存上限；但每区域百年三次，同人一次。');
 drawRiftMap14();
}
function riftGround14(q,zone,t){
 let z=riftZones14[zone],theme=z.theme,w=riftMapW14,h=riftMapH14,g=q.createLinearGradient(0,0,0,h);
 g.addColorStop(0,['#164b42','#30224c','#594333','#275840','#805438','#304d69'][theme]);g.addColorStop(1,['#15362d','#131a31','#44281c','#173c2f','#59351f','#182b48'][theme]);q.fillStyle=g;q.fillRect(0,0,w,h);
 if(theme<3&&fieldImage.naturalWidth&&fieldImage.complete){let d=fieldImage.height/3;q.drawImage(fieldImage,0,d*theme+3,fieldImage.width,d-6,0,0,w,h)}else if(theme>=3&&backdrop.naturalWidth&&backdrop.complete){let d=backdrop.width/3;let crop=Math.min(backdrop.height,d*h/w);q.drawImage(backdrop,d*(theme-3),Math.min(80,backdrop.height-crop),d,crop,0,0,w,h)}
 // 区域专属色雾及移动地标，底图仍使用原始项目的像素美术。
 q.fillStyle=['#003f3420','#1e124552','#5b1d1b48','#1c593438','#943d253c','#22477935'][theme];q.fillRect(0,0,w,h);
 let shade=q.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#071c29b0');shade.addColorStop(.28,'#0a1a2820');shade.addColorStop(.82,'#061e2320');shade.addColorStop(1,'#091820d0');q.fillStyle=shade;q.fillRect(0,0,w,h);
 q.save();q.translate(450,116);q.scale(1,.48);q.strokeStyle=z.color;q.globalAlpha=.58;q.lineWidth=4;q.beginPath();q.arc(0,0,61+3*Math.sin(t*3),0,7);q.stroke();q.rotate(t*.28);q.setLineDash([16,10]);q.beginPath();q.arc(0,0,78,0,7);q.stroke();q.restore();
 for(let i=0;i<28;i++){let x=(i*173+31)%w,y=(i*91+35)%h+Math.sin(t*1.6+i)*11;q.globalAlpha=.28+.3*Math.sin(t+i)**2;q.fillStyle=z.color;q.fillRect(x,y,2+i%3,2+i%3)}q.globalAlpha=1;
 q.fillStyle='#fff4d5';q.font='bold 30px "Noto Serif CJK SC", serif';q.textAlign='center';q.fillText(z.name,450,38);q.font='17px "Noto Sans CJK SC", sans-serif';q.fillStyle='#e1f7ea';q.fillText(realm[z.baseLv]+'后期 · '+z.enemy+' · '+pieces14[z.drop],450,65);
}
function riftBar14(q,x,y,w,f,col){q.fillStyle='#111722df';q.fillRect(x-w/2-2,y-2,w+4,11);q.fillStyle=col;q.fillRect(x-w/2,y,w*Math.max(0,Math.min(1,f)),7)}
function riftTag14(q,s,x,y,col='#fff2ce',size=21){q.save();q.font='bold '+size+'px "Noto Sans CJK SC", sans-serif';q.textAlign='center';q.lineWidth=5;q.strokeStyle='#102026db';q.strokeText(s,x,y);q.fillStyle=col;q.fillText(s,x,y);q.restore()}
function riftAura14(q,x,y,col,t,r=47){q.save();q.translate(x,y);q.scale(1,.42);q.strokeStyle=col;q.globalAlpha=.6;q.lineWidth=3;q.beginPath();q.arc(0,0,r+Math.sin(t*3)*4,0,7);q.stroke();q.restore()}
function riftDrawEnemy14(q,zone,x,y,hp,max,hurt,attack,t,discovery=null){
 let z=riftZones14[zone],prev=c,prevF=F;c=q;F={...F,kind:0,formWild:z.baseLv%3,stun:0};
 try{q.save();q.translate(x,y);q.scale(z.baseLv===0?4.5:3.25,z.baseLv===0?4.5:3.25);q.globalAlpha=hp>0?1:.23;beast({type:z.baseLv===0?1:2,x:0,y:0,hp,max,attack:attack?.22:0,hurt:hurt?.22:0,rift:true});q.restore()}finally{c=prev;F=prevF}
 if(hp>0){let d=riftDiscoverySpec45(discovery);riftAura14(q,x,y,z.color,t,63);if(d){riftAura14(q,x,y,d.color,t,91);riftTag14(q,['府','藏','虫','隐'][discovery],x+65,y-38,d.color,25)}let lift=z.baseLv===0?136:182;riftTag14(q,riftDiscoveryEnemy45(z,discovery),x,y-lift,riftDiscoverySpec45(discovery)?.color||z.color,discovery==null?24:18);riftBar14(q,x,y-lift+14,146,hp/max,'#ff836c')}else riftTag14(q,riftResult14?.won?'已击退':'等待刷新',x,y-65,'#b9eadb',23);
}
function drawRiftMap14(){
 let el=$('riftMapArt');if(!el)return;let q=el.getContext('2d'),r=riftState14(),z=riftZones14[r.zone],b=r.battle,t=riftSceneClock14,phase=Math.min(1,riftVisual14),pulse=Math.sin(Math.PI*phase);
 q.setTransform(1,0,0,1,0,0);q.imageSmoothingEnabled=false;riftGround14(q,r.zone,t);
 let pos=b?{x:395,y:410}:riftPos14,ids=b?b.ids:riftResult14?riftResult14.ids:r.team.concat(riftGuestParty34(r).map(riftGuestKey34)),party=ids.map(riftMember34).filter(Boolean),disc=b?b.discovery45:riftDiscoveryChoice45(r),mobMax=b?b.enemyMax:riftEnemyStats14([],r.zone,[],disc).enemyHp,cleared=!b&&r.readyAt[r.zone]>G.time,enemyHP=b?b.mob:cleared?0:mobMax;
 let ex=riftBossPos14.x,ey=riftBossPos14.y;
 if(riftWalk14){q.strokeStyle='#fff0bfba';q.lineWidth=4;q.setLineDash([8,12]);q.beginPath();q.moveTo(pos.x,pos.y);q.lineTo(riftWalk14.x,riftWalk14.y);q.stroke();q.setLineDash([]);riftAura14(q,riftWalk14.x,riftWalk14.y,'#ffd988',t,34)}
 if(b&&(b.last?.target>=0||b.last?.puppetTarget>=0)&&phase>.45&&phase<1){ex-=Math.sin(Math.PI*(phase-.45)/.55)*58;ey+=12}
 riftDrawEnemy14(q,r.zone,ex,ey,enemyHP,mobMax,!!b?.last&&phase<.55,!!b?.last&&phase>.45&&phase<1,t,disc);
 if(!b&&!cleared&&!r.lootPending14&&!riftWalk14?.attack&&r.team.length&&!riftEntryWait14(r,r.zone)){let d=riftDiscoverySpec45(riftDiscoveryOffer45(r)?.type);riftAura14(q,258,316,d?.color||'#e5e4a9',t,30);riftTag14(q,'✧',258,302,d?.color||'#e5e4a9',32);riftTag14(q,d?d.name:'微光 · 探查',258,267,d?.color||'#fff0c2',18)}
 if(b&&enemyHP>0){let skill=b.last?.phase34,ph=b.phase34||riftPhase34(b),col=ph===3?'#ff997a':ph===2?'#b8bafa':'#9fe9db';riftTag14(q,['','第一阶段','第二阶段','第三阶段'][ph]+' · '+riftPhaseTitle34(z,ph),450,84,col,24);if(ph>1){riftAura14(q,ex,ey,col,t,ph===3?94:78);if(skill?.counter)riftTag14(q,'神通克制',ex,ey+55,'#aff5c5',18)}}
 let previous=c;c=q;
 try{for(let [j,h] of party.entries()){
   let row=Math.floor(j/3),col=j%3,x=pos.x+(col-(Math.min(3,party.length)-1)/2)*102+(row?18:0),y=pos.y+row*91+Math.sin(j*2+t*3)*2,max=b?b.max[j]:riftResult14?riftResult14.max[j]:riftMemberMax34(h),hp=b?b.hp[j]:riftResult14?riftResult14.hp[j]:riftMemberHP34(h);
   x=Math.max(67,Math.min(824,x));y=Math.min(554,y);
   let striking=!!b?.last&&b.last.hits[j]>0&&phase<.62,hit=!!b?.last&&b.last.target===j&&phase>=.45&&phase<1,magic=school(h)!==1&&school(h)!==0&&school(h)!==3;
   let anim=hp<=0?0:hit?4:striking?(magic?3:2):riftWalk14?1:0,at=striking?Math.min(1,phase/.62):hit?(phase-.45)/.55:(t*2+j*.12)%1;
   if(striking&&!magic){let p=Math.sin(Math.PI*at),tx=ex-99-col*67-row*58,ty=ey+24+(col-1)*56+row*58;x+=(tx-x)*p;y+=(ty-y)*p}
   if(hit){x-=25*pulse;y+=8*pulse}
   if(hp<=0){q.save();q.globalAlpha=.28;if(h.i==null)riftGuestDraw34(q,h,x,y,0,0,true);else doll(h.i,x,y,1,0,0,3.3);q.restore();riftTag14(q,'重伤',x,y-31,'#ffb39c',18);continue}
   if(h.lv>=1)riftAura14(q,x,y,colors[root(h)],t,36);
   if(h.i==null)riftGuestDraw34(q,h,x,y,anim,at);else doll(h.i,x,y,1,anim,at,3.3);
   riftTag14(q,riftMemberName34(h),x,y-106,'#fff0bd',20);riftBar14(q,x,y-93,92,hp/max,'#6af2ab');
   if(striking){if(can40(h,z.baseLv*3+2)){companion40(partner40(h),x-26,y-46,1.55,clock)}if(h.ancient>=200&&h.ancient<210&&wearing(h,h.ancient)&&riftCanStrike14(h,z)){let k=h.ancient-200,back=[1,2,5,6,7,9].includes(k);stamp39(k,x,y-112,60);burst39(10+k,x,y-55,back?x:ex,back?y-55:ey-68,at,1.4)}let col=colors[root(h)]||z.color;q.save();q.globalAlpha=.84*Math.sin(Math.PI*at);q.strokeStyle=col;q.lineWidth=6;
      if(magic){q.beginPath();q.moveTo(x+16,y-40);q.quadraticCurveTo((x+ex)/2,Math.min(y,ey)-120,ex-12,ey-42);q.stroke();pattern14(q,codex13[slot14(h,2)],ex,ey-36,at,49)}
      else{q.beginPath();q.arc(x+28,y-40,49,-1.6+at,.9+at);q.stroke()}
      q.restore();riftTag14(q,'−'+pretty13(b.last.hits[j]),ex+(j%3-1)*57,ey-76-Math.floor(j/3)*24-at*39,'#ffe290',19)}
   if(hit){let u=Math.min(1,(phase-.45)/.55),sx=ex-36,sy=ey-38,px=sx+(x-sx)*u,py=sy+(y-45-sy)*u;q.save();q.globalAlpha=.72*(1-u*.45);q.strokeStyle=z.color;q.lineWidth=8;q.beginPath();q.moveTo(sx,sy);q.quadraticCurveTo((sx+px)/2,Math.min(sy,py)-45,px,py);q.stroke();q.fillStyle='#fff3ce';q.beginPath();q.arc(px,py,8,0,7);q.fill();q.restore();riftTag14(q,'−'+pretty13(b.last.retaliation),x,y-126-(phase-.45)*48,'#ffb39a',22)}
 }}finally{c=previous}
 let mechanical=b?(b.puppets||[]):riftPuppets14(r,z).map(p=>riftPuppetStats14(p,z));for(let [j,p] of mechanical.entries()){
 let x=(b?255:Math.max(90,pos.x-135))+j*112,y=Math.min(560,(b?525:pos.y+70)),active=b?.last?.puppetHits?.[j]>0&&phase<.62;
 if(active)x+=(ex-110-x)*.68*Math.sin(Math.PI*phase/.62);
 q.save();q.translate(x,y);q.globalAlpha=p.hp>0?1:.25;q.fillStyle='#18252e';q.fillRect(-22,-61,44,44);q.fillStyle='#a4bac9';q.fillRect(-18,-57,36,30);q.fillStyle=z.color;q.fillRect(-14,-49,28,7);q.fillStyle='#405366';q.fillRect(-31,-37,11,31);q.fillRect(20,-37,11,31);q.fillStyle='#758897';q.fillRect(-16,-18,12,17);q.fillRect(4,-18,12,17);q.fillStyle=z.color;q.fillRect(-5,-30,10,10);q.restore();riftBar14(q,x,y-73,68,p.hp/p.max,z.color);riftTag14(q,p.name,x,y-81,'#b1dbff',17);
 if(active){q.save();q.strokeStyle=z.color;q.lineWidth=5;q.beginPath();q.moveTo(x+22,y-34);q.lineTo(ex,ey-30);q.stroke();q.restore();riftTag14(q,'−'+pretty13(b.last.puppetHits[j]),ex,ey-30-phase*54,'#a2e9ff',19)}
 if(b?.last?.puppetTarget===j&&phase>.45&&phase<1)riftTag14(q,'−'+pretty13(b.last.retaliation),x,y-105,'#ffac93',19);
 }
 if(!b&&!cleared){riftAura14(q,riftBossPos14.x,riftBossPos14.y,z.color,t,84);riftTag14(q,'点击妖兽挑战',riftBossPos14.x,riftBossPos14.y+36,'#fff0c2',20)}
 if(riftResult14&&!b)riftTag14(q,riftResult14.won?'胜 利':'已撤回',450,137,riftResult14.won?'#ffeb9e':'#f3b3a4',33);
}
function riftChallenge14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));
 if(riftBusy14())return note('正在探索交战');
 if(r.readyAt[r.zone]>G.time)return note('妖兽尚未刷新，请回宗门推进游戏时间');
 if(riftEntryWait14(r,r.zone))return note('本副本百年3次已用完，余 '+riftEntryWait14(r,r.zone)+' 年');
 if(!team.length)return note(riftZoneParty14(r).length?'先选择至少一名可出战修士':'至少需同境界后期或中期天骄，且百年内未在本副本出战');if(team.length!==r.team.length){r.team=team.map(h=>h.i);renderRiftMap14()}
 if(!team.some(h=>h.lv>=z.baseLv))return note('至少需一名同境界修士坐镇，低阶弟子不可越大境界挑战');if(!riftRouteReady34(r,z))return note('阵眼岔路所需材料不足');
 riftResult14=null;riftGo14(395,410,true);
}
function startRiftBattle14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(r.battle||!team.length||!riftActive14||r.readyAt[r.zone]>G.time||riftEntryWait14(r,r.zone))return renderRiftMap14();
 let guests=riftGuestParty34(r);team=team.concat(guests);let route=riftRouteCharge34(r,z);if(route==null){note('阵眼岔路所需材料不足');return renderRiftMap14()}let discovery=riftDiscoveryCommit45(r),puppets=riftPuppets14(r,z),st=riftEnemyStats14(team,r.zone,puppets,discovery);riftRecordEntry14(r,r.zone,team.map(riftMemberKey34));r.readyAt[r.zone]=G.time+riftCooldown14[r.zone];
 r.battle={zone:r.zone,route34:route,discovery45:discovery,phase34:1,entryYear14:G.year,puppets:puppets.map(p=>riftPuppetStats14(p,z)),ids:team.map(riftMemberKey34),guestRefs34:guests.map(n=>({id:n.id,gen:n.gen})),hp:team.map(riftMemberHP34),max:team.map(riftMemberMax34),attack:team.map(h=>riftAttackPower14(h,z)),levels:team.map(h=>h.lv),enemyLv:z.baseLv,mit:team.map(h=>Math.min(.5,Math.min(.35,Math.max(0,h.i==null?sectBuff13(h,3):guardOf(h))*.006)+riftRelic21(h,z).mit)),mob:st.enemyHp,enemyMax:st.enemyHp,enemyAtk:st.enemyAtk,round:0,tag:st.tag,finished:false,tools15:team.map(riftMemberTool34),guards15:team.map(()=>0),expose15:0};
 deployRiftForms22(r,team);riftRoundClock14=0;riftVisual14=1;save(true);renderRiftMap14();
}
function advanceRiftRound14(){
 let r=riftState14(),b=r.battle;if(!b||b.finished)return;
 b.round++;let z=riftZones14[b.zone],phase34=riftPhase34(b),activeSchools34=[];b.phase34=phase34;b.tools15??=b.ids.map(i=>riftMemberTool34(riftMember34(i)));b.guards15??=b.ids.map(()=>0);
 riftFormPulse22(b,z);let exposure=b.expose15||0;b.expose15=0;b.lastTools15=[];b.lastRoles31=[];b.toolDrain15=0;b.pillUsed21??={};
 let hits=b.hp.map((hp,j)=>{
  let h=riftMember34(b.ids[j]),u=b.tools15[j];if(hp<=0||!h||!riftCanStrike14(h,z))return 0;
  if(h.lv>z.baseLv)return b.attack[j]; // higher realm is already handled by the fixed baseline.
  // Resource pills may be used by a living eligible same-realm participant, once per expedition.
  if(h.i!=null&&G.opts.food&&!b.pillUsed21[j]&&hp>1){
   let k=u.mp<maxi15(h)*.24&&G.pills[4]>0&&pillCooldownLeft21(h,4)<=0?4:u.sp<mind15(h)*.32&&G.pills[5]>0&&h.lv>=1&&pillCooldownLeft21(h,5)<=0?5:-1;
   if(k>=0){let potency=consumePill22(k);countPill21(k);(h.pillCD21??={})[k]=G.time+pillRecipes21[k].cd;b.pillUsed21[j]=k;b.lastTools15.push(pills[k]);if(k===4){u.mp=Math.min(u.maxMp,u.mp+Math.ceil(u.maxMp*.48*potency));b.hp[j]=Math.min(b.max[j],hp+Math.ceil(b.max[j]*.08*potency))}else{u.sp=Math.min(u.maxSp,u.sp+Math.ceil(u.maxSp*.52*potency));u.mp=Math.min(u.maxMp,u.mp+Math.ceil(u.maxMp*.12*potency))}}
  }
  u.i=h.i;u.max=b.max[j];let act=choose15(u,b.round,b.hp[j]/b.max[j]),spell=localRoundBook22(u,act,{life:b.hp[j]/b.max[j],enemyLife:b.mob/b.enemyMax,boss:true,allies:b.hp.filter(v=>v>0).length,enemies:1,turn:b.round});
  if(act.k===11)b.lastTools15.push(books[u.book22]||'神通');if(spell.relic)b.lastTools15.push(spell.relic);b.hp[j]=Math.min(b.max[j],b.hp[j]+Math.round(spell.heal*unit13(h.lv)*.5));if(spell.teamHeal)for(let k=0;k<b.hp.length;k++)if(b.hp[k]>0)b.hp[k]=Math.min(b.max[k],b.hp[k]+Math.round(spell.teamHeal*unit13(b.levels[k])*.5));u.mp=Math.min(u.maxMp,u.mp+u.maxMp*spell.mp);u.sp=Math.min(u.maxSp,u.sp+u.maxSp*spell.sp);b.guards15[j]=Math.max(b.guards15[j]||0,spell.guard,spell.stun);b.expose15=Math.max(b.expose15,spell.expose*.6);
  let priorBurn=u.burn>0?(u.burnPower15??.32)*.3:0;if(u.burn>0)u.burn--;
  if(act.traits){let t=act.traits;b.lastTools15.push(act.name);if(t.heal)b.hp[j]=Math.min(b.max[j],b.hp[j]+Math.round(b.max[j]*t.heal*.6));if(t.guard||t.stun)b.guards15[j]=Math.max(b.guards15[j]||0,t.guard||0,Math.min(.28,(t.stun||0)*.18));if(t.drain)b.toolDrain15=Math.max(b.toolDrain15||0,t.drain);if(t.expose)b.expose15=Math.max(b.expose15,t.expose*.6);if(t.burn){u.burn=2;u.burnPower15=t.burn;}}
  // Boss fights have their own fixed six-person balance curve. Active treasure hits
  // improve that baseline but only by a bounded proportion; no passive equipment bonus.
  spiritRift41(b,j,h,z,spell);if(act.k===11)activeSchools34.push(school(h));let role=riftRole31(b,j,h,u,act,z);let boost=act.k>=0?Math.max(0,(act.power-1)*.55):0,burn=priorBurn;
  return Math.round((b.attack[j]*(1+Math.min(.75,boost+burn+exposure+role.attack+(spell.mult-1)*.36+riftFormBonus22(b,j).atk))+spell.extra*unit13(h.lv)*.35));
 }),phaseFx=riftPhaseEffects34(b,z,phase34,activeSchools34);for(let j=0;j<hits.length;j++)if(b.levels[j]===b.enemyLv)hits[j]=Math.round(hits[j]*phaseFx.damage);let puppetHits=(b.puppets||[]).map(p=>p.hp>0?p.atk:0);b.mob=Math.max(0,b.mob-hits.concat(puppetHits).reduce((a,x)=>a+x,0));let target=-1,puppetTarget=-1,retaliation=0;
 if(b.mob>0){let pi=(b.puppets||[]).findIndex(p=>p.hp>0&&p.lv===b.enemyLv);if(pi>=0){let p=b.puppets[pi];puppetTarget=pi;retaliation=Math.max(2,Math.round(b.enemyAtk*.88*phaseFx.retaliation*(1-(b.toolDrain15||0)*.35)));p.hp=Math.max(0,p.hp-retaliation)}else{let pick=b.hp.map((v,j)=>({v,j})).filter(a=>a.v>0&&(!b.levels||b.levels[a.j]===b.enemyLv)).sort((a,z)=>a.v/b.max[a.j]-z.v/b.max[z.j])[0];if(pick){target=pick.j;retaliation=Math.max(2,Math.round(b.enemyAtk*phaseFx.retaliation*(1-(b.toolDrain15||0)*.35)*(1-b.mit[target])*(1-Math.min(.60,(b.guards15[target]||0)*.6+riftFormBonus22(b,target).def))));b.guards15[target]=0;b.hp[target]=Math.max(0,b.hp[target]-retaliation);if(b.hp[target]<=1)b.hp[target]=0}}}
 b.last={hits,puppetHits,target,puppetTarget,retaliation,phase34:phaseFx};b.finished=b.mob<=0||!b.hp.some(v=>v>0)||b.round>=riftRoundLimit14;riftVisual14=0;save(true);renderRiftMap14();
}
function stepRift14(dt){
 if(!riftActive14)return;riftSceneClock14+=dt;
 if(riftWalk14){let a=riftWalk14,v=Math.hypot(a.x-riftPos14.x,a.y-riftPos14.y),d=dt*252;if(v<=d){riftPos14={x:a.x,y:a.y};riftWalk14=null;if(a.attack)startRiftBattle14();else renderRiftMap14()}else{riftPos14.x+=(a.x-riftPos14.x)*d/v;riftPos14.y+=(a.y-riftPos14.y)*d/v}}
 let b=riftState14().battle;if(!b)return;
 riftVisual14=Math.min(1,riftVisual14+dt*riftSpeed14/1.05);
 riftRoundClock14+=dt*riftSpeed14;
 if(b.finished){if(riftVisual14>=1)settleRiftBattle14(false);return}
 if(riftRoundClock14>=(b.round===0?.45:1.05)){riftRoundClock14=0;advanceRiftRound14()}
}
function restoreRiftBattle14(){
 let r=riftState14(),b=r.battle;if(!b){if(r.lootPending14&&r.lastLoot14){openRiftMap14()}return}
 if(!Array.isArray(b.ids)||!b.ids.length||b.ids.length>6||new Set(b.ids).size!==b.ids.length||!b.ids.some(i=>i>=0)||b.ids.some(i=>!riftMember34(i)||riftMember34(i).fallen||i<0&&!b.guestRefs34?.some(a=>a.id===-1-i&&a.gen===riftMember34(i).gen))||!Array.isArray(b.hp)||b.hp.length!==b.ids.length){delete r.battle;save(true);return}
 if(b.entryYear14==null){riftRecordEntry14(r,b.zone,b.ids);b.entryYear14=G.year;save(true)}
 riftResetView14();riftPos14={x:395,y:410};r.zone=b.zone;riftVisual14=0;riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();
}
function settleRiftBattle14(retreat=false){
 let r=riftState14(),b=r.battle;if(!b)return;let z=riftZones14[b.zone],team=b.ids.map(riftMember34),hp=b.hp,round=b.round,won=b.mob<=0&&!retreat,st={tag:b.tag};r.zone=b.zone;
 delete r.battle;riftRoundClock14=0;riftVisual14=1;
 for(let p of b.puppets||[]){let real=ensurePuppets14().find(v=>v.uid14===p.id);if(real){real.dur14=Math.min(real.dur14,Math.max(0,Math.ceil(100*p.hp/p.max)));if(!real.dur14)log('秘境 · '+real.name+' 损坏，须返回机关阁修复')}}
 team.forEach((h,j)=>{if(h.i==null){riftGuestSettle34(h,b,j,z,won);return}let u=b.tools15?.[j];if(u){h.mp=Math.min(maxi15(h),u.mp);h.sp=Math.min(mind15(h),u.sp);h.charm15=u.paper}h.hp=Math.max(1,Math.min(hpmax(h),hp[j]));if(hp[j]<=1){G.queue=G.queue.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.restUntil=G.time+6*(3+z.baseLv*2);h.riftRecovery14=true;h.mode='闭关疗伤';h.hp=1;G.focus=G.focus.filter(i=>i!==h.i);chapter(h,'秘境重伤，回峰闭关疗养 '+(3+z.baseLv*2)+' 年');}});
 if(!won){let msg=(retreat?'主动撤离':'遭遇 '+riftDiscoveryEnemy45(z,b.discovery45)+'（'+st.tag+'）未胜')+' · 鏖战 '+round+' 回合 · 已结算伤势，材料保留。';r.log.push(msg);r.log=r.log.slice(-12);riftResult14={won:false,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};save(true);renderRiftMap14();note('已撤离，重伤弟子须回宗闭关疗伤');return}
 let firstClear=!(r.wins[r.zone]>0);
 r.wins[r.zone]=(r.wins[r.zone]||0)+1;
 let loot=riftLootTable14(z.baseLv),reward=riftRewards14(r,z,loot,firstClear);riftRouteReward34(b,z,reward);riftDiscoveryReward45(b,z,reward);riftShareGuestLoot34(team,z,reward);
 let watch=[['herb','灵草'],['ore','玄铁'],['core','妖核'],['jade','灵髓'],['quench','淬砂'],['scroll','典籍'],['insight','参悟']],old=watch.map(([k])=>G[k]||0),oldShard=G.over.shard||0;
 team.forEach((h,j)=>{if(h.i!=null&&hp[j]>1){gain(h,loot.xp);civil12(h,6);civil12(h,7)}});
 for(let [i,[k,name]] of watch.entries()){let diff=(G[k]||0)-old[i];if(diff>0)reward.push({name:'本命共鸣 · '+name,qty:diff,kind:'mat',q:3,text:'本命共鸣 '+name+' ×'+diff});else if(diff<0)reward.push({name:'本命转化/修炼 · '+name+' −'+(-diff),qty:0,kind:'mat',q:0,text:name+' −'+(-diff)})}
 let shardDiff=(G.over.shard||0)-oldShard;if(shardDiff>0)reward.push({name:'本命共鸣 · 仙晶',qty:shardDiff,kind:'key',q:3,text:'仙晶 ×'+shardDiff});
 let msg='击败 '+riftDiscoveryEnemy45(z,b.discovery45)+' · '+round+' 回合 · 修为 +'+loot.xp+'/未重伤修士 · '+reward.map(v=>v.text).join(' · ');
 r.log.push(msg);r.log=r.log.slice(-12);log('星坠峡 · '+msg);riftResult14={won:true,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};r.lastLoot14={zone:r.zone,discovery45:b.discovery45,year:G.year,round,ids:b.ids.slice(),wounded:hp.filter(v=>v<=1).length,reward};r.lootPending14=true;save(true);renderRiftMap14();showRiftLoot14(r.lastLoot14);note('胜利！材料与掉落已入库');
}
function riftRewards14(r,z,loot,firstClear){
 let reward=[],p=riftRealmIndex14(z.baseLv);
 const add=(name,qty,kind='mat',q=0,extra={})=>reward.push({name,qty,kind,q,text:name+(qty>0?' ×'+qty:''),...extra});
 function material(key,name,qty){G[key]=(G[key]||0)+qty;add(name,qty)}
 function gear(q){let e=createItem(null,q);storeGear(e);add(e.name,1,'gear',q,{k:e.k,id:e.id,text:quality[q]+' · '+e.name});if(q>=4)wonder(null,e.name,q,e.k,'秘境宝物','星坠峡 · '+z.name+' 首领掉落',e)}
 function bug(){G.bugs17??={};let pool=Array.from({length:10},(_,i)=>p*10+i).filter(i=>(G.bugs17[i]||0)<5);
  if(pool.length){let k=pool[roll(pool.length)],n=G.bugs17[k]=Math.min(5,(G.bugs17[k]||0)+1);seed40(k+30);add(insects17[k],1,'bug',3,{text:'异虫 · '+insects17[k]+' '+n+'星',stars:n});log('秘境捕获异虫 · '+insects17[k]+' '+n+'星')}
  else material('jade','满星异虫转灵髓',2+z.baseLv)}
 for(let [key,name] of [['herb','灵草'],['ore','玄铁'],['core','妖核'],['jade','灵髓'],['quench','淬砂'],['scroll','典籍'],['insight','参悟']]){
   if(key==='insight')G.insight=(G.insight||0)+loot.insight;else G[key]=(G[key]||0)+loot[key];add(name,loot[key]);
 }
 let idx=z.drop,got=firstClear;if(firstClear){r.pity[r.zone]=0;}else{r.pity[r.zone]=(r.pity[r.zone]||0)+1;got=Math.random()*100<z.rate||r.pity[r.zone]>=Math.min(3,z.pity);if(got)r.pity[r.zone]=0;}
 let keyQty=loot.keyQty*(got?2:1);G.pieces[idx]=(G.pieces[idx]||0)+keyQty;add(pieces14[idx],keyQty,'key',3,{text:pieces14[idx]+' ×'+keyQty+(got?' · 额外共鸣':'')});
 if(loot.void&&Math.random()*100<loot.void)material('voidCrystal14','太虚晶',1);
 let rollGear=Math.random()*100,q=rollGear<loot.gear6?6:rollGear<loot.gear6+loot.gear5?5:rollGear<loot.gear6+loot.gear5+loot.gear4?4:3;gear(q);
 function named(t,prob){if(Math.random()*100>=prob)return;let before=G.hoard.slice();if(drop11(t,p)){let id=G.hoard.findIndex((n,i)=>n>(before[i]||0));if(id>=0)add(catalog[id].name,1,'relic',t===2?6:t===1?4:3,{id,k:catalog[id].k,text:relicTitles[t]+' · '+catalog[id].name})}}
 named(2,loot.supreme);named(1,loot.unique);riftBook14(r,z,add,firstClear);
 r.bugPity14[r.zone]++;if(Math.random()*100<loot.bugs||r.bugPity14[r.zone]>=3){r.bugPity14[r.zone]=0;bug()}
 if(Math.random()*100<(loot.event||0)){
  let event=roll(15),lv=z.baseLv,events=['古修遗府','灵髓泉眼','失传法诀','虫卵秘藏','虚空共鸣','尘封宝匣','丹炉余香','碎阵石碑','古匠遗藏','灵兽巢窟','星砂瀑布','幽冥矿室','散修遗卷','五行祭坛','界门余辉'];
  let eventName=events[event];add(eventName,0,'event',event===0||event===4||event===5||event===14?4:3,{text:'奇遇 · '+eventName});r.eventHistory22??=[];r.eventHistory22.unshift({year:G.year,zone:r.zone,event});r.eventHistory22.length=Math.min(20,r.eventHistory22.length);
  switch(event){
   case 0:gear(roll(100)<loot.gear5?5:4);break;
   case 1:material('jade','灵髓',6+lv);material('herb','灵草',24+6*lv);break;
   case 2:{let rank=lv*3+2,id=pick14(0,rank,lv*3);if(receive14(id,{source:'秘境奇遇',rank,zone:z.name}))add(books[id],1,'book',3);else material('scroll','典籍',24+8*lv);break}
   case 3:bug();break;
   case 4:G.pieces[idx]+=loot.keyQty;add(pieces14[idx],loot.keyQty,'key',3);material('insight','参悟',15+5*lv);break;
   case 5:named(0,100);material('quench','淬砂',6+2*lv);break;
   case 6:{let j=[0,1,4,5,6,7].filter(j=>pillRecipes21[j].lv<=lv);let k=j[roll(j.length)],num=2+Math.floor(lv/3);addPill22(k,num,3);add('上品'+pills[k],num,'mat',3);break}
   case 7:material('scroll','阵法典籍',18+6*lv);material('insight','阵法参悟',10+lv*3);break;
   case 8:material('blank18','妖器胚',2+Math.floor(lv/3));material('ore','玄铁',10+4*lv);break;
   case 9:{let k=p*10+roll(10);G.tracks[k]=(G.tracks[k]||0)+2;add(familiars[k]+'足迹',2,'mat',3);addPill22(3,2);add(pills[3],2,'mat');break}
   case 10:material('quench','淬砂',20+lv*5);material('jade','灵髓',2+lv);break;
   case 11:material('ore','玄铁',24+lv*7);material('core','妖核',12+lv*3);break;
   case 12:pages14()[lv]+=2;add(realm[lv]+'功法残页',2,'book',3);break;
   case 13:{let k=roll(4);G.runes[k]=(G.runes[k]||0)+2;add('战斗符箓',2,'mat',3);material('insight','参悟',10+lv*3);break}
   case 14:if(lv>=3)material('voidCrystal14','太虚晶',1);else{G.pieces[idx]+=loot.keyQty;add(pieces14[idx],loot.keyQty,'key',3)}break;
  }
 }
 return reward
}
function riftEscape14(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function showRiftLoot14(data){
 if(!data)return;let z=riftZones14[data.zone],items=data.reward||[],rare=items.filter(v=>v.kind==='gear'||v.kind==='relic').sort((a,b)=>b.q-a.q),best=rare[0],q=best?.q||3,col=qcolor[q]||'#d394ff',page=$('riftLootPage14'),body=$('riftLootBody14');
 page.hidden=false;page.style.setProperty('--loot-color',col);page.classList.toggle('rare',q>=4);body.innerHTML='<div class="lootCrown"><div class="lootBurst">'+Array.from({length:18},(_,i)=>'<i style="--n:'+i+'"></i>').join('')+'</div><small>第 '+data.year+' 年 · '+riftEscape14(z.name)+'</small><h1>秘境大捷</h1><b>'+riftEscape14(riftDiscoveryEnemy45(z,data.discovery45))+' 已伏诛</b><p>'+data.round+' 回合 · '+data.ids.length+' 名出战 · '+data.wounded+' 名（含援手）需闭关疗伤</p>'+(best?'<div class="lootHero" style="--item-color:'+col+'">'+(best.kind==='gear'?gearPic(best.k,best.q):icon11(best.k,best.q))+'<strong>'+riftEscape14(best.text)+'</strong></div>':'')+'</div><h3>战利品已入库 · 无需再次领取</h3><div class="lootGrid">'+items.map(v=>{let c=qcolor[v.q]||'#badac5',label=v.kind==='gear'?quality[v.q]:v.kind==='relic'?(v.q===6?'玄天至宝':v.q===4?'通天灵宝':'古宝'):v.kind==='event'?'奇遇':v.kind==='bug'?'异虫':v.kind==='book'?'功法':v.kind==='key'?'空间珍材':'材料',im=v.kind==='gear'?gearPic(v.k,v.q):v.kind==='relic'?icon11(v.k,v.q):'<span class="lootRune">'+({event:'缘',bug:'虫',book:'卷',key:'界',mat:'藏'}[v.kind]||'宝')+'</span>';return '<article class="lootItem '+((v.kind==='gear'||v.kind==='relic')&&v.q>=4?'lootRare':'')+'" style="--item-color:'+c+'">'+im+'<small>'+label+'</small><b>'+riftEscape14(v.name)+'</b><strong>'+(v.qty>0?'×'+v.qty:'')+(v.stars?' · '+v.stars+'星':'')+'</strong>'+riftLootRating33(v,data.ids)+'</article>'}).join('')+'</div>';
}
function closeRiftLoot14(){let r=riftState14();r.lootPending14=false;$('riftLootPage14').hidden=true;save(true);renderRiftMap14()}
function exitRiftLoot14(){closeRiftLoot14();resumeRift14()}
// ==== P0/P1: 高阶灵石突破、灵脉驻守、长周期傀儡制造、统一材料获取图鉴 ====
function subCost14(h){
  let lv=h?.lv||0,sub=h?.sub||0;
  if(lv<=0)return {grade:0,qty:20+sub*20};       // 炼气小境界：初品灵石 20 / 40
  if(lv===1)return {grade:0,qty:60+sub*40};      // 筑基小境界：初品灵石 60 / 100
  if(lv===2)return {grade:1,qty:12+sub*10};      // 金丹小境界：中品灵石 12 / 22
  if(lv===3)return {grade:2,qty:6+sub*6};        // 元婴小境界：高品灵石 6 / 12
  return {grade:3,qty:3+(lv-4)*2+sub*3};         // 化神及以上：极品灵石
}
function subCostText14(h){let r=subCost14(h);return stoneNames14[r.grade]+' ×'+r.qty+'（折合 '+r.qty*stoneValues14[r.grade]+' 灵石）'}
function canSubStone14(req){syncStoneWallet14();return !!req&&Number.isInteger(req.grade)&&req.grade>=0&&req.grade<4&&Number.isSafeInteger(req.qty)&&req.qty>=0&&(G.stoneWallet14?.[req.grade]||0)>=req.qty}
function takeSubStone14(req){if(!canSubStone14(req))return false;G.stoneWallet14[req.grade]-=req.qty;G.cash=G.stoneWallet14.reduce((n,q,i)=>n+Math.max(0,q||0)*stoneValues14[i],0);syncStoneWallet14();return true}

// 非战斗弟子驻守灵脉（加速冷却、提升成功率与产量，仍保持灵脉采集为唯一灵石来源）
function veinGuardBusy14(h){return !!h&&(G.veinGuards14||[]).includes(h.i)}
function canGuard14(h){return !!h&&!realmWorkBusy34(h)&&!h.bindPending13&&!h.pillJob22&&h.mode!=='炼丹备药'&&h.mode!=='做工'&&G.pendingRift17?.i!==h.i&&!G.riftMap14?.battle?.ids?.includes(h.i)&&!h.fallen&&!h.deep19&&!injured(h)&&!h.rolling&&h.line==null&&h.hp>0&&h.mode!=='返村'&&!puppetBusy14(h)}
function canAutoGuard46(h){return canGuard14(h)&&!(h.veinAutoSkip46>G.time)}
function placeGuard14(h){G.queue=G.queue.filter(i=>i!==h.i);G.focus=G.focus.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.mode='灵脉驻守';}
function guardAutoQuota14(){return Math.max(0,Math.min(G.veinGuardTarget14||0,Math.max(0,G.people.filter(h=>!h.fallen).length-3)))}
function reconcileGuards14(){
 G.veinGuards14??=[];
 G.veinGuardTarget14??=Math.min(4,G.veinGuards14.length||(G.veinAuto14===false?0:1));
 let target=guardAutoQuota14(),before=G.veinGuards14.slice();G.veinGuardManual14??=before.slice();
 G.veinGuards14=[...new Set(before)].filter(i=>canGuard14(G.people[i])).slice(0,4);G.veinGuardManual14=G.veinGuardManual14.filter(i=>G.veinGuards14.includes(i));
 for(let i of before)if(!G.veinGuards14.includes(i)){let h=G.people[i];if(h&&!h.fallen&&h.mode==='灵脉驻守')lifeStart(h)}
 if(G.veinAuto14!==false&&G.veinGuards14.length>target){let excess=G.veinGuards14.filter(i=>!G.veinGuardManual14.includes(i)).sort((a,b)=>G.people[b].bio.grade-G.people[a].bio.grade);for(let i of excess){if(G.veinGuards14.length<=target)break;G.veinGuards14=G.veinGuards14.filter(id=>id!==i);lifeStart(G.people[i]);log('灵脉 · 人手紧缺，'+names(i)+' 自动返峰')}}
 if(G.veinAuto14!==false&&G.veinGuards14.length<target){
   let pool=G.people.filter(h=>canAutoGuard46(h)&&!veinGuardBusy14(h)&&!G.focus.includes(h.i)).sort((a,b)=>a.bio.grade-b.bio.grade||(a.bio.bone+a.bio.mind)-(b.bio.bone+b.bio.mind)||a.lv-b.lv||remaining(b)-remaining(a));
   for(let h of pool){if(G.veinGuards14.length>=target)break;G.veinGuards14.push(h.i);placeGuard14(h);log('灵脉 · '+names(h.i)+' 自动补任驻守')}
 }
 // 临时顶岗的天骄在低资质空闲弟子归队后自动换岗；玩家手动指定者不动。
 if(G.veinAuto14!==false){let auto=G.veinGuards14.filter(i=>!G.veinGuardManual14.includes(i)).sort((a,b)=>G.people[b].bio.grade-G.people[a].bio.grade);
   for(let id of auto){let old=G.people[id],candidate=G.people.filter(h=>canAutoGuard46(h)&&!veinGuardBusy14(h)&&!G.focus.includes(h.i)&&h.bio.grade<old.bio.grade).sort((a,b)=>a.bio.grade-b.bio.grade||remaining(b)-remaining(a))[0];
     if(candidate){G.veinGuards14=G.veinGuards14.map(i=>i===id?candidate.i:i);lifeStart(old);placeGuard14(candidate);log('灵脉 · '+names(candidate.i)+' 接替 '+names(id)+' 自动驻守')}
   }
 }
 for(let i of G.veinGuards14){let h=G.people[i];if(h.mode!=='灵脉驻守')placeGuard14(h)}
 if(before.join(',')!==G.veinGuards14.join(','))save();
}
function veinGuardMenu14(){
 reconcileGuards14();
 let living=G.people.filter(canGuard14),rows=living.map(h=>{let on=veinGuardBusy14(h);return card('<div class=row><b>'+names(h.i)+' · '+stage(h)+' · '+h.mode+'</b>'+btn(on?'撤离':'驻守','toggleVeinGuard14('+h.i+')',on)+(on&&normal(h)?btn('直接飞升','cross('+h.i+',false)',true):'')+'</div>')}).join('');
 panel('灵脉驻守 · 最多 4 人',card('<b>实际驻守 '+G.veinGuards14.length+' / 目标 '+G.veinGuardTarget14+' 人</b>'+para('新宗门默认1人驻守；自动采集开启时伤亡、闭关或失散会优先派低资质空闲弟子补位。驻守不出征、不同时生产，仍可获得年度修为。')+para('每人成功率 +2% · 冷却 -5% · 产量 +6%。自动补位严格保留3人历练；人数不足4且缺突破灵石时，空闲者短时轮采，不占永久驻守岗位。手动指定不强制撤离。'))+rows+group(btn('返回灵脉','veinMenu14()',true)));
}
function toggleVeinGuard14(i){
 reconcileGuards14();let h=G.people[i],at=G.veinGuards14.indexOf(i);
 if(at>=0){G.veinGuards14.splice(at,1);G.veinGuardManual14=G.veinGuardManual14.filter(x=>x!==i);G.veinGuardTarget14=Math.max(0,G.veinGuardTarget14-1);lifeStart(h)}
 else{if(G.veinGuards14.length>=4)return note('最多驻守 4 名弟子');if(!canGuard14(h))return note('该弟子正忙，不能驻守');G.veinGuards14.push(i);G.veinGuardManual14.push(i);G.veinGuardTarget14=Math.min(4,Math.max(G.veinGuardTarget14,G.veinGuards14.length));placeGuard14(h)}
 save(true);veinGuardMenu14();
}

// 长周期傀儡制造系统（无傀儡术时耗费多年与寿元；造出的傀儡可驻守灵脉或护山）
function puppetBusy14(h){return !!h&&G.puppetJob14?.hero===h.i}
const puppetTiers14=[
  {name:'筑基机关偶',lv:1,minLv:1,ore:12,core:4,years:18,spanCost:20,power:120},
  {name:'金丹守山傀',lv:2,minLv:2,ore:28,core:10,years:45,spanCost:55,power:360},
  {name:'元婴初期灵傀',lv:3,minLv:2,ore:60,core:24,years:120,spanCost:180,power:980,hard:3},
  {name:'炼气木灵偶',lv:0,minLv:0,ore:6,core:2,years:8,spanCost:5,power:45},
  {name:'化神玄铁傀',lv:4,minLv:4,ore:100,core:40,jade:8,quench:12,years:160,spanCost:220,power:1800},
  {name:'炼虚星纹傀',lv:5,minLv:5,ore:160,core:60,jade:12,quench:20,years:220,spanCost:320,power:3200},
  {name:'合体镇岳傀',lv:6,minLv:6,ore:240,core:90,jade:20,quench:30,years:340,spanCost:480,power:5500},
  {name:'大乘玄甲傀',lv:7,minLv:7,ore:360,core:135,jade:30,quench:45,years:480,spanCost:680,power:8500},
  {name:'渡劫御雷傀',lv:8,minLv:8,ore:520,core:195,jade:45,quench:65,years:650,spanCost:900,power:13500},
  {name:'真仙玉骨傀',lv:9,minLv:9,ore:760,core:280,jade:65,quench:90,years:850,spanCost:1250,power:21000},
  {name:'金仙天工傀',lv:10,minLv:10,ore:1100,core:400,jade:90,quench:135,years:1100,spanCost:1700,power:32000},
  {name:'道祖万法傀',lv:11,minLv:11,ore:1600,core:600,jade:140,quench:200,years:1600,spanCost:2400,power:50000}
];
function ensurePuppets14(){G.puppets14??=[];G.puppetSerial14=Math.max(G.puppetSerial14||0,...G.puppets14.map(p=>p.uid14||0));for(let p of G.puppets14){p.uid14??=++G.puppetSerial14;p.dur14??=100;p.dur14=Math.max(0,Math.min(100,p.dur14))}return G.puppets14}
function puppetRealm14(p){return puppetTiers14[p.tier]?.lv??Math.max(0,Math.min(11,p.tier+1))}
function puppetCraftPlan14(h,t){let skill=(h.life?.xp?.[21]||0)>0;return {h,skill,total:skill?Math.ceil(t.years/2):t.years*(t.hard||1),extra:skill?Math.ceil(t.spanCost/2):t.spanCost}}
function puppetReq14(t){return {ore:t.ore,core:t.core,jade:t.jade||0,quench:t.quench||0}}
function puppetHasMats14(req){return Object.entries(req).every(([k,v])=>(G[k]||0)>=v)}
function puppetMats14(req){return Object.entries(req).filter(([k,v])=>v>0).map(([k,v])=>({ore:'玄铁',core:'妖核',jade:'灵髓',quench:'淬砂'}[k])+' '+v).join(' · ')}
function puppetRepairReq14(p){let t=puppetTiers14[p.tier],v=(100-p.dur14)/100;return {ore:Math.ceil(t.ore*v*.5),core:Math.ceil(t.core*v*.5),jade:Math.ceil((t.jade||0)*v*.25),quench:Math.ceil((t.quench||0)*v*.25)}}
function puppetMenu14(){
 let arr=ensurePuppets14();G.puppetJob14??=null;let j=G.puppetJob14;
 let jobCard=j?card('<b>正在铸造：'+puppetTiers14[j.tier].name+'</b>'+para('主持弟子：'+names(j.hero)+' · '+j.done+' / '+j.total+' 年 · 额外寿元已付 '+(j.extraPaid||0)+' / '+j.extra)+para(j.hasSkill?'傀儡师熟练度生效，工期及额外寿元减半':'未掌握傀儡术，按基础工期；元婴初期灵傀为三倍工期')+para('每游戏年推进一年，暂停其他活动。')+group(btn('返回宗门继续铸造','closePanel();home()',true)+btn('中止退料一半','cancelPuppet14()'))):card('<b>机关阁 · 十二境傀儡</b>'+para('傀儡师完成过生产方视为掌握傀儡术，工期与额外寿元减半。带入秘境最多2具同境或更高傀儡；护山待命者可出战，采矿者需先撤回。耐久损坏可修理。'));
 let list=arr.map((p,idx)=>card('<div class=row><b>'+p.name+' · '+realm[puppetRealm14(p)]+'</b><small>耐久 '+Math.round(p.dur14)+'% · '+(p.job==='vein'?'驻守灵脉':'护山待命')+'</small></div>'+track(p.dur14,100)+group(btn(p.job==='vein'?'改回护山':'派去灵脉','togglePuppetJob14('+idx+')',p.job==='vein')+(p.dur14<100?btn('修理 · '+puppetMats14(puppetRepairReq14(p)),'repairPuppet14('+idx+')',true):'')))).join('')||para('暂未铸成傀儡。');
 let blueprints=puppetTiers14.map((t,i)=>({t,i})).sort((a,b)=>a.t.lv-b.t.lv).map(({t,i})=>{let need=puppetReq14(t),plan=G.people.filter(h=>free19(h)&&h.mode!=='做工'&&h.lv>=t.minLv).map(h=>puppetCraftPlan14(h,t)).filter(v=>remaining(v.h)>v.total+v.extra).sort((a,b)=>Number(b.skill)-Number(a.skill)||b.h.lv-a.h.lv||remaining(b.h)-remaining(a.h))[0];return card('<div class=row><b>'+t.name+'</b><small>'+realm[t.lv]+' · 机关战力 '+t.power+'</small></div>'+para('主持最低 '+realm[t.minLv]+' · '+puppetMats14(need))+para('无术 '+(t.years*(t.hard||1))+' 年 + 额外寿元 '+t.spanCost+'；有术 '+Math.ceil(t.years/2)+' 年 + '+Math.ceil(t.spanCost/2)+' 寿元。')+para(plan?'推荐 '+names(plan.h.i)+' · '+plan.total+' 年，额外 '+plan.extra+' 寿元':'暂无境界及余寿符合主持者')+(j?'':btn('开始铸造','startPuppet14('+i+')',!!plan&&puppetHasMats14(need))))}).join('');
 panel('机关阁 · 傀儡铸造',jobCard+'<h3>已成傀儡（'+arr.length+'）</h3>'+list+'<h3>十二境铸造图谱</h3>'+blueprints+group(btn('返回宗门','sect()')+btn('材料图鉴','sourceBook14()')));
}
function startPuppet14(tier){
 if(G.puppetJob14)return note('已有铸造任务进行中');ensurePuppets14();let t=puppetTiers14[tier];if(!t)return;
 let req=puppetReq14(t);if(!puppetHasMats14(req))return note('铸造材料不足');
 let eligible=G.people.filter(h=>free19(h)&&h.mode!=='做工'&&h.lv>=t.minLv).map(h=>puppetCraftPlan14(h,t)).filter(m=>remaining(m.h)>m.total+m.extra).sort((a,b)=>Number(b.skill)-Number(a.skill)||b.h.lv-a.h.lv||remaining(b.h)-remaining(a.h));
 if(!eligible.length)return note('暂无符合境界、空闲及剩余寿元要求的主持弟子');
 let {h:maker,skill:hasSkill,total,extra}=eligible[0];for(let [k,v] of Object.entries(req))if(v)G[k]-=v;
 G.puppetJob14={tier,hero:maker.i,done:0,total,extra,extraPaid:0,lastYear:G.year,hasSkill,paid:req};
 G.queue=G.queue.filter(i=>i!==maker.i);G.focus=G.focus.filter(i=>i!==maker.i);maker.path=[];maker.pending=null;maker.delay=maker.anim=0;maker.mode='铸造傀儡';
 log('机关阁 · '+names(maker.i)+' 开始铸造「'+t.name+'」');save(true);puppetMenu14();
}
function advancePuppet14(){
 let j=G.puppetJob14;if(!j)return;let h=G.people[j.hero];if(!h||h.fallen){G.puppetJob14=null;save(true);return}
 j.lastYear??=G.year-1;if(j.lastYear>=G.year)return;j.lastYear=G.year;
 let t=puppetTiers14[j.tier];j.extra??=j.hasSkill?Math.ceil(t.spanCost/2):t.spanCost;j.extraPaid??=Math.floor(j.extra*j.done/j.total);
 let next=Math.min(j.total,j.done+1),due=Math.floor(j.extra*next/j.total)-j.extraPaid;
 if(remaining(h)<=due){log('机关阁 · 主持弟子余寿不足，铸造中止');cancelPuppet14(false);return}
 h.bio.age+=due;j.extraPaid+=due;j.done=next;
 if(j.done>=j.total){G.puppets14??=[];G.puppetSerial14=(G.puppetSerial14||0)+1;G.puppets14.push({name:t.name,tier:j.tier,power:t.power,job:'guard',uid14:G.puppetSerial14,dur14:100});G.puppetJob14=null;lifeStart(h);log('机关阁 · 铸成「'+t.name+'」！');note('铸成 '+t.name)}
 save();
}
function cancelPuppet14(show=true){
 let j=G.puppetJob14;if(!j)return;let t=puppetTiers14[j.tier],req=j.paid||puppetReq14(t);for(let [k,v] of Object.entries(req))if(v)G[k]=(G[k]||0)+Math.floor(v/2);
 G.puppetJob14=null;let h=G.people[j.hero];if(h&&!h.fallen)lifeStart(h);save(true);if(show){puppetMenu14();note('已中止并退回一半已付材料')}
}
function togglePuppetJob14(idx){let p=ensurePuppets14()[idx];if(!p||!p.dur14)return note('傀儡损坏，请先修理');if(p.job!=='vein'&&G.puppets14.filter(p=>p.job==='vein').length>=4)return note('最多四具机关驻守灵脉');p.job=p.job==='vein'?'guard':'vein';save(true);puppetMenu14()}
function repairPuppet14(idx){let p=ensurePuppets14()[idx];if(!p||p.dur14>=100)return;let req=puppetRepairReq14(p);if(!puppetHasMats14(req))return note('修理材料不足');for(let [k,v] of Object.entries(req))if(v)G[k]-=v;p.dur14=100;save(true);puppetMenu14();note('傀儡耐久恢复')}

// 三峰晋升分境界稀有材料门槛（全部对应 materialCatalog14 可达来源）
const peakMatTable14=[
  {herb:10,ore:6},   // 1→2 阶
  {ore:12,core:4},   // 2→3 阶
  {core:8,jade:3},   // 3→4 阶
  {jade:6,quench:4}  // 4→5 阶
];
const matLabels14={herb:'灵草',ore:'玄铁',core:'妖核',jade:'灵髓',quench:'淬砂'};
function peakMatReq14(l){return peakMatTable14[Math.max(0,Math.min(3,(l||1)-1))]}
function peakMatText14(l){return Object.entries(peakMatReq14(l)).map(([k,v])=>matLabels14[k]+' '+v).join(' + ')}
function hasPeakMats14(req){return Object.entries(req).every(([k,v])=>(G[k]||0)>=v)}
function takePeakMats14(req){Object.entries(req).forEach(([k,v])=>G[k]=Math.max(0,(G[k]||0)-v))}

// 统一材料与核心道具获取图鉴（确保无“无来源死材料”）
const materialCatalog14=[
  {name:'初品灵石',src:'灵脉采集（浅层，开局即开）',use:'炼气/筑基小境界突破、日常购买与建筑升级',rate:'基础 92% · 50～80 枚',go:'veinMenu14()'},
  {name:'中品灵石',src:'灵脉采集（中层，宗门 1 阶开放）',use:'金丹小境界突破（12/22 枚），1 中品 = 10 初品',rate:'基础 66% · 8～12 枚',go:'veinMenu14()'},
  {name:'高品灵石',src:'灵脉采集（深层，元婴或宗门 3 阶+贯通灵脉）',use:'元婴小境界突破（6/12 枚），1 高品 = 10 中品',rate:'基础 38% · 2～4 枚',go:'veinMenu14()'},
  {name:'极品灵石',src:'灵脉采集（元婴圆满试采核心裂隙；化神或宗门五阶+贯通灵脉正式开采）',use:'化神及以上突破，1 极品 = 10 高品',rate:'试采基础12% · 1枚 · 8次保底；正式18% · 1～2枚',go:'veinMenu14()'},
  {name:'太初露',src:'宗门商店专售（1 枚极品灵石/瓶，禁止抵价）',use:'人界未贯通前赐予元婴修士冲击化神',rate:'商店直购（秘境不掉落）',go:'sectShop14()'},
  {name:'裂界石',src:'星坠峡 · 镇境兽巢 / 旧秘境通层 / 化神后宗门商店',use:'合成定界盘（需 4 枚）',rate:'各阶首领（每胜必得，首通或概率/3胜保底额外一份；百年限次，库存不限）',go:'node14()'},
  {name:'空痕砂',src:'星坠峡 · 灵泉窟 / 山野奇遇 / 化神后宗门商店',use:'合成定界盘（需 3 枚）',rate:'各阶首领（每胜必得，首通或概率/3胜保底额外一份；百年限次，库存不限）',go:'node14()'},
  {name:'妖王髓',src:'星坠峡 · 幻影廊 / 讨伐高阶妖王 / 化神后宗门商店',use:'合成定界盘（需 5 枚）',rate:'各阶首领（每胜必得，首通或概率/3胜保底额外一份；百年限次，库存不限）',go:'node14()'},
  {name:'灵草',src:'药圃/百业灵植/奇遇/三峰产出 / 宗门商店',use:'炼丹、回春整队、建筑升级',rate:'稳定产出（多途径）',go:'industry()'},
  {name:'玄铁',src:'百业灵矿/讨妖/奇遇/拍卖/宗门商店',use:'炼器、铸造机关傀儡',rate:'稳定产出（多途径）',go:'industry()'},
  {name:'妖核',src:'讨妖/百业猎营/奇遇/宗门商店',use:'炼器、铸造高阶傀儡',rate:'稳定产出（多途径）',go:'industry()'},
  {name:'灵髓 / 淬砂',src:'界域珍材巡山/拍卖/领地产出 / 宗门商店',use:'法宝温养、高阶淬炼与延寿',rate:'每 25 秒按占领地结算',go:'resources()'},
  {name:'典籍',src:'剑峰产出/奇遇/宗门任务/宗门商店',use:'研习秘典、三峰晋升、偷渡消耗',rate:'每 12 秒按峰阶产出',go:'summits17(0)'},
  {name:'仙晶',src:'行会订单/云游仙商 / 宗门商店',use:'夺舍重修（耗 3 仙晶）',rate:'订单/奇遇稳定获取',go:'orderBoard()'},
  {name:'太虚晶',src:'星坠峡 · 镇境兽巢 / 化神妖王战 / 化神后宗门商店',use:'长周期珍材（可佐证大修士破境积累）',rate:'元婴及以上首领 2% 起（无保底）',go:'node14()'}
];
let srcBookCat14='all',srcBookQuery14='';
function allMaterials14(){
  let list=materialCatalog14.map(m=>({...m,cat:(m.name.includes('灵石')||m.name==='太初露'||m.name==='仙晶')?'stone':(['裂界石','空痕砂','妖王髓','太虚晶'].includes(m.name)?'rift':'base'),qty:
    m.name==='初品灵石'?(G.stoneWallet14?.[0]||0):m.name==='中品灵石'?(G.stoneWallet14?.[1]||0):m.name==='高品灵石'?(G.stoneWallet14?.[2]||0):m.name==='极品灵石'?(G.stoneWallet14?.[3]||0):
    m.name==='太初露'?(G.seeds||0):m.name==='裂界石'?(G.pieces?.[0]||0):m.name==='空痕砂'?(G.pieces?.[1]||0):m.name==='妖王髓'?(G.pieces?.[2]||0):m.name==='太虚晶'?(G.voidCrystal14||0):
    m.name==='灵草'?(G.herb||0):m.name==='玄铁'?(G.ore||0):m.name==='妖核'?(G.core||0):m.name==='灵髓 / 淬砂'?((G.jade||0)+' / '+(G.quench||0)):m.name==='典籍'?(G.scroll||0):m.name==='仙晶'?(G.over?.shard||0):0
  }));
  // 丹药（动态读取 pills）
  if(typeof pills!=='undefined')pills.forEach((n,i)=>list.push({name:n,cat:'craft',qty:G.pills?.[i]||0,src:'丹房炼制 / 百业丹炉',use:pillDesc21(i),rate:'炼丹即时入库',go:'work(1)'}));
  // 符箓（动态读取 G.runes）
  ['天火符','镇灵符','护身符'].forEach((n,i)=>list.push({name:n,cat:'craft',qty:G.runes?.[i]||0,src:'百业符坊 / 落雷奇遇',use:'出战辅助、破防与护身',rate:'符坊稳定产出',go:'industry()'}));
  // 钓鱼台 6 种灵鱼（动态读取 fishNames19）
  if(typeof fishNames19!=='undefined')fishNames19.forEach((n,i)=>list.push({name:n,cat:'fish',qty:G.fishing19?.records?.[i]||0,src:'听涛钓鱼台（'+(i>=2?'稀有':'普通')+'）',use:'计入百业渔获库存，用于炼材与订单',rate:'钓鱼台阶数越高稀有率越高',go:'fishingMenu()'}));
  // 百业 22 种产出（动态读取 trades / shops）
  if(typeof trades!=='undefined'&&typeof shops!=='undefined')trades.forEach((tr,i)=>list.push({name:tr+'产物（'+shops[i]+'）',cat:'trade',qty:G.stock?.[i]||0,src:'百业工坊 · '+shops[i]+'（安排 '+tr+'）',use:'行会订单、炼材与宗门流转',rate:'弟子在岗持续产出',go:'showTrade('+i+')'}));
  // 当前界域珍材（动态读取 charts[plane()][4]）
  if(typeof charts!=='undefined'&&charts[plane()]?.[4])charts[plane()][4].forEach((n,i)=>list.push({name:n+'（'+planes[plane()]+'）',cat:'realm',qty:G.goods?.[i]||0,src:'界域巡山 / 讨妖 / 领地收获',use:'珍材炼化、温养法宝与延寿',rate:'每 25 秒按占领地结算',go:'resources()'}));
  return list;
}
function filterSourceBook14(cat,q){if(cat!=null)srcBookCat14=cat;if(q!=null)srcBookQuery14=q;sourceBook14()}
function sourceBook14(){
  let all=allMaterials14(),q=(srcBookQuery14||'').trim().toLowerCase();
  let items=all.filter(m=>(srcBookCat14==='all'||m.cat===srcBookCat14)&&(!q||((m.name+' '+m.src+' '+m.use).toLowerCase().includes(q))));
  let tabs=[['all','全部'],['stone','灵石/突破'],['rift','空间节点'],['base','基础'],['craft','丹符'],['trade','百业22'],['fish','灵鱼'],['realm','界域珍材']];
  let bar='<input id="srcQ14" type="search" value="'+(srcBookQuery14||'').replace(/"/g,'&quot;')+'" placeholder="搜索材料名 / 来源 / 用途…" oninput="srcBookQuery14=this.value;clearTimeout(window._sbT14);window._sbT14=setTimeout(()=>sourceBook14(),180)" style="width:100%;padding:9px 11px;margin:6px 0;border-radius:8px;border:1px solid #759a87;background:#0e2a26;color:#fff4d2;font-size:14px">';
  let tabRow=group(tabs.map(([k,v])=>btn(v,"filterSourceBook14('"+k+"')",srcBookCat14===k)).join(''));
  let body=items.map(m=>card('<div class=row><b>'+m.name+'</b><small>持有 '+m.qty+'</small>'+btn('前往','closePanel();'+m.go,true)+'</div>'+para('来源：'+m.src)+para('用途：'+m.use)+para('效率：'+m.rate))).join('')||para('未找到匹配材料，请换个关键词或切换分类。');
  panel('全量材料查询 · '+items.length+' / '+all.length+' 项',bar+tabRow+body+group(btn('返回宗门','hub()')+btn('灵脉采集','veinMenu14()')));
}

// ==== 像素渲染坐标整数对齐与华丽山门绘制 ====
(function(){
  const _origDrawImage=CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage=function(...args){
    if(this.imageSmoothingEnabled===false){
      if(args.length===3){args[1]=Math.round(args[1]);args[2]=Math.round(args[2])}
      else if(args.length===5){args[1]=Math.round(args[1]);args[2]=Math.round(args[2]);args[3]=Math.round(args[3]);args[4]=Math.round(args[4])}
      else if(args.length===9){args[5]=Math.round(args[5]);args[6]=Math.round(args[6]);args[7]=Math.round(args[7]);args[8]=Math.round(args[8])}
    }
    return _origDrawImage.apply(this,args);
  };
})();
function drawSectGate14(g){
  const cx=180,y=340,t=Date.now()/700,sway=Math.sin(t)*1.8;
  g.save();
  // 青石阶梯（自然衔接山门内外，遮蔽中线）
  for(let i=0;i<4;i++){
    g.fillStyle=i%2?'#6b7e74':'#576a62';
    g.fillRect(cx-52-i*6,y-4+i*7,104+i*12,7);
    g.fillStyle='#c9b07866';
    g.fillRect(cx-52-i*6,y-4+i*7,104+i*12,1.5);
  }
  // 地面光晕投影
  g.fillStyle='#081c1766';
  g.beginPath();g.ellipse(cx,y+6,76,12,0,0,Math.PI*2);g.fill();
  // 左右朱红巨柱与鎏金柱础
  for(const sx of [-42,42]){
    g.fillStyle='#d8bd7c';g.fillRect(cx+sx-8,y-4,16,9);
    g.fillStyle='#8c2920';g.fillRect(cx+sx-5,y-58,10,55);
    g.fillStyle='#b83c2c';g.fillRect(cx+sx-3,y-58,4,55);
    g.fillStyle='#f3d481';g.fillRect(cx+sx-6,y-48,12,3);g.fillRect(cx+sx-6,y-22,12,3);
  }
  // 横梁与雀替
  g.fillStyle='#5c2018';g.fillRect(cx-50,y-54,100,10);
  g.fillStyle='#e5be67';g.fillRect(cx-50,y-54,100,2);g.fillRect(cx-50,y-46,100,2);
  // 下层飞檐琉璃瓦顶
  g.fillStyle='#1f5e53';
  g.beginPath();g.moveTo(cx-76,y-50);g.quadraticCurveTo(cx-64,y-58,cx-52,y-64);
  g.lineTo(cx+52,y-64);g.quadraticCurveTo(cx+64,y-58,cx+76,y-50);g.closePath();g.fill();
  g.strokeStyle='#f2d079';g.lineWidth=2;g.stroke();
  // 上层重檐金顶
  g.fillStyle='#246b5d';
  g.beginPath();g.moveTo(cx-56,y-68);g.quadraticCurveTo(cx-44,y-76,cx-34,y-82);
  g.lineTo(cx+34,y-82);g.quadraticCurveTo(cx+44,y-76,cx+56,y-68);g.closePath();g.fill();
  g.strokeStyle='#ffe292';g.lineWidth=2;g.stroke();
  // 屋脊双螭吻与金珠
  g.fillStyle='#ffd977';g.fillRect(cx-36,y-85,72,3);
  g.beginPath();g.arc(cx,y-88,4,0,Math.PI*2);g.fill();
  // 宗门金匾
  g.fillStyle='#2e1a12';g.fillRect(cx-26,y-60,52,15);
  g.strokeStyle='#ffd97a';g.lineWidth=1.8;g.strokeRect(cx-26,y-60,52,15);
  g.fillStyle='#ffeaab';g.font='bold 9px serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText((G?.sect||'云根宗').slice(0,4),cx,y-52);
  // 左右晃动红金宫灯
  for(const sx of [-62,62]){
    g.strokeStyle='#f0c96e';g.lineWidth=1.2;g.beginPath();g.moveTo(cx+sx,y-50);g.lineTo(cx+sx+sway,y-41);g.stroke();
    g.shadowBlur=10;g.shadowColor='#ffb347';
    g.fillStyle='#e24f35';g.beginPath();g.ellipse(cx+sx+sway,y-36,4.5,6,0,0,Math.PI*2);g.fill();
    g.shadowBlur=0;
    g.fillStyle='#ffd875';g.fillRect(cx+sx+sway-2.5,y-42,5,2);g.fillRect(cx+sx+sway-2.5,y-31,5,2);
  }
  // 飘浮灵气微尘
  for(let k=0;k<6;k++){
    const px=cx-48+k*19+Math.sin(t*1.3+k)*6;
    const py=y-18-((t*14+k*15)%48);
    g.fillStyle='rgba(255,232,163,0.65)';
    g.fillRect(Math.round(px),Math.round(py),2,2);
  }
  g.restore();
}

// ==== 灵脉自动采集 & 多轮自动寻访招募天骄 ====
function toggleVeinAuto14(){G.veinAuto14=(G.veinAuto14===false);save(true);veinMenu14();note(G.veinAuto14?'已开启灵脉驻守自动采集':'已关闭自动采集，仅保留手动')}
function veinReserve14(i){if(i===3&&pioneerCore14())return 1;let living=G.people.filter(h=>!h.fallen),need=living.filter(h=>h.lv>=i+1&&h.sub<2).length;let planned=living.filter(h=>h.sub<2).map(subCost14).filter(r=>r.grade===i).reduce((n,r)=>n+r.qty,0);return Math.max(planned*2,[Math.max(1200,living.length*150,rankReserve27()+Math.max(240,living.length*45)),Math.max(100,need*44),Math.max(36,need*24),Math.max(8,need*12)][i])}
function autoMineTick14(){
  if(!G||G.veinAuto14===false)return;
  let guards=(G.veinGuards14||[]).filter(id=>canGuard14(G.people?.[id])).slice(0,4).map(id=>({id:'h'+id,kind:'hero'}));
  let machines=(G.puppets14||[]).map((p,j)=>({p,j})).filter(({p})=>p.job==='vein'&&(p.dur14??100)>0).slice(0,4).map(({p,j})=>({id:'p'+(p.uid14??j),kind:'puppet',realm:puppetRealm14(p)}));
  let workers=[...guards,...machines];syncStoneWallet14();
  // A depleted clan cannot permanently spare a miner. One idle member may briefly mine between excursions.
  if(!workers.length&&G.veinGuardTarget14>0&&G.people.filter(h=>!h.fallen).length<=3){
   let need=G.stoneWallet14[0]<90||G.people.some(h=>!h.fallen&&h.xp>=limit(h)&&(h.sub<2&&!canSubStone14(subCost14(h))||needsDew14(h)&&G.stoneWallet14[3]<1));
   let h=need&&G.people.find(h=>canGuard14(h)&&h.line==null&&!h.path.length&&h.mode!=='做工'&&h.mode!=='候队'&&!h.pillJob22);
   if(h)workers=[{id:'h'+h.i,kind:'hero',temporary:true}];
  }
  if(!workers.length)return;
  let v=G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};v.jobs22??={};
  for(let id of Object.keys(v.jobs22))if(!workers.some(w=>w.id===id)&&v.jobs22[id].until<=G.time)delete v.jobs22[id];
  let did=false,available=workers.filter(w=>(v.jobs22[w.id]?.until||0)<=G.time),cursor=v.cursor22??3;
  let baseShort=G.stoneWallet14[0]<Math.max(120,G.people.filter(h=>!h.fallen).length*35),priorityBase=baseShort&&((v.shift22||0)%3!==2);
  let layers=[0,1,2,3].filter(i=>veinUnlocked14(i)&&G.stoneWallet14[i]<veinReserve14(i)).sort((a,b)=>(pioneerCore14()&&G.stoneWallet14[3]<1?Number(b===3)-Number(a===3):0)||(priorityBase?Number(b===0)-Number(a===0):0)||((cursor-a+4)%4)-((cursor-b+4)%4));
  for(let i of layers){
    if(!available.length)break;
    let at=available.findIndex(w=>w.kind==='hero'||w.realm>=[0,1,3,pioneerCore14()?3:4][i]);if(at<0)continue;let worker=available[at],t=veinMiningTerms14(i,veinBonus14(worker.kind==='hero'?1:0,worker.kind==='puppet'?1:0));
    if(G.time-(v.last[i]??-999)<t.cd)continue;
    available.splice(at,1);v.shift22=(v.shift22||0)+1;v.jobs22[worker.id]={layer:i,until:G.time+t.cd};v.cursor22=(i+3)%4;
    v.last[i]=G.time;v.tries[i]=(v.tries[i]||0)+1;did=true;
    if(!veinMiningSuccess14(i,t,v))continue;
    let qty=veinMiningQty14(t);
    G.stoneWallet14??=[0,0,0,0];
    G.stoneWallet14[i]=(G.stoneWallet14[i]||0)+qty;
    G.cash=G.stoneWallet14.reduce((n,q,j)=>n+Math.max(0,q||0)*stoneValues14[j],0);
    syncStoneWallet14();
    v.total[i]=(v.total[i]||0)+qty;
  }
  if(did)save();
}
function autoRecruit14(rounds=10,minGrade=3){
 let required=minGrade>=4?2:1,cost=required===2?200:50,done=0,got=[],stopReason='';
 for(let r=0;r<Math.min(20,rounds);r++){
   if(occupiedNovices14()>=limitPeople()){stopReason='名额已满';break}
   if(!canSubStone14({grade:0,qty:45})){stopReason='初品灵石不足45，保留候选';break}
   let candidates=(G.batch||[]).map((x,i)=>({i,t:geniusTier14(x.bio),sum:x.bio.bone+x.bio.mind})).filter(x=>x.t>=required).sort((a,b)=>b.t-a.t||b.sum-a.sum);
   // 已经出现的合格候选不重复收取气运；每次新的定向寻访只使用原50/200气运机制。
   if(!candidates.length){if(G.fortune19<cost){stopReason='气运不足 '+cost;break}seek19(cost);candidates=(G.batch||[]).map((x,i)=>({i,t:geniusTier14(x.bio),sum:x.bio.bone+x.bio.mind})).filter(x=>x.t>=required).sort((a,b)=>b.t-a.t||b.sum-a.sum)}
   if(!candidates.length){stopReason='未得到合格候选';break}
   let idx=candidates[0].i,b=G.batch[idx].bio,old=G.people.length;
   hire(idx);if(G.people.length<=old){stopReason='纳徒失败';break}
   done++;got.push(b.name+'（'+(geniusTier14(b)===2?'极品天骄':'天骄')+' · '+(b.bone+b.mind)+'）');
 }
 save(true);
 if(got.length){log('自动纳徒 · '+got.join('、'));panel('自动寻访战果',card('<b>召得 '+done+' 人</b>'+para(got.join('、'))+para('定向寻访每次 '+cost+' 气运；纳徒另需 45 灵石。')+(stopReason?para('停止：'+stopReason):''))+group(btn('返回寻访','recruit()',true)+btn('弟子名册','roster()')))}
 else{recruit();note(stopReason||'暂未寻得合格候选')}
}
// Sect formations: one team snapshot and one deployment charge per expedition.
const forms20=[
 {name:'自由阵',lv:0,years:0,scroll:0,insight:0,herb:0,ore:0,atk:0,def:0,color:'#c3d3ce',desc:'攻守均衡，不另耗资材。'},
 {name:'破军阵',lv:0,years:0,scroll:0,insight:0,herb:0,ore:0,atk:6,def:-5,color:'#fcae7f',desc:'攻击基础 +6，受击减免 −5；三人齐阵才生效。'},
 {name:'玄武阵',lv:0,years:0,scroll:0,insight:0,herb:0,ore:0,atk:-2,def:6,color:'#80cbff',desc:'攻击基础 −2，受击减免 +6，首领蓄力伤害减7。'},
 {name:'青木回春阵',lv:0,years:3,scroll:12,insight:4,herb:2,ore:0,atk:0,def:3,heal:12,period:5,color:'#8be7a2',desc:'每5秒为三人回复12基础气血，受击减免 +3。'},
 {name:'三才锁灵阵',lv:1,years:5,scroll:24,insight:8,herb:3,ore:1,atk:2,def:3,stun:1.15,period:7,color:'#c39bff',desc:'每7秒定身妖兽1.15秒，攻击 +2、减免 +3。'},
 {name:'赤焰破甲阵',lv:1,years:7,scroll:36,insight:12,herb:3,ore:2,atk:8,def:0,break:2.5,period:6,color:'#ff8d59',desc:'攻击 +8，每6秒破甲2.5秒。'},
 {name:'四象护元阵',lv:2,years:10,scroll:56,insight:18,herb:5,ore:2,atk:0,def:9,shield:2.4,period:8,color:'#72cfff',desc:'减免 +9，每8秒激发2.4秒护盾。'},
 {name:'周天引雷阵',lv:2,years:12,scroll:72,insight:24,herb:5,ore:3,atk:4,def:2,thunder:18,period:7,color:'#b6c4ff',desc:'攻击 +4、减免 +2，每7秒以合阶雷阵伤敌。'},
 {name:'星河伏魔阵',lv:3,years:16,scroll:100,insight:36,herb:7,ore:4,atk:5,def:4,boss:1.18,color:'#ffcf83',desc:'攻击 +5、减免 +4，讨伐妖王实伤 +18%。'},
 {name:'归元聚灵阵',lv:4,years:24,scroll:140,insight:48,herb:9,ore:5,atk:4,def:4,spirit:.12,period:6,color:'#78e6d9',desc:'每6秒为全队回复12%法力与神识。'},
 {name:'太虚天罡阵',lv:6,years:38,scroll:220,insight:80,herb:12,ore:8,atk:8,def:8,shield:2,period:7,color:'#e4abff',desc:'攻击与减免均 +8，每7秒激发2秒护盾。'},
 {name:'九霄镇界阵',lv:8,years:60,scroll:360,insight:120,herb:18,ore:12,atk:9,def:7,stun:1.2,thunder:26,period:7,color:'#fee092',desc:'攻击 +9、减免 +7，每7秒定身1.2秒并发出合阶天雷。'},
 {name:'混元万象阵',lv:10,years:100,scroll:600,insight:220,herb:24,ore:18,atk:10,def:10,heal:20,spirit:.14,period:6,color:'#f8d5b4',desc:'攻击与减免均 +10，每6秒回20基础气血并补14%法力神识。'}
];
function initForms20(){
 if(!G.formsKnown20)G.formsKnown20={0:0,1:0,2:0};
 G.teamForms20??={};if(!forms20[G.form]||!knownForm20(G.form))G.form=0;
}
function knownForm20(i){return !!forms20[i]&&(i<3||Object.prototype.hasOwnProperty.call(G.formsKnown20||{},i))}
function formStudy20(i){return G.people.find(h=>!h.fallen&&h.deep19?.kind==='formation'&&h.deep19.j===i)}
function formPick20(i,f=-1){
 initForms20();if(!knownForm20(i))return note('须先研习该阵法');
 if(f<0)G.form=i;else if(G.fronts[f])G.teamForms20[f]=i;else return;
 save();formationMenu()
}
function formClear20(f){initForms20();delete G.teamForms20[f];save();formationMenu()}
function formWanted20(f){initForms20();let i=G.teamForms20[f.id]??G.form;return knownForm20(i)?i:0}
function formTeamReady20(f,i){let a=forms20[i];return !!a&&f.team.length===3&&f.team.every(id=>{let h=G.people[id];return h&&!h.fallen&&h.hp>0&&h.lv>=a.lv})}
function deployFormation20(f){
 if(f.formPrepared20)return;
 f.formPrepared20=true;let i=f.wantForm20??formWanted20(f),a=forms20[i];
 f.form20=0;f.formPulse20=Infinity;
 if(!knownForm20(i)||!formTeamReady20(f,i)){if(i)log(titles[f.id]+'队 · 阵法位未齐，改自由阵');return}
 if((G.herb||0)<a.herb||(G.ore||0)<a.ore){log(titles[f.id]+'队 · 阵材不足，改自由阵');return}
 G.herb-=a.herb;G.ore-=a.ore;f.form20=i;f.formPulse20=G.time+(a.period||99999);if(i)log(titles[f.id]+'队 · 已布 '+a.name+'（'+a.herb+'草 '+a.ore+'铁）');
}
function activeForm20(f){let i=f?.form20||0;return f?.phase==='交战'&&i&&formTeamReady20(f,i)?forms20[i]:forms20[0]}
function heroForm20(h){return h.line!=null?activeForm20(G.fronts[h.line]):forms20[0]}
function formationAtk20(h){return heroForm20(h).atk}
function formationDef20(h){return heroForm20(h).def}
function formationBoss20(f){return activeForm20(f).boss||1}
function formationUlt20(f){let a=activeForm20(f);return f.form20===2&&a!==forms20[0]?7:Math.max(0,Math.floor(a.def*.4))}
function tickFormation20(f){
 let a=activeForm20(f);if(!a.period||G.time<(f.formPulse20??Infinity))return;
 // No buffered repeats after pause or time jumps: exactly one pulse per cooldown.
 f.formPulse20=G.time+a.period;let party=f.team.map(i=>G.people[i]);
 if(a.heal)for(let h of party)patchHP13(h,a.heal);
 if(a.spirit)for(let h of party){h.mp=Math.min(maxi15(h),h.mp+Math.round(maxi15(h)*a.spirit));h.sp=Math.min(mind15(h),h.sp+Math.round(mind15(h)*a.spirit))}
 if(a.shield)f.shield=Math.max(f.shield||0,a.shield);
 if(groupOK(f)){if(a.stun)f.stun=Math.max(f.stun||0,a.stun);if(a.break)f.break=Math.max(f.break||0,a.break);if(a.thunder){
  let m=f.mob.find(v=>v.hp>0);if(m){let dmg=Math.round(squadHit13(f,a.thunder));m.hp=Math.max(0,m.hp-dmg);effect(m,'阵雷 −'+pretty13(dmg),a.color);if(!m.hp)G.kills++}}}
 for(let h of party)effect(h,a.name,a.color);f.formFlash20=G.time+1.3;
}
function formationArt20(f){
 let a=activeForm20(f);if(a===forms20[0])return;
 let team=f.team.map(i=>G.people[i]);c.save();c.globalAlpha=f.formFlash20>G.time?.92:.48;
 c.strokeStyle=a.color;c.lineWidth=f.formFlash20>G.time?3:1.5;c.beginPath();
 for(let [j,h] of team.entries()){if(j===0)c.moveTo(h.x,h.y);else c.lineTo(h.x,h.y)}
 c.closePath();c.stroke();for(let h of team){c.save();c.translate(h.x,h.y+3);c.scale(1,.42);sigil(17,G.time*.7,a.color);c.restore()}
 c.restore();label(a.name,team.reduce((n,h)=>n+h.x,0)/3,Math.max(...team.map(h=>h.y))+18,10,a.color,'#142a2ae0');
}
function formStudyMenu20(i){
 initForms20();let a=forms20[i];if(!a||knownForm20(i))return formationMenu();if(formStudy20(i))return note('已有弟子研习此阵');
 panel('阵法研习 · '+a.name,card('<b>'+a.name+'</b>'+para(a.desc)+para('境界需'+realm[a.lv]+'以上 · '+a.years+' 年 · 典籍 '+a.scroll+' · 参悟 '+a.insight))+G.people.filter(h=>!h.fallen&&h.lv>=a.lv).map(h=>card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para(h.mode+' · 余寿 '+remaining(h)+' 年')+btn('主持研习','learnForm20('+i+','+h.i+')',free19(h)&&remaining(h)>a.years&&h.mode!=='做工'))).join('')+group(btn('返回阵法','formationMenu()')))
}
function learnForm20(i,id){
 initForms20();let a=forms20[i],h=G.people[id];if(!a||!h||knownForm20(i)||formStudy20(i))return note('阵法已掌握或正在研习');
 if(h.lv<a.lv)return note('修为不足');if(!ready19(h,a.years))return;
 if(G.scroll<a.scroll||G.insight<a.insight)return note('典籍或参悟不足');
 G.scroll-=a.scroll;G.insight-=a.insight;start19(h,'formation',a.years,i);save(true)
}
function finishForm20(h,d){initForms20();let a=forms20[d.j];if(!a)return;G.formsKnown20[d.j]=G.year;chapter(h,'阵法传承 · '+a.name);log('全宗可布置 '+a.name)}
function formationUI20(){
 initForms20();let selected=G.form;
 let s=para('1–3人都能出征；三人队可预设阵法。研习占用主持者多年闭关，成功后全宗传承；新阵法每次实际入战消耗阵材，三人齐阵且达阵法境界才能生效，倒下一人即散阵。已经出征的队伍不受新选择影响。')+
 card('<b>默认阵法 · '+forms20[selected].name+'</b>'+para(forms20[selected].desc)+para('以下学习与选择适用于今后出征。'));
 s+=forms20.map((a,i)=>{let known=knownForm20(i),study=formStudy20(i);return card('<b>'+a.name+' · '+(known?'已传承':study?'研习中':realm[a.lv])+'</b>'+para(a.desc)+para(i<3?'基础阵法 · 无需阵材':'研习 '+a.years+'年 / '+a.scroll+'典籍 / '+a.insight+'参悟；每阵 '+a.herb+'草 '+a.ore+'铁')+(known?btn(i===selected?'默认使用中':'设为默认','formPick20('+i+')',i===selected):study?para(names(study.i)+' · 余 '+Math.max(0,study.deep19.end-G.year)+'年'):btn('选择主持研习','formStudyMenu20('+i+')',true))) }).join('');
 s+='<h3>各出征队预备阵法</h3>'+G.fronts.slice(0,capacity()).map(f=>card('<b>'+titles[f.id]+'队</b>'+para('当前 '+(f.team.length?forms20[f.form20||f.wantForm20||0].name:'待出征')+'　下次 '+forms20[formWanted20(f)].name)+group(btn('沿用默认','formClear20('+f.id+')',G.teamForms20[f.id]==null)+forms20.map((a,i)=>knownForm20(i)?btn(a.name,'formPick20('+i+','+f.id+')',G.teamForms20[f.id]===i):'').join('')))).join('');
 return s
}

// Independent groups of three in the six-person expedition. Snapshot on contact
// and consume materials once; ordinary field presets and the entry ledger remain untouched.
function riftFormPick22(slot,id){let r=riftState14();if(riftBusy14()||slot<0||slot>1||!knownForm20(id))return;r.formPlan22??=[0,0];r.formPlan22[slot]=id;save(true);renderRiftMap14()}
function riftFormControls22(r,team,busy){let picks=r.formPlan22||[0,0];return '<div style="grid-column:1/-1"><b>秘境双阵 · 前三人与后三人各独立阵眼</b><small>三人达境且齐全方生效，进场一次消耗阵材；倒下一人即散阵。</small>'+[0,1].map(slot=>'<p>'+(slot?'后':'前')+'三人 · '+(forms20[(r.battle?.forms22?.[slot]?.id??picks[slot])||0]?.name||'自由阵')+'</p><div class=group>'+forms20.map((a,id)=>knownForm20(id)?'<button '+(busy?'disabled ':'')+'class="'+(picks[slot]===id?'on':'')+'" onclick="riftFormPick22('+slot+','+id+')">'+a.name+'</button>':'').join('')+'</div>').join('')+'</div>'}
function deployRiftForms22(r,team){let b=r.battle;if(!b||b.forms22)return;b.forms22=[0,1].map(slot=>{let id=r.formPlan22?.[slot]||0,a=forms20[id],members=team.slice(slot*3,slot*3+3);if(!id||!knownForm20(id)||members.length!==3||members.some(h=>h.lv<a.lv)||G.herb<a.herb||G.ore<a.ore)return {id:0};G.herb-=a.herb;G.ore-=a.ore;return {id,anchor:slot*3,next:Math.max(1,a.period||99)}})}
function liveRiftForm22(b,slot){let f=b.forms22?.[slot],a=forms20[f?.id||0];return a&&f?.id&&b.hp.slice(slot*3,slot*3+3).length===3&&b.hp.slice(slot*3,slot*3+3).every(v=>v>1)?a:forms20[0]}
function riftFormBonus22(b,j){let a=liveRiftForm22(b,Math.floor(j/3));return {atk:a.atk*.008+((a.boss||1)-1)*.5,def:Math.max(-.05,Math.min(.12,a.def*.012))}}
function riftFormPulse22(b,z){for(let slot=0;slot<2;slot++){let a=liveRiftForm22(b,slot),f=b.forms22?.[slot];if(!f||!a.period||b.round<f.next)continue;f.next=b.round+Math.max(1,a.period);if(b.levels.slice(slot*3,slot*3+3).some(l=>l<z.baseLv))continue;for(let j=slot*3;j<slot*3+3;j++){if(a.heal)b.hp[j]=Math.min(b.max[j],b.hp[j]+Math.round(a.heal*unit13(b.levels[j])));if(a.shield||a.stun)b.guards15[j]=Math.max(b.guards15[j]||0,.16);if(a.spirit){let u=b.tools15[j];u.mp=Math.min(u.maxMp,u.mp+u.maxMp*a.spirit);u.sp=Math.min(u.maxSp,u.sp+u.maxSp*a.spirit)}}if(a.break)b.expose15=Math.max(b.expose15||0,.10);if(a.thunder)b.mob=Math.max(0,b.mob-Math.round(a.thunder*unit13(z.baseLv)))}}
// 丹药：统一配方、冷却、实际消耗和策略。保留旧档 0~3 号丹药。
const pillRecipes21=[
 {herb:7,core:0,lv:0,cd:36,desc:'增进当前境界修为，随境界按修为需求适度提升（基础35起），不会跳过小境界灵石、渡劫、灵根或太初露要求。每6年最多一枚。'},
 {herb:10,core:1,lv:0,cd:18,desc:'立即恢复35%气血；前5枚有效服用者各增12点基础气血（永久，仍受境界上限）。普通渡劫伤势缩短1~4年。秘境重伤闭关不可加速。每3年最多一枚。'},
 {herb:14,core:2,lv:0,cd:0,desc:'实际引动渡劫时自动消耗一枚，雷劫成功率+12个百分点（最高97%）。不能用于提前突破或跳过结婴、机缘判定。'},
 {herb:5,core:0,lv:0,cd:0,desc:'捕捉灵兽：普通消耗1枚，妖王消耗2枚，须有对应足迹。'},
 {herb:9,core:1,lv:0,cd:15,desc:'恢复48%法力、8%气血；法力不足时优先在同境战斗中使用；秘境同境战每人最多一次回元/凝神。每2.5年最多一枚。'},
 {herb:11,core:1,lv:1,cd:15,desc:'恢复52%神识、12%法力；神识不足时优先在同境战斗中使用；秘境同境战每人最多一次回元/凝神。每2.5年最多一枚。'},
 {herb:15,core:2,lv:1,cd:36,desc:'恢复12%气血，12秒内同大境界巡山/妖王战防御+8基础值，不叠加、跨大境无效。每6年最多一枚。'},
 {herb:16,core:2,lv:2,cd:36,desc:'12秒内，巡山/妖王战同大境界且满足小境界命中资格时，实际伤害+8%，不叠加、跨大境无效。每6年最多一枚。'}
];
function ensurePills21(){
 G.pills??=[];for(let i=0;i<pillRecipes21.length;i++)if(!Number.isFinite(G.pills[i])||G.pills[i]<0)G.pills[i]=0;
 G.pillGrade22??=[];for(let j=0;j<pillRecipes21.length;j++){let row=G.pillGrade22[j]||[0,0];let hi=Math.min(G.pills[j],Math.max(0,Math.floor(Number(row[1])||0))),mid=Math.min(G.pills[j]-hi,Math.max(0,Math.floor(Number(row[0])||0)));G.pillGrade22[j]=[mid,hi]}
 G.pillStats21??=[];for(let i=0;i<pillRecipes21.length;i++)G.pillStats21[i]??=0;
}
// Total stock stays compatible with old saves and rewards; grade counters are a subset of totals.
function pillPotency22(j){ensurePills21();let row=G.pillGrade22[j];return row[1]>0?1.25:row[0]>0?1.12:1}
function addPill22(j,n,q=0){ensurePills21();G.pills[j]+=n;if(j!==2&&j!==3&&q>=3)G.pillGrade22[j][q>=4?1:0]+=n}
function consumePill22(j,n=1){ensurePills21();if(G.pills[j]<n)return 0;let scale=pillPotency22(j),row=G.pillGrade22[j];for(let i=1;i>=0&&n>0;i--){let k=Math.min(n,row[i]);row[i]-=k;n-=k;G.pills[j]-=k}G.pills[j]-=n;return scale}
function pillStockText22(j){ensurePills21();let [mid,hi]=G.pillGrade22[j];return '普通 '+(G.pills[j]-mid-hi)+' · 上品 '+mid+' · 极品 '+hi}
function pillName21(j){return pills[j]||'丹药'}
function pillDesc21(j){return pillRecipes21[j]?.desc||''}
function pillRecipeOpen21(j){let r=pillRecipes21[j];return !!r&&G.people.some(h=>!h.fallen&&h.lv>=r.lv)}
function pillCost21(j){let r=pillRecipes21[j];return r?Math.max(2,r.herb-(G.peaks17?.[1]||1)):Infinity}
function pillCooldownLeft21(h,j){return Math.max(0,(h.pillCD21?.[j]||0)-G.time,(j===0?(h.drink||0)-G.time:0))}
function pillBuffOn21(h,j){let b=h.pillBuff21?.[j];return !!b&&b.lv===h.lv&&b.rounds===(h.rounds||0)&&b.until>G.time&&!h.fallen&&h.hp>0&&!injured(h)}
function pillAttack21(h,f){return h.lv===f.enemyLv&&strikeOK(h,f)&&pillBuffOn21(h,7)?1+.08*(h.pillBuff21[7].scale||1):1}
function pillGuard21(h,f){return h.lv===f.enemyLv&&pillBuffOn21(h,6)?8*(h.pillBuff21[6].scale||1):0}
function pillStatus21(h){let t=[];for(let j of [6,7])if(pillBuffOn21(h,j))t.push(pills[j]+' '+Math.ceil(h.pillBuff21[j].until-G.time)+'秒');return t.join(' · ')}
function pillTrialBonus21(){return (G.pills?.[2]||0)>0?12:0}
function countPill21(j,n=1){ensurePills21();Y42.decade(plane()).used+=n;G.pillStats21[j]=(G.pillStats21[j]||0)+n}
function pillRestore21(h,key,max,frac){h[key]=Math.min(max,Math.max(0,Number(h[key])||0)+Math.ceil(max*frac))}
function pillReason21(h,j,woundOnly=false){
 if(!h||h.fallen||h.hp<=0)return '此人不能服丹';
 let r=pillRecipes21[j];if(!r||j===2||j===3)return '此丹用于渡劫或捕兽，不可直接服用';
 if(h.lv<r.lv)return '此丹须'+realm[r.lv]+'境以上';
 if(!(G.pills[j]>0))return '暂无此丹，请先炼制';
 // 秘境重伤必须完整闭关，不允许任何丹药或复活效果缩短。
 if(h.riftRecovery14)return '秘境重伤必须闭关至期满，不能以丹药立即恢复';
 if(pillCooldownLeft21(h,j)>0)return '药力尚未化尽 · '+Math.ceil(pillCooldownLeft21(h,j))+'秒后可再服';
 if(h.rolling||h.deep19||puppetBusy14(h)||h.pillJob22)return '渡劫、闭关或主持炼制中不可服用';
 if(woundOnly&&!injured(h))return '当前没有需要疗养的伤势';
 if(injured(h))return j===1?'':'养伤时只能用血菩丹';
 if(j===0&&(h.line!=null||h.xp>=limit(h)))return '战斗中或修为圆满，无需服用此丹';
 if(j===1&&h.hp>=hpmax(h)&&(h.tonic||0)>=5)return '气血已满且淬体上限已满';
 if(j===4&&h.mp>=maxi15(h)&&h.hp>=hpmax(h))return '法力气血已满';
 if(j===5&&h.sp>=mind15(h)&&h.mp>=maxi15(h))return '神识法力已满';
 if((j===6||j===7)&&pillBuffOn21(h,j))return '相同丹药效果尚在持续';
 return '';
}
function usePill21(i,j,auto=false,woundOnly=false){
 let h=G.people[i];ensurePills21();let reason=pillReason21(h,j,woundOnly);if(reason){if(!auto)note(reason);return false}
 let oldHp=h.hp,oldMp=h.mp||0,oldSp=h.sp||0;
 let potency=consumePill22(j);countPill21(j);(h.pillCD21??={})[j]=G.time+pillRecipes21[j].cd;
 let info='';
 if(j===0){let n=Math.min(50+24*h.lv,Math.max(35,Math.round(limit(h)*.06)));info='修为 +'+gain(h,Math.round(n*potency));h.drink=G.time+pillRecipes21[j].cd}
 if(j===1){
  if(injured(h)){let years=Math.min(4,1+Math.floor(h.lv/3));let old=h.restUntil;h.restUntil=Math.max(G.time,h.restUntil-6*years);info='疗养减少 '+Math.ceil((old-h.restUntil)/6)+' 年';if(!injured(h))healStorm(h)}
  else{let old=h.tonic||0;if(old<5)h.tonic=old+1;pillRestore21(h,'hp',hpmax(h),.35*potency);info=(old<5?'淬体+12基础气血 · ':'')+'恢复气血 '+pretty13(h.hp-oldHp)}
 }
 if(j===4){pillRestore21(h,'mp',maxi15(h),.48*potency);pillRestore21(h,'hp',hpmax(h),.08*potency);info='法力 +'+Math.round(h.mp-oldMp)+' · 气血 +'+pretty13(h.hp-oldHp)}
 if(j===5){pillRestore21(h,'sp',mind15(h),.52*potency);pillRestore21(h,'mp',maxi15(h),.12*potency);info='神识 +'+Math.round(h.sp-oldSp)+' · 法力 +'+Math.round(h.mp-oldMp)}
 if(j===6||j===7){(h.pillBuff21??={})[j]={until:G.time+12,lv:h.lv,rounds:h.rounds||0,scale:potency};if(j===6)pillRestore21(h,'hp',hpmax(h),.12*potency);info=j===6?'同境防御 +'+(8*potency).toFixed(1)+' · 持续12秒':'同境伤害 +'+(8*potency).toFixed(1)+'% · 持续12秒'}
 h.pillNext21=G.time+3.1;
 log(names(i)+(auto?' 自主服用 ':' 服用 ')+pills[j]+' · '+info);
 if(h.line!=null&&!injured(h))effect(h,pills[j],j===1?'#8bffb6':j===4?'#9bd9ff':j===5?'#d7b1ff':'#ffd88c');
 save();if(!auto)note(names(i)+' · '+pills[j]+' · '+info);return true;
}
function autoPillCare21(h){if(remotePatrolBusy23(h)&&patrolContext23===null)return false;
 if(!G.opts.food||h.fallen||h.hp<=0||h.riftRecovery14||h.rolling||h.deep19||puppetBusy14(h)||h.mode==='炼丹备药'||G.time<(h.pillNext21||0))return false;
 // 普通渡劫伤势可按冷却自动疗养；秘境伤势不进入此分支。
 if(injured(h))return usePill21(h.i,1,true,true);
 let f=h.line!=null?G.fronts?.[h.line]:null;
 if(f){
  // 只为同大境界有效参战者使用战斗丹药，避免把丹药浪费在必败的越境战斗。
  if(f.phase!=='交战'||h.lv!==f.enemyLv||!strikeOK(h,f))return false;
  if(h.hp<hpmax(h)*.44&&usePill21(h.i,1,true))return true;
  if(h.mp<maxi15(h)*.24&&usePill21(h.i,4,true))return true;
  if(h.sp<mind15(h)*.32&&usePill21(h.i,5,true))return true;
  if(f.type===2&&(h.strike||0)<=4){if(h.hp<hpmax(h)*.8&&usePill21(h.i,6,true))return true;if(usePill21(h.i,7,true))return true}
  return false;
 }
 if(h.mode==='做工')return false;
 if(h.hp<hpmax(h)*.50&&usePill21(h.i,1,true))return true;
 // 未圆满才用，优先留给至少有明显修为缺口的修士。
 if(h.mode!=='返村'&&h.xp<limit(h)*.80&&usePill21(h.i,0,true))return true;
 return false;
}
function pillGoals21(){
 let alive=G.people.filter(h=>!h.fallen),n=alive.length,ready=alive.filter(h=>!h.rolling&&!injured(h)&&h.sub===2&&h.xp>=limit(h)*.8&&!sealed(h)).length;
 return [Math.max(4,Math.ceil(n*.75)),Math.max(3,Math.ceil(n*.5)),Math.max(2,Math.min(n+1,ready+2)),Math.max(2,Math.min(10,(G.tracks||[]).filter(v=>v>0).length+2)),Math.max(3,Math.ceil(n*.5)),Math.max(2,Math.ceil(n*.4)),Math.max(2,Math.ceil(n*.25)),Math.max(2,Math.ceil(n*.25))];
}
function autoCraftPill21(h){
 ensurePills21();let goals=pillGoals21(),cursor=G.pillCraftCursor21||0,list=pillRecipes21.map((r,j)=>j).filter(j=>pillRecipeOpen21(j)&&G.pills[j]<goals[j]).sort((a,b)=>(G.pills[2]===0&&G.people.some(h=>trialReady(h))?(a===2?-1:0)-(b===2?-1:0):0)||G.pills[a]/goals[a]-G.pills[b]/goals[b]||((a-cursor+8)%8)-((b-cursor+8)%8));
 for(let j of list)if(mix(h,j,true)){G.pillCraftCursor21=(j+1)%8;return true}
 return false;
}
// Rarely chosen 炼丹职业 must not starve the shop/medicine system. Ask an idle peak disciple
// to make one paid batch, with a sect-wide period, bounded stock targets, and material reserves.
function pillWorkers22(j){return G.people.filter(h=>free19(h)&&!h.bindPending13&&!h.path.length&&h.mode!=='做工'&&h.mode!=='炼丹备药'&&h.mode!=='候队'&&!trialReady(h)&&!G.focus.includes(h.i)&&h.lv>=pillRecipes21[j].lv&&remaining(h)>1).sort((a,b)=>Number(b.i===G.staff[1])-Number(a.i===G.staff[1])||Number(b.bio.trade===1)-Number(a.bio.trade===1)||(b.life.xp[1]||0)-(a.life.xp[1]||0))}
function pillJobText22(j){let jobs=G.people.filter(h=>!h.fallen&&h.pillJob22?.j===j);return jobs.length?'炼制中 · '+jobs.map(h=>names(h.i)+' '+Math.max(0,Math.ceil((h.pillJob22.end-G.time)/6))+' 年').join('、'):'工期1年 · 消耗配方材料'}
function startPillJob22(j,auto=false){
 ensurePills21();if(!pillRecipeOpen21(j)){if(!auto)note('尚未解锁丹方');return false}
 if(G.people.some(h=>!h.fallen&&h.pillJob22?.j===j)){if(!auto)note('已有丹炉炼制该丹');return false}
 let h=pillWorkers22(j)[0];if(!h){if(!auto)note('暂无空闲且符合阶位的丹师，请等弟子归峰');return false}
 let herb=herbs(j),core=pillRecipes21[j].core,res=auto?G.reserve:0;if(auto&&j!==2&&(!Y42.autoMaterials('herb',herb)||!Y42.autoMaterials('core',core)))return false;if(G.herb<herb+res*5||G.core<core+res){if(!auto)note('材料不足');return false}
 let cap=auto?Math.max(1,pillGoals21()[j]-G.pills[j]):null;
 G.herb-=herb;G.core-=core;h.pillJob22={j,end:G.time+6,cap,herb,core};h.mode='炼丹备药';h.path=[];h.pending=null;h.timer=6;animate(h,3,6);G.queue=G.queue.filter(i=>i!==h.i);
 log('丹峰 · '+names(h.i)+' 开炉炼制 '+pills[j]+'，预计1年');save(true);return true
}
function finishPillJob22(h){let job=h.pillJob22;if(!job)return false;if(h.fallen||h.rolling||injured(h)){Y42.decade(h.world||0).broken++;delete h.pillJob22;log('丹炉中断 · 材料已消耗');return false}
 // Timer and game clock can differ by a fraction of the simulation step.
 if(G.time+0.05<job.end){h.timer=Math.max(.05,job.end-G.time);return false}
 delete h.pillJob22;finishMix22(h,job.j,job.cap??Infinity);save(true);return true
}
function autoPeakPills21(){
 if(G.y42?.areas?.[plane()]?.deadline)Y42.manager();
 if(!G.opts.dan||G.time<(G.nextPeakPill21||0)||G.herb<26)return false;
 let goals=pillGoals21(),cursor=G.pillCraftCursor21||0;
 let list=pillRecipes21.map((r,j)=>j).filter(j=>pillRecipeOpen21(j)&&G.pills[j]<goals[j]).sort((a,b)=>G.pills[a]/goals[a]-G.pills[b]/goals[b]||((a-cursor+8)%8)-((b-cursor+8)%8));
 G.nextPeakPill21=G.time+6;for(let j of list)if(startPillJob22(j,true)){G.nextPeakPill21=G.time+12;G.pillCraftCursor21=(j+1)%8;return true}return false;
}
// Persistent market: actual NPC mineral wallets, goods, escrow and one-time settlement.
function market22(){
 G.market22??={seq:0,npcs:{},lots:[],history:[],mined:[0,0,0,0],lastMine:G.year-5,lastRound:-1,shop:{}};
 G.market22.shop??={};G.market22.claims??=[];G.market22.stats??={rounds:0,sold:0,unsold:0,bids:0,refunds:0};return G.market22;
}
function marketLog22(kind,lot,extra={}){txn42(kind,lot,extra);let m=market22();m.history.unshift({kind,id:lot?.id,year:G.year,...extra});m.history.length=Math.min(240,m.history.length);if(kind==='成交')m.stats.sold++;if(kind==='流拍退货')m.stats.unsold++;if(kind==='竞价托管')m.stats.bids++;if(kind==='退款')m.stats.refunds++}
function marketNpc22(id){let m=market22();return m.npcs[id]??={wallet:[0,0,0,0],goods:{ore:0,jade:0,core:0,scroll:0},books:[],ancient:{},gear:[]}}
function marketNpcName22(id){let p=Math.floor(id/36),idx=id%36;return p?charts[p][2][idx%3]+' · '+['外门','内门'][Math.floor(idx/3)%2]:sects14[idx]||('外宗 '+(idx+1))}
function marketNpcLv22(id){let p=Math.floor(id/36),idx=id%36;return p?[0,5+idx%3,9+idx%3][p]:Math.max(0,...(G.npcs15||[]).slice(idx*8,idx*8+8).map(h=>h.lv||0))}
function marketCredit22(grade,qty){syncStoneWallet14();G.stoneWallet14[grade]+=qty;G.cash=G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0)}
function marketCost22(qty){return qty?takeSubStone14({grade:0,qty}):true}
function marketChange22(grade,qty=1){if(!Number.isInteger(grade)||grade<1||grade>3||![1,10,50].includes(qty))return;syncStoneWallet14();if(G.stoneWallet14[grade]-qty<Y42.reserve(grade)&&G.stoneWallet14[grade]>=qty)return note('保留线不足，可在峰务调整');if(grade===3&&G.stoneWallet14[3]-qty<1)return note('需保留最后一枚极品灵石用于化神机缘');if(!takeSubStone14({grade,qty}))return note('该品阶不足，未扣费');marketCredit22(grade-1,10*qty);save(true);veinMenu14();note('已拆分 '+qty+' 枚'+stoneNames14[grade]+' → '+10*qty+' 枚'+stoneNames14[grade-1])}
// Preview is read-only; confirmation rechecks the actual funds and reserve.
let pendingSmartSplit45=null;
function smartSplitPlan45(target=0){
 syncStoneWallet14();
 const full=fundingTarget29(),local=rankPlan14(G.grade+1);
 let fee=Number.isSafeInteger(target)&&target>0?target:(full?.fee||local?.cash||0);
 if(!fee||fee>Math.max(full?.fee||0,local?.cash||0))return null;
 const initial=G.stoneWallet14[0],mid=G.stoneWallet14[1],gap=Math.max(0,fee-initial);
 const protectedMid=G.people.filter(h=>!h.fallen&&h.lv===2&&h.sub<2&&h.xp>=limit(h)).reduce((n,h)=>n+subCost14(h).qty,0);
 const qty=Math.max(0,Math.min(Math.ceil(gap/10),mid-protectedMid));
 return {fee,initial,mid,gap,protectedMid,qty,after:initial+10*qty,realm:plane(),year:G.year,rank:G.grade}
}
function smartSplitCard45(target=0){
 let x=smartSplitPlan45(target);if(!x||!x.gap)return '';
 return card('<b>初品灵石资金缺口</b>'+para('尚缺 '+x.gap+' 初品；中品库存 '+x.mid+'（为已圆满的金丹小境突破保留 '+Math.min(x.mid,x.protectedMid)+'）。高品与极品不参与拆分。')+
 (x.qty?btn('按需拆分中品 · 预览 '+x.qty+' 枚','smartSplitPreview45('+x.fee+')',true):para('暂无可安全拆分的中品，可继续开采浅层灵脉或自行选择拆分。')))
}
function smartSplitPreview45(fee){
 let x=smartSplitPlan45(fee);if(!x?.qty){pendingSmartSplit45=null;return note('暂无可安全拆分的中品')}
 pendingSmartSplit45={state:G,...x};
 panel('确认按需拆分灵石',card('<b>只拆分 '+x.qty+' 枚中品灵石</b>'+para('初品 '+x.initial+' → '+x.after+'；中品 '+x.mid+' → '+(x.mid-x.qty)+'。')+para('拆分后目标 '+x.fee+' 初品，尚缺 '+Math.max(0,x.fee-x.after)+'。已圆满金丹小境突破保留 '+Math.min(x.mid,x.protectedMid)+' 中品。')+para('1 中品 = 10 初品；高品和极品完全不动。总折合价值不变，不是自动支出，不等于提交晋升。'))+group(btn('确认拆分','smartSplitConfirm45()',true)+btn('取消','smartSplitCancel45()')))
}
function smartSplitCancel45(){pendingSmartSplit45=null;veinMenu14()}
function smartSplitConfirm45(){
 let p=pendingSmartSplit45;pendingSmartSplit45=null;if(!p||p.state!==G)return note('预览已失效，请重新查看');
 const x=smartSplitPlan45(p.fee);
 if(!x||!x.qty||['fee','initial','mid','protectedMid','qty','realm','year','rank'].some(k=>x[k]!==p[k]))return note('库存、目标或经营状态已变化，请重新预览');
 if(!takeSubStone14({grade:1,qty:x.qty}))return note('中品库存不足，未扣费');
 marketCredit22(0,x.qty*10);save(true);veinMenu14();note('已拆分中品 '+x.qty+' 枚，获得初品 '+x.qty*10+' 枚；高品、极品不变')
}
function marketMine22(){
 let m=market22();if(G.year<m.lastMine+5)return;
 let periods=Math.min(20,Math.floor((G.year-m.lastMine)/5));m.lastMine=G.year;
 for(let id=0;id<108;id++){if(id>=36&&id%36>=6)continue;
  let lv=worldMineRank28(id);if(lv<0)continue;let n=marketNpc22(id);
  for(let j=0;j<periods;j++)for(let g=0;g<=Math.min(3,lv>=4?3:lv>=3?2:lv>=2?1:0);g++)if(roll(100)<veinChances14[g]&&n.wallet[g]<[1200,120,36,8][g]){
   let qty=Math.max(1,Math.floor([50+roll(31),8+roll(5),2+roll(3),1+roll(2)][g]*worldMineFactor28(id)));Hall49.purse(id,n.wallet,g,qty,"采矿");m.mined[g]+=qty;
  }
  if(n.goods.ore<80)n.goods.ore=Math.min(80,n.goods.ore+periods*3);if(n.goods.core<60)n.goods.core=Math.min(60,n.goods.core+periods*2);
  if(lv>=3&&n.goods.jade<24)n.goods.jade=Math.min(24,n.goods.jade+periods);
  if(n.goods.scroll<100)n.goods.scroll=Math.min(100,n.goods.scroll+periods*4);
 }
}
function marketAdd22(seller,type,data,grade,price){let m=market22(),a={id:++m.seq, seller,type,data,grade,price,bidder:null,end:G.year+5,world:plane(),status:'open',sellerRef24:marketActorRef24(seller)};m.lots.push(a);return a}
function marketName22(a){let d=a.data;return a.type==='mat'?({ore:'玄铁',jade:'灵髓',core:'妖核',scroll:'典籍'}[d.key])+' ×'+d.qty:a.type==='book'?books[d.id]:a.type==='ancient'?catalog[d.id].name:quality[d.item.q]+d.item.name}
function marketRelease22(a){if(a.bidder!=null)marketLog22('退款',a,{buyer:a.bidder,actor:a.bidderRef24,grade:a.grade,qty:a.price});if(a.bidder!=null)marketAccountCredit24(a.bidder,a.grade,a.price);a.bidder=null}
function marketAward22(a,owner){let d=a.data;if(marketPersonal24(owner)){if(a.type==='gear')marketPersonalReceive24(owner,d.item);return}let n=owner==='player'?null:marketNpc22(owner);
 if(a.type==='mat'){if(n)n.goods[d.key]=(n.goods[d.key]||0)+d.qty;else{let target=a.world!==plane()&&['ore','core'].includes(d.key)?G.pages?.[a.world]:G;if(!target)target=G;target[d.key]=(target[d.key]||0)+d.qty}}
 if(a.type==='book'){if(n){if(!n.books.includes(d.id))n.books.push(d.id)}else if(!known14(d.id))receive14(d.id,{source:'拍卖'})}
 if(a.type==='ancient'){if(n)n.ancient[d.id]=(n.ancient[d.id]||0)+1;else G.hoard[d.id]=(G.hoard[d.id]||0)+1}
 if(a.type==='gear'){if(n)n.gear.push(d.item);else marketGearReceive22(a,d.item)}
}
// A paid or returned artifact is never sent through the ordinary loot auto-smelter.
function marketGearReceive22(a,e){
 let m=market22();if(m.claims.some(c=>c.lot===a.id))return;
 if(G.bag.length>=72){m.claims.push({lot:a.id,item:e,world:a.world,year:G.year});marketLog22('法器待领取',a,{name:marketName22(a)});return}
 marketPlaceGear22(e);
}
function marketPlaceGear22(e){e.marketProtected22=true;G.bag.unshift(e);G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q)}
function marketClaimsMenu22(){
 let list=market22().claims;panel('拍卖交割 · 待领取',card(para('宝库 '+G.bag.length+' / 72 件 · 待领取 '+list.length+' 件。已成交或退回法器永久保管，不另收费，不自动熔炼，不挤出其他法器。空出宝库位置后领取。')+group(btn('宝库管理','vault()')+btn('返回拍卖','auction()')))+list.map(c=>card(itemText(c.item)+gearShopPreview33(c.item)+para('拍号 #'+c.lot+' · '+planes[c.world]+' · '+c.year+' 年交割')+(G.bag.length<72?btn('领取法器','marketClaim22('+c.lot+')',true):para('宝库已满，暂不可领取')))).join('')+(!list.length?para('暂无待领取法器'):''));
}
function marketClaim22(id){let m=market22(),j=m.claims.findIndex(c=>c.lot===id);if(j<0)return note('此法器已领取');if(G.bag.length>=72)return note('宝库已满，请先腾出位置；法器继续保管');let c=m.claims[j];m.claims.splice(j,1);marketPlaceGear22(c.item);marketLog22('已领取',{id:c.lot},{name:c.item.name});save(true);marketClaimsMenu22()}
function marketSettle22(a){
 if(a.status!=='open')return;
 if(a.bidder==='player'&&a.type==='book'&&known14(a.data.id))marketRelease22(a);
 let buyer=a.bidder;delete a.proxy;
 if(buyer==null){marketAward22(a,a.seller);a.status='unsold';marketLog22('流拍退货',a);return}
 marketAccountCredit24(a.seller,a.grade,a.price);
 marketAward22(a,buyer);a.status='sold';marketLog22('成交',a,{buyer,seller:a.seller,grade:a.grade,qty:a.price,name:marketName22(a),actor:a.bidderRef24});
 if(buyer==='player'||a.seller==='player'||marketPersonal24(buyer)||marketPersonal24(a.seller))log('万宝拍卖 · '+marketName22(a)+' 成交 '+a.price+' '+stoneNames14[a.grade]);
}
function marketOffer22(a,buyer,price){
 if(!a||a.status!=='open'||G.year>=a.end||a.seller===buyer||a.bidder===buyer||a.world!==plane()||!Number.isSafeInteger(price)||price<a.price+(a.bidder==null?0:1))return false;
 if(typeof buyer==='number'&&!marketNpcSeat24(buyer))return false;
 if(marketPersonal24(buyer)&&!marketPersonalMayBuy24(buyer,a))return false;
 if(buyer==='player'&&a.type==='book'&&(known14(a.data.id)||codex13[a.data.id].rank>bookMaxRank14()))return false;
 let same=a.bidder===buyer,cost=price-(same?a.price:0);
 if(!marketAccountDebit24(buyer,a.grade,cost))return false;
 if(!same&&a.bidder!=null)marketRelease22(a);
 a.bidder=buyer;a.bidderRef24=marketActorRef24(buyer);a.price=price;marketLog22('竞价托管',a,{buyer,actor:a.bidderRef24,grade:a.grade,qty:price});return true;
}
function marketTick22(){
 if(!G.over||!G.npcs15)return;let m=market22();marketMine22();
 for(let a of m.lots)if(a.status==='open'&&G.year>=a.end)marketSettle22(a);
 let round=Math.floor(G.year/10),area=plane()?0:(G.area14||0),base=plane()*36+area*6;
 m.roundByWorld??={0:m.lastRound};if(m.roundByWorld[plane()]!==round||(!m.firstLotRepair22?.[plane()]&&!m.lots.some(a=>a.world===plane()&&a.seller!=='player'&&a.end>round*10))){
  m.firstLotRepair22??={};m.firstLotRepair22[plane()]=true;
  m.roundByWorld[plane()]=round;m.lastRound=round;m.stats.rounds++;marketNewSession24(round);
  for(let i=0;i<6;i++){
   let id=base+i;if(!marketNpcSeat24(id))continue;let n=marketNpc22(id),lv=marketNpcLv22(id),key=['ore','core','scroll','jade'][i%4],qty={ore:12,core:8,scroll:20,jade:4}[key],grade=key==='jade'?2:0,price={ore:80,core:100,scroll:100,jade:4}[key];
   if(n.goods[key]>0&&(key!=='jade'||highestLivingLv14()>=3)){let actual=Math.min(qty,n.goods[key]);n.goods[key]-=actual;marketAdd22(id,'mat',{key,qty:actual},grade,Math.max(1,Math.ceil(price*actual/qty)))}
   if(i===0&&lv>=1){let owned=new Set((G.npcs15||[]).slice(id*8,id*8+8).flatMap(h=>h.scrolls||[]));let candidates=pool14(2).filter(b=>(owned.has(b.id)||(plane()&&b.rank>=([0,5,9][plane()]*3)))&&Math.floor(b.rank/3)<=lv&&!n.books.includes(b.id));let book=candidates[roll(candidates.length)]?.id;if(book!=null&&n.goods.scroll>=8){n.goods.scroll-=8;n.books.push(book);marketLog22('外宗抄录孤本',null,{seller:id,book})}if(n.books.length){let book=n.books.shift();marketAdd22(id,'book',{id:book},0,100+Math.floor(book/30)*30)}}
   marketNpcCraft24(id);if(n.gear.length&&i%2===0){let item=n.gear.shift();marketAdd22(id,'gear',{item},0,Math.max(10,Math.floor(sale(item)*.7)))}
   if(i===1&&G.grade>=1&&lv>=[2,5,9][plane()]){let a=catalog.filter(a=>a.t===0&&a.p===plane())[roll(catalog.filter(a=>a.t===0&&a.p===plane()).length)];if(a&&n.goods.core>=6&&n.goods.ore>=8&&roll(100)<65){n.goods.core-=6;n.goods.ore-=8;n.ancient[a.id]=(n.ancient[a.id]||0)+1;marketLog22('外宗寻得古宝',null,{seller:id,item:a.id});n.ancient[a.id]--;let req=shopAncientPrice14(a);marketAdd22(id,'ancient',{id:a.id},req.grade,req.qty)}}
  }
 }
 marketEnsureSession24();m.bidByWorld??={0:m.lastBidYear};if(m.bidByWorld[plane()]!==G.year){m.bidByWorld[plane()]=G.year;m.lastBidYear=G.year;for(let a of m.lots.filter(a=>a.status==='open'&&a.world===plane())){
  let id=base+roll(6),n=marketNpc22(id);if(a.seller===id||a.bidder===id||!marketNpcSeat24(id)||roll(100)>=40)continue;
  if(a.type==='book'&&(n.books.includes(a.data.id)||marketNpcLv22(id)<Math.floor(codex13[a.data.id].rank/3)))continue;
  if(a.type==='gear'&&(n.gear.length>=8||a.data.item.q>marketNpcLv22(id)+2))continue;
  let price=a.price+(a.bidder==null?0:Math.max(1,Math.ceil(a.price*.05)));
  if(price<=Math.floor(n.wallet[a.grade]*.25)&&price<=marketValue22(a,id)){marketOffer22(a,id,price);marketProxyTick22(a)}
 }}
 marketAuto24();procureTick35();m.lots=m.lots.filter(a=>a.status==='open'||a.end>=G.year-20);save();
}
function marketValue22(a,id){
 let n=marketNpc22(id),d=a.data;
 if(a.type==='mat'){let b=sectShopItems14.find(x=>x.key===d.key);return Math.max(1,Math.ceil(b.qty*stoneValues14[b.grade]/stoneValues14[a.grade]*d.qty/b.amount*1.2*(n.goods[d.key]>40?.7:1)))}
 if(a.type==='gear')return Math.max(10,Math.floor(sale(d.item)*1.1));
 if(a.type==='ancient'){if(catalog[d.id].p!==a.world||marketNpcLv22(id)<[2,5,9][a.world])return 0;return Math.ceil(shopAncientPrice14(catalog[d.id]).qty*1.2)}
 return 200+Math.floor(d.id/30)*35;
}
function marketNext22(a){return a.price+(a.bidder==null?0:Math.max(1,Math.ceil(a.price*.05)))}
function marketProxyTick22(a){if(!a.proxy||a.bidder==='player'||a.status!=='open')return false;let price=marketNext22(a);if(price>a.proxy.max||!marketOffer22(a,'player',price))return false;return true}
function setMarketProxy22(id,max){let a=market22().lots.find(a=>a.id===id);if(!a||a.status!=='open'||a.world!==plane()||a.seller==='player'||!Number.isSafeInteger(max)||max<marketNext22(a))return note('委托上限无效');syncStoneWallet14();if(max>G.stoneWallet14[a.grade]+(a.bidder==='player'?a.price:0))return note('指定品阶余额不足以设定委托上限');a.proxy={max};marketProxyTick22(a);save(true);auction()}
function cancelMarketProxy22(id){let a=market22().lots.find(a=>a.id===id);if(a)delete a.proxy;save(true);auction()}
function marketBidReason22(a){
 if(a.type==='book'&&(known14(a.data.id)||codex13[a.data.id].rank>bookMaxRank14()))return '已掌握或本境暂不能购买此功法';
 if(a.bidder!=='player'&&(G.stoneWallet14[a.grade]||0)<marketNext22(a))return '需要 '+marketNext22(a)+' '+stoneNames14[a.grade]+'，持有 '+(G.stoneWallet14[a.grade]||0)+'（其他品阶不抵价）';
 return '';
}
function auction(){
 marketTick22();let m=market22();syncStoneWallet14();let rows=m.lots.filter(a=>a.status==='open'&&a.world===plane()).map(a=>card('<b>'+marketName22(a)+'</b>'+marketRating33(a)+para('卖家 '+(marketAccountLabel24(a.seller,a.sellerRef24))+' · 截止 '+a.end+' 年')+para(a.price+' '+stoneNames14[a.grade]+' · '+(a.bidder==null?'尚无人出价':a.bidder==='player'?'宗门最高出价':marketAccountLabel24(a.bidder,a.bidderRef24)))+(a.seller==='player'?(!a.bidder&&a.bidder==null?btn('撤回寄售','cancelMarket22('+a.id+')'):''):(a.bidder==='player'?para('你已领先，无需加价 · 已托管 '+a.price+' '+stoneNames14[a.grade]):marketBidReason22(a)?para(marketBidReason22(a)):btn('竞价 '+(marketNext22(a)),'marketBid22('+a.id+')',true))+(!marketBidReason22(a)?group([1.2,1.5,2].map(r=>{let cap=Math.max(marketNext22(a),Math.ceil(a.price*r));return btn('委托≤'+cap,'setMarketProxy22('+a.id+','+cap+')')}).join('')):'')+(a.proxy?para('委托上限 '+a.proxy.max+'，只托管实际出价；余额不足时停止')+btn('取消委托（已出价仍有效）','cancelMarketProxy22('+a.id+')'):''))+group(btn('查看竞价记录','marketHistory22('+a.id+')')))).join('');
 let next=(Math.floor(G.year/10)+1)*10;
 panel('万宝拍卖行 · 拍卖会',marketSessionCard24()+card(para('每10年开场，5年后截止。竞价托管实际品阶灵石；外宗真实矿产钱包参与。流拍退货，被超价退款。面板打开时游戏时间暂停，请返回宗门推进时间。')+para('当前 '+G.year+' 年 · 下次开场 '+next+' 年')+para(stoneSummary14())+group(btn('稀材求购','procureMenu35()',true)+btn('宗门寄售法器','marketSell22()')+btn('待领取 '+m.claims.length+' 件','marketClaimsMenu22()',m.claims.length>0)+btn('返回宗门 · 等待结算','closePanel()',true)))+(rows||card('<b>本界本场已结束 / 暂无库存拍品</b>'+para('下次开场 '+next+' 年；可继续寄售法器或返回宗门让时间推进。')))+card('<b>近期记录</b>'+m.history.filter(x=>x.kind!=='竞价托管').slice(0,10).map(x=>para(x.year+'年 · #'+x.id+' '+x.kind+' '+(x.name||''))).join('')));
}
function marketHistory22(id){let a=market22().lots.find(a=>a.id===id);panel('竞价流水 · #'+id,card(a?marketName22(a):'历史拍品')+market22().history.filter(x=>x.id===id).map(x=>card(para(x.year+'年 · '+x.kind+' · '+(x.buyer!=null?marketAccountLabel24(x.buyer,x.actor):'')+' '+(x.qty||'')+' '+(stoneNames14[x.grade]||'')))).join('')+btn('返回拍卖','auction()'))}
function marketBid22(id){let a=market22().lots.find(a=>a.id===id);if(!a||a.bidder==='player'||!marketOffer22(a,'player',marketNext22(a)))return note('不能竞价或指定品阶余额不足');save(true);auction()}
function marketSell22(){let count=market22().lots.filter(a=>a.status==='open'&&a.seller==='player').length;panel('寄售法器',card('<b>已寄售 '+count+' / 4</b>'+group(btn('返回拍卖','auction()')+btn('待领取 '+market22().claims.length+' 件','marketClaimsMenu22()')))+G.bag.map((e,j)=>!e.lock&&!pending(e)&&!e.bound&&!e.etch?card(itemText(e)+btn('寄售起价 · '+Math.max(10,Math.floor(sale(e)*.6))+' 初品','sellMarketItem22('+e.id+')')):'').join('')+btn('返回拍卖','auction()'))}
function sellMarketItem22(id){let j=G.bag.findIndex(e=>e.id===id);if(j<0)return note('该法器已寄售或移出宝库');return sell(j)}
function sell(j){let e=G.bag[j];if(!e||e.lock||pending(e)||e.bound||e.etch)return note('法器已锁定、淬炼或绑定');if(market22().lots.filter(a=>a.status==='open'&&a.seller==='player').length>=4)return note('最多同时寄售四件');G.bag.splice(j,1);marketAdd22('player','gear',{item:e},0,Math.max(10,Math.floor(sale(e)*.6)));save(true);marketSell22();note('已寄售 · 可继续选择其他法器')}
function cancelMarket22(id){let a=market22().lots.find(a=>a.id===id);if(!a||a.status!=='open'||a.seller!=='player'||a.bidder!=null)return;marketSettle22(a);save(true);auction()}
// Work contribution is a separate non-monetary reward. Existing accumulated contribution remains historical.
const contributionGoods22=[
 {name:'灵草 ×25',key:'herb',qty:25,cost:120,cap:3,lv:0},
 {name:'玄铁 ×12',key:'ore',qty:12,cost:180,cap:3,lv:0},
 {name:'妖核 ×8',key:'core',qty:8,cost:220,cap:2,lv:1},
 {name:'典籍 ×20',key:'scroll',qty:20,cost:200,cap:2,lv:1},
 {name:'功法券（本境功法一卷）',key:'coupon',qty:1,cost:600,cap:1,lv:1},
 {name:'灵髓 ×2',key:'jade',qty:2,cost:600,cap:1,lv:3}
];
function contributionBalance22(){return Math.max(0,(G.salesL||0)-(G.contributionSpent22||0))}
function contributionMenu22(){panel('宗门贡献兑换',card('<b>可用贡献 '+contributionBalance22()+' 点</b>'+para('累计贡献 '+(G.salesL||0)+' · 累计已用 '+(G.contributionSpent22||0)+'；不兑换灵石，每十年补货。')+para('功法券 '+(G.bookCoupons22||0)+' 张')+(G.bookCoupons22?btn('使用功法券','useBookCoupon22()',true):''))+contributionGoods22.map((a,i)=>{let slot=shopStock22('contrib'+i,a.cap,10);return card('<b>'+a.name+'</b>'+para(a.cost+' 贡献 · 本期 '+slot.left+'/'+a.cap+' · 需'+realm[a.lv])+(slot.left&&contributionBalance22()>=a.cost&&highestLivingLv14()>=a.lv?btn('兑换','redeemContribution22('+i+')',true):'') )}).join('')+btn('产销簿','ledger()'))}
function redeemContribution22(i){let a=Number.isInteger(i)?contributionGoods22[i]:null;if(!a||highestLivingLv14()<a.lv)return note('兑换条件不足');let slot=shopStock22('contrib'+i,a.cap,10);if(!slot.left||contributionBalance22()<a.cost)return note('贡献不足或本期库存已空');G.contributionSpent22=(G.contributionSpent22||0)+a.cost;slot.left--;if(a.key==='coupon')G.bookCoupons22=(G.bookCoupons22||0)+a.qty;else G[a.key]=(G[a.key]||0)+a.qty;save(true);contributionMenu22()}
function useBookCoupon22(){if(!(G.bookCoupons22>0))return note('没有功法券');let rank=Math.min(bookMaxRank14(),highestLivingLv14()*3+2),id=pick14(3,rank);if(id==null)return note('本境可兑换功法已收齐，保留功法券');if(!receive14(id,{source:'宗门传承 · 贡献兑换',rank}))return;G.bookCoupons22--;save(true);contributionMenu22()}
// Individual attendants, separate personal property and actual identity-bound transactions.
function marketPersonal24(key){return typeof key==='string'&&key.startsWith('disciple:')}
function marketHero24(key){if(!marketPersonal24(key))return null;let h=G.people[Number(key.split(':')[1])];return h&&!h.fallen&&personalKey24(h)===key?h:null}
function marketAccountLabel24(key,ref){
 if(key==='player')return G.sect+'（宗门）';
 if(marketPersonal24(key))return personalAccountName24(key)+'（个人）';
 return ref?.name?ref.name+' · '+marketNpcName22(key)+'代表':marketNpcName22(key);
}
function marketAccountCredit24(key,g,q){if(key==='player')marketCredit22(g,q);else if(marketPersonal24(key))personalCredit24(key,g,q,'拍卖 / 私下交易入账');else Hall49.purse(key,marketNpc22(key).wallet,g,q,"收款或解押")}
function marketAccountDebit24(key,g,q){if(key==='player')return takeSubStone14({grade:g,qty:q});if(marketPersonal24(key))return personalDebit24(key,g,q,'拍卖 / 私下交易托管');let w=marketNpc22(key).wallet;if(w[g]<q)return false;return Hall49.purse(key,w,g,-q,"付款或托管")}
function marketLocalReady24(h){return !!h&&!h.fallen&&h.hp>0&&(h.world||0)===plane()&&!h.deep19&&!h.rolling&&!injured(h)&&remaining(h)>0}
function marketLocalMode24(h){return h.line!=null||h.path?.length||h.mode==='做工'||h.pillJob22||puppetBusy14(h)||veinGuardBusy14(h)?'传讯委托（不打断当前任务）':'本人参与'}
function marketNpcReady24(n){return !!n&&G.npcs15[n.id]===n&&!n.fallen&&!n.rest&&n.study19==null&&(n.world||0)===plane()&&remaining(n)>0}
function marketNpcPool24(seat){let p=Math.floor(seat/36),idx=seat%36;if(p===0)return (G.npcs15||[]).slice(idx*8,idx*8+8).filter(marketNpcReady24);return (G.npcs15||[]).filter(n=>n.homeWorld14===p&&n.code===idx%3&&Math.floor(n.k/4)===Math.floor(idx/3)&&marketNpcReady24(n))}
function marketSession24(){return market22().sessions24?.[plane()]||null}
function marketNewSession24(round){
 let m=market22();m.sessions24??={};let base=plane()*36+(plane()?0:(G.area14||0))*6;
 let participants=G.people.filter(marketLocalReady24).slice(0,8),near=n=>Math.min(...participants.map(h=>Math.abs(h.lv-n.lv)));
 let refs=[];for(let seat=base;seat<base+6;seat++){let pool=marketNpcPool24(seat),n=pool.sort((a,b)=>(seat-base)%2===0&&participants.length?near(a)-near(b)||step11(b)-step11(a):step11(b)-step11(a))[0];if(n)refs.push({seat,id:n.id,gen:lifeGen14(n),name:n.name})}
 let local=G.people.filter(marketLocalReady24).slice(0,8).map(h=>({key:personalKey24(h),name:names(h.i)}));
 let s={round,world:plane(),start:G.year,end:G.year+5,npcs:refs,local};m.sessions24[plane()]=s;return s;
}
function marketSocialGuest24(s){
 if(!s||G.year>=s.end)return;
 let locals=s.local.map(r=>marketHero24(r.key)).filter(marketLocalReady24);
 if(!locals.length)return;
 let refs=[...s.npcs,...(s.guests24||[])],valid=r=>{let n=G.npcs15[r.id];return n&&lifeGen14(n)===r.gen&&marketNpcReady24(n)?n:null};
 if(refs.some(r=>{let n=valid(r);return n&&locals.some(h=>Math.abs(h.lv-n.lv)<=2)}))return;
 // A social guest cannot place bids or handle the representative's wallet. Existing
 // seller/bidder identities and escrow remain unmodified.
 let pool=G.npcs15.filter(n=>marketNpcReady24(n)&&!refs.some(r=>r.id===n.id&&r.gen===lifeGen14(n))&&locals.some(h=>Math.abs(h.lv-n.lv)<=2)).sort((a,b)=>Math.min(...locals.map(h=>Math.abs(h.lv-a.lv)))-Math.min(...locals.map(h=>Math.abs(h.lv-b.lv)))||a.id-b.id);
 let n=pool[0];if(!n)return;s.guests24=(s.guests24||[]).filter(r=>valid(r));if(s.guests24.length>=2)return;s.guests24.push({id:n.id,gen:lifeGen14(n),name:n.name});
}
function marketEnsureSession24(){let m=market22(),s=marketSession24(),r=Math.floor(G.year/10);if(s&&s.round===r){marketSocialGuest24(s);return s;}let next=marketNewSession24(r),lots=m.lots.filter(a=>a.world===plane()&&a.status==='open'&&a.seller!=='player');if(lots.length){next.end=Math.max(...lots.map(a=>a.end));next.start=next.end-5}else next.end=Math.min(next.end,r*10+5);marketSocialGuest24(next);return next}
function marketNpcSeat24(seat){let s=marketSession24();if(!s||G.year>=s.end)return null;let r=s.npcs.find(v=>v.seat===seat),n=r&&G.npcs15[r.id];return n&&lifeGen14(n)===r.gen&&marketNpcReady24(n)?r:null}
function marketAttends24(n){let s=marketSession24();return !!s&&G.year<s.end&&marketNpcReady24(n)&&[...s.npcs,...(s.guests24||[])].some(r=>r.id===n.id&&r.gen===lifeGen14(n))}
function marketLocalAttends24(h){let s=marketSession24();return !!s&&G.year<s.end&&marketLocalReady24(h)&&s.local.some(r=>r.key===personalKey24(h))}
function marketActorRef24(key){if(key==='player')return null;if(marketPersonal24(key)){let h=marketHero24(key);return h?{key,name:names(h.i),gen:lifeGen14(h)}:null}return marketNpcSeat24(key)}
function marketPersonalReceive24(key,e){let items=personalItems24(key);if(!items.some(x=>x.id===e.id))items.push(e)}
function marketPersonalMayBuy24(key,a){let h=marketHero24(key);return !!h&&marketLocalAttends24(h)&&a.type==='gear'&&canWear(h,a.data.item)}
function marketTradeable24(e){return !!e&&Number.isSafeInteger(e.id)&&!e.lock&&!pending(e)&&!e.bound&&!e.etch&&!e.unique&&!e.isUnique}
function marketNpcCraft24(seat){
 let n=marketNpc22(seat),r=marketNpcSeat24(seat);if(!r||n.gear.length>=3||n.goods.ore<5||n.goods.core<2)return;
 // An actual workshop consumes raw materials, not a disciple's equipped gear.
 let h=G.npcs15[r.id],q=Math.min([2,4,6][plane()],Math.max(0,[2,2,4,4,4,5,5,5,5,6,6,6][h.lv]||0),roll(3)+plane()*2);
 n.goods.ore-=5;n.goods.core-=2;let e=createItem(roll(10),q);e.maker=h.name;e.source18=h.sect+' · 外宗工坊';n.gear.push(e);marketLog22('外宗炼器',null,{seller:seat,name:e.name});
}
function marketSessionCard24(){let s=marketSession24();return card('<b>'+planes[plane()]+' · 万宝拍卖会</b>'+para(s?'第 '+(s.round+1)+' 场 · '+s.start+' 至 '+s.end+' 年 · 实名出席席位 '+(s.npcs.length+s.local.length+(s.guests24||[]).length)+' 人':'尚无场次')+group(btn('参加者 / 结交','marketAttendees24()',true)+btn('弟子个人拍卖','marketPersonalMenu24()',true)))}
function marketGreetingStatus24(s){
 if(!s||G.year>=s.end)return '';
 let locals=s.local.map(r=>marketHero24(r.key)).filter(marketLocalAttends24),peers=[...s.npcs,...(s.guests24||[])].map(r=>G.npcs15[r.id]).filter(marketAttends24);
 if(!locals.length)return para('暂无本宗健康同界出席者，可报名其他弟子；闭关、渡劫或疗伤结束后再参加。');
 if(!peers.length)return para('本场外宗修士均已离席，暂无可结交的外宗真人。');
 if(!peers.some(n=>locals.some(h=>Math.abs(h.lv-n.lv)<=2)))return para('本场尚无境界相近的外宗修士；目前只可礼貌相识，不能深交。');
 return para('本场有境界相近的外宗修士，选中真人再确认结交即可提升好感。');
}
function marketAttendees24(){marketTick22();let s=marketSession24();panel('拍卖会 · 出席名册',marketSessionCard24()+group(btn('返回拍卖','auction()'))+marketGreetingStatus24(s)+para('出席为当前世代实名；在世健康同界者可本人或传讯委托交易，历练、生产不被打断；闭关、渡劫、重伤、坐化或换界者暂停。外宗代表实际使用所属门派驻地钱包。')+(s&&G.year<s.end?s.npcs.map(r=>{let n=G.npcs15[r.id];return card('<b>'+r.name+'</b>'+para(marketNpcName22(r.seat)+'代表 · '+(marketNpcSeat24(r.seat)&&n?stage(n):'已离席'))+(marketAttends24(n)?(typeof auctionAffinityPanel24==='function'?auctionAffinityPanel24(n):'')+btn('私下交易','marketPrivateChoose24('+[r.seat,r.id,r.gen].join(',')+')',true):''))}).join('')+(s.guests24||[]).map(r=>{let n=G.npcs15[r.id];return card('<b>'+r.name+' · 交流宾客</b>'+para(marketAttends24(n)?stage(n)+' · 仅社交，不占原竞价席位':'已离席')+(marketAttends24(n)?auctionAffinityPanel24(n):''))}).join('')+s.local.map(r=>{let h=marketHero24(r.key);return card('<b>'+r.name+' · 本宗</b>'+para(h&&marketLocalAttends24(h)?stage(h)+' · '+marketLocalMode24(h):'已离席')+(h?btn('个人储物袋 / 竞价','marketPersonalMenu24('+[h.i,lifeGen14(h)].join(',')+')')+(marketLocalAttends24(h)?btn('同门私下交易','marketLocalPrivateChoose24('+[h.i,lifeGen14(h)].join(',')+')')+btn('同门结交','marketLocalGreetMenu24('+[h.i,lifeGen14(h)].join(',')+')'):''):'') )}).join('')+group(btn('报名其他健康弟子','marketEnrollMenu24()')):para('本场已经结束，请返回宗门等待下一场。')))}
function marketEnrollMenu24(){let s=marketSession24();panel('拍卖会 · 弟子报名',para('仅本界健康在世且未参会的弟子可以参加，忙碌者可传讯委托；本场共8席。')+G.people.filter(h=>marketLocalReady24(h)&&!marketLocalAttends24(h)).map(h=>card(names(h.i)+btn('报名','marketEnroll24('+[h.i,lifeGen14(h)].join(',')+')',true))).join('')+btn('返回名册','marketAttendees24()'))}
function marketEnroll24(i,gen){let h=G.people[i],s=marketSession24();if(!s||G.year>=s.end||!h||lifeGen14(h)!==gen||!marketLocalReady24(h)||marketLocalAttends24(h)||s.local.filter(r=>marketHero24(r.key)?.world===plane()).length>=8)return note('报名条件不足或名额已满');s.local.push({key:personalKey24(h),name:names(i)});save(true);marketAttendees24()}
function marketPersonalMenu24(i=-1,gen=0){
 marketTick22();let h=i>=0?G.people[i]:null,s=marketSession24();
 if(!h||h.fallen||lifeGen14(h)!==gen){panel('拍卖会 · 弟子个人交易',para('个人钱包、储物袋与宗门宝库完全独立。弟子可以自行购买同境界可用法器，也会寄售个人闲置物品。')+group(btn('返回拍卖','auction()')+btn('出席名册','marketAttendees24()'))+G.people.filter(x=>!x.fallen&&x.world===plane()).map(x=>card('<b>'+names(x.i)+'</b>'+para((marketLocalAttends24(x)?'出席':'未出席')+' · 个人法器 '+personalItems24(x).length+' 件')+btn('查看个人账户','marketPersonalMenu24('+[x.i,lifeGen14(x)].join(',')+')'))).join(''));return}
 let key=personalKey24(h),args=[i,gen].join(','),ready=marketLocalAttends24(h),wallet=personalWallet24(key);
 let items=personalItems24(key),lots=market22().lots.filter(a=>a.status==='open'&&a.world===plane()&&a.type==='gear');
 panel('拍卖会 · '+names(i)+'个人交易',card(para(wallet.map((q,j)=>stoneNames14[j]+' '+q).join(' · '))+para(ready?'本场已出席 · '+marketLocalMode24(h):'未出席、闭关、渡劫、重伤或不在本界；仅可查看')+group(btn('返回拍卖','auction()')+btn('其他弟子','marketPersonalMenu24()')+btn('出席名册','marketAttendees24()')+btn(h.marketAuto24===false?'个人自主交易 · 关':'个人自主交易 · 开','marketToggleAuto24('+args+')',h.marketAuto24!==false)))+'<h3>个人储物袋 · '+items.length+' 件</h3>'+items.map(e=>card(itemText(e)+gearPreview33(h,e)+para('个人闲置法器 · 不占用宗门宝库')+(ready&&marketTradeable24(e)?btn('个人寄售','marketPersonalSell24('+[i,gen,e.id].join(',')+')',true):''))).join('')+'<h3>个人可竞买法器</h3>'+lots.map(a=>card(marketName22(a)+marketRating33(a,h)+para('卖家 '+marketAccountLabel24(a.seller,a.sellerRef24)+' · '+marketNext22(a)+' '+stoneNames14[a.grade])+(a.seller===key?(a.bidder==null?btn('撤回个人寄售','marketPersonalCancel24('+[i,gen,a.id].join(',')+')'):'已有出价'):a.bidder===key?para('本人最高出价 · 已托管 '+a.price):ready&&marketPersonalMayBuy24(key,a)&&wallet[a.grade]>=marketNext22(a)?btn('以个人灵石竞价','marketPersonalBid24('+[i,gen,a.id].join(',')+')',true):para('未出席、境界或个人余额不足')))).join(''));
}
function marketToggleAuto24(i,gen){let h=G.people[i];if(!h||h.fallen||lifeGen14(h)!==gen)return;h.marketAuto24=h.marketAuto24===false;save(true);marketPersonalMenu24(i,gen)}
function marketPersonalList24(key,id){let h=marketHero24(key),s=marketSession24(),items=personalItems24(key),j=items.findIndex(e=>e.id===id);if(!h||!marketLocalAttends24(h)||j<0||!marketTradeable24(items[j])||market22().lots.some(a=>a.status==='open'&&a.seller===key))return false;let item=items.splice(j,1)[0],a=marketAdd22(key,'gear',{item},0,Math.max(10,Math.floor(sale(item)*.6)));a.end=s.end;return true}
function marketPersonalSell24(i,gen,id){let h=G.people[i];if(!h||lifeGen14(h)!==gen||!marketPersonalList24(personalKey24(h),id))return note('不能寄售：须本人出席且为尚未挂单的个人闲置法器');save(true);marketPersonalMenu24(i,gen)}
function marketPersonalBid24(i,gen,id){let h=G.people[i],a=market22().lots.find(a=>a.id===id);if(!h||lifeGen14(h)!==gen||!marketOffer22(a,personalKey24(h),a?marketNext22(a):0))return note('不能以个人账户竞价');save(true);marketPersonalMenu24(i,gen)}
function marketPersonalCancel24(i,gen,id){let h=G.people[i],a=market22().lots.find(a=>a.id===id);if(!h||lifeGen14(h)!==gen||!marketLocalAttends24(h)||a?.seller!==personalKey24(h)||a.bidder!=null||a.status!=='open')return note('不能撤回');marketSettle22(a);save(true);marketPersonalMenu24(i,gen)}
function marketAuto24(){
 let s=marketSession24();if(!s||G.year>=s.end||s.autoYear===G.year)return;s.autoYear=G.year;
 // New idle disciples can join after opening; old-generation records remain visible but cannot act.
 let seats=s.local.filter(r=>marketHero24(r.key)?.world===plane()).length;
 for(let h of G.people.filter(marketLocalReady24)){if(seats>=8)break;let key=personalKey24(h);if(h.marketAuto24!==false&&!s.local.some(r=>r.key===key)){s.local.push({key,name:names(h.i)});seats++}}
 // One action per disciple per session; only real personal property and funds.
 for(let r of s.local){let h=marketHero24(r.key);if(!h||!marketLocalAttends24(h)||h.marketAuto24===false||r.autoDone)continue;
  let goods=personalItems24(r.key),extra=goods.find(e=>marketTradeable24(e)&&(goods.filter(v=>v.k===e.k).length>1||goods.length>=3));
  if(extra&&marketPersonalList24(r.key,extra.id)){r.autoDone=true;continue}
  if(goods.length>=8)continue;let a=market22().lots.find(a=>a.seller!==r.key&&a.bidder!==r.key&&marketPersonalMayBuy24(r.key,a)&&a.status==='open'&&!goods.some(e=>e.k===a.data.item.k)&&marketNext22(a)<=personalWallet24(r.key)[a.grade]*.35);
  if(a&&marketOffer22(a,r.key,marketNext22(a)))r.autoDone=true;
 }
}
// Face-to-face exchange from real inventories. No listing can be sold twice, and a trade
// uses only a live named attendee's wallet (or a seated external representative's sect).
function marketPrivateReady24(i,gen,seat,id,nGen){
 let h=G.people[i],r=marketNpcSeat24(seat),n=G.npcs15[id];
 return h&&lifeGen14(h)===gen&&marketLocalAttends24(h)&&r?.id===id&&r.gen===nGen&&marketAttends24(n)&&Math.abs(h.lv-n.lv)<=2?{h,n,key:personalKey24(h),seat}:null
}
function marketPrivateChoose24(seat,id,gen){
 let n=G.npcs15[id],r=marketNpcSeat24(seat);if(!r||r.id!==id||r.gen!==gen||!marketAttends24(n))return note('对方已离席');
 let s=marketSession24();panel('拍卖会 · 私下交易',card('<b>'+n.name+' · '+stage(n)+'</b>'+para(marketNpcName22(seat)+'代表 · 对方使用实际门派钱包，个人须使用本人钱包；只交易境界相近的真实闲置法器。'))+s.local.map(v=>{let h=marketHero24(v.key);return h&&marketPrivateReady24(h.i,lifeGen14(h),seat,id,gen)?card(names(h.i)+btn('选择交易弟子','marketPrivate24('+[h.i,lifeGen14(h),seat,id,gen].join(',')+')',true)):''}).join('')+btn('返回名册','marketAttendees24()'))
}
function marketPrivateKey24(v){return v.key+':'+v.n.id+':'+lifeGen14(v.n)}
function marketPrivatePrice24(e,buy){return Math.max(10,Math.floor(sale(e)*(buy ? .9 : .55)))}
function marketPrivate24(i,gen,seat,id,nGen){
 let v=marketPrivateReady24(i,gen,seat,id,nGen);if(!v)return note('双方须当前场次、同界且境界相近');
 let m=market22();m.privateCooldown24??={};let left=(m.privateCooldown24[marketPrivateKey24(v)]||0)-G.year,args=[i,gen,seat,id,nGen],n=marketNpc22(seat),wallet=personalWallet24(v.key);
 panel('私下交易 · '+v.n.name,card(para(names(i)+'（个人） · 初品 '+wallet[0]+'；'+v.n.sect+' 钱包 · 初品 '+n.wallet[0])+para(left>0?'本次面谈已成交，'+left+'年后才能再次交易':'明码标价，每对修士5年内限一次，已竞拍、装备、绑定、锁定法器不参与。'))+'<h3>对方可出售的库存</h3>'+n.gear.filter(marketTradeable24).map(e=>card(itemText(e)+gearPreview33(v.h,e)+para(marketPrivatePrice24(e,true)+' 初品')+(left<=0&&canWear(v.h,e)&&wallet[0]>=marketPrivatePrice24(e,true)?btn('个人买入','marketPrivateDeal24('+[...args,e.id,1].join(',')+')',true):para('冷却、境界或余额不足')))).join('')+'<h3>本人可出售的库存</h3>'+personalItems24(v.key).filter(marketTradeable24).map(e=>card(itemText(e)+para(marketPrivatePrice24(e,false)+' 初品')+(left<=0&&canWear(v.n,e)&&n.wallet[0]>=marketPrivatePrice24(e,false)?btn('个人卖出','marketPrivateDeal24('+[...args,e.id,0].join(',')+')',true):para('冷却、境界或对方资金不足')))).join('')+btn('更换交易弟子','marketPrivateChoose24('+[seat,id,nGen].join(',')+')')+btn('出席名册','marketAttendees24()'));
}
function marketPrivateDeal24(i,gen,seat,id,nGen,itemId,buy){
 let v=marketPrivateReady24(i,gen,seat,id,nGen),m=market22();if(!v)return note('双方身份或出席状态已变化');m.privateCooldown24??={};let pair=marketPrivateKey24(v);if(G.year<(m.privateCooldown24[pair]||0))return note('本次私下交易已结束');
 let n=marketNpc22(seat),from=buy?n.gear:personalItems24(v.key),j=from.findIndex(e=>e.id===itemId),e=from[j],price=marketPrivatePrice24(e||{q:0,v:0},!!buy),payer=buy?v.key:seat,receiver=buy?seat:v.key;
 if(j<0||!marketTradeable24(e)||!canWear(buy?v.h:v.n,e)||!marketAccountDebit24(payer,0,price))return note('物品已售出、锁定、境界或余额不足');
 from.splice(j,1);marketAccountCredit24(receiver,0,price);if(buy)marketPersonalReceive24(v.key,e);else n.gear.push(e);
 m.privateCooldown24[pair]=G.year+5;marketLog22('私下交易',null,{seller:receiver,buyer:payer,grade:0,qty:price,name:e.name,actor:{name:v.n.name,gen:nGen}});
 if(typeof auctionAffinityTrade24==='function')auctionAffinityTrade24(v.h,v.n);save(true);marketPrivate24(i,gen,seat,id,nGen);note('私下交易成交 · '+e.name);
}
// Intra-sect private trades likewise use two real personal accounts, never the treasury.
function marketLocalDealReady24(i,ig,j,jg){
 let h=G.people[i],n=G.people[j];return h&&n&&i!==j&&lifeGen14(h)===ig&&lifeGen14(n)===jg&&marketLocalAttends24(h)&&marketLocalAttends24(n)&&Math.abs(h.lv-n.lv)<=2?{h,n,buyer:personalKey24(h),seller:personalKey24(n)}:null;
}
function marketLocalPrivateChoose24(j,jg){
 let n=G.people[j];if(!n||lifeGen14(n)!==jg||!marketLocalAttends24(n))return note('该弟子已离席');
 panel('同门私下交易 · '+names(j),para('选择用个人灵石购买该同门闲置法器的在场弟子。')+marketSession24().local.map(r=>{let h=marketHero24(r.key);return h&&marketLocalDealReady24(h.i,lifeGen14(h),j,jg)?card(names(h.i)+btn('选择买方','marketLocalPrivate24('+[h.i,lifeGen14(h),j,jg].join(',')+')')):''}).join('')+btn('返回名册','marketAttendees24()'))
}
function marketLocalPrivate24(i,ig,j,jg){
 let v=marketLocalDealReady24(i,ig,j,jg);if(!v)return note('双方须在场、同界且境界相近');
 let m=market22();m.privateCooldown24??={};let pair=[v.buyer,v.seller].sort().join('|'),left=(m.privateCooldown24[pair]||0)-G.year,args=[i,ig,j,jg];
 panel('同门私下交易',card(para(names(i)+'买方 · '+names(j)+'卖方 · 本人初品 '+personalWallet24(v.buyer)[0])+para(left>0?'还需 '+left+' 年冷却':'两位弟子之间五年限一次，物品和灵石双方独立结算。'))+personalItems24(v.seller).filter(marketTradeable24).map(e=>{let price=marketPrivatePrice24(e,true);return card(itemText(e)+gearPreview33(v.buyer,e)+para(price+' 初品')+(left<=0&&canWear(v.h,e)&&personalWallet24(v.buyer)[0]>=price?btn('以个人灵石买入','marketLocalDeal24('+[...args,e.id].join(',')+')',true):para('余额、境界或冷却不足')))}).join('')+btn('返回名册','marketAttendees24()'));
}
function marketLocalDeal24(i,ig,j,jg,id){
 let v=marketLocalDealReady24(i,ig,j,jg);if(!v)return note('双方身份已改变');
 let m=market22();m.privateCooldown24??={};let pair=[v.buyer,v.seller].sort().join('|'),items=personalItems24(v.seller),at=items.findIndex(e=>e.id===id),e=items[at];
 if(G.year<(m.privateCooldown24[pair]||0)||!marketTradeable24(e)||!canWear(v.h,e))return note('冷却中或物品已不在该存货');
 let price=marketPrivatePrice24(e,true);if(!marketAccountDebit24(v.buyer,0,price))return note('买方个人灵石不足');
 items.splice(at,1);marketAccountCredit24(v.seller,0,price);marketPersonalReceive24(v.buyer,e);m.privateCooldown24[pair]=G.year+5;
 marketLog22('同门私下交易',null,{seller:v.seller,buyer:v.buyer,grade:0,qty:price,name:e.name});save(true);marketLocalPrivate24(i,ig,j,jg);note('同门私下交易成交');
}
function marketLocalGreetBlock24(h,n,ig,jg){
 if(!h||!n||h===n||lifeGen14(h)!==ig||lifeGen14(n)!==jg||h.fallen||n.fallen)return '身份已变或此世已终结';
 if((h.world||0)!==plane()||(n.world||0)!==plane())return '双方须同处本界';
 if(!marketLocalAttends24(h)||!marketLocalAttends24(n))return '双方须健康且已经出席本场';
 let pair=[personalKey24(h),personalKey24(n)].sort().join('|'),until=market22().greetCooldown24?.[pair]||0;
 if(G.year<until)return '本对会场结交冷却：第 '+until+' 年';
 if(marketGreetLeft24(h)<=0||marketGreetLeft24(n)<=0)return '一方本场结交次数已用完（每名弟子2次）';
 let cap=marketGreetCap24(h,n);if((h.life.friends[n.i]||0)>=cap&&(n.life.friends[h.i]||0)>=cap)return cap===15?'境界悬殊，只能相识至15好感':'双方情谊已满';
 return '';
}
function marketLocalGreetMenu24(j,jg){
 let n=G.people[j];if(!n||lifeGen14(n)!==jg||!marketLocalAttends24(n))return note('该弟子已离席或身份已改变');
 panel('拍卖会 · '+names(j)+'同门结交',para('双方合法出席后，结交必定提高情谊，只增好感、不扣真实资源；境界悬殊仅可相识至15好感。每对五年一次，每名弟子本场最多2次。')+marketSession24().local.map(r=>{let h=marketHero24(r.key);if(!h||h===n)return '';let ig=lifeGen14(h),block=marketLocalGreetBlock24(h,n,ig,jg),a=h.life.friends[j]||0,b=n.life.friends[h.i]||0,gain=marketGreetGain24(h,n);return card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para('双方情谊 '+a+'/100 · '+b+'/100 · 本场剩余 '+marketGreetLeft24(h)+' / '+marketGreetLeft24(n)+' 次')+para(h.marketGreetLast24?.peer===personalKey24(n)?h.marketGreetLast24.text:'')+(block?para('暂不可结交：'+block):btn('确认论道 · 好感 +'+(marketGreetIncrease24(h,n,a)-a)+' / +'+(marketGreetIncrease24(n,h,b)-b),'marketLocalGreet24('+[h.i,ig,j,jg].join(',')+')',true))) }).join('')+btn('返回名册','marketAttendees24()'))
}
function marketLocalGreet24(i,ig,j,jg){
 let h=G.people[i],n=G.people[j],block=marketLocalGreetBlock24(h,n,ig,jg);if(block)return note(block);
 let m=market22();m.greetCooldown24??={};let pair=[personalKey24(h),personalKey24(n)].sort().join('|'),a=h.life.friends[j]||0,b=n.life.friends[i]||0,gain=marketGreetGain24(h,n);
 m.greetCooldown24[pair]=G.year+5;marketGreetUse24(h);marketGreetUse24(n);h.life.friends[j]=marketGreetIncrease24(h,n,a,gain);n.life.friends[i]=marketGreetIncrease24(n,h,b,gain);
 let msg='同门结交成功 · '+names(i)+' '+a+'→'+h.life.friends[j]+' / '+names(j)+' '+b+'→'+n.life.friends[i];
 h.marketGreetLast24={peer:personalKey24(n),text:msg};n.marketGreetLast24={peer:personalKey24(h),text:msg};chapter(h,msg);chapter(n,msg);save(true);marketLocalGreetMenu24(j,jg);note(msg)
}
// Personal, generation-scoped acquaintances in all three worlds.
// Progress and cooldowns are per disciple across all contacts, not per menu/visit. No new stones are created.
function realmAffinityRef23(h,n){return lifeGen14(h)+':'+n.id+':'+lifeGen14(n)}
function realmAffinityRecord23(h,n,create=false){
 if(!h||!n||!Number.isInteger(n.id)||n.id<0||G.npcs15[n.id]!==n)return null;
 if(!h.affinity23||typeof h.affinity23!=='object'||Array.isArray(h.affinity23)){if(!create)return null;h.affinity23={}}
 let key=realmAffinityRef23(h,n),r=h.affinity23[key];
 if(!r&&create)r=h.affinity23[key]={score:0,next:0,visits:0,last:'尚未谋面'};
 return r||null
}
function realmAffinity23(h,n){return Math.max(0,Math.min(100,Number(realmAffinityRecord23(h,n)?.score)||0))}
function realmAffinityLabel23(score){return score>=90?'生死之交':score>=70?'莫逆之交':score>=40?'知己':score>=15?'相识':score>0?'初识':'陌生'}
function realmAffinityMax23(n){return Math.max(0,...G.people.filter(h=>!h.fallen).map(h=>realmAffinity23(h,n)))}
function realmAffinityBlock23(h,n,context='visit'){
 if(!h||!n||h.fallen||n.fallen||G.npcs15[n.id]!==n||remaining(h)<=0||remaining(n)<=0)return '此世已终结';
 if((h.world||0)!==(n.world||0)||plane()!==(n.world||0)||G.open<(n.world||0))return '须亲临同一界域';
 if(context==='auction'&&(typeof marketAttends24!=='function'||!marketAttends24(n)))return '对方已离开本场拍卖会';
 if(context==='auction'&&(typeof marketLocalAttends24==='function'&&!marketLocalAttends24(h)))return '本宗弟子尚未报名或已离席';
 if(h.realmJourney34||h.deep19||h.rolling||injured(h)||h.hp<=0||n.rest>0||n.study19!=null)return '双方须健康且非闭关，待出关或疗伤后再访';
 if(riftActive14||spar15||modal==='cup')return '须先结束当前斗法页面';
 let r=realmAffinityRecord23(h,n);
 if(context==='auction'){
  if(realmAffinity23(h,n)>=marketGreetCap24(h,n))return Math.abs(h.lv-n.lv)>2?'境界悬殊，仅可礼貌相识至15好感；缩小境界差后再深交':'好感已满';
  if(G.year<(r?.auctionNext24||0))return '本人与其的会场结交冷却：第 '+r.auctionNext24+' 年';
  if(marketGreetLeft24(h)<=0)return '本场结交次数已用完（每名弟子2次）';
  return '';
 }
 if(Math.abs(h.lv-n.lv)>2)return '境界相差过大，暂无机缘';
 let until=Math.max(h.affinityNext23||0,r?.next||0);
 if(G.year<until)return '下次寻访：第 '+until+' 年';
 return '';
}
// Auction courtesies do not spend ordinary seeking cooldown or award cultivation/books.
function marketGreetState24(h){
 let s=typeof marketSession24==='function'?marketSession24():null,round=s?.round??Math.floor(G.year/10),gen=lifeGen14(h),world=plane(),r=h.marketGreet24;
 return r&&r.round===round&&r.gen===gen&&r.world===world?r:{round,gen,world,used:0};
}
function marketGreetLeft24(h){return Math.max(0,2-(marketGreetState24(h).used||0))}
function marketGreetUse24(h){let r=marketGreetState24(h);r.used=(r.used||0)+1;h.marketGreet24=r}
function marketGreetGain24(h,n){return [10,8,5][Math.abs(h.lv-n.lv)]??3}
function marketGreetCap24(h,n){return Math.abs(h.lv-n.lv)>2?15:100}
function marketGreetIncrease24(h,n,score,amount=marketGreetGain24(h,n)){return Math.max(score,Math.min(marketGreetCap24(h,n),score+amount))}
function auctionAffinitySuccess24(h,n,kind='会场结交',amount=marketGreetGain24(h,n)){
 let r=realmAffinityRecord23(h,n,true),before=realmAffinity23(h,n);
 r.score=marketGreetIncrease24(h,n,before,amount);r.auctionNext24=G.year+10;r.visits=(r.visits||0)+1;marketGreetUse24(h);
 let msg=kind+'成功 · '+names(h.i)+' 与 '+n.name+' · 好感 +'+(r.score-before)+'（'+before+' → '+r.score+'/100）';
 r.last='第'+G.year+'年 · '+msg;chapter(h,msg);chron15(n,msg);return msg;
}
function affinityBusy24(h){return !socialReady14(h)||!free19(h)||h.bindPending13||h.mode==='做工'||h.path?.length}
function realmAffinityChance23(h,n){let d=Math.abs(h.lv-n.lv),score=realmAffinity23(h,n);return Math.min(95,[75,48,18][d]+Math.floor(score/4)+(h.bio.grade>=3?5:0))}
function realmAffinityVisit23(i,id,gen,gift=false,automatic=false,heroGen=undefined,context='visit'){
 let h=G.people[i],n=G.npcs15[id];
 if(!n||lifeGen14(n)!==gen||!h||(heroGen!=null&&lifeGen14(h)!==heroGen))return automatic?false:note('缘分已变，请重新查看生平');
 let block=realmAffinityBlock23(h,n,context);if(block)return automatic?false:note(block);
 if(context==='auction'){
  if(gift)return note('会场只需当面或传讯结交，无需馈赠');
  let msg=auctionAffinitySuccess24(h,n);save(true);if(!automatic){auctionAffinityMenu24(id,gen);note(msg)}return true;
 }
 let cost=3+h.lv;
 if(gift&&(!realmAffinity23(h,n)||G.scroll<cost||realmAffinity23(h,n)>=100))return note('须已相识且好感未满，并备足典籍');
 let r=realmAffinityRecord23(h,n,true),before=realmAffinity23(h,n),gap=Math.abs(h.lv-n.lv);
 h.affinityNext23=G.year+5;r.next=G.year+10;r.visits=(r.visits||0)+1;
 let ok=gift||roll(100)<realmAffinityChance23(h,n),msg;
 if(!ok){msg='寻访未遇或无缘论道';}
 else{
  if(gift)G.scroll-=cost;
  let add=gift?8:[12,8,4][gap]+roll(4);
  r.score=Math.min(100,before+add);msg=(gift?'赠典籍':'机缘论道')+' · 好感 +'+(r.score-before)+'（'+r.score+'/100）';
  if(!gift&&gap<=1&&!affinityBusy24(h)){
   // Modest progress, strictly capped at the disciple's current cultivation limit.
   let xp=Math.min(Math.max(0,limit(h)-h.xp),Math.max(1,Math.floor(limit(h)*(r.score>=40?.012:.005))));
   h.xp+=xp;if(xp)msg+=' · 修为 +'+xp;
   // Learning comes from the NPC's real library; never above the recipient's actual realm.
   if(r.score>=70&&G.year>=(h.affinityBookAt23||0)){
    let ids=n.scrolls.filter(j=>codex13[j]&&!known14(j)&&codex13[j].rank<=step11(h)&&codex13[j].rank<=step11(n));
    let j=ids.sort((x,y)=>codex13[y].rank-codex13[x].rank)[0];
    if(j!=null&&receive14(j,{source:'知己授法',rank:Math.min(step11(h),step11(n)),peer:n.id,gen:lifeGen14(n)})){h.affinityBookAt23=G.year+30;msg+=' · 获授《'+books[j]+'》'}
   }
  }
 }
 r.last='第'+G.year+'年 · '+msg;
 chapter(h,'与'+n.name+' · '+msg);chron15(n,'与'+names(h.i)+' · '+msg);
 save(true);if(!automatic){if(context==='auction')auctionAffinityMenu24(id,gen);else if(id<288)outsider15(id,i);else realmPeerBio14(id);note(msg)}return ok;
}
function realmAffinityTick23(){
 // Preserve actual contacts through ascension, but discard old lives/retired NPC generations.
 for(let h of G.people)if(h.affinity23&&typeof h.affinity23==='object'){
  for(let k of Object.keys(h.affinity23)){let [hg,id,ng]=k.split(':').map(Number),n=G.npcs15[id];if(hg!==lifeGen14(h)||!n||ng!==lifeGen14(n))delete h.affinity23[k]}
 }
 if(G.year%5!==0)return;
 let candidates=[];
 let peers=plane()?G.npcs15.filter(n=>n.world===plane()):G.npcs15.slice((G.area14||0)*48,((G.area14||0)+1)*48);
 for(let h of G.people)for(let n of peers)if(!realmAffinityBlock23(h,n))candidates.push([h,n]);
 if(!candidates.length||roll(100)>=55)return;
 // Prefer familiar contacts sometimes, also leave room for chance encounters.
 let known=candidates.filter(([h,n])=>realmAffinity23(h,n)>0&&realmAffinity23(h,n)<100);
 let pool=known.length&&roll(100)<65?known:candidates.filter(([h,n])=>realmAffinity23(h,n)<100);
 if(!pool.length)return;let [h,n]=pool[roll(pool.length)];realmAffinityVisit23(h.i,n.id,lifeGen14(n),false,true,lifeGen14(h));
}
function realmAffinityPanel23(n,context='visit'){
 if(context==='auction')return auctionGreetRows24(n);
 let same=G.people.filter(h=>!h.fallen&&((h.world||0)===(n.world||0)||realmAffinity23(h,n)>0));
 return card('<b>机缘结交 · 好感度</b>'+para('0 陌生 · 15 相识 · 40 知己 · 70 莫逆 · 90 生死之交。每名弟子5年寻访一次，同一人10年一次；相差两个大境界只能结交；相差不超过一个大境界且空闲才可论道增修为，70好感有机会获授合阶功法。健康忙碌者可通过传讯建立情谊，不打断工作、历练或扣战斗资源。')+(!same.length?para('尚无弟子亲临此界。'):'')+
 same.map(h=>{let score=realmAffinity23(h,n),r=realmAffinityRecord23(h,n),block=realmAffinityBlock23(h,n,context),args=[h.i,n.id,lifeGen14(n)],hg=lifeGen14(h),suffix=context==='auction'?",\'auction\'":'',cmd='realmAffinityVisit23('+args+',false,false,'+hg+suffix+')';
 return '<div class=row><b>'+names(h.i)+' · '+stage(h)+'</b><small>'+realmAffinityLabel23(score)+' '+score+'/100</small></div>'+track(score,100)+(r?.last?para(r.last):'')+para(Math.abs(h.lv-n.lv)===2?'当前仅可结交；境界差缩至一境后解锁修为与授法。':Math.abs(h.lv-n.lv)<=1&&affinityBusy24(h)?'当前正在忙碌，本次只结交，不获得修为或授法。':Math.abs(h.lv-n.lv)<=1&&score===100?'好感已满，手动寻访仍有论道、合阶授法机会。':Math.abs(h.lv-n.lv)<=1?'当前境界符合论道条件。':'境界相差过大。')+(block?para(block):group(btn((affinityBusy24(h)?'传讯结交 · ':'寻访论道 · ')+realmAffinityChance23(h,n)+'%',''+cmd,true)+(score>0&&score<100?btn('馈赠典籍 ×'+(3+h.lv),'realmAffinityVisit23('+args+',true,false,'+hg+suffix+')') :'')));
 }).join(''))
}

// A successfully resolved existing regional encounter can create a real relationship with its named NPC.
function realmAffinityEvent23(n){
 if(!n||G.npcs15[n.id]!==n)return '';
 let h=G.people.filter(h=>!realmAffinityBlock23(h,n)&&realmAffinity23(h,n)<100).sort((a,b)=>Math.abs(a.lv-n.lv)-Math.abs(b.lv-n.lv)||realmAffinity23(b,n)-realmAffinity23(a,n))[0];
 if(!h)return '';
 let r=realmAffinityRecord23(h,n,true),old=realmAffinity23(h,n);
 r.score=Math.min(100,old+Math.max(4,12-Math.abs(h.lv-n.lv)*4));r.visits=(r.visits||0)+1;r.next=G.year+10;h.affinityNext23=G.year+5;
 let msg='奇遇结交 · 好感 +'+(r.score-old)+'（'+r.score+'/100）';r.last='第'+G.year+'年 · '+msg;
 chapter(h,'与'+n.name+' · '+msg);chron15(n,'与'+names(h.i)+' · '+msg);return '；'+names(h.i)+'结交'+n.name
}
function realmContacts23(i){
 let h=G.people[i];if(!h||h.fallen)return peopleMenu();
 let rows=G.npcs15.filter(n=>realmAffinity23(h,n)>0).sort((a,b)=>realmAffinity23(h,b)-realmAffinity23(h,a));
 panel(names(i)+' · 结交录',para('同一人跨界飞升仍保留情谊；坐化、转世或继任后不继承前世好感。')+(rows.length?rows.map(n=>{let score=realmAffinity23(h,n);return card('<b>'+n.name+' · '+n.sect+'</b>'+para(planes[n.world]+' · '+stage(n)+' · '+realmAffinityLabel23(score)+' '+score+'/100')+track(score,100)+para(realmAffinityRecord23(h,n).last)+btn('生平 / 寻访',(n.id<288?'outsider15(':'realmPeerBio14(')+n.id+')'))}).join(''):para('尚无三界知交，可前往本界寻访，也可能于山野奇遇结识。'))+group(btn('人界六州','provinces14()')+btn('本界外宗','realmPeers14('+(h.world||0)+')')+btn('弟子详情','profile('+i+',3)')))
}

function auctionGreetRows24(n){
 let rows=G.people.filter(h=>!h.fallen&&((h.world||0)===(n.world||0)||realmAffinity23(h,n)>0));
 return card('<b>本场结交 · 每名弟子2次</b>'+para('合法会面必定增加好感，同一对修士十年一次。境界相差超过两个大境界仅可礼貌相识（好感上限15），其余可正常结交，但只增情谊，不赠修为或功法。与寻访共用好感记录，普通寻访概率及冷却独立。')+(!rows.length?para('本宗尚无本界在世弟子。'):'')+rows.map(h=>{
  let score=realmAffinity23(h,n),r=realmAffinityRecord23(h,n),block=realmAffinityBlock23(h,n,'auction'),gain=marketGreetIncrease24(h,n,score)-score,args=[h.i,n.id,lifeGen14(n)];
  return '<div class=row><b>'+names(h.i)+' · '+stage(h)+'</b><small>'+realmAffinityLabel23(score)+' '+score+'/100</small></div>'+track(score,100)+(r?.last?para(r.last):'')+para('本场剩余 '+marketGreetLeft24(h)+' 次 · '+(affinityBusy24(h)?'传讯委托':'本人参与'))+(block?para('暂不可结交：'+block):btn('确认结交 · 好感 +'+gain,'realmAffinityVisit23('+args+',false,false,'+lifeGen14(h)+",'auction')",true))
 }).join(''))
}

// Auction uses the same generation, world and cooldown record, never a separate farm.
function auctionAffinityPanel24(n){
 if(!n||G.npcs15[n.id]!==n||typeof marketAttends24!=='function'||!marketAttends24(n))return '';
 return btn('结交 / 选弟子 · 最高好感 '+realmAffinityMax23(n),'auctionAffinityMenu24('+n.id+','+lifeGen14(n)+')',true)
}
function auctionAffinityMenu24(id,gen){
 let n=G.npcs15[id];if(!n||lifeGen14(n)!==gen||typeof marketAttends24!=='function'||!marketAttends24(n))return note('对方已离开本场拍卖会');
 panel('拍卖会结交 · '+n.name,card('<b>'+n.sect+' · '+stage(n)+'</b>'+para('本场修士传讯相识；确认结交必定提升好感，不因重新打开会场重置。'))+realmAffinityPanel23(n,'auction')+group(btn('返回出席名册','marketAttendees24()')+btn('返回拍卖','auction()')))
}
function auctionAffinityTrade24(h,n){
 if(!h||!n||realmAffinityBlock23(h,n,'auction'))return false;
 auctionAffinitySuccess24(h,n,'公平交易',3);return true;
}
// Every disciple patrols their own actual world. Background patrols use the same
// combat, gear and reward functions as the displayed front, with regional state
// temporarily selected. A save is never allowed during that scoped switch.
let patrolContext23=null,patrolSave23=false;
function patrolWorld23(h){return h?.world||0}
function remotePatrolBusy23(h){return !!h&&Number.isInteger(h.remotePatrol23)}
function patrolStates23(){
 if(!Array.isArray(G.patrolWorlds23))G.patrolWorlds23=[];
 for(let p=0;p<3;p++)if(!G.patrolWorlds23[p]||typeof G.patrolWorlds23[p]!=='object')G.patrolWorlds23[p]={front:null,next:0,turn:0,wins:0,losses:0,last:''};
 return G.patrolWorlds23
}
function patrolFront23(p){return {id:0,team:[],mob:[],phase:'待命',wait:0,kind:0,type:0,charge:0,finished:-60,remoteWorld23:p,angle:0,cx:225,cy:450}}
function scopedPatrol23(p,fn){
 let d=G.pages?.[p];if(!d||p===plane()||patrolContext23!==null)return;
 let view=plane(),saved=snapshot(),fronts=G.fronts,oldF=F,queue=G.queue,bonds=G.bonds,oldBugs=G.bugTeams22,oldBug=G.active17,oldParticles=particles,oldActive=G.pet,oldLv=G.lv,oldArea=G.area14;
 patrolContext23=p;patrolSave23=false;
 try{
  for(let k of regional)G[k]=d[k];for(let k of politics)G.over[k]=d[k];
  G.plane=p;G.fronts=[patrolStates23()[p].front];F=G.fronts[0];G.queue=[];G.bonds=[-1];G.bugTeams22=[-1];G.active17=-1;G.pet=-1;G.lv=Array(30).fill(1);particles=[];G.area14=oldArea;
  G.tracks=Array.from({length:30},(_,j)=>G.tracks?.[j]||0);applyNames();
  return fn();
 }finally{
  for(let k of regional)d[k]=G[k]??null;for(let k of politics)d[k]=G.over[k]??null;
  for(let k of regional)G[k]=saved[k];for(let k of politics)G.over[k]=saved[k];
  G.plane=view;G.fronts=fronts;F=oldF;G.queue=queue;G.bonds=bonds;G.bugTeams22=oldBugs;G.active17=oldBug;G.pet=oldActive;G.lv=oldLv;G.area14=oldArea;particles=oldParticles;applyNames();
  let flush=patrolSave23;patrolContext23=null;patrolSave23=false;if(flush)save(true);
 }
}
function patrolEligible23(h,p,queue=false){return patrolWorld23(h)===p&&canTakeTask14(h)&&!h.life?.locked&&h.life?.policy!==1&&!h.bindPending13&&remaining(h)>0&&(queue||h.hp>=hpmax(h)*.65)&&cap11(h)>=realmFloor37(p)}
function remoteIdle23(h,dt){
 if(remotePatrolBusy23(h)||h.line!=null||h.bindPending13||h.pillJob22||h.mode==='做工'||h.mode==='赴工')return false;
 h.path=[];h.pending=null;h.delay=0;h.mode='本界休整';
 if((h.remoteIdleAt23||0)<=G.time){if(startRealmWork34(h))return true;h.remoteIdleAt23=G.time+4;h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*.3));gain(h,4);}
 return true
}
function prepareRemote23(p,state){
 let d=G.pages[p],q=rankPatrolPlan25(p,d),pool=G.people.filter(h=>patrolEligible23(h,p)&&G.time-(h.lastPatrol22??-999)>=20),priority=q?pool.filter(h=>rankPatrolHealthy25(h,q)):[],limit=patrolLimit36(p);
 if(!pool.length)return;
 if(q&&priority.length>0&&d.zone!==q.z&&G.time>=(rankPatrolState25(p).holdUntil||0)){d.zone=q.z;log(planes[p]+' · 晋升优先迁往'+q.name)}
 let manual=patrolFixed36(p).filter(h=>pool.includes(h)),rankTarget=q&&d.zone===q.z&&priority.length>0&&!manual.length?q:null;
 let team=manual.length?manual:balancedTeam31((rankTarget?priority:pool).sort((a,b)=>(a.lastPatrol22??-999)-(b.lastPatrol22??-999)||step11(a)-step11(b)),limit,!!rankTarget);
 if(!rankTarget&&!manual.length){let elite=patrolElite34(p,pool);if(elite.length)team=elite}
 if(!team.length)return;
 // Prefer actual legal ranks; the median for 1/2-person teams is valid too.
 let min=realmFloor37(p),max=[G.link14?14:12,26,35][p],ranks=team.map(step11).sort((a,b)=>a-b),goal=Math.min(max,Math.max(min,ranks[Math.floor(ranks.length/2)]));
 let legal=team.map(cap11).sort((a,b)=>a-b);goal=Math.min(goal,legal[0]);if(goal<min)return;
 let type=rankTarget?rankTarget.type:(state.turn||0)%3;if(!rankTarget)state.turn=(state.turn||0)+1;goal=rankTarget?rankTarget.floor:Math.max(min,goal-(type===2?1:type===1?2:3));let f=patrolFront23(p);f.team=team.map(h=>h.i);f.type=type;f.rankHunt25=rankTarget;f.formWild=rankTarget?.boss?0:undefined;f.enemyRank=goal;f.enemyLv=Math.floor(goal/3);f.wantForm20=knownForm20(G.form)?G.form:0;f.phase='出村';f.started=G.time;state.front=f;
 for(let h of team){h.remotePatrol23=p;h.line=-1;h.mode=planes[p]+'巡猎';h.path=[];h.pending=null;h.slot=f.team.indexOf(h.i);h.strike=0;h.burn15=0;h.rescue=false;G.queue=G.queue.filter(i=>i!==h.i)}
 scopedPatrol23(p,()=>{try{for(let h of team)h.line=0;spawn()}finally{for(let h of team){h.line=-1;h.mode=planes[p]+'巡猎'}}});
 state.last='第 '+G.year+' 年 · '+team.map(h=>names(h.i)).join('、')+' 遭遇 '+charts[p][3][(d.zone||0)*3+type]+' · '+level11(goal)+(rankTarget?' · 晋升优先':'');
 save(true)
}
function reportPatrol37(p,ids,won){
 let s=patrolStates23()[p];s[won?'wins':'losses']=(s[won?'wins':'losses']||0)+1;
 s.last='第 '+G.year+' 年 · '+ids.map(names).join('、')+(won?' 胜利 · '+planes[p]+'已结算':' 败退 · 伤势已结算');
}
function runRemote23(p,state,dt){
 let f=state.front;if(!f?.team?.length)return;
 let ids=[...f.team];
 scopedPatrol23(p,()=>{
  for(let id of ids){let h=G.people[id];if(h&&!h.fallen)h.line=0}
  try{
   if(ids.some(id=>!G.people[id]||G.people[id].fallen||patrolWorld23(G.people[id])!==p)){endFight(false);return}
   let before=G.wins;F.charge=Math.min(100,F.charge+dt*15);tickFormation20(F);bossTick(dt);
   if(G.time>=(f.care23||0)){f.care23=G.time+3;for(let h of alive())autoPillCare21(h)}
   if(G.autopull&&squadHP(F)>0&&squadHP(F)<.22){F.escaped=true;endFight(false);F.escaped=false}else fight(dt);
   if(!f.team.length)reportPatrol37(p,ids,G.wins>before);
  }finally{
   for(let id of ids){let h=G.people[id];if(!h)continue;if(f.team.includes(id)){h.line=-1;h.mode=planes[p]+'巡猎'}else{delete h.remotePatrol23;h.line=null;h.path=[];h.pending=null;if(!h.fallen&&!injured(h))h.mode='本界休整';}}
  }
 });
 if(!f.team.length){state.front=null;state.next=G.time+12;save(true)}
}
function tickRemotePatrol23(dt){
 if(!G.pages)return;let states=patrolStates23();for(let p=0;p<=Math.min(2,G.open||0);p++){
  if(p===plane())continue;let d=G.pages[p];if(!d)continue;initRankClock14(d);let s=states[p];if(s.front?.team?.length){s.acc=(s.acc||0)+dt;if(s.acc>=.18){let delta=s.acc;s.acc=0;runRemote23(p,s,delta)}}else if(G.auto&&G.time>=(s.next||0)){s.next=G.time+2;prepareRemote23(p,s)}
 }
}
function promoteRemote23(p){
 let states=patrolStates23(),s=states[p],f=s.front;if(!f?.team?.length)return;
 // The visible front has finished before changing worlds, so transfer the
 // persisted battle rather than starting a second encounter.
 let target=G.fronts.find(v=>!v.team.length);if(!target)return;
 let id=target.id;Object.assign(target,f,{id,remoteWorld23:p});for(let [j,i] of target.team.entries()){
  let h=G.people[i];delete h.remotePatrol23;h.line=id;h.mode='讨妖';h.path=[];h.x=150+j*50;h.y=410+j*35;
 }
 for(let [j,m] of target.mob.entries()){m.homeX??=m.x;m.homeY??=m.y;m.x??=225;m.y??=450}
 s.front=null;s.next=G.time+12;F=G.fronts[0]
}
function patrolOverview23(){let states=patrolStates23();panel('三界独立历练',group(btn('精英小队培养','squadPlanMenu34()',true))+para('弟子只在自身飞升所属界域1–3人结队。其他界域继续真实交战，按当地境界、材料、妖王和功法掉落结算。切换视角不重置战斗；全宗暂停出征只暂停派新队。')+group(btn(G.auto?'暂停新出征':'恢复出征','G.auto=!G.auto;save();patrolOverview23()',G.auto)+btn('刷新战况','patrolOverview23()'))+planes.map((name,p)=>{let here=p===plane(),s=states[p],d=here?G:G.pages[p],fronts=here?G.fronts.filter(f=>f.team.length):s.front?[s.front]:[],people=G.people.filter(h=>!h.fallen&&patrolWorld23(h)===p);return card('<b>'+name+' · '+(here?'当前地图':p>G.open?'未开放':'独立历练')+'</b>'+para('在世弟子 '+people.length+' · 历史累计 '+(d?.towns||[]).map((t,j)=>charts[p][0][j]+' '+(t.wins||0)+'胜').join(' / '))+(p<=G.open?para(rankHuntText35(d,p))+para(rankPatrolText25(p)):'')+(fronts.length?fronts.map(f=>para(f.team.map(names).join('、')+' · '+level11(f.enemyRank||0)+' · '+(f.type===2?'妖王':f.type===1?'精英':'野怪')+' · '+f.phase)+para('队伍气血 '+Math.round(squadHP(f)*100)+'%')).join(''):para('等待合阶、健康且未被安排其他事务的弟子（1人即可出战）'))+para(s.last||'暂无独立战报')+(!here&&p<=G.open?btn('查看此界地图','shiftTo('+p+')',true):''))}).join('')+btn('返回出征调度','warRoom()'))}

function restorePatrol23(){
 let states=patrolStates23(),activeIds=new Set();
 for(let p=0;p<3;p++){let f=states[p].front;if(!f)continue;
  if(!validFront37(f,G)||(f.team.length<1||f.team.length>3||new Set(f.team).size!==f.team.length)||!Array.isArray(f.mob)||f.team.some(i=>!G.people[i]||G.people[i].fallen||patrolWorld23(G.people[i])!==p||activeIds.has(i)||G.fronts.some(v=>v.team.includes(i)))){states[p].front=null;continue}
  for(let i of f.team){let h=G.people[i];activeIds.add(i);h.remotePatrol23=p;h.line=-1;h.path=[];h.mode=planes[p]+'巡猎'}
 }
 for(let h of G.people)if(remotePatrolBusy23(h)&&!activeIds.has(h.i)){delete h.remotePatrol23;if(h.line===-1){h.line=null;h.path=[];h.mode=h.fallen?h.mode:'本界休整'}}
 if(states[plane()].front)promoteRemote23(plane());
}

// Promotion patrol scheduler. Town wins still come only from the normal
// victory/loot path; the planner merely selects a real reachable encounter.
function rankPatrolState25(p=plane()){
 G.rankPatrol25??={};return G.rankPatrol25[p]??={enabled:true,holdUntil:0,retryAt:0,key:''}
}
function rankPatrolEnabled25(p=plane()){return rankPatrolState25(p).enabled!==false}
function rankPatrolToggle25(){let s=rankPatrolState25();s.enabled=!rankPatrolEnabled25();fundingCache29.key='';if(s.enabled)s.holdUntil=0;save(true);regions()}
function rankPatrolPlan25(p=plane(),d=p===plane()?G:G.pages?.[p]){
 if(!d||!rankPatrolEnabled25(p)||!G.auto)return null;
 let q=rankPlan14((d.grade||0)+1,p),towns=d.towns;if(!q||!towns?.[q.zone])return null;
 let {needWins,needBoss}=rankHuntProgress35(d,p);
 if(!needWins&&!needBoss)return null;
 let z=q.zone,prereq=false;
 // A later region needs real wins and one resident boss at each previous region.
 for(let j=0;j<q.zone;j++)if((towns[j]?.wins||0)<3||!rankBossWins14(towns[j])){z=j;prereq=true;needWins=Math.max(0,3-(towns[j]?.wins||0));needBoss=Math.max(0,1-rankBossWins14(towns[j]));break}
 let state=rankPatrolState25(p),key=[d.grade,z,prereq?1:0].join(':');
 if(state.key!==key){state.key=key;state.retryAt=0}
 let floor=prereq?realmFloor37(p):rankHuntFloor35(q),ceiling=[G.link14?14:12,26,35][p];
 if(floor>ceiling)return null;
 let inflight=p===plane()?G.fronts.some(f=>f.team.length&&f.rankHunt25?.key===key&&f.type===2):false;
 let boss=needBoss>0&&!inflight&&G.time>=(state.retryAt||0);
 return {p,z,floor,needBoss,needWins,prereq,key,boss,type:boss?2:0,name:charts[p][0][z],bossName:charts[p][3][z*3+2]}
}
function rankPatrolQualified25(h,q){
 return !!q&&!!h&&!h.fallen&&patrolWorld23(h)===q.p&&!h.life?.locked&&h.life?.policy!==1&&!h.bindPending13&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&step11(h)>=q.floor&&remaining(h)>0
}
function rankPatrolHealthy25(h,q){return rankPatrolQualified25(h,q)&&canTakeTask14(h)&&h.hp>=hpmax(h)*.72}
function rankManual25(){return !!G.mark||G.huntPair>0||!!G.alarm&&!G.alarm.engaged||G.over.target!=null||G.order16!=null||G.orders?.length>0}
function rankPatrolLocal25(){let q=rankPatrolPlan25();return q&&G.zone===q.z&&!rankManual25()?q:null}
function rankPatrolDestination25(){
 if(patrolContext23!==null||G.travel!=null||G.next14!=null||G.newPlane!=null)return null;
 let q=rankPatrolPlan25();if(!q||G.zone===q.z||rankManual25()||G.time<(rankPatrolState25().holdUntil||0)||!G.people.some(h=>rankPatrolQualified25(h,q)))return null;
 // Never interrupt a specifically assigned production task.
 if(G.people.some(h=>patrolWorld23(h)===plane()&&!h.fallen&&(h.life?.locked||h.life?.policy===1)&&['赴工','做工'].includes(h.mode)))return null;
 return unlocked(q.z)?q:null
}
function rankPatrolTravel25(){
 let q=rankPatrolDestination25();if(!q)return false;
 // Stop adding new expeditions and new workshop orders; let paid production and
 // active fights finish before moving, so materials are never silently consumed.
 if(active()||G.people.some(h=>patrolWorld23(h)===plane()&&!h.fallen&&h.mode==='做工'))return true;
 log('宗门晋升 · 优先前往'+q.name+'完成'+(q.prereq?'驻地解锁':'晋升考核'));travel(q.z);return true
}
function rankPatrolOutcome25(f,win){let q=f.rankHunt25;if(!q||f.type!==2)return;let s=rankPatrolState25(q.p);if(!win)s.retryAt=Math.max(s.retryAt||0,G.time+36);else s.retryAt=0}
function rankPatrolText25(p=plane()){
 let s=rankPatrolState25(p),q=rankPatrolPlan25(p);if(!rankPatrolEnabled25(p))return '晋升优先已关闭，正常巡猎';
 if(!q)return G.auto?'当前晋升战绩无缺口，正常巡猎':'已暂停出征';
 let n=G.people.filter(h=>rankPatrolQualified25(h,q)).length,ready=G.people.filter(h=>rankPatrolHealthy25(h,q)).length;
 return q.name+' · '+(q.prereq?'解锁前置':'晋升考核')+' · 缺'+q.needWins+'场巡猎 / '+q.needBoss+'场首领 · '+rankStage14(q.floor)+'以上 · 合阶弟子 '+n+' 人，当前健康空闲 '+ready+' 人'+(n<1?'；等待本界合阶弟子，仍进行平时历练':ready<3?'；人数不足三人亦可出战，首领风险较高':q.needBoss&&G.time<(s.retryAt||0)?'；首领败退冷却，先巡猎':'')+(p===plane()&&G.zone!==q.z&&G.time<(s.holdUntil||0)?'；掌门手动留驻，暂不迁移':'')
}
// 私产：以入门弟子序号和轮回世代分账。只允许从持有者钱包划转，不凭空增加灵石。
function personalKey24(h){return h&&Number.isInteger(h.i)?'disciple:'+h.i+':'+lifeGen14(h):null}
function personalState24(){return G.personal24??={accounts:{},lastYear:-1,cursor:0}}
function personalResolve24(keyOrHero){
 let key=typeof keyOrHero==='string'?keyOrHero:personalKey24(keyOrHero),m=/^disciple:(\d+):(\d+)$/.exec(key||'');if(!m)return null;
 let h=G.people[Number(m[1])],gen=Number(m[2]);if(!h||!Number.isSafeInteger(gen)||gen>lifeGen14(h)||key!=='disciple:'+h.i+':'+gen)return null;
 return {key,h,current:gen===lifeGen14(h)&&!h.fallen,gen}
}
function personalAccount24(keyOrHero){
 let r=personalResolve24(keyOrHero);if(!r)return null;
 let a=personalState24().accounts[r.key];
 if(!a){a=personalState24().accounts[r.key]={name:r.gen===lifeGen14(r.h)?names(r.h.i):'弟子 '+(r.h.i+1)+' 前世',wallet:[0,0,0,0],items:[],log:[],runs:r.h.life?.runs||0,battles:r.h.battles||0}}
 a.wallet??=[0,0,0,0];a.items??=[];a.log??=[];return a
}
function personalWallet24(keyOrHero){return personalAccount24(keyOrHero)?.wallet||[0,0,0,0]}
function personalItems24(keyOrHero){return personalAccount24(keyOrHero)?.items||[]}
function personalGear24(keyOrHero){return personalItems24(keyOrHero)}
function personalAccountName24(key){let r=personalResolve24(key),a=personalAccount24(key);return a?a.name+' · 第'+(r.gen+1)+'世'+(r.current?'':'（遗产）'):'未知账户'}
function personalValidAmount24(grade,qty){return Number.isInteger(grade)&&grade>=0&&grade<4&&Number.isSafeInteger(qty)&&qty>0}
function personalRecord24(a,grade,delta,why){a.log.unshift({year:G.year,grade,delta,why});a.log.length=Math.min(40,a.log.length)}
function personalDebit24(keyOrHero,grade,qty,why='私产支出'){
 let r=personalResolve24(keyOrHero);if(!r?.current||!personalValidAmount24(grade,qty))return false;
 let a=personalAccount24(r.key);if(a.wallet[grade]<qty)return false;a.wallet[grade]-=qty;personalRecord24(a,grade,-qty,why);return true
}
function personalCredit24(keyOrHero,grade,qty,why='私产入账'){
 let a=personalAccount24(keyOrHero);if(!a||!personalValidAmount24(grade,qty)||!Number.isSafeInteger(a.wallet[grade]+qty))return false;
 a.wallet[grade]+=qty;personalRecord24(a,grade,qty,why);return true
}
function personalTotal24(){return Object.values(personalState24().accounts).reduce((n,a)=>n+(a.wallet||[]).reduce((s,q,j)=>s+q*stoneValues14[j],0),0)}
function personalReserve24(grade){
 let req=G.people.filter(h=>!h.fallen&&h.sub<2).map(subCost14).filter(r=>r.grade===grade).reduce((m,r)=>Math.max(m,r.qty),0);
 return Math.max([40,12,6,1][grade],req)
}
function personalSectCredit24(grade,qty){G.stoneWallet14[grade]+=qty;G.cash=G.stoneWallet14.reduce((s,n,j)=>s+n*stoneValues14[j],0)}
function personalGrant24(h,grade,qty,why='宗门拨付'){
 if(!personalResolve24(h)?.current||!personalValidAmount24(grade,qty))return false;
 syncStoneWallet14();if(G.stoneWallet14[grade]-qty<personalReserve24(grade))return false;
 if(!takeSubStone14({grade,qty}))return false;
 if(!personalCredit24(h,grade,qty,why)){personalSectCredit24(grade,qty);return false}Y42.account(qty,'宗库',names(h.i),why+' · '+stoneNames14[grade]);return true
}
function personalReturn24(h,grade,qty){
 syncStoneWallet14();if(!personalDebit24(h,grade,qty,'自愿回缴宗门'))return false;personalSectCredit24(grade,qty);Y42.account(qty,names(h.i),'宗库','回缴 · '+stoneNames14[grade]);return true
}
function personalClaim24(key){
 let r=personalResolve24(key),a=personalAccount24(key);if(!r||r.current||!a)return false;
 syncStoneWallet14();let did=false;
 for(let j=0;j<4;j++){let q=a.wallet[j];if(!q)continue;a.wallet[j]=0;personalSectCredit24(j,q);personalRecord24(a,j,-q,'遗产归宗');Y42.account(q,a.name,'宗库','遗产 · '+stoneNames14[j]);did=true}return did
}
function personalAnnual24(){
 let p=personalState24();if(p.lastYear===G.year)return;p.lastYear=G.year;
 let living=G.people.filter(h=>!h.fallen),budget=24;if(!living.length)return;
 syncStoneWallet14();let reserve=Math.max(personalReserve24(0),Math.min(200,Math.ceil(veinReserve14(0)*.15)),fundingGoal29());budget=Math.min(budget,Math.max(0,G.stoneWallet14[0]-reserve));
 for(let k=0;k<living.length;k++){
  let h=living[(p.cursor+k)%living.length],a=personalAccount24(h),runs=h.life?.runs||0,battles=h.battles||0;
  let contribution=Math.max(0,runs-a.runs)+Math.max(0,battles-a.battles)+Number(veinGuardBusy14(h)||puppetBusy14(h));
  a.runs=runs;a.battles=battles;
  let qty=Math.min(budget,4,1+Math.min(3,contribution));if(qty&&personalGrant24(h,0,qty,contribution?'年度贡献津贴':'年度弟子津贴'))budget-=qty
 }
 p.cursor=(p.cursor+1)%living.length
}
function personalStoneText24(wallet){return stoneNames14.map((n,i)=>n+' ×'+(wallet[i]||0)).join(' · ')}
function personalHandIn24(key,id){
 let r=personalResolve24(key),a=personalAccount24(key);if(!r||!a)return false;
 let at=a.items.findIndex(e=>e.id===id);if(at<0||G.bag.length>=72)return false;
 let e=a.items[at];if(!e||e.bound||e.lock||pending(e))return false;
 a.items.splice(at,1);delete e.personalOwner24;G.bag.push(e);G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q);return true
}
function personalHandInUI24(key,id){
 if(!personalHandIn24(key,id))return note('法器锁定、绑定或宗门宝库已满；未移动或熔炼');
 save(true);let r=personalResolve24(key);if(r.current)personalMenu24(r.h.i);else personalEstates24();note('法器已原样归入宗门宝库')
}
// Personal purchases are usable equipment, not just merchandise. Removing/replacing
// equipped private items returns them to their same-generation account.
function returnPersonalGear24(h,e){
 if(!e)return;
 if(e.personalOwner24===personalKey24(h)){let items=personalGear24(h);if(!items.some(v=>v.id===e.id))items.push(e)}
 else{delete e.personalOwner24;G.bag.push(e)}
}
function equipPersonalGear24(i,id){
 let h=G.people[i],items=personalItems24(h),j=items.findIndex(e=>e.id===id),e=items[j];
 if(!h||!e||!canWear(h,e)||!canChangeGear22(h)||e.lock||e.bound||pending(e))return note('须归峰、法器合阶且未锁定');
 let old=h.gear?.[e.k];if(old&&(old.lock||pending(old)))return note('原法器须先解锁或处理候选');
 if(old&&old.personalOwner24!==personalKey24(h)&&G.bag.length>=72)return note('宗门宝库已满，先腾出公库原法器的空间');
 items.splice(j,1);e.personalOwner24=personalKey24(h);h.gear[e.k]=e;returnPersonalGear24(h,old);
 if(h.keep15)delete h.keep15[e.k];h.hp=Math.min(h.hp,hpmax(h));save(true);personalMenu24(i);note('已装备私人法器；卸下将返还个人储物袋')
}
function personalGearCards24(key){
 let items=personalItems24(key),r=personalResolve24(key);
 return items.length?items.map(e=>card(itemText(e)+(r?.current?gearPreview33(r.h,e):'')+(e.lock||e.bound||pending(e)?para('锁定 / 绑定 / 待处理，保留原账户'):group((r?.current&&canWear(r.h,e)?btn('装备 · '+ratingDeltaText33(gearRatingDelta33(r.h,e)),'equipPersonalGear24('+r.h.i+','+e.id+')',true):'')+btn('交归宗门',"personalHandInUI24('"+key+"',"+e.id+")"))))).join(''):para('暂无私人法器')
}
function personalMenu24(i){
 let h=G.people[i];if(!h||h.fallen)return personalEstates24();
 let a=personalAccount24(h);syncStoneWallet14();panel(names(i)+' · 私人灵石',card('<b>独立个人账户</b>'+para(personalStoneText24(a.wallet))+para('第 '+(lifeGen14(h)+1)+' 世 · 宗门钱包与个人钱包分别记账。年度津贴按本年生产、历练与驻守贡献，从宗门矿石余额真实拨付。每人年度1–4初品、全宗最多24初品；自动多留一份经营储备，余额不足则不拨付。')+group(btn('拍卖会个人交易','marketPersonalMenu24('+i+','+lifeGen14(h)+')',true)+btn('遗产管理','personalEstates24()')+btn('返回人物','profile('+i+')')))+card('<b>宗门钱包</b>'+para(personalStoneText24(G.stoneWallet14))+para('拨付后保留突破所需各品阶最低库存，不拆高阶。')+stoneNames14.map((name,j)=>card('<b>'+name+'</b> · 宗门保留 '+personalReserve24(j)+group(btn('拨付 1','personalTransferUI24('+i+','+j+',1,true)',G.stoneWallet14[j]>personalReserve24(j))+btn('拨付 10','personalTransferUI24('+i+','+j+',10,true)',G.stoneWallet14[j]>=personalReserve24(j)+10)+btn('回缴 1','personalTransferUI24('+i+','+j+',1,false)',a.wallet[j]>=1)+btn('回缴 10','personalTransferUI24('+i+','+j+',10,false)',a.wallet[j]>=10)))).join(''))+card('<b>私人储物袋</b>'+personalGearCards24(personalKey24(h)))+card('<b>私人古宝</b>'+privateAncientCards24(personalKey24(h)))+card('<b>最近私产流水</b>'+(a.log.length?a.log.slice(0,15).map(x=>para(x.year+' 年 · '+x.why+' '+(x.delta>0?'+':'')+x.delta+' '+stoneNames14[x.grade])).join(''):para('暂无流水'))))
}
function personalTransferUI24(i,grade,qty,out){let h=G.people[i];if(!h||h.fallen)return;let ok=out?personalGrant24(h,grade,qty):personalReturn24(h,grade,qty);if(!ok)return note('余额不足或将低于宗门突破储备');save(true);personalMenu24(i);note(out?'已拨至个人钱包':'已回缴宗门')}
function personalRoster24(){
 syncStoneWallet14();let live=G.people.filter(h=>!h.fallen),wallet=[0,0,0,0];for(let h of live)personalWallet24(h).forEach((v,j)=>wallet[j]+=v);
 panel('弟子私产总览',card('<b>宗门公库</b>'+para(personalStoneText24(G.stoneWallet14))+para('在世个人账户合计：'+personalStoneText24(wallet))+para('全部世代私产折算 '+personalTotal24()+' 初品（不计托管竞价）；与宗门灵石独立。')+group(btn('私人遗产','personalEstates24()')+btn('拍卖会','auction()',true)+btn('返回宗门','hub()')))+live.sort((a,b)=>personalWallet24(b).reduce((n,q,j)=>n+q*stoneValues14[j],0)-personalWallet24(a).reduce((n,q,j)=>n+q*stoneValues14[j],0)).map(h=>card('<b>'+names(h.i)+' · '+stage(h)+' · '+planes[h.world||0]+'</b>'+para(personalStoneText24(personalWallet24(h)))+para('私人法器 '+personalItems24(h).length+' 件 · 私人古宝 '+Object.values(personalAccount24(h).ancients||{}).reduce((n,q)=>n+q,0)+' 件')+btn('管理私产','personalMenu24('+h.i+')',true))).join(''))
}
function personalEstates24(){
 let rows=Object.entries(personalState24().accounts).filter(([key,a])=>!personalResolve24(key)?.current&&(a.wallet.some(q=>q>0)||a.items?.length||Object.values(a.ancients||{}).some(n=>n>0)));
 panel('私人遗产 · 世代分账',para('转世、夺舍与后人不继承旧世余额。坐化或陨落后仍保留原世账户，拍卖未结款项可继续归入原账户。宗门可领取余额；未结算资金不会丢失。')+(rows.length?rows.map(([key,a])=>card('<b>'+personalAccountName24(key)+'</b>'+para(personalStoneText24(a.wallet))+para('私人法器 '+a.items.length+' 件')+personalGearCards24(key)+privateAncientCards24(key)+(a.wallet.some(n=>n>0)?btn('领取这笔遗产',"personalClaimUI24('"+key+"')",true):''))).join(''):para('暂无遗产'))+group(btn('返回宗门','hub()')))
}
function personalClaimUI24(key){if(personalClaim24(key)){save(true);note('已归宗，未结款仍保留原世账户')}personalEstates24()}
// One scheduled competition per fifty game years. Rewards are optional, selected
// from real treasury stock and reserved exactly once at registration.
let cupPrizeDraft24={stones:[0,0,0,0],ancients:[]};
function cupSchedule24(){
 if(!G.cupSchedule24||!Number.isInteger(G.cupSchedule24.next)){let y=Math.max(1,G.year||1);G.cupSchedule24={next:y<50?50:Math.floor(y/50)*50,reminded:0}}
 return G.cupSchedule24
}
function cupDue24(){return G.year>=cupSchedule24().next&&!G.cup}
function cupReminder24(){
 let s=cupSchedule24();if(!cupDue24()||s.reminded===s.next)return;
 s.reminded=s.next;log('宗门大比 · 五十年一届，已开放报名，请掌门选定奖池');note('宗门大比已开放 · 请选择奖品与参赛修士');save(true)
}
function cupBadge24(){return G.cup?.done?'大比 · 待领奖':G.cup?'大比 · 待续赛':cupDue24()?'🔴 大比 · 待选奖励':'大比'}
function cupResetPrize24(){cupPrizeDraft24={stones:[0,0,0,0],ancients:[]};tourney()}
function cupStonePrize24(grade,qty){
 if(G.cup||!cupDue24()||!Number.isInteger(grade)||grade<0||grade>3||!Number.isSafeInteger(qty)||qty<0)return;
 syncStoneWallet14();if(qty>G.stoneWallet14[grade])return note('所选灵石超过宗门实际余额');
 cupPrizeDraft24.stones[grade]=qty;tourney()
}
function cupStoneInput24(grade){let raw=$('cupPrizeQty24'+grade)?.value??'',qty=Number(raw);if(typeof raw==='string'&&!/^\d+$/.test(raw.trim()))return note('请输入非负整数');cupStonePrize24(grade,qty)}
function cupAncientFree24(id){let a=catalog[id];return a?.t===0?Math.max(0,(G.hoard[id]||0)-owner11(id).length):0}
// Old v14 saves contain a single "ancient"; new pools hold ordered real copies.
function cupAncients25(p){return Array.isArray(p?.ancients)?p.ancients:(p?.ancient!=null?[p.ancient]:[])}
function cupAncientPick24(id){
 if(G.cup||!cupDue24())return;
 let a=cupPrizeDraft24.ancients;
 if(id===-1){a.length=0;tourney();return}
 if(!Number.isInteger(id)||a.filter(v=>v===id).length>=cupAncientFree24(id))return note('该古宝没有更多闲置份数');
 if(a.length>=Math.min(8,cupDraft14?.length||0))return note('每位参赛修士最多一件古宝奖品');
 a.push(id);tourney()
}
function cupAncientRemove25(slot){if(G.cup||!cupDue24()||!Number.isInteger(slot)||slot<0||slot>=cupPrizeDraft24.ancients.length)return;cupPrizeDraft24.ancients.splice(slot,1);tourney()}
function cupPrizeText24(p){let a=[];for(let i=0;i<4;i++)if(p?.stones?.[i])a.push(stoneNames14[i]+' ×'+p.stones[i]);for(let id of cupAncients25(p))a.push(catalog[id]?.name||'古宝');return a.length?a.join(' · '):'无物资奖励'}
function cupPrizeValid24(p,n=cupDraft14?.length||0){
 if(!p||!Array.isArray(p.stones)||p.stones.length!==4||!p.stones.every((v,i)=>Number.isSafeInteger(v)&&v>=0&&v<=G.stoneWallet14[i]))return false;
 let a=cupAncients25(p);return a.length<=Math.min(8,n)&&a.every(id=>Number.isInteger(id)&&a.filter(v=>v===id).length<=cupAncientFree24(id))
}
function cupReserve24(p,n){
 syncStoneWallet14();if(!cupPrizeValid24(p,n))return null;
 let reserved={stones:[...p.stones],ancients:[...cupAncients25(p)]};
 for(let i=0;i<4;i++)G.stoneWallet14[i]-=reserved.stones[i];
 G.cash=G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0);
 for(let id of reserved.ancients)G.hoard[id]--;
 return reserved
}
// Bracket eliminations are tied by round, not by arbitrary fight order.
function cupTier25(round){return round===1?0:round===2?1:round<=4?2:3}
const cupTierNames25=['冠军','亚军','四强','参赛奖'],cupWeights25=[160,100,40,15];
function cupPreviewRanks25(n){
 if(n<2)return [];
 let r=[{tier:0},{tier:1}],rounds=[];while(n>2){rounds.push(n);n=Math.ceil(n/2)}
 for(let size of rounds.reverse())for(let k=0;k<Math.floor(size/2);k++)r.push({tier:cupTier25(size)});
 return r
}
function cupSplit25(p,ranks){
 let rows=ranks.map(r=>({...r,stones:[0,0,0,0],ancients:[]}));if(!rows.length)return rows;
 let weights=rows.map(r=>cupWeights25[r.tier]),den=weights.reduce((s,n)=>s+n,0);
 // Integer largest remainder per grade; BigInt also avoids rounding huge valid balances.
 for(let g=0;g<4;g++){
  let qty=BigInt(p?.stones?.[g]||0),d=BigInt(den),rem=[],used=0n;
  for(let i=0;i<rows.length;i++){let x=qty*BigInt(weights[i]);rows[i].stones[g]=Number(x/d);used+=x/d;rem.push({i,r:x%d})}
  rem.sort((a,b)=>a.r>b.r?-1:a.r<b.r?1:a.i-b.i);
  for(let k=0;k<Number(qty-used);k++)rows[rem[k].i].stones[g]++;
 }
 cupAncients25(p).forEach((id,i)=>{if(rows[i])rows[i].ancients.push(id)});
 // If indivisible items alone leave only the champion rewarded, give the runner-up
 // one lowest-grade stone when there is more than one item to share.
 const hasPrize=r=>r.ancients.length||r.stones.some(Boolean);
 if(rows.length>=2&&hasPrize(rows[0])&&!rows.slice(1).some(hasPrize)){
  let g=rows[0].stones.findIndex(Boolean);
  if(g>=0&&(rows[0].ancients.length||rows[0].stones.some((n,i)=>n>(i===g?1:0)))){rows[0].stones[g]--;rows[1].stones[g]++}
 }
 return rows
}
function cupRewardRows25(rows){
 return rows.map((r,i)=>'<div class=row><b>'+cupTierNames25[r.tier]+(r.name?' · '+r.name:' · 奖位 '+(i+1))+'</b><small>'+cupPrizeText24(r)+(r.returned?'（未能入账部分已归宗）':'')+'</small></div>').join('')
}
function cupLastResult25(){let r=G.cupResult25;return r?card('<b>第 '+r.cup+' 届 · 奖励发放名册</b>'+cupRewardRows25(r.rows)):''}
function cupPrizePanel24(){
 let p=cupPrizeDraft24,anc=p.ancients,n=cupDraft14?.length||0;
 return card('<b>掌门设置全员奖池 · '+cupPrizeText24(p)+'</b>'+para('免费报名。按实际淘汰轮次发奖：8人满额时冠军40%、亚军25%、两名四强各10%、首轮四人平分15%；人数不足时按实际名次权重归一化。各品阶整枚分配、余数按权重补齐，至少两份可分的物资不会全给冠军。')+
 stoneNames14.map((name,i)=>'<div class=row><b>'+name+' · 宗门余 '+G.stoneWallet14[i]+'</b><small>奖池 '+p.stones[i]+'</small></div>'+group(btn('＋1','cupStonePrize24('+i+','+(p.stones[i]+1)+')')+btn('＋10','cupStonePrize24('+i+','+(p.stones[i]+10)+')')+btn('清零','cupStonePrize24('+i+',0)'))+'<div class=row><input id="cupPrizeQty24'+i+'" type="number" min="0" max="'+G.stoneWallet14[i]+'" value="'+p.stones[i]+'" style="width:85px">'+btn('设置数量','cupStoneInput24('+i+')')+'</div>').join('')+
 para('古宝按加入奖池的顺序依次发放给冠军、亚军、四强及其他选手（同轮并列，按弟子编号安排各份古宝）。每人最多一件；绑定、预约、唯一通天/玄天宝不入池。')+
 anc.map((id,i)=>'<div class=row><small>奖位 '+(i+1)+' · '+catalog[id].name+'</small>'+btn('移除','cupAncientRemove25('+i+')')+'</div>').join('')+group(btn('不设古宝','cupAncientPick24(-1)',!anc.length))+catalog.filter(a=>cupAncientFree24(a.id)>anc.filter(id=>id===a.id).length).map(a=>group(btn('＋ '+a.name+' · 可选 '+(cupAncientFree24(a.id)-anc.filter(id=>id===a.id).length),'cupAncientPick24('+a.id+')'))).join('')+
 '<b>预计分配 · '+n+' 人</b>'+cupRewardRows25(cupSplit25(p,cupPreviewRanks25(n)))+(anc.length>n?para('古宝数量超过报名人数，请移除多余奖品。'):'')+group(btn('清空奖池','cupResetPrize24()')))
}
function privateAncientCount24(keyOrHero,id){let a=personalAccount24(keyOrHero);return a?.ancients?.[id]||0}
function privateAncientCredit24(key,id){let a=personalAccount24(key);if(!a||catalog[id]?.t!==0)return false;a.ancients??={};a.ancients[id]=(a.ancients[id]||0)+1;return true}
function privateAncientConsume24(h,id){let a=personalAccount24(h);if(!a?.ancients?.[id])return false;a.ancients[id]--;G.hoard[id]=(G.hoard[id]||0)+1;return true}
function privateAncientReturn24(key,id){
 let a=personalAccount24(key),r=personalResolve24(key);if(!a||!r||!a.ancients?.[id]||catalog[id]?.t!==0)return false;
 if(r.current&&r.h.bindPending13?.id===id)return false;
 a.ancients[id]--;G.hoard[id]=(G.hoard[id]||0)+1;save(true);return true
}
function privateAncientReturnUI24(key,id){if(!privateAncientReturn24(key,id))return note('该古宝已被结契预约或库存不足');let r=personalResolve24(key);if(r?.current)personalMenu24(r.h.i);else personalEstates24();note('私人古宝已归还宗门')}
function privateAncientCards24(key){let a=personalAccount24(key),r=personalResolve24(key),items=Object.entries(a?.ancients||{}).filter(([id,n])=>n>0&&catalog[id]?.t===0);return items.length?items.map(([id,n])=>{let v=catalog[id],h=r?.h,eligible=r?.current&&!bindEligibility13(h,+id,-1);return card('<b>'+v.name+' ×'+n+'</b>'+para(schoolName[v.k]+'专属 · 私人古宝（不占宗门万宝录）')+(r?.current?relicPreview33(h,v):'')+group((eligible?btn('以私产结为本命','bindAsk13('+h.i+','+id+')',true):'')+btn('一件归宗',"privateAncientReturnUI24('"+key+"',"+id+")")))}).join(''):para('暂无私人古宝')}
// Upgrade an unfinished v14 bracket from its real recorded match history.
// Ambiguous duplicate names are never guessed; the final pair is known by ID.
function cupLosses25(q){
 if(Array.isArray(q.losses25))return q.losses25;
 let entries=Object.values(q.entrants||{}),r=entries.length,remaining=Math.floor(r/2),loss=[];
 for(let l of [...(q.log||[])].reverse()){
  if(r<2)break;
  let candidates=entries.filter(b=>entries.some(a=>a.i!==b.i&&l.endsWith(a.name+' 胜 '+b.name)));
  if(candidates.length===1&&!loss.some(x=>x.i===candidates[0].i))loss.push({i:candidates[0].i,round:r});
  if(--remaining===0){r=Math.ceil(r/2);remaining=Math.floor(r/2)}
 }
 if(q.done&&q.duo?.length===2){let b=q.duo.find(x=>x.i!==q.ids[0]);if(b){loss=loss.filter(x=>x.i!==b.i&&x.round!==2);loss.push({i:b.i,round:2})}}
 return q.losses25=loss
}
function cupRankings25(q){
 let champion=q.ids[0],ranks=[{i:champion,tier:0}],used=new Set([champion]),loss=cupLosses25(q);
 // Even old saves without elimination IDs retain the registration list.
 for(let x of loss.slice().sort((a,b)=>a.round-b.round||a.i-b.i)){if(used.has(x.i)||!q.entrants?.[x.i])continue;used.add(x.i);ranks.push({i:x.i,tier:cupTier25(x.round)})}
 if(!ranks.some(r=>r.tier===1)&&q.duo?.length===2){let b=q.duo.find(x=>!used.has(x.i));if(b){ranks.splice(1,0,{i:b.i,tier:1});used.add(b.i)}}
 for(let i of Object.keys(q.entrants||{}).map(Number).sort((a,b)=>a-b))if(!used.has(i))ranks.push({i,tier:3});
 return ranks.map(r=>({...r,name:q.entrants?.[r.i]?.name??names(r.i)}))
}
function cupAwardPrivate24(q){
 let rows=cupSplit25(q.prize24,cupRankings25(q));
 for(let r of rows){
  let entry=q.entrants?.[r.i],h=G.people[r.i],key=entry?'disciple:'+r.i+':'+entry.gen:personalKey24(h);
  for(let i=0;i<4;i++){let qty=r.stones[i];if(qty&&!personalCredit24(key,i,qty,'宗门大比'+cupTierNames25[r.tier]+'奖励')){personalSectCredit24(i,qty);r.returned=true}}
  for(let id of r.ancients)if(!privateAncientCredit24(key,id)){G.hoard[id]=(G.hoard[id]||0)+1;r.returned=true}
 }
 // Legacy or malformed pools with more ancient prizes than participants return leftovers.
 for(let id of cupAncients25(q.prize24).slice(rows.length))G.hoard[id]=(G.hoard[id]||0)+1;
 G.cupResult25={cup:G.cups+1,rows};
 return ' · '+rows.length+' 人按名次结算奖池（'+cupPrizeText24(q.prize24)+'）'
}
function cupNext24(){let s=cupSchedule24();s.next=Math.max(s.next+50,(Math.floor(G.year/50)+1)*50);s.reminded=0;cupWorld14=null;cupPrizeDraft24={stones:[0,0,0,0],ancients:[]}}
// 第十七轮：宗门百分比成长。所有攻击/气血加成在旧基础软上限之后结算；
// 真正所属界域决定属性，切换地图视角或后台巡猎均不改变加成。
// 顺序：攻击、气血、法力、神识、修为、工坊产出、灵脉产量（后者为共享灵库最高阶，不叠加三界）。
const rankGrowth27=[
 [0,0,0,0,0,0,0],
 [.05,.08,.05,.05,.06,.05,.05],
 [.10,.16,.10,.10,.12,.10,.10],
 [.16,.25,.16,.16,.20,.16,.16],
 [.23,.35,.23,.23,.30,.23,.23],
 [.30,.45,.30,.30,.40,.30,.30]
];
const rankLabels27=['攻击','气血上限','法力上限','神识上限','修为获取','工坊产量','灵脉产量'];
const techRates27=[.015,.02,.025],relicRates27=[.02,.03,.025],relicLimit27=[6,6,6];
const rankGiftRows27=[
 [0,0,0,0,0,0,0],
 [30,10,30,10,4,0,0],
 [70,20,65,20,8,1,2],
 [140,40,120,35,14,3,5],
 [260,75,200,55,22,6,10],
 [450,130,320,85,35,10,18]
];
const rankGiftKeys27=['scroll','insight','herb','ore','core','jade','quench'],rankGiftNames27=['典籍','参悟','灵草','玄铁','妖核','灵髓','淬砂'];
function rankRegion27(p){return (G?.plane||0)===p?G:G?.pages?.[p]}
function rankTier27(n){return Math.max(0,Math.min(5,Math.floor(Number(n)||0)))}
function rankHighest27(){return Math.max(rankTier27(G?.grade),...(G?.pages||[]).map(d=>rankTier27(d?.grade)))}
function rankPct27(n){return (Math.round(n*1000)/10)+'%'}
function techText27(j,n){return ['攻击','气血','修为'][j]+' +'+rankPct27(techRates27[j]*Math.max(0,Math.min(8,n||0)))}
function relicText27(j,n){return ['攻击','气血','修为'][j]+' +'+rankPct27(relicRates27[j]*Math.max(0,Math.min(relicLimit27[j],n||0)))+'（上限 '+rankPct27(relicRates27[j]*relicLimit27[j])+'）'}
function rankHeroPerk27(h,k){
 if(!h||h.i==null||G?.people?.[h.i]!==h)return 0;
 let d=rankRegion27(h.world||0),v=rankGrowth27[rankTier27(d?.grade)][k]||0;
 let j=k===0?0:k===1?1:k===4?2:-1;
 if(j>=0)v+=techRates27[j]*Math.max(0,Math.min(8,d?.tech?.[j]||0))+relicRates27[j]*Math.max(0,Math.min(relicLimit27[j],d?.relic?.[j]||0));
 return v;
}
function rankHeroText27(h){return planes[h.world||0]+' · '+rankLabels27.slice(0,5).map((s,i)=>s+' +'+rankPct27(rankHeroPerk27(h,i))).join('　')}
function rankMining27(){return rankGrowth27[rankHighest27()][6]}
function rankReserve27(){
 let fees=[];for(let p=0;p<=Math.min(2,G.open||0);p++){let d=rankRegion27(p),q=rankPlan14(rankTier27(d?.grade)+1,p);if(q)fees.push(q.cash)}
 return Math.max(0,...fees);
}
function rankCraftYield27(h,n){
 let bp=rankHeroPerk27(h,5),total=Math.round(n*bp*100)+(h.rankCraft27||0),extra=Math.floor(total/100);
 h.rankCraft27=total-extra*100;return n+extra;
}
function rankGift27(p,n){return rankGiftRows27[rankTier27(n)].map(x=>Math.round(x*[1,1.6,2.4][p]))}
function rankRewardText27(p,n){return rankGift27(p,n).map((v,k)=>v?rankGiftNames27[k]+' ×'+v:'').filter(Boolean).join(' · ')}
function grantRankReward27(p,n){
 let d=rankRegion27(p);if(!d||!n||n>5||n<1)return false;
 G.rankRewards27??=[0,0,0];if((G.rankRewards27[p]||0)>=n)return false;
 let gifts=rankGift27(p,n);rankGiftKeys27.forEach((k,i)=>{let dest=['herb','ore','core'].includes(k)?d:G;dest[k]=(dest[k]||0)+gifts[i]});
 G.rankRewards27[p]=n;return true;
}
// 旧版已经付过晋升费用的存档一次性补给，不补灵石、不补特殊突破材料或唯一物品。
function migrateRankRewards27(){
 if(Array.isArray(G.rankRewards27))return;
 G.rankRewards27=[0,0,0];let history=[];
 for(let p=0;p<3;p++){let d=rankRegion27(p),n=rankTier27(d?.grade);for(let k=1;k<=n;k++)grantRankReward27(p,k);if(n)history.push(planes[p]+' '+grades[n])}
 if(history.length)log('旧档晋升礼一次性补发 · '+history.join('、')+'（不发灵石）');
}
function rankBenefitsCard27(n){
 let r=rankGrowth27[rankTier27(n)];return card('<b>宗门永久增益 · '+planes[plane()]+'</b>'+para(rankLabels27.slice(0,6).map((s,i)=>s+' +'+rankPct27(r[i])).join('　'))+para('共享灵脉产量 +'+rankPct27(rankMining27())+' · 招募名额 '+limitPeople()+'（取三界最高宗门阶位，不重复叠加）')+para('战斗与培养仅按弟子所属界域结算；秘典、镇宗秘宝另加。不改变境界压制和寿元。'))
}
function rankPreview27(n){
 let x=rankGrowth27[rankTier27(n)],y=rankGrowth27[rankTier27(n-1)];
 return card('<b>'+grades[n]+' · 晋升收益</b>'+para(rankLabels27.map((s,i)=>s+' +'+rankPct27(x[i])+'（本阶 +'+rankPct27(x[i]-y[i])+'）').join('　'))+para('一次性晋升礼：'+rankRewardText27(plane(),n))+para('灵脉产量与全宗招募名额按三界最高阶，不重复叠加。新晋阶同时解锁对应特权。晋升礼不包含灵石；旧档已达成的阶位只补发一次。'))
}
function rankHuntReward27(f){
 let rank=Math.max(0,Math.min(35,Number(f?.enemyRank)||0)),lv=Math.floor(rank/3),boss=f?.type===2,scale=1+lv*.28;
 return {fame:Math.round((5+G.zone*3+(boss?12:0))*scale),scroll:Math.round((5+G.zone*3)*(1+lv*.22)+(boss?3+lv:0))};
}
const questTier27=[0,0,0,0,0,0,1,1,2,3,2,4,1,1,2,2,3,2,2,3,1];
function questReward27(i){let t=questTier27[i]||0;return {fame:[12,30,64,135,300][t],scroll:[12,30,60,110,240][t],insight:[3,8,16,35,75][t],herb:[8,20,40,80,160][t]}}
function questRewardText27(i){let r=questReward27(i);return '声望 +'+r.fame+' · 典籍 +'+r.scroll+' · 参悟 +'+r.insight+' · 灵草 +'+r.herb}
// 普通战利品也随被实际击败的妖兽境界走，而不是受玩家当前最高战力或地图选择影响。
function rankFieldMats27(f){
 let lv=Math.floor(Math.max(0,Math.min(35,Number(f?.enemyRank)||0))/3),scale=[1,1,1.5,2,2.5,3,4,5,6,8,10,12][lv],boss=f?.type===2;
 return {herb:Math.round(3*scale),ore:Math.round((boss?5:2)*scale),core:Math.max(1,Math.round((boss?3:1)*scale))};
}

// Visible funding priority, not a second payment or escrow. Only ordinary automatic
// expenditure is restrained; the player may still spend the money deliberately.
// A ready promotion is checked from REAL personnel, stage years and qualifying victories.
let fundingCache29={g:null,key:'',value:0,target:null,progressive:null};
function fundingGoal29(){
 let key=[Math.floor(G.time),G.year,plane(),G.grade,G.open,G.link14?1:0,G.node14?1:0,G.people.length].join(':');
 if(fundingCache29.g===G&&fundingCache29.key===key)return fundingCache29.value;
 let amount=0,target=null,progressive=null;
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  if(!rankPatrolEnabled25(p))continue;
  let d=rankRegion27(p),q=rankPlan14((d?.grade||0)+1,p);if(!q||!d?.towns?.[q.zone])continue;
  let people=rankPersonnel14(q),hunt=rankHuntProgress35(d,p);
  const elapsed=Math.max(0,G.year-(d.rankSince14??G.year)),newbies=people.living.filter(h=>h.i>=6).length,prereq=(p!==0||(d.grade||0)!==4||G.link14),needMet=people.prime&&people.supports.length>=q.supportCount&&people.living.length>=q.live&&newbies>=q.novices&&elapsed>=q.dwell&&hunt.wins>=q.wins&&hunt.bosses>=q.bosses&&(d.fame||0)>=q.fame&&prereq;
  const t={p,n:(d.grade||0)+1,fee:q.cash,kind:'rank'};
  if(needMet&&q.cash>amount){amount=q.cash;target=t}
  // Start a soft reserve only when a viable local pioneer approaches the realm
  // requirement, never use a remote unopened headquarters as a hoarding target.
  // Partial savings restrain optional upkeep only, not actual stage breakthroughs.
  const locals=people.living.filter(h=>(h.world||0)===p),highest=Math.max(-1,...locals.map(step11)),nearPrime=Math.max(realmFloor37(p),q.prime-2);
  if(!needMet&&locals.length&&highest>=nearPrime&&elapsed>=Math.ceil(q.dwell/4)){
   const ratio=(n,den)=>Math.max(0,Math.min(1,n/Math.max(1,den)));
   const score=(ratio(highest,q.prime)+ratio(people.supports.length,q.supportCount)+ratio(people.living.length,q.live)+ratio(newbies,q.novices)+ratio(elapsed,q.dwell)+ratio(hunt.wins,q.wins)+ratio(hunt.bosses,q.bosses)+ratio(d.fame||0,q.fame))/8;
   const fraction=score>=.85?.75:score>=.60?.50:score>=.40?.25:0;
   const reserve=Math.ceil(q.cash*fraction);
   if(reserve&&(!progressive||reserve>progressive.reserve))progressive={...t,reserve,score:Math.floor(score*100)};
  }
 }
 // The FIRST crossing is already unlocked, so optional upkeep must not drain the 300-stone challenge fare.
 if(G.node14&&!G.link14&&G.people.filter(h=>!h.fallen).length>=2&&G.people.some(qual17)&&amount<300){amount=300;target={p:0,fee:300,kind:'cross'}}
 fundingCache29={g:G,key,value:amount,target,progressive};return amount;
}
function fundingTarget29(){fundingGoal29();return fundingCache29.target}
function lifeReserve29(){let living=G.people.filter(h=>!h.fallen).length;return Math.max(20,Math.min(260,20+Math.max(0,living-6)*15))}
function progressiveFunding45(){fundingGoal29();return fundingCache29.progressive}
function autoStoneAllowed29(qty,reserve=0,essential=false){let full=fundingGoal29(),partial=essential?0:progressiveFunding45()?.reserve||0;return G.stoneWallet14[0]>=qty+Math.max(reserve,full,partial)}
function fundingHint29(){let t=fundingTarget29(),s=progressiveFunding45();return t?'自动经营正优先留存 '+t.fee+' 枚初品灵石 · '+planes[t.p]+' '+(t.kind==='rank'?grades[t.n]+'晋升':'首次破界')+'。提交时才实际扣除，手动消费仍由掌门决定。':s?'提前筹备 '+planes[s.p]+' '+grades[s.n]+'：进度约 '+s.score+'%，暂留 '+s.reserve+' / '+s.fee+' 初品灵石。仅限制可选经营支出，小境突破照常；掌门仍可手动使用。':'宗门逐步接近考核时，自动经营会提前留存部分初品灵石。'}

// New-game cultivation strategy is a preference, never changes success rolls,
// health, actual stages or previous save settings. Explicit choices override it.
function effectiveStormMode45(h){return Number.isInteger(h.storm41)?h.storm41:G.cautious45===true?1:0}
function cautiousTerms45(h){
 return h.bio.grade<3?{win:70,risk:2}:h.lv<2?{win:65,risk:2}:h.lv<5?{win:50,risk:5}:{win:50,risk:8}
}
function autoCautiousText45(h){let a=cautiousTerms45(h);return '宗门默认稳健 · '+(h.bio.grade>=3?'天灵根修行':'普通资质保命')+'：晋升率 ≥'+a.win+'%、总陨落率 ≤'+a.risk+'%，余寿够疗伤。'}
function autoCautious45(h){
 // Existing explicitly chosen mode 1 still has strict 70%/2% rules; default
 // strategy accepts modestly higher risk for heavenly roots with viable odds.
 let a=trial41(h),terms=cautiousTerms45(h);
 return a.win>=terms.win&&a.risk<=terms.risk&&remaining(h)>years12(h)
}
function defaultRole45(h){
 if(G.cautious45!==true||!h||h.life?.locked||h.life?.policyChosen45||h.life?.policy!==0||disciplePlan34(h)||G.focus.includes(h.i))return 'custom';
 return h.bio.grade>=3?'cultivate':'produce'
}
function strategyText45(h){let r=defaultRole45(h);return r==='cultivate'?'天灵根优先修行 · 巡猎缺员仍支援':r==='produce'?'普通资质优先百业 · 巡猎缺员仍支援':'按现有个人培养设置'}
function toggleStrategy45(){G.cautious45=G.cautious45!==true;save(true);cultivationPlan34()}
function strategyCard45(){return card('<b>宗门培养方针 · '+(G.cautious45===true?'稳健经营':'传统自主')+'</b>'+para('稳健：普通资质优先百业，天灵根优先修炼；需要同阶巡猎仍支援。无个人渡劫偏好时：普通资质胜率至少70%、陨落率最多2%；天灵根练气/筑基至少65%、最多2%，金丹起至少50%、化神以下最多5%、炼虚起最多8%。余寿均须够疗伤。已有手动排班、培养计划、个人渡劫偏好及高阶确认规则始终优先。')+btn(G.cautious45===true?'切换传统自主':'启用稳健经营','toggleStrategy45()',true))}

// Older saves could recruit a low-realm novice directly into the current immortal map,
// where no same-level legal wild creature exists. Return ONLY illegally low-bound
// disciples to the corresponding affiliated lower-world training grounds after paid
// tasks and recovery finish; preserve real stage, life, possessions and spouse.
function reconcileTraining32(){
 for(let h of G.people){
  let p=h.world||0,target=h.lv>=8?2:h.lv>=4?1:0;
  if(p<=target||!canTakeTask14(h)||remotePatrolBusy23(h)||G.pendingRift17?.i===h.i||G.riftMap14?.battle?.ids?.includes(h.i))continue;
  h.world=target;h.path=[];h.pending=null;h.delay=0;h.timer=.2;h.mode=target===plane()?'闲逛':'本界休整';
  G.queue=G.queue.filter(i=>i!==h.i);G.focus=G.focus.filter(i=>i!==h.i);
  h.hp=Math.min(h.hp,hpmax(h));h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h));
  chapter(h,'境界未达上界历练门槛，调至'+planes[target]+'外峰修习，修为及血脉不变');log(names(h.i)+' · 归'+planes[target]+'合阶历练');save();
 }
}
// School roles are active combat choices, not a second set of passive stats.
// Manual formations, explicit next cast and hard realm gates always win.
const roles31=[
 {name:'爆发',task:'主攻',text:'剑修神通加伤；目标已被定身或破甲时更强。',tools:[6,9,0],group:0},
 {name:'承伤',task:'前排',text:'体修同境普攻承伤降低，血量充足时周期替同伴吸引普攻。',tools:[3,5,0],group:1},
 {name:'术法',task:'主攻',text:'法修神通波及同阶活敌；单体首领也有小幅补伤。',tools:[2,6,9],group:0},
 {name:'破阵',task:'控场',text:'符修神通破甲并积蓄天雷，为队友创造输出窗口。',tools:[4,9,6],group:2},
 {name:'控场',task:'控场',text:'阵修神通短暂定身并护阵，可与主攻形成配合。',tools:[4,3,5],group:2},
 {name:'御灵',task:'辅助',text:'御兽师只与实际合阶随行灵兽合击；无兽也能为存活同伴补少量神识。',tools:[8,1,4],group:3},
 {name:'续航',task:'治疗',text:'医修（丹道续航）神通优先治疗低血存活同伴，法器偏好甘霖盏、宝鼎和回神宝扇。',tools:[7,1,8],group:3},
 {name:'搏杀',task:'主攻',text:'魔修神通自疗，低血时额外爆发，不牺牲寿元。',tools:[2,6,9],group:0}
];
function role31(h){return roles31[school(h)]||roles31[2]}
function roleTeamText31(team){let a=team.map(h=>typeof h==='number'?G.people[h]:h).filter(Boolean),counts=Object.fromEntries(['主攻','前排','控场','辅助','治疗'].map(s=>[s,a.filter(h=>role31(h).task===s).length]));return Object.entries(counts).filter(([,n])=>n).map(([s,n])=>s+' '+n).join(' · ')||'未编队'}
function roleDescription31(){return para('自动搭配优先同境合阶，再考虑主攻、前排、控场与辅助；不因职业降低一个大境界，也不会强行等待缺少的职业。手动固定队伍与指定法器优先。')+roles31.map((r,i)=>para(schoolName[i]+' · '+r.name+'：'+r.text)).join('')}
// Select from an already legal pool. Preserve FIFO leader for ordinary patrols;
// rank priorities and rift recommendations instead preserve the strongest first.
function balancedTeam31(pool,n,rankFirst=false){
 if(pool.length<=n)return pool.slice();let a=pool.slice(),out=[];
 if(rankFirst)a.sort((u,v)=>step11(v)-step11(u)||hitPower13(v)-hitPower13(u)||u.i-v.i);
 out.push(a.shift());
 while(out.length<n&&a.length){
  let base=a[0],baseRank=step11(base),group=role31(base).group,ea=a.map((h,i)=>({h,i}));
  // Only exchange within the same major realm and at most one small stage.
  let candidates=ea.filter(({h})=>h.lv===base.lv&&step11(h)>=baseRank-1&&step11(h)<=baseRank+1);
  let count=h=>out.filter(u=>role31(u).group===role31(h).group).length;
  candidates.sort((x,y)=>count(x.h)-count(y.h)||Math.abs(step11(x.h)-baseRank)-Math.abs(step11(y.h)-baseRank)||x.i-y.i);
  let chosen=candidates[0]?.i??0;out.push(a.splice(chosen,1)[0]);
 }
 return out
}
function roleToolScore31(u,e){let r=roles31[u.school31];if(!r)return 0;let pos=r.tools.indexOf(e.k);return pos<0?0:3-pos}
function roleToolChoice31(u,items,turn,life){
 // Explicit preference and critical recovery are checked first by choose15.
 // Cycle among role-compatible affordable tools; avoid repeating one forever.
 let q=Math.max(...items.map(e=>e.q));let matching=items.filter(e=>e.q>=q-1&&roleToolScore31(u,e)>0);
 if(!matching.length)return items[(turn>>1)%items.length];
 matching.sort((a,b)=>b.q-a.q||roleToolScore31(u,b)-roleToolScore31(u,a)||a.k-b.k);
 return matching.find(e=>e.k!==u.last15)||matching[0]
}
function livingSupport31(h,party){return party.filter(u=>u.hp>0&&!u.fallen&&u.lv<=h.lv)}
function schoolField31(h,m,party,dmg){
 if(!strikeOK(h))return dmg;
 let k=school(h),p=livingSupport31(h,party),weak=p.slice().sort((a,b)=>a.hp/hpmax(a)-b.hp/hpmax(b))[0];
 switch(k){
 case 0:return (dmg+10)*(F.break>0||F.stun>0?1.08:1);
 case 1:F.shield=Math.max(1.3,F.shield);break;
 case 2:{let others=F.mob.filter(e=>e!==m&&e.hp);for(let e of others)injure(e,8,h);if(!others.length)dmg+=7;break}
 case 3:F.break=Math.max(F.break,2.5);F.charge=Math.min(100,F.charge+8);break;
 case 4:F.ward=Math.max(F.ward||0,G.time+1);F.stun=Math.max(F.stun,.65);break;
 case 5:{if(can40(h,F.enemyRank))dmg+=3*stars40(partner40(h));if(p.length){let u=p.slice().sort((a,b)=>a.sp/mind15(a)-b.sp/mind15(b))[0];u.sp=Math.min(mind15(u),u.sp+mind15(u)*.04)}break}
 case 6:for(let u of p)patchHP13(u,6);if(weak)patchHP13(weak,8);break;
 case 7:patchHP13(h,9);dmg+=5;if(h.hp<hpmax(h)*.55)dmg*=1.08;break;
 }return dmg
}
function fieldTank31(f,m,target,party){
 if(!target||target.lv!==f.enemyLv||school(target)===1||G.time<(f.redirect31||0))return target;
 let tank=party.filter(h=>school(h)===1&&h.lv===f.enemyLv&&strikeOK(h,f)&&h.hp/hpmax(h)>.60).sort((a,b)=>b.hp/hpmax(b)-a.hp/hpmax(a))[0];
 if(!tank)return target;f.redirect31=G.time+3.5;effect(tank,'体修护阵','#89cffb');return tank
}
function fieldRoleMit31(h,f){return school(h)===1&&h.lv===f.enemyLv&&strikeOK(h,f)?.08:0}
// In rift, a role pulse fires only on a real paid skill, at most every three
// rounds. Effects deliberately small to retain the six-person boss curve.
function riftRole31(b,j,h,u,act,z){
 let out={attack:0};if(act.k!==11||!riftCanStrike14(h,z)||h.lv!==z.baseLv||b.round<(u.roleNext31||0))return out;
 u.roleNext31=b.round+3;let k=school(h),living=b.hp.map((v,i)=>({v,i})).filter(x=>x.v>0&&b.levels[x.i]<=h.lv),weak=living.slice().sort((a,c)=>a.v/b.max[a.i]-c.v/b.max[c.i])[0];b.lastRoles31??=[];b.lastRoles31.push(h.i==null?riftGuestKey34(h):h.i);b.lastTools15?.push(schoolName[k]+'·'+roles31[k].name);let heal=(i,n)=>{if(b.hp[i]>1)b.hp[i]=Math.min(b.max[i],b.hp[i]+Math.round(unit13(b.levels[i])*n))};
 if(k===0)out.attack=b.expose15>0?.045:.025;
 if(k===1)b.guards15[j]=Math.max(b.guards15[j]||0,.06);
 if(k===2)out.attack=.025;
 if(k===3)b.expose15=Math.max(b.expose15||0,.035);
 if(k===4)b.toolDrain15=Math.max(b.toolDrain15||0,.06);
 if(k===5&&living.length){let i=living.slice().sort((a,c)=>b.tools15[a.i].sp/b.tools15[a.i].maxSp-b.tools15[c.i].sp/b.tools15[c.i].maxSp)[0].i;let v=b.tools15[i];v.sp=Math.min(v.maxSp,v.sp+v.maxSp*.035)}
 if(k===6&&weak)heal(weak.i,4);
 if(k===7){heal(j,3);if(b.hp[j]<b.max[j]*.55)out.attack=.03;}
 return out
}
// Realm-local NPC factions: the same territory arrays, named people and market
// mining accounts used elsewhere. Player holdings and diplomatic state are never
// changed by an autonomous foreign war.
function worldState28(){
 G.worldFactions28??={realms:[],relics:{},history:[],challenge:{},exchange:{}};
 let w=G.worldFactions28;w.realms??=[];w.relics??={};w.history??=[];w.challenge??={};w.exchange??={};
 for(let p=0;p<3;p++)w.realms[p]??={next:G.year+15+p*4,turn:0,factions:Array.from({length:3},()=>({wars:0,wins:0,raids:0,clears:0,lessons:0})),last:''};
 return w;
}
function worldPage28(p){return p===plane()?G.over:G.pages?.[p]}
function worldFaction28(n,p=n.world||0){if(!n||n.i!=null||(n.world||0)!==p)return 0;return p===0?1+((n.id>>3)%3):Math.max(0,charts[p][2].indexOf(n.sect)+1)}
function worldFactionPool28(p,i,ready=false){return G.npcs15.filter(n=>worldFaction28(n,p)===i&&!n.fallen&&remaining(n)>0&&(!ready||!n.rest&&n.study19==null&&n.mp>maxi15(n)*.2&&n.sp>mind15(n)*.15))}
function worldFactionName28(p,i){return charts[p][2][i-1]||'妖族'}
function worldLandCount28(p,i){return (worldPage28(p)?.owners||[]).filter(v=>v===i).length}
function worldSeat28(p,i){return p?36*p+i-1:i-1}
function worldMineRank28(seat){
 let p=Math.floor(seat/36),idx=seat%36,pool;
 if(p===0)pool=G.npcs15.slice(idx*8,idx*8+8).filter(n=>(n.world||0)===p);
 else pool=worldFactionPool28(p,idx%3+1).filter(n=>Math.floor(n.k/4)===Math.floor(idx/3));
 let eligible=pool.filter(n=>!n.fallen&&remaining(n)>0&&!n.rest&&n.study19==null);
 return eligible.length?Math.max(...eligible.map(n=>n.lv)):-1;
}
function worldFactionWallet28(p,i){
 let a=[0,0,0,0],m=market22();
 for(let [id,n] of Object.entries(m.npcs)){let seat=Number(id);if(Math.floor(seat/36)!==p||seat%36%3+1!==i)continue;for(let g=0;g<4;g++)a[g]+=n.wallet[g]||0}
 return a.map((v,g)=>stoneNames14[g]+' '+v).join(' · ');
}
function worldMineFactor28(seat){let p=Math.floor(seat/36),i=1+(seat%36%3),d=worldPage28(p);return !d?1:Math.min(1.20,.88+.04*worldLandCount28(p,i)+(d.owners?.[6]===i?.16:0))}
function worldNews28(p,msg,kind='活动'){let w=worldState28(),x={year:G.year,p,kind,msg};w.history.unshift(x);w.history.length=Math.min(120,w.history.length);w.realms[p].last=msg;news15(planes[p]+' · '+msg)}
function worldRelicOwner28(id){return G.worldFactions28?.relics?.[id]||null}
function worldUniqueOwned28(id){return !!(G.hoard[id]||worldRelicOwner28(id))}
function worldRelicHolder28(r){
 let n=r&&G.npcs15[r.hero];return n&&n.gen===r.gen&&!n.fallen&&worldFaction28(n,r.world)===r.faction&&n.k===catalog[r.id]?.k&&n.ancient===r.id?n:null;
}
function worldRelicReconcile28(){
 let w=worldState28();
 for(let [id,r] of Object.entries(w.relics)){
  let a=catalog[id];if(!a?.t||G.hoard[id]){let n=G.npcs15[r.hero];if(n&&n.ancient===Number(id))delete n.ancient;delete w.relics[id];continue}
  if(worldRelicHolder28(r))continue;
  let old=G.npcs15[r.hero];if(old&&old.gen===r.gen&&old.ancient===Number(id))delete old.ancient;
  let n=worldFactionPool28(r.world,r.faction).filter(n=>n.k===a.k&&n.ancient==null&&n.lv>=[2,5,9][r.world]).sort((a,b)=>step11(b)-step11(a))[0];
  let changed=r.hero!=null||!!n;r.hero=n?.id??null;r.gen=n?lifeGen14(n):null;if(n)n.ancient=Number(id);
  if(changed)worldNews28(r.world,a.name+(n?' 传给 '+n.name:' 收回宗门宝库'),'至宝传承');
 }
}
function worldRelicClaim28(p,i,n,t){
 if(worldFaction28(n,p)!==i||n.ancient!=null||n.lv<[2,5,9][p])return false;
 let w=worldState28(),count=Object.values(w.relics).filter(r=>catalog[r.id]?.t===t).length;
 if(count>=(t===2?3:12))return false;
 let pool=catalog.filter(a=>a.t===t&&a.k===n.k&&source12(a,p)&&!worldUniqueOwned28(a.id));if(!pool.length)return false;
 let a=pool[roll(pool.length)];w.relics[a.id]={id:a.id,world:p,faction:i,hero:n.id,gen:lifeGen14(n),year:G.year};n.ancient=a.id;
 chron15(n,'争得唯一'+relicTitles[t]+' · '+a.name);worldNews28(p,worldFactionName28(p,i)+' '+n.name+' 获得唯一'+relicTitles[t]+' · '+a.name,'唯一宝物');return true;
}
function worldAdjacent28(i,j){return Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))===1}
function worldWar28(p,r){
 let d=worldPage28(p),owners=d?.owners;if(!owners)return false;
 let targets=[];for(let t=0;t<9;t++){let def=owners[t];if(def<1||def>3||worldLandCount28(p,def)<=1||d.target===t)continue;
  for(let i=1;i<=3;i++)if(i!==def&&owners.some((v,j)=>v===i&&worldAdjacent28(j,t)))targets.push({t,i,def})}
 if(!targets.length)return false;
 let q=targets[roll(targets.length)],a=worldFactionPool28(p,q.i,true),b=worldFactionPool28(p,q.def,true),pairs=[];
 for(let x of a)for(let y of b)if(x.lv===y.lv&&Math.abs(step11(x)-step11(y))<=1)pairs.push([x,y]);
 if(!pairs.length)return false;
 let [x,y]=pairs[roll(pairs.length)],fight=pk14(view15(x),view15(y),true),f=r.factions[q.i-1];f.wars++;
 if(fight.won&&owners[q.t]===q.def&&q.t!==d.target){owners[q.t]=q.i;f.wins++;worldNews28(p,worldFactionName28(p,q.i)+' '+x.name+' 击退 '+y.name+'，夺取 '+charts[p][1][q.t],'领地战争')}
 else worldNews28(p,worldFactionName28(p,q.def)+' '+y.name+' 守住 '+charts[p][1][q.t]+'，'+x.name+' 退兵','领地战争');
 return true;
}
function worldTrain28(p,r){
 let i=1+roll(3),seat=worldSeat28(p,i),m=marketNpc22(seat),list=worldFactionPool28(p,i,true).filter(n=>n.bio.grade>=3&&n.xp<limit(n));
 if(!list.length||m.goods.scroll<8)return false;
 let n=list.sort((a,b)=>a.bio.age-b.bio.age)[0],pool=codex13.filter(a=>a.rank<=step11(n)&&a.rank>=3*n.lv&&!n.scrolls.includes(a.id));
 if(!pool.length)return false;let id=pool[roll(pool.length)].id;m.goods.scroll-=8;peerLearn15(n,id);r.factions[i-1].lessons++;
 worldNews28(p,worldFactionName28(p,i)+' 消耗8典籍培养 '+n.name+'，授《'+books[id]+'》','天骄培养');return true;
}
function worldBoss28(p,r){
 let i=1+roll(3),pool=worldFactionPool28(p,i,true),groups=[];
 for(let lv=0;lv<12;lv++){let a=pool.filter(n=>n.lv===lv);if(a.length>=2&&lv>=[1,5,9][p])groups.push(a)}
 if(!groups.length)return false;
 let team=groups[roll(groups.length)].sort((a,b)=>step11(b)-step11(a)).slice(0,3),rank=Math.min(...team.map(cap11)),lv=team[0].lv,base=beast15(rank,2,0,0,p),hp=Math.round(base.hp*[.23,.22,.18][p]),left=hp;
 let beast={name:charts[p][3][2],rank,cap:rank,lv,hp,atk:Math.round(base.atk*[.38,.30,.22][p]),beast17:true,gear:[],off:{},policy:0,paper:0,pref:-1,mp:160,sp:80,maxMp:160,maxSp:80,baseMp27:160,baseSp19:80,strain19:1,soul:0};
 for(let n of team){if(left<=0)break;let d=duelState15(view15(n),{...beast});d.hp[1]=left;for(let k=0;k<48&&!d.done;k++)strike15(d);left=d.hp[1];n.mp=d.pair[0].mp;n.sp=d.pair[0].sp;n.charm15=d.pair[0].paper;n.raids++;if(d.hp[0]<=0)n.rest=Math.max(n.rest||0,2);chron15(n,'宗门秘境 · '+(left<=0?'击退妖王':'鏖战退回'))}
 let f=r.factions[i-1];f.raids++;if(left>0){worldNews28(p,worldFactionName28(p,i)+' '+team.map(n=>n.name).join('、')+' 讨伐妖王未胜','秘境争夺');return true}
 f.clears++;let m=marketNpc22(worldSeat28(p,i));m.goods.ore=(m.goods.ore||0)+6;m.goods.core=(m.goods.core||0)+4;m.goods.scroll=(m.goods.scroll||0)+8;
 for(let n of team)n.xp=Math.min(limit(n),n.xp+Math.max(10,Math.floor(limit(n)*.002)));
 worldNews28(p,worldFactionName28(p,i)+' '+team.map(n=>n.name).join('、')+' 同境秘境斩王，得玄铁6、妖核4、典籍8','秘境争夺');
 let t=roll(100)<5?2:roll(100)<24?1:0;if(t)for(let n of team)if(worldRelicClaim28(p,i,n,t))break;
 return true;
}
function worldFactionTick28(){
 let w=worldState28();worldRelicReconcile28();
 for(let p=0;p<3;p++){let r=w.realms[p];if(G.year<r.next)continue;r.next=G.year+12+roll(9);let turn=r.turn++%3;
  let funcs=[worldWar28,worldTrain28,worldBoss28];if(!funcs[turn](p,r))funcs[(turn+1)%3](p,r);
 }
}
function worldFactionPanel28(p=plane()){
 let w=worldState28(),d=worldPage28(p),r=w.realms[p],same=p===plane(),rows=[1,2,3].map(i=>{
  let list=worldFactionPool28(p,i).sort((a,b)=>step11(b)-step11(a)||value15(view15(b))-value15(view15(a))),f=r.factions[i-1],rank=list[0],relics=Object.values(w.relics).filter(x=>x.world===p&&x.faction===i);
  return {i,rank,count:list.length,geniuses:list.filter(n=>n.bio.grade===4).length,f,relics,lands:worldLandCount28(p,i)}
 }).sort((a,b)=>b.lands-a.lands||step11(b.rank||{lv:0,sub:0})-step11(a.rank||{lv:0,sub:0}));
 panel(planes[p]+' · 宗门争霸',(same?group(btn('仙盟联合讨伐','allianceMenu34()',true)+btn('九域领地攻占','atlasMenu()')):'')+group(planes.map((v,j)=>btn(v,'worldFactionPanel28('+j+')',p===j)).join(''))+para('异宗自主修炼、争夺外宗领地、灵脉与支线秘境（不是玩家星坠峡百年限次副本）；不会自动攻取本宗领地或替你宣战。矿产来自原有外宗灵脉采集，唯一至宝全存档仅一件。')+(p===0?para('人界六州外宗按区域盟属归入三大地图势力；灵仙两界按实际宗门归属。'):'')+para('下一轮势力活动 · 第 '+r.next+' 年')+rows.map(v=>card('<b>'+worldFactionName28(p,v.i)+' · '+v.lands+' 领地</b>'+para('修士 '+v.count+' · 天骄 '+v.geniuses+' · 最强 '+(v.rank?v.rank.name+' '+stage(v.rank):'暂无'))+para('战役 '+v.f.wins+'/'+v.f.wars+' · 秘境 '+v.f.clears+'/'+v.f.raids+' · 培养 '+v.f.lessons+' 次')+para(d?.owners?.[6]===v.i?'控制灵脉 · 外宗采集收益提高':'未控制核心灵脉')+para('辖下实际灵石库：'+worldFactionWallet28(p,v.i))+(same?group(btn('外交','diplomacy()')+(G.over.state[v.i]===1?btn('盟宗传承交换','worldTeachMenu28('+v.i+')',true):'')):'')+v.relics.map(x=>para('唯一宝物 · '+catalog[x.id].name+' · '+(worldRelicHolder28(x)?.name||'宗门宝库'))+(same?btn('争宝 / 查看','worldRelicMenu28('+x.id+')',true):'')).join(''))).join('')+'<h3>近期势力纪事</h3>'+w.history.filter(x=>x.p===p).slice(0,20).map(x=>para('第'+x.year+'年 · '+x.kind+' · '+x.msg)).join('')+btn('三界地图','atlasMenu('+p+')'))
}
function worldTeachMenu28(i){
 let p=plane(),pool=worldFactionPool28(p,i),next=worldState28().exchange[p+':'+i]||0;
 panel('盟宗传承 · '+worldFactionName28(p,i),para('结盟后每20年可消耗20典籍、5参悟，从实际外宗修士所藏书中交换一部不高于本宗弟子境界的未收录功法。')+para('下次可交换：第 '+Math.max(G.year,next)+' 年')+G.people.filter(h=>!h.fallen&&(h.world||0)===p).map(h=>{
 let ids=[...new Set(pool.flatMap(n=>n.scrolls||[]))].filter(j=>codex13[j]?.rank<=step11(h)&&!known14(j));return card(names(h.i)+' · '+stage(h)+para('合阶未收录 '+ids.length+' 卷')+(ids.length&&G.over.state[i]===1&&G.year>=next&&G.scroll>=20&&G.insight>=5?btn('交换传承','worldTeach28('+[i,h.i,lifeGen14(h)]+')',true):para('尚欠盟约、冷却、材料或合阶功法')))
 }).join('')+btn('返回争霸','worldFactionPanel28()'))
}
function worldTeach28(i,j,g){
 let p=plane(),h=G.people[j],w=worldState28(),key=p+':'+i;
 if(!h||h.fallen||lifeGen14(h)!==g||(h.world||0)!==p||G.over.state[i]!==1||G.year<(w.exchange[key]||0)||G.scroll<20||G.insight<5)return note('交换条件不足');
 let ids=[...new Set(worldFactionPool28(p,i).flatMap(n=>n.scrolls||[]))].filter(j=>codex13[j]?.rank<=step11(h)&&!known14(j));let id=ids[roll(ids.length)];if(!receive14(id,{source:'盟宗传承争霸',rank:step11(h)}))return note('合阶传承已经收齐');
 G.scroll-=20;G.insight-=5;w.exchange[key]=G.year+20;worldNews28(p,G.sect+' 以典籍与 '+worldFactionName28(p,i)+' 交换《'+books[id]+'》','盟宗传承');save(true);worldTeachMenu28(i)
}
function worldRelicMenu28(id){
 let r=worldRelicOwner28(id),a=catalog[id],n=worldRelicHolder28(r);if(!r||r.world!==plane())return note('宝物已易主或不在本界');
 panel('争夺唯一宝物 · '+a.name,card('<b>'+worldFactionName28(r.world,r.faction)+' · '+(n?n.name+' · '+stage(n):'暂存宗门宝库')+'</b>'+record12(a)+para('同界、同大境界且可破防的健康修士方能挑战。点到为止，实耗法力、神识、不强制宣战；每10年一次，胜者取得宗门唯一宝物。'))+(n?G.people.filter(h=>!h.fallen&&(h.world||0)===plane()).map(h=>{let block=worldRelicChallengeBlock28(h,n,id);return card(names(h.i)+' · '+stage(h)+(block?para(block):btn('确认争宝','worldRelicChallenge28('+[id,h.i,lifeGen14(h),n.id,lifeGen14(n)]+')',true)))}).join(''):para('暂无符合流派的持宝人，等待外宗传承。'))+btn('返回争霸','worldFactionPanel28()'))
}
function worldRelicChallengeBlock28(h,n,id){
 if(!h||!n||h.fallen||(h.world||0)!==plane()||n.world!==plane())return '须同界';
 if(h.lv!==n.lv||cap11(h)<step11(n))return '境界压制，无法挑战';
 if(!free19(h)||h.hp<=0||n.rest||n.study19!=null||h.mode==='做工'||spar15||riftActive14)return '双方须结束历练、研习及生产';
 if(G.year<(worldState28().challenge[id]||0))return '争宝间隔至第 '+worldState28().challenge[id]+' 年';
 return '';
}
function worldRelicChallenge28(id,i,g,nid,ng){
 let r=worldRelicOwner28(id),n=worldRelicHolder28(r),h=G.people[i],w=worldState28();if(!r||r.world!==plane()||!n||n.id!==nid||lifeGen14(n)!==ng||!h||lifeGen14(h)!==g)return note('持宝人或修士身份已变');
 let block=worldRelicChallengeBlock28(h,n,id);if(block)return note(block);
 w.challenge[id]=G.year+10;let d=pk14(local14(i),view15(n));settle15(d,false);
 if(d.won&&!G.hoard[id]){delete n.ancient;delete w.relics[id];G.hoard[id]=1;wonder(h,catalog[id].name,3+catalog[id].t,9,'争夺唯一宝物','已归入宗门宝库');worldNews28(plane(),names(i)+' 战胜 '+n.name+'，夺得 '+catalog[id].name,'唯一宝物')}
 else worldNews28(plane(),names(i)+' 挑战 '+n.name+' 失败，宝物归原宗','唯一宝物');save(true);worldFactionPanel28()
}
// Player-facing, same-realm combat potential. This is a display metric, not a damage
// multiplier, and must not feed combat, auto-loot, promotion, or RNG.
// Use the real combat curves, resource costs, traits and gating; fixed weights make
// comparisons reproducible without assuming an enemy, party, or temporary buff.
function ratingParts33(h,p=h){
 if(!h||h.fallen)return {base:0,tools:0,soul:0,total:0};
 // power() has situational party bonuses. Remove them so viewing a different
 // fight or retreating doesn't change a disciple's permanent rating.
 let contextual=formationAtk20(p)+(spouse14(p)?.i!=null&&F.team.includes(p.mate)?(p.bond||1):0)+(F.kind==4?G.over.state.filter(s=>s==1).length*5:0);
 let n=24+p.lv*5+power(p)-contextual;
 let attack=force13(p,n,h),hp=vitality13(p,h),mp=maxi15(p,h),sp=mind15(p,h),mit=relicLiveStats26(p).mit;
 let resource=unit13(p.lv)*(20*mp/baseMp27(p)+20*sp/baseSp27(p));
 let base=hp/(1-mit)+attack*4+resource;
 let soul=hasSoul15(p)?attack*2*soulFactor15(p):0;
 // Named relics' combat trigger equivalents are the game's own rift fold.
 // Conditional celestial mandate is included only when genuinely unlocked.
 if(wearing(p,p.ancient)){
  let a=catalog[p.ancient],g=a.gift;
  if(g.war){let s=a.t?1.5:1;soul+=attack*4*[.025,.035,.015,.045,.035,.035,.025,.06,.025,.025][g.k]*s+hp*[.025,.025,.04,0,0,.015,.035,0,.025,.015][g.k]*s}
  if(a.t===2&&awakened(p))soul+=attack*.16+hp*.02;
 }
 if(made13(p,1))soul+=hp*.08;
 if(made13(p,2))soul+=unit13(p.lv)*20*.08;
 let tools=0,stats={...baseTool15(p),lv:p.lv,gear:p.gear,maxMp:mp,maxSp:sp,baseMp27:Math.round(baseMp27(p)),baseSp19:Math.floor(baseSp27(p)),strain19:strain19(p)};
 for(let e of p.gear||[]){
  if(!canWear(p,e)||p.off15?.[e.k])continue;
  let t=itemTraits15(e),[m,s]=itemCosts15(stats,e.k);
  // Actual expected hit and bounded utility/efficiency for each available
  // tool. A tool is an option, not ten simultaneous attacks.
  let dmg=multiplier15(stats,e)*(1+t.crit*(t.critPower-1));
  let efficiency=fit(1/(.55+m/Math.max(1,mp)+s/Math.max(1,sp)),.5,1.6);
  let utility=t.heal*hp/attack+t.mpReturn*.6+t.spReturn*.6+t.guard*t.guardTime*.28+t.stun*.22+t.expose*.6+t.drain*.42+t.burn*.5;
  tools+=attack*.24*(dmg+utility)*efficiency;
 }
 return {base:Math.round(base),tools:Math.round(tools),soul:Math.round(soul),total:Math.round(base+tools+soul)};
}
function combatRating33(h,p=h){return ratingParts33(h,p).total}
// Display only: 1万=10^4, 1亿=10^8, 1兆=10^12. Truncate two decimals
// without crossing the next unit at its boundary. All comparisons use raw integers.
function ratingExact33(n){return Math.round(n).toLocaleString('en-US')}
function ratingNum33(n){
 let v=Math.round(n),a=Math.abs(v),sign=v<0?'−':'';
 for(let [unit,label] of [[1e12,'兆'],[1e8,'亿'],[1e4,'万']]){
  if(a>=unit){let whole=Math.floor(a/unit),frac=Math.floor((a%unit)/(unit/100));return sign+whole+(frac?'.'+String(frac).padStart(2,'0').replace(/0$/,''):'')+label}
 }
 return sign+ratingExact33(a)+'点';
}
function ratingExactSigned33(n){return (n>=0?'+':'−')+ratingExact33(Math.abs(n))+'点'}
function ratingExactPreview33(h,d){let n=combatRating33(h);return '<details><summary>精确战力变化</summary>'+para(ratingExact33(n)+'点 → '+ratingExact33(n+d)+'点 · '+ratingExactSigned33(d))+'</details>'}
function ratingSigned33(n){return (n>=0?'+':'−')+ratingNum33(Math.abs(n))}
function ratingDeltaText33(n){return '战力 '+ratingSigned33(n)}
function ratingDeltaTag33(n){return '<span style="color:'+(n>0?'#9fe8af':n<0?'#ff997d':'#b4c6be')+';overflow-wrap:anywhere" title="'+ratingExactSigned33(n)+'">'+ratingDeltaText33(n)+'</span>'}
function ratingLine33(h){return '<b style="color:#ffd58e;overflow-wrap:anywhere" title="'+ratingExact33(combatRating33(h))+'点">战力 '+ratingNum33(combatRating33(h))+'</b>'}
function ratingCard33(h){let r=ratingParts33(h);return card(ratingLine33(h)+para('基础属性（含认主） '+ratingNum33(r.base)+' · 储物法宝 '+ratingNum33(r.tools)+' · 共击 / 战斗特性 '+ratingNum33(r.soul))+ '<details><summary>精确战力 / 战力说明</summary>'+para('总战力 '+ratingExact33(r.total)+'点 · 基础 '+ratingExact33(r.base)+'点 · 储物法宝 '+ratingExact33(r.tools)+'点 · 共击 / 战斗特性 '+ratingExact33(r.soul)+'点')+para('万 = 10,000点，亿 = 100,000,000点，兆 = 1,000,000,000,000点；缩写保留最多两位小数，实际计算使用精确值。')+para('满状态下的同境综合战斗评分：实际气血、攻击、法力、神识、同境减伤，及可催动法宝的预期伤害、消耗、暴击、辅助效果与本命共击。特殊触发按秘境等效估算。阵法、临时药力、当前伤势、战斗目标、消耗品等不计入固定评分；不等于单击伤害，也不改变任何境界压制或战斗结算。')+'</details>')}
function gearRatingDelta33(h,e,k=e?.k){
 if(!h||h.fallen||!Number.isInteger(k)||k<0||k>=10||e&&!canWear(h,e))return 0;
 let gear=(h.gear||[]).slice();gear[k]=e||null;
 return combatRating33(h,{...h,gear})-combatRating33(h);
}
function gearContribution33(h,e){return e&&canWear(h,e)?combatRating33(h)-combatRating33(h,{...h,gear:(h.gear||[]).map((v,k)=>k===e.k?null:v)}):0}
function gearPreview33(h,e,exact=false){
 if(!h||h.fallen)return '';
 if(!canWear(h,e))return para('战力 +0点 · 未达'+realm[gearMinLv22(e)]+'，不能催动');
 if(h.gear?.[e.k]===e)return para('当前贡献 '+ratingDeltaTag33(gearContribution33(h,e))+(h.off15?.[e.k]?' · 已停用':''))+(exact?'<details><summary>精确贡献</summary>'+para(ratingExactSigned33(gearContribution33(h,e)))+'</details>':'');
 let d=gearRatingDelta33(h,e);
 return para('替换后 '+ratingDeltaTag33(d)+' · '+ratingNum33(combatRating33(h))+' → '+ratingNum33(combatRating33(h)+d)+(h.off15?.[e.k]?' · 此器位停用，启用后才生效':''))+(exact?ratingExactPreview33(h,d):'');
}
function relicProjection33(h,id,k=-1){
 return {...h,ancient:id<0?undefined:id,sigil:{bound:true,craft:id<0?k:-1,heat:65,days:0,dur:100,loss:0}};
}
function relicRatingDelta33(h,id,k=-1){
 if(!h||h.fallen||h.sigil?.bound)return null;
 if(id>=0){let a=catalog[id];if(!a||school(h)!==a.k||sect12()<minSect[a.t])return null}
 else if(!recipes13[k]||h.lv<recipes13[k][5]||k===3&&school(h)!==0)return null;
 return combatRating33(h,relicProjection33(h,id,k))-combatRating33(h);
}
function relicContribution33(h){
 let p={...h,ancient:undefined,sigil:{...h.sigil,bound:false,craft:-1}};
 return combatRating33(h)-combatRating33(h,p);
}
function relicPreview33(h,a){
 if(!h||h.fallen||school(h)!==a.k)return '';
 if(h.ancient===a.id&&h.sigil?.bound)return para('当前认主贡献 '+ratingDeltaTag33(relicContribution33(h)));
 if(h.sigil?.bound){if(sect12()<minSect[a.t])return para('已有本命 · 不可更换；宗门阶位尚未解锁');let bare={...h,ancient:undefined,sigil:{bound:false,craft:-1,dur:100,loss:0}},d=combatRating33(h,relicProjection33(h,a.id))-combatRating33(h,bare);return para('未结契参考 '+ratingDeltaTag33(d)+' · 已有本命，不可更换')}
 let d=relicRatingDelta33(h,a.id);
 return d==null?para('战力 +0点 · 宗门阶位尚未解锁'):para('完成结契 '+ratingDeltaTag33(d)+' · '+ratingNum33(combatRating33(h))+' → '+ratingNum33(combatRating33(h)+d))+ratingExactPreview33(h,d);
}
// Use a real, eligible disciple as a labelled preview, never an invented
// character or a fabricated fixed power value for an unowned item.
function relicShopPreview33(a){
 let list=G.people.filter(h=>!h.fallen&&school(h)===a.k),h=list.find(h=>h.i===focusId&&!h.sigil?.bound)||list.find(h=>!h.sigil?.bound)||list.find(h=>h.i===focusId)||list[0];
 if(!h)return para('战力预览 · 暂无对应流派弟子');
 return para('参考 '+names(h.i)+' · '+stage(h))+relicPreview33(h,a);
}
function gearShopPreview33(e,h=G.people[focusId]){
 if(!h||h.fallen)h=G.people.find(u=>canWear(u,e));
 return h?para('参考 '+names(h.i)+' · '+stage(h))+gearPreview33(h,e):para('战力预览 · 暂无可用弟子');
}
function marketRating33(a,h){
 if(a.type==='gear')return gearShopPreview33(a.data.item,h);
 if(a.type==='ancient')return h?relicPreview33(h,catalog[a.data.id])||para('流派不符 · 战力 +0点'):relicShopPreview33(catalog[a.data.id]);
 return '';
}
function etchRating33(h,e,data,soul=false){
 let next={...e,etch:data};
 return soul?combatRating33(h,{...h,sigil:{...h.sigil,gem13:next}})-combatRating33(h):gearRatingDelta33(h,next);
}
function currentEtchRating33(h,e,soul=false){
 return -etchRating33(h,e,[],soul);
}
function washRating33(h,e,j,v){let mods=(e.mods||[]).slice();mods[j]=v.slice(0,2);return gearRatingDelta33(h,{...e,mods})}
function soulChange33(h,patch){return combatRating33(h,{...h,sigil:{...h.sigil,...patch}})-combatRating33(h)}
function relicListRating33(a){
 let compatible=G.people.filter(h=>!h.fallen&&school(h)===a.k);
 let h=compatible.find(h=>h.i===focusId&&!h.sigil?.bound)||compatible.find(h=>!h.sigil?.bound)||compatible.find(h=>h.ancient===a.id)||compatible[0];
 if(!h)return '<small>暂无同流派弟子</small>';
 let d=h.ancient===a.id&&h.sigil?.bound?relicContribution33(h):relicRatingDelta33(h,a.id);
 if(d==null)return '<small>'+names(h.i)+' · '+(h.sigil?.bound?'本命不可换':'阶位未解锁')+'</small>';
 return '<small>'+names(h.i)+' · '+ratingDeltaTag33(d)+'</small>';
}
function riftLootRating33(v,ids){
 if(v.kind==='relic'&&catalog[v.id])return relicListRating33(catalog[v.id]);
 if(v.kind!=='gear')return '';
 let e=G.bag.find(x=>x.id===v.id)||G.people.flatMap(h=>h.gear||[]).find(x=>x?.id===v.id);
 if(!e)return '<small>法器已不在可分配库存</small>';
 let h=(ids||[]).map(i=>G.people[i]).filter(u=>canWear(u,e)).sort((a,b)=>gearRatingDelta33(b,e)-gearRatingDelta33(a,e))[0]||G.people.find(u=>canWear(u,e));
 return h?'<small>'+names(h.i)+' · '+ratingDeltaTag33(h.gear?.[e.k]===e?gearContribution33(h,e):gearRatingDelta33(h,e))+'</small>':'<small>境界未达 · 战力 +0点</small>';
}
// Original pentatonic instrumental score rendered with the existing Web Audio
// engine. No external requests, samples, audio assets, or gameplay RNG.
const musicScores34=[
 {name:'云岚入山',root:48,bpm:86,melody:[[0,4,7,9,7,4,null,2],[4,null,7,9,12,9,7,null],[2,7,9,7,4,2,0,null],[0,2,4,7,4,null,2,0],[4,7,9,null,12,9,7,4],[2,null,4,7,9,7,2,null],[9,12,14,12,9,null,7,4],[2,4,7,null,4,2,0,null]],bass:[0,5,7,0,5,7,9,0],tone:'qin'},
 {name:'流霞问道',root:50,bpm:92,melody:[[7,null,9,12,14,12,9,7],[4,7,9,null,12,14,12,null],[9,7,4,2,7,4,2,null],[4,2,0,null,7,9,7,0],[9,12,16,null,14,12,9,7],[7,9,null,12,9,7,4,2],[4,7,9,12,null,14,12,7],[9,7,4,null,2,4,2,0]],bass:[0,7,5,0,9,5,7,0],tone:'flute'},
 {name:'九霄归真',root:45,bpm:79,melody:[[12,null,9,7,9,12,null,16],[14,12,9,null,7,9,12,null],[7,null,4,7,9,7,4,2],[0,4,7,null,12,9,7,null],[16,null,14,12,9,12,14,null],[12,9,7,4,null,7,9,12],[9,7,null,4,2,4,7,null],[4,2,0,null,7,4,2,0]],bass:[0,7,5,0,9,5,7,0],tone:'bell'},
 {name:'玄阵破势',root:48,bpm:116,melody:[[0,7,9,7,4,7,12,9],[2,9,7,4,2,4,7,9],[0,7,12,14,12,9,7,4],[2,7,4,2,0,7,9,0],[7,12,9,7,4,9,12,14],[9,7,4,2,7,9,7,4],[12,14,16,14,12,9,7,9],[4,7,2,4,7,4,2,0]],bass:[0,7,5,0,7,5,9,0],tone:'qin'}
];
let musicEngine34=null,musicTimer34=null;
function musicSettings34(){
 let s=G.music34;if(!s||typeof s!=='object')s=G.music34={enabled:true,volume:35,mode:-1};
 s.enabled=s.enabled!==false;s.volume=Number.isFinite(s.volume)?fit(Math.round(s.volume),0,100):35;
 s.mode=[-1,0,1,2,3].includes(s.mode)?s.mode:-1;return s
}
function musicTrack34(){let s=musicSettings34();if(s.mode>=0)return s.mode;
 return riftActive14||spar15||G.fronts.some(f=>f.phase==='交战')?3:Math.max(0,Math.min(2,plane()))}
function musicHz34(note){return 440*Math.pow(2,(note-69)/12)}
function musicVoice34(ctx,bus,n,t,d,type,amp){
 if(!Number.isFinite(n)||!bus)return;
 let freq=musicHz34(n),tone=(ratio,volume,shape,attack,rel)=>{
  let o=ctx.createOscillator(),g=ctx.createGain();o.type=shape;o.frequency.setValueAtTime(freq*ratio,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume*amp),t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+d+rel);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+rel+.025);
  o.onended=()=>{try{o.disconnect();g.disconnect()}catch{}}
 };
 if(type==='qin'){tone(1,1,'triangle',.018,.60);tone(2,.22,'sine',.010,.22);tone(3,.10,'sine',.012,.13)}
 else if(type==='flute'){tone(1,1,'sine',.095,.22);tone(2,.15,'sine',.08,.19)}
 else if(type==='bell'){tone(1,.9,'sine',.018,.80);tone(2.01,.22,'sine',.012,.45);tone(3.01,.12,'sine',.015,.34)}
 else {tone(1,.8,'sine',.08,.35);tone(2,.12,'triangle',.06,.23)}
}
function musicDispose34(){
 if(!musicEngine34)return;let m=musicEngine34;musicEngine34=null;
 // Mute immediately rather than allowing scheduled tails to keep playing.
 try{m.bus.gain.cancelScheduledValues(m.ctx.currentTime);m.bus.gain.setTargetAtTime(0,m.ctx.currentTime,.025);setTimeout(()=>{try{m.bus.disconnect()}catch{}},180)}catch{}
}
function musicStop34(){if(musicTimer34!=null){clearInterval(musicTimer34);musicTimer34=null}musicDispose34()}
function musicSchedule34(){
 try{
  if(adPending42||!toneCtx||!G||!musicSettings34().enabled||musicSettings34().volume===0||document.hidden){musicStop34();return}
  let ctx=toneCtx;if(ctx.state!=='running')return;
  let track=musicTrack34(),score=musicScores34[track],beat=60/score.bpm/2,now=ctx.currentTime;
  if(!musicEngine34||musicEngine34.ctx!==ctx){let bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);musicEngine34={ctx,bus,track,index:0,next:now+.035}}
  let m=musicEngine34; if(m.next<now-.2)m.next=now+.035; // sleeping tab: don't schedule a backlog
  // Change at a musical phrase boundary, so combat and map transitions are gentle.
  let gain=musicSettings34().volume/100*.38;
  if(m.gain!==gain){m.gain=gain;m.bus.gain.setTargetAtTime(gain,now,.09);}
  let max=0;
  while(m.next<now+.20&&max++<8){
   if(m.index%8===0&&m.track!==track){m.track=track;m.index=0}
   let sc=musicScores34[m.track],b=60/sc.bpm/2,j=m.index%8,bar=Math.floor(m.index/8)%sc.melody.length,n=sc.melody[bar][j],time=m.next;
   if(n!=null)musicVoice34(ctx,m.bus,sc.root+12+n,time,b*(j%4===3?1.55:.75),sc.tone,.10);
   if(j===0||j===4){let root=sc.root+(sc.bass[bar]||0);musicVoice34(ctx,m.bus,root,time,b*3.2,'bass',.07);musicVoice34(ctx,m.bus,root+7,time+.055,b*2.6,'qin',.038)}
   if(m.track===3&&(j===2||j===6))musicVoice34(ctx,m.bus,sc.root-12,time,b*.35,'bass',.055);
   m.index++;m.next+=b;
  }
 }catch{musicStop34()}
}
function musicStart34(){
 try{if(adPending42||!G||!musicSettings34().enabled||!musicSettings34().volume||document.hidden||!toneCtx)return;
  if(musicTimer34==null)musicTimer34=setInterval(musicSchedule34,125);musicSchedule34();
 }catch{musicStop34()}
}
function musicMenu34(){let s=musicSettings34();panel('仙音 · 音乐设置',card('<b>原创修仙配乐</b>'+para('当前曲目：'+musicScores34[musicTrack34()].name+'。独立控制背景音乐，异象音效开关不受影响；浏览器首次触碰后播放，切到后台或关闭音乐会暂停。')+group(btn(s.enabled?'背景音乐 · 开':'背景音乐 · 关','musicToggle34()',s.enabled)+btn('异象音效 · '+(G.opts.sound?'开':'关'),'musicEffects34()',G.opts.sound)))+card('<b>音量 '+s.volume+'%</b>'+group([0,20,35,60,100].map(n=>btn(n+'%','musicVolume34('+n+')',s.volume===n)).join('')))+card('<b>曲目</b>'+group(btn('场景自动','musicMode34(-1)',s.mode===-1)+musicScores34.map((m,i)=>btn(m.name,'musicMode34('+i+')',s.mode===i)).join(''))+para('人、灵、仙界三首舒缓主题；战斗自动切换节奏较明快的玄阵曲。'))+group(btn('掌门决策中心','decisionCenter34()',true)+btn('返回宗门','closePanel()')))}
function musicToggle34(){let s=musicSettings34();s.enabled=!s.enabled;if(s.enabled)musicStart34();else musicStop34();save();musicMenu34()}
function musicVolume34(n){if(![0,20,35,60,100].includes(n))return;let s=musicSettings34();s.volume=n;if(n&&s.enabled)musicStart34();else musicStop34();save();musicMenu34()}
function musicMode34(n){if(![-1,0,1,2,3].includes(n))return;musicSettings34().mode=n;musicDispose34();musicStart34();save();musicMenu34()}
function musicEffects34(){G.opts.sound=!G.opts.sound;save();musicMenu34()}
addEventListener('pointerdown',musicStart34,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)musicStop34();else musicStart34()});
addEventListener('pagehide',musicStop34);
// Single read-only decision inbox; no fabricated actions and no spending on open.
function decisionTargets34(){
 let live=G.people.filter(h=>!h.fallen),items=[];
 let add=(priority,title,detail,go,label='前往处理',quiet46=false)=>items.push({priority,title,detail,go,label,quiet46});
 for(let p=0;p<=G.open;p++){
  let d=rankRegion27(p); if(!d)continue;
  let people=live.filter(h=>(h.world||0)===p),healthy=people.filter(h=>patrolEligible23(h,p));
  if(people.length&&!healthy.length&&!people.some(h=>h.line!=null||remotePatrolBusy23(h)))add(26,planes[p]+' · 暂无可巡猎修士','在世 '+people.length+'；可出征 '+healthy.length+'，检查生产锁定、疗伤与境界门槛','patrolOverview23()','调度');
 }
 for(let h of live){
  if(remaining(h)<=10)add(100,names(h.i)+' · 寿元将尽','仅余 '+remaining(h)+' 年；延寿/命簿由掌门决定','fateBook('+h.i+')');
  if(normal(h))add(94,names(h.i)+' · 可以飞升',stage(h)+' · '+planes[h.world||0]+'，'+(veinGuardBusy14(h)?'灵脉驻守可直接飞升，自动交接':'空闲或灵脉驻守时可执行'),'sky()','前往飞升台',true);
  if(needsDew14(h))add(91,names(h.i)+' · 化神机缘',G.seeds?'库存已有太初露':'需 1 枚极品灵石购买太初露','dewGuide14('+h.i+')');
  if(trialReady(h))add(85,names(h.i)+' · 渡劫圆满',stage(h)+' · '+forecast41(h),'destiny('+h.i+')');
  if(h.riftRecovery14&&injured(h))add(45,names(h.i)+' · 秘境重伤','闭关期满 '+leftYears(h)+' 年自动恢复，期间不可出征','deepMenu19('+h.i+')','查看');
  if(h.bindPending13)add(38,names(h.i)+' · 本命结契预约',bindPendingText13(h),'shrine('+h.i+')','查看');
  if(!h.sigil?.bound&&!h.bindPending13&&!h.fallen){
   let free=catalog.filter(a=>a.k===school(h)&&((h.ancient===a.id)||privateAncientCount24(h,a.id)>0||(G.hoard[a.id]||0)>owner11(a.id).length)),
    best=free.map(a=>({a,d:relicRatingDelta33(h,a.id)})).filter(v=>v.d!=null&&v.d>0).sort((a,b)=>b.d-a.d)[0];
   if(best)add(64+Math.min(12,Math.round(best.d*30/Math.max(1,combatRating33(h)))),names(h.i)+' · '+best.a.name,'完成结契预计 '+ratingDeltaText33(best.d)+'；永久绑定仍需确认','bindAsk13('+h.i+','+best.a.id+')','预览');
  }
  // Full comparison is on the equipment page; recommend the single largest legal replacement.
  if(canChangeGear22(h)){
   let best=G.bag.filter(e=>canWear(h,e)&&!e.lock&&!pending(e)&&!h.gear?.[e.k]?.lock&&!pending(h.gear?.[e.k])).map(e=>({e,d:gearRatingDelta33(h,e)})).filter(v=>v.d>0).sort((a,b)=>b.d-a.d)[0];
   if(best&&best.d/combatRating33(h)>=.015)add(54,names(h.i)+' · 可换法器',best.e.name+' · '+ratingDeltaText33(best.d),'profile('+h.i+')','查看储物袋');
  }
 }
 for(let h of G.people.filter(h=>h.departed))add(41,names(h.i)+' · 已坐化','命簿可选择转世或夺舍，不自动替换身份','fateBook('+h.i+')');
 if(G.cup||cupDue24())add(88,cupBadge24(),'奖池从真实宗门资源支付，待掌门决定','tourney()');
 if(rankRequirements14().ready)add(96,planes[plane()]+' · 可晋升','已满足当前驻地考核，最终提交时实时复核','sect()');
 let funding=fundingTarget29();if(funding)add(83,planes[funding.p??plane()]+' · '+(funding.kind==='rank'?'晋升':'破界')+'资金目标','初品 '+G.stoneWallet14[0]+' / '+funding.fee+'；不自动拆分高品','veinMenu14()');
 if(!G.cash)add(97,'灵石告罄','只能通过实际采矿补充','veinMenu14()');
 if(!G.link14&&enough14()&&live.some(qual17))add(86,'空间节点 · 裂界碎片已满足','化神以上可探查，实际破界仍需符合条件','node14()');
 if(G.node14||G.link14){
  let r=riftState14(),zones=riftZones14.map((z,i)=>({z,i,party:riftZoneParty14({zone:i})})).filter(o=>!riftEntryWait14(r,o.i)&&o.party.length>=6).sort((a,b)=>b.z.baseLv-a.z.baseLv);
  if(zones.length){let o=zones[0];add(60,o.z.name+' · 秘境可挑战',o.party.length+' 名合阶可用修士，建议核对阵法与血量','openRiftMap14()','前往星坠峡')}
 }
 // Auction panel itself validates current session and price; don't advance it by opening this overview.
 add(18,'万宝拍卖会','每10年开场；本年 '+G.year+'，按真实拍品与个人账户交易','auction()','查看拍品');
 if(G.alarm)add(115,'宗门遇袭','等待迎敌或查看当前军情（来袭时仅提醒一次）',G.alarm.engaged?'warRoom()':'siegeMenu()','查看军情',true);
 let q=dynastyStats45(),p=recruitSettings45();
 if(!q.live)add(120,'宗门无人 · 立即恢复后继','坐化 '+q.departed+' 人；可手动转世或使用实际宗门资金纳徒',q.departed?'family()':'recruitPolicyMenu45()');
 else if(q.live<4||q.live-q.soon<Math.min(p.target,6))add(q.live<4?104:93,'宗门传承 · 在世 '+q.live+' 人','近十年余寿告急 '+q.soon+' 人；补招每人45初品，托管需本人开启','recruitPolicyMenu45()');
 if(G.hunt16&&!plane())add(101,'追杀令 · 江湖危机','可应战、和解或遁走','ledger16()');
 if(G.bags16?.length){let imminent=G.bags16.filter(b=>b.expire&&b.expire>G.time&&b.expire-G.time<=15).length;add(imminent?78:24,'遗落储物袋 · '+G.bags16.length+' 份',imminent?'有 '+imminent+' 份即将被他人拾取':'本宗相关遗袋长期保留，不阻挡紧急事务','ledger16()')}
 if(G.year<=12){let starter=starterAttention45();if(starter)add(80,starter[0],'开山三件事 · 免费孵化、灵契、纳徒','hub()','查看引导')}
 let gifts=spiritPending45().length;if(gifts)add(57,'万灵成长 · '+gifts+' 项奖励待领','真实协战与进化里程碑，奖励仅限一次','spiritMilestoneMenu45()');
 for(let o of pendingEvents47())if(!items.some(x=>x.go===o.go))add(o.priority,o.title,o.detail,o.go,'查看',true);
 return items.sort((a,b)=>b.priority-a.priority||a.title.localeCompare(b.title,'zh-CN'));
}
function realmSummary37(){
 return '<div class="realms37">'+planes.map((name,p)=>{
  let live=G.people.filter(h=>!h.fallen&&patrolWorld23(h)===p);
  if(p>G.open)return '<div><b>'+name+'</b><small>尚未打通</small></div>';
  let fighting=live.filter(h=>h.line!=null||remotePatrolBusy23(h)).length;
  let ready=live.filter(h=>patrolEligible23(h,p)).length;
  let studying=live.filter(h=>h.deep19).length;
  return '<button onclick="squadPlanMenu34(&quot;patrol&quot;,'+p+')"><b>'+name+' · '+live.length+'人</b><small>出战 '+fighting+'　闭关 '+studying+'</small><small>可调 '+ready+' · 每队≤'+patrolLimit36(p)+'</small></button>';
 }).join('')+'</div>'
}
function decisionCenter34(filter=0){
 let all=decisionTargets34(),items=all.filter(x=>!filter||filter===1&&x.priority>=80||filter===2&&x.priority>=50&&x.priority<80||filter===3&&x.priority<50);
 let tabs=['全部','紧急','成长','其他'];
 panel('掌门决策中心',card('<b>开山 '+G.year+' 年 · '+all.length+' 项可处理事项</b>'+realmSummary37()+group(tabs.map((s,i)=>btn(s,'decisionCenter34('+i+')',i===filter)).join('')))+
 '<div class="decision37">'+group(btn('三界宗门经营','realmLifeMenu34()',true)+btn('弟子培养计划','cultivationPlan34()',true)+btn('宗门后继 · 补招','recruitPolicyMenu45()',true)+btn('万灵成长','spiritMilestoneMenu45()')+btn('培养建议','planAdvice34()')+btn('祖师堂','ancestralHall34()')+btn('百年千年机缘','realmEventsMenu34()')+btn('仙盟讨伐','allianceMenu34()')+btn('精英小队','squadPlanMenu34()',true)+btn('天工阁定向炼器','workshopMenu35()')+btn('材料求购','procureMenu35()'))+'</div>'+
 (items.length?items.map(x=>card('<b style="color:'+(x.priority>=80?'#ffb08e':x.priority>=50?'#9fe8af':'#d9d5b6')+'">'+x.title+'</b>'+para(x.detail)+btn(x.label,x.go,x.priority>=80))).join(''):card('暂无该类事项'))+group(btn('音乐设置','musicMenu34()')+btn('宗门事务','hub()')+btn('返回宗门继续时间','closePanel()',true)));
}
// Opt-in faction expedition. This is a separate alliance encounter, not a
// player's 星坠峡 reset and not a promotion or local-patrol victory.
let allianceDraftState34=null;
function allianceState34(){let s=G.alliance34;
 if(!s||typeof s!=='object'||Array.isArray(s))s=G.alliance34={};
 for(let k of ['entries','wins','honors'])if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={};
 if(!Array.isArray(s.history))s.history=[];
 return s}
function allianceKey34(p,lv){return p+':'+lv}
function allianceRecord34(p,lv){let a=allianceState34().entries[allianceKey34(p,lv)];return (Array.isArray(a)?a:[]).filter(e=>e&&Array.isArray(e.ids)&&G.year-e.year<100&&e.year<=G.year)}
function allianceAllowed34(p,lv){return Number.isInteger(p)&&p>=0&&p<=Math.min(2,G.open||0)&&Number.isInteger(lv)&&lv>=[0,4,8][p]&&lv<=[G.link14?4:3,8,11][p]}
function allianceRank34(lv){return lv*3+2}
function allianceHeroKey34(h){return 'h:'+h.i+':'+lifeGen14(h)}
function allianceNpcKey34(n){return 'n:'+n.id+':'+lifeGen14(n)}
function allianceHomeReady34(h,p,lv){
 return !!h&&!h.fallen&&(h.world||0)===p&&h.lv===lv&&cap11(h)>=allianceRank34(lv)&&canTakeTask14(h)&&h.hp>=hpmax(h)*.65&&h.mp>=maxi15(h)*.35&&h.sp>=mind15(h)*.25&&remaining(h)>1;
}
function allianceNpcReady34(n,p,lv,home){
 if(!n)return false;let f=worldFaction28(n,p);
 return !!n&&!n.fallen&&n.world===p&&n.lv===lv&&cap11(n)>=allianceRank34(lv)&&!n.rest&&n.study19==null&&remaining(n)>1&&n.mp>=maxi15(n)*.35&&n.sp>=mind15(n)*.25&&f>0&&G.over.state[f]===1&&home.some(h=>realmAffinity23(h,n)>=40);
}
function alliancePool34(p,lv,homeOnly=false){
 let recent=allianceRecord34(p,lv),used=new Set(recent.flatMap(e=>e.ids||[])),home=G.people.filter(h=>allianceHomeReady34(h,p,lv)&&!used.has(allianceHeroKey34(h))).sort((a,b)=>combatRating33(b)-combatRating33(a));
 let npc=homeOnly?[]:G.npcs15.filter(n=>allianceNpcReady34(n,p,lv,home)&&!used.has(allianceNpcKey34(n))).sort((a,b)=>value15(view15(b))-value15(view15(a)));
 return {home,npc,recent};
}
function allianceBoss34(p,lv){
 let rank=allianceRank34(lv),base=beast15(rank,2,0,0,p),hp=Math.round(base.hp*(lv===11?.90:.34)),atk=Math.round(base.atk*(lv===11?.58:.38));
 return {name:lv===11?'寂渊天命道尊':['苍岳古魔','万劫玄蛟','九天逆命妖帝'][p],rank,cap:rank,lv,hp,atk,beast17:true,gear:[],off:{},policy:0,paper:0,pref:-1,mp:160,sp:80,maxMp:160,maxSp:80,baseMp27:160,baseSp19:80,strain19:1,soul:0};
}
function allianceDraft34(lv,homeOnly=false){
 let p=plane();if(!allianceAllowed34(p,lv)||spar15||riftActive14)return note('此界尚未开放或有战斗正在进行');
 let pool=alliancePool34(p,lv,homeOnly);if(pool.recent.length>=3)return note('百年内已讨伐三次');
 let home=[],npc=[];
 if(homeOnly)home=balancedTeam31(pool.home,Math.min(6,pool.home.length),true);
 else{
  // Select a real host for each chosen ally before filling the remaining home
  // slots. A host may enable more than one ally. Re-evaluate after every addition.
  let targetNpc=Math.min(3,pool.npc.length),targetHome=Math.min(pool.home.length,6-targetNpc);
  for(let n of pool.npc){
   if(npc.length>=targetNpc||home.length+npc.length>=6)break;
   let host=home.find(h=>allianceNpcReady34(n,p,lv,[h]))||pool.home.find(h=>allianceNpcReady34(n,p,lv,[h]));
   if(!host)continue;
   if(!home.includes(host)){if(home.length>=targetHome||home.length+npc.length>=5)continue;home.push(host)}
   if(home.length+npc.length<6)npc.push(n)
  }
  for(let h of pool.home)if(home.length+npc.length<6&&!home.includes(h))home.push(h);
  for(let n of pool.npc)if(npc.length<3&&home.length+npc.length<6&&!npc.includes(n)&&allianceNpcReady34(n,p,lv,home))npc.push(n);
 }
 if(!home.length||home.length+npc.length>6)return note('至少一名合格健康本宗修士方可讨伐');
 allianceDraftState34={p,lv,home:home.map(h=>({id:h.i,gen:lifeGen14(h)})),npc:npc.map(n=>({id:n.id,gen:lifeGen14(n)})),year:G.year};
 let boss=allianceBoss34(p,lv);
 panel('确认 · '+boss.name,card('<b>'+planes[p]+' · '+level11(boss.rank)+'期</b>'+para('固定气血 '+pretty13(boss.hp)+' · 攻击 '+pretty13(boss.atk))+para('实际出征 '+(home.length+npc.length)+' / 6 人；推荐六人，人数不足仍可挑战，首领实力不变。轮番使用真实功法、法宝、法力及神识挑战妖王，共享敌方剩余气血，不复活。凡本宗跌至1血须闭关，外宗落败同样休养。百年最多3场，每名修士同任务百年1次，候补未上场不计次数。奖励按本宗与盟宗实际参战人数分账，不计宗门晋升巡猎。'))+home.map(h=>card(names(h.i)+' · '+stage(h)+para(schoolName[school(h)]+' · '+ratingLine33(h)))).join('')+npc.map(n=>card(n.name+' · '+n.sect+' · '+stage(n)+para('盟友 · 真实好感 '+Math.max(...home.map(h=>realmAffinity23(h,n)))+'/100'))).join('')+group(btn('重新编队','allianceMenu34('+lv+')')+btn('确认出战','allianceFight34()',true)))
}
function allianceFight34(){
 let d=allianceDraftState34;allianceDraftState34=null;if(!d||d.p!==plane()||d.year!==G.year||!allianceAllowed34(d.p,d.lv)||spar15||riftActive14)return note('名册已变化，请重新编队');
 let p=d.p,lv=d.lv,pool=alliancePool34(p,lv),home=d.home.map(r=>G.people[r.id]),npc=d.npc.map(r=>G.npcs15[r.id]);
 if(!home.length||home.length+npc.length>6||npc.length>3||new Set(home).size!==home.length||new Set(npc).size!==npc.length||pool.recent.length>=3||
 !home.every((h,i)=>h&&lifeGen14(h)===d.home[i].gen&&pool.home.includes(h))||!npc.every((n,i)=>n&&lifeGen14(n)===d.npc[i].gen&&pool.npc.includes(n)&&allianceNpcReady34(n,p,lv,home)))return note('资格、好感、盟约或百年次数已变化，请重新编队');
 let s=allianceState34(),key=allianceKey34(p,lv),ids=[],boss=allianceBoss34(p,lv),left=boss.hp,report=[],actualHome=0,actualNpc=[],foughtHome=[];
 s.entries[key]=[...pool.recent,{year:G.year,ids}];
 let team=[];for(let i=0;i<Math.max(home.length,npc.length);i++){if(home[i])team.push({h:home[i],home:true});if(npc[i])team.push({h:npc[i],home:false})}
 // Real named actors (and their actual resources) face the same fixed boss;
 // boss hp is carried across bouts. A higher realm actor can never enter.
 for(let {h,home:own} of team){
  if(left<=0){report.push((own?names(h.i):h.name)+' · 戒备至胜利，未耗次数与资源');continue}
  ids.push(own?allianceHeroKey34(h):allianceNpcKey34(h));
  let u=own?local14(h.i):view15(h),battle=duelState15(u,{...boss}),before=left;
  battle.hp[0]=own?Math.min(u.hp,h.hp):u.hp;battle.hp[1]=left;
  for(let k=0;k<48&&!battle.done;k++)strike15(battle);
  left=Math.max(0,battle.hp[1]);h.mp=Math.max(0,Math.min(maxi15(h),battle.pair[0].mp));h.sp=Math.max(0,Math.min(mind15(h),battle.pair[0].sp));h.charm15=battle.pair[0].paper;
  let msg='造成 '+pretty13(Math.max(0,before-left))+' 伤害 · 妖王余 '+pretty13(left);
  if(own){actualHome++;foughtHome.push(h);h.hp=Math.max(1,Math.min(hpmax(h),battle.hp[0]));h.battles=(h.battles||0)+1;
   if(h.hp<=1){G.queue=G.queue.filter(i=>i!==h.i);G.focus=G.focus.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.restUntil=G.time+6*(3+lv*2);h.riftRecovery14=true;h.mode='闭关疗伤';msg+=' · 1血闭关 '+(3+lv*2)+' 年'}
   chapter(h,'仙盟讨伐 · '+msg)
  }else{h.raids=(h.raids||0)+1;actualNpc.push(h);if(battle.hp[0]<=1){h.rest=Math.max(h.rest||0,3+lv*2);msg+=' · 回宗疗伤'}chron15(h,'仙盟讨伐 · '+msg)}
  report.push((own?names(h.i):h.name)+' · '+msg)
 }
 let won=left<=0,loot='无胜利奖励';
 if(won){
  s.wins[key]=(s.wins[key]||0)+1;
  let total={ore:18+lv*6,core:10+lv*4,scroll:35+lv*10,jade:6+lv*2,quench:12+lv*4},homeShare={},participants=actualHome+actualNpc.length;
  // Split each material among those who actually fought; no phantom NPC wallets or extra stones.
  for(let [k,n] of Object.entries(total)){let own=Math.ceil(n*actualHome/Math.max(1,participants)),other=n-own;G[k]=(G[k]||0)+own;homeShare[k]=own;
   let factions=actualNpc.map(n=>worldFaction28(n,p));for(let j=0;j<other&&factions.length;j++){let m=marketNpc22(worldSeat28(p,factions[j%factions.length]));m.goods[k]=(m.goods[k]||0)+1}}
  for(let h of foughtHome)if(h.hp>1)gain(h,Math.max(8,Math.round(limit(h)*.0015)));
  let book=pick14(0,allianceRank34(lv),lv*3);if(book!=null)receive14(book,{source:'仙盟讨伐',rank:allianceRank34(lv)});
  loot='本宗入库 · 玄铁 '+homeShare.ore+'、妖核 '+homeShare.core+'、典籍 '+homeShare.scroll+'、灵髓 '+homeShare.jade+'、淬砂 '+homeShare.quench+(book!=null?' · 《'+books[book]+'》':'');
  if(lv===11&&p===2)s.honors.dao??={year:G.year,names:foughtHome.map(h=>names(h.i))};
  if([0,1,2].every(w=>Object.keys(s.wins).some(k=>k.startsWith(w+':')&&s.wins[k]>0)))s.honors.three??={year:G.year};
  worldNews28(p,G.sect+' 联合仙盟击退 '+boss.name,'仙盟讨伐');wonder(null,boss.name,lv>=8?6:5,9,'仙盟大捷',loot)
 }else worldNews28(p,G.sect+' 讨伐 '+boss.name+' 败退 · 妖王余 '+pretty13(left),'仙盟讨伐');
 let record={year:G.year,p,lv,won,report,loot};s.history.unshift(record);s.history.length=Math.min(60,s.history.length);save(true);allianceResult34()
}
function allianceResult34(){let r=allianceState34().history[0];if(!r)return allianceMenu34();panel(r.won?'仙盟大捷':'仙盟败退',card('<b>'+planes[r.p]+' · '+realm[r.lv]+' · 第 '+r.year+' 年</b>'+para(r.loot)+r.report.map(para).join(''))+group(btn('返回仙盟','allianceMenu34('+r.lv+')',true)+btn('返回宗门','closePanel()')))}
function allianceMenu34(lv=-1){
 let p=plane(),s=allianceState34(),eligible=realm.map((_,i)=>i).filter(i=>allianceAllowed34(p,i));
 if(!eligible.includes(lv))lv=eligible.filter(i=>G.people.some(h=>allianceHomeReady34(h,p,i))).at(-1)??eligible[0];
 let a=alliancePool34(p,lv),b=allianceBoss34(p,lv);panel('仙盟讨伐 · '+planes[p],card('<b>三界战盟 · 自愿参战</b>'+para('和已结盟、好感40以上的同境真实外宗修士联手；不自动宣战，不夺取玩家领地。1–6名同境修士皆可讨伐，至少一名本宗，最多三名合格盟友。六人只是难度建议，Boss固定实力不变。此为独立联合战役，不占用星坠峡次数，也不计晋升巡猎。')+group(btn('宗门外交','diplomacy()')+btn('九域攻占','atlasMenu()')+btn('三界争霸','worldFactionPanel28()',true))+group(eligible.map(i=>btn(realm[i],'allianceMenu34('+i+')',i===lv)).join('')))+
 card('<b>'+b.name+' · '+level11(b.rank)+'期</b>'+para('百年 '+a.recent.length+'/3 次 · 合格本宗 '+a.home.length+' 位 · 合格盟友 '+a.npc.length+' 位')+para('固定气血 '+pretty13(b.hp)+' · 攻击 '+pretty13(b.atk))+group(btn('本宗与盟友编队','allianceDraft34('+lv+',false)',a.home.length>0&&a.recent.length<3)+btn('本宗1–6人编队','allianceDraft34('+lv+',true)',a.home.length>0&&a.recent.length<3)))+
 card('<b>终局天命 · 荣誉</b>'+para(s.honors.three?'三界同心 · 第 '+s.honors.three.year+' 年达成':'三界同心 · 人、灵、仙界各赢一场真实盟战')+para(s.honors.dao?'问鼎道祖 · 第 '+s.honors.dao.year+' 年达成 · '+s.honors.dao.names.join('、'):'问鼎道祖 · 仙界道祖后期讨伐寂渊天命道尊（推荐六人）')+para('荣誉只记录真实胜利，不额外复制灵宝、货币或突破境界。'))+
 card('<b>战役记录</b>'+(s.history.length?s.history.slice(0,12).map(x=>para('第 '+x.year+' 年 · '+planes[x.p]+' '+realm[x.lv]+' · '+(x.won?'胜':'负')+' · '+x.loot)).join(''):para('尚无战役记录'))+(s.history.length?btn('上次战况','allianceResult34()'):''))+group(btn('掌门决策中心','decisionCenter34()')+btn('返回宗门','closePanel()')))
}
// Commissioned ordinary tools / bounded tool spirits and live-stock procurement.
// All operations use existing gear slots, currencies, study clocks and market wallets.
const workshopRecipes35={
 3:{years:8,ore:30,core:12,jade:1,quench:8,scroll:16,blank18:2,grade:1,qty:4,minLv:1},
 4:{years:16,ore:90,core:36,jade:12,quench:36,scroll:60,blank18:3,grade:2,qty:3,minLv:2},
 5:{years:32,ore:220,core:80,jade:35,quench:90,scroll:180,blank18:5,grade:2,qty:8,minLv:5},
 6:{years:64,ore:460,core:160,jade:70,quench:220,scroll:450,blank18:8,grade:3,qty:2,minLv:9}
};
const workshopMatNames35={ore:'玄铁',core:'妖核',jade:'灵髓',quench:'淬砂',scroll:'典籍',blank18:'妖器胚'};
function workshopState35(){let s=G.workshop35??={seq:0,orders:[],claims:[],history:[]};s.orders??=[];s.claims??=[];s.history??=[];s.finished??={};s.seq??=0;return s}
function workshopLog35(msg){let s=workshopState35();s.history.unshift({year:G.year,msg});s.history.length=Math.min(60,s.history.length);log('天工阁 · '+msg)}
function workshopMats35(r){return Object.keys(workshopMatNames35).filter(k=>r[k]>0).map(k=>workshopMatNames35[k]+' '+r[k]+' / 持有 '+(G[k]||0)).join(' · ')}
function workshopHas35(r){return Object.keys(workshopMatNames35).every(k=>(G[k]||0)>=(r[k]||0))&&canSubStone14(r)}
function workshopPay35(r){if(!workshopHas35(r)||!takeSubStone14(r))return false;for(let k of Object.keys(workshopMatNames35))G[k]=(G[k]||0)-(r[k]||0);return true}
function workshopValidSpec35(q,k,set,variant){return Number.isInteger(q)&&!!workshopRecipes35[q]&&Number.isInteger(k)&&k>=0&&k<10&&Number.isInteger(set)&&set>=0&&set<sets.length&&Number.isInteger(variant)&&variant>=0&&variant<3}
function workshopYears35(h,r){return Math.max(4,Math.ceil(r.years*(h.bio.trade===2?.85:1)*(1-Math.min(.25,(h.life?.xp?.[2]||0)/200))))}
function workshopReady35(h,n){return !!h&&canTakeTask14(h)&&free19(h)&&h.mode!=='赴工'&&remaining(h)>n&&!riftActive14}
function workshopBusyWorld35(p){return G.people.some(h=>!h.fallen&&h.deep19?.kind==='workshop35'&&(h.world||0)===p)}
function workshopMakers35(q){let r=workshopRecipes35[q];return r?G.people.filter(h=>!h.fallen&&(h.world||0)===plane()&&h.lv>=r.minLv&&(h.bio.trade===2||(h.life?.xp?.[2]||0)>=6)).map(h=>({h,years:workshopYears35(h,r)})).sort((a,b)=>Number(workshopReady35(b.h,b.years))-Number(workshopReady35(a.h,a.years))||a.years-b.years||b.h.lv-a.h.lv):[]}
function workshopItem35(q,k,set,variant){
 let v=[3,12,5,6,2,1,3,7,1,4][k]*(q+1),second=(k+1)%3;
 // Fixed moderate runes: this buys certainty, not max-rolled/unique treasure.
 return {k,q,set,variant22:variant,v,name:titleItem(k,set,variant),base:[[mainStat[k],v],[second,(q+1)*(second===1?5:1)],[3,1]],mods:[[0,1+Math.floor(q/2)],[3,2]],source18:'天工阁定向炼制 · 普通法器'};
}
function workshopCard35(){
 let s=workshopState35(),jobs=G.people.filter(h=>!h.fallen&&h.deep19?.kind==='workshop35');
 return card('<b>天工阁 · 定向炼器与器灵</b>'+para('每界最多一位主持弟子闭关；付费即入关，实际年月推进，寿元照常消耗。无法撤销，坐化则任务中止、不产出。定向法器非古宝或唯一灵宝。')+para('待领取 '+s.claims.length+' 件 · 铸造/祭炼中 '+jobs.length+' 项')+group(btn('定向炼器','workshopMenu35()',true)+btn('器灵祭炼','spiritMenu35()')+btn('材料求购','procureMenu35()')));
}
function workshopMenu35(q=4,k=0,set=0,v=0){
 if(!workshopValidSpec35(q,k,set,v))return workshopMenu35(4,0,0,0);
 let r=workshopRecipes35[q],e=workshopItem35(q,k,set,v),h=G.people[focusId],s=workshopState35(),jobs=G.people.filter(h=>!h.fallen&&h.deep19?.kind==='workshop35');
 const nav=(a,b,c,d)=>'workshopMenu35('+[a,b,c,d].join(',')+')';
 panel('天工阁 · 定向炼器',card(para('普通炼器依旧随机。这里保底指定品质、器型、系列、词缀与预设器纹。出炉后单独存放，手动领取，不自动出售。')+group(btn('自由炼器','work(2)')+btn('器灵祭炼','spiritMenu35()')+btn('材料求购','procureMenu35()')))+card(group([3,4,5,6].map(a=>btn(quality[a],nav(a,k,set,v),a===q)).join(''))+group(kinds.map((n,b)=>btn(n,nav(q,b,set,v),b===k)).join(''))+group(sets.map((n,c)=>btn(n,nav(q,k,c,v),c===set)).join(''))+group(['均衡','炽锋','归元'].map((n,d)=>btn(n,nav(q,k,set,d),d===v)).join(''))+para(itemText(e))+gearShopPreview33(e,h)+para('最低主持 '+realm[r.minLv]+' · 炼器师或器道熟练 ≥6 · 基础工期 '+r.years+' 年')+para(workshopMats35(r))+para('炉费 '+shopPriceText14(r)+' · 不跨品阶支付'))+card('<b>本界主持人</b>'+workshopMakers35(q).map(({h,years})=>para(names(h.i)+' · '+stage(h)+' · '+years+' 年 · '+(workshopReady35(h,years)?'可开工':'当前任务或寿元不足'))+(workshopReady35(h,years)&&workshopHas35(r)&&!workshopBusyWorld35(plane())?btn('确认开炉','startWorkshop35('+[h.i,lifeGen14(h),q,k,set,v].join(',')+')',true):'')).join('')+para(workshopBusyWorld35(plane())?'本界已有天工任务。':'支付全部材料及费用后真实开工。'))+card('<b>三界在制</b>'+jobs.map(h=>para(names(h.i)+' · '+planes[h.world||0]+' · '+(h.deep19.workshop35?.name||'天工任务')+' · 第 '+h.deep19.end+' 年完成')).join('')+(!jobs.length?para('暂无任务'):'')+'<b>成品待领取</b>'+s.claims.map(x=>card(itemText(x.item)+gearShopPreview33(x.item)+(G.bag.length<72?btn('领取','claimWorkshop35('+x.id+')',true):para('宝库已满，成品安全存放')))).join('')+(!s.claims.length?para('暂无'):'') )+card('<b>天工记录</b>'+s.history.slice(0,10).map(x=>para(x.year+'年 · '+x.msg)).join('')));
}
function startWorkshop35(i,gen,q,k,set,v){
 let h=G.people[i],r=workshopRecipes35[q];
 if(!workshopValidSpec35(q,k,set,v)||!h||lifeGen14(h)!==gen||h.lv<r.minLv||(h.world||0)!==plane()||!(h.bio.trade===2||(h.life?.xp?.[2]||0)>=6)||workshopBusyWorld35(plane()))return note('主持资格或天工任务已变化');
 let years=workshopYears35(h,r);
 if(!workshopReady35(h,years)||!workshopHas35(r))return note('当前任务、剩余寿元、材料或指定品阶灵石不足');
 if(!workshopPay35(r))return note('支付失败');
 let item=workshopItem35(q,k,set,v);let s=workshopState35();
 start19(h,'workshop35',years,0,false,true);h.deep19.workshop35={id:++s.seq,kind:'craft',name:item.name,item,gen,world:plane()};
 workshopLog35(names(i)+' 开始定向炼制 '+quality[q]+'·'+item.name+'，工期 '+years+' 年');save(true);workshopMenu35(q,k,set,v);
}
function claimWorkshop35(id){
 let s=workshopState35(),j=s.claims.findIndex(x=>x.id===id);if(j<0||G.bag.length>=72)return note('成品已领取或宝库已满');
 let x=s.claims[j];s.claims.splice(j,1);marketPlaceGear22(x.item);workshopLog35('已领取 '+x.item.name);save(true);workshopMenu35();
}
function spiritLevel35(e){return Number.isInteger(e?.spirit35)&&e.q>=4?Math.max(0,Math.min(3,e.spirit35)):0}
function spiritRecipe35(e){let level=spiritLevel35(e)+1,q=e?.q;
 if(!Number.isInteger(q)||q<4||q>6||level>3)return null;
 let tier=q-3;return {years:(8+4*tier)*level,ore:20*tier*level,core:10*tier*level,jade:8*tier*level,quench:24*tier*level,scroll:50*tier*level,grade:Math.min(3,tier+1),qty:level*tier,level};
}
function spiritEligible35(h,e){let r=spiritRecipe35(e);return !!r&&!!h&&h.gear?.[e.k]===e&&canWear(h,e)&&!e.lock&&!e.bound&&!pending(e)&&(h.world||0)===plane()&&workshopReady35(h,r.years)&&!workshopBusyWorld35(plane())}
function spiritMenu35(){
 let rows=G.people.filter(h=>!h.fallen&&(h.world||0)===plane()).flatMap(h=>(h.gear||[]).filter(e=>e&&e.q>=4).map(e=>{
  let r=spiritRecipe35(e),l=spiritLevel35(e),delta=r?gearRatingDelta33(h,{...e,spirit35:r.level}):0;
  return card('<b>'+names(h.i)+' · '+itemText(e)+'</b>'+para('器灵 '+l+'/3 · 催动强度额外 +'+(l*2.5)+'% · 神识消耗额外 −'+(l*2)+'%（仍受境界及催动条件限制）')+(r?para(workshopMats35(r))+para(shopPriceText14(r)+' · '+r.years+' 年 · '+ratingDeltaTag33(delta))+(spiritEligible35(h,e)&&workshopHas35(r)?btn('确认祭炼','startSpirit35('+[h.i,lifeGen14(h),e.k,e.id].join(',')+')',true):para('须本人归峰、合阶、法器未锁且无待选词条，本界天工任务空闲，备足材料')):para('已达三阶器灵上限')));
 }));
 panel('天工阁 · 器灵祭炼',card(para('仅在本人已装备的灵宝、仙器、神器普通法器上祭炼，上限3层。每阶增加真实催动强度2.5%、减少神识消耗2%，不会增加境界或提供永久被动攻击。出关时才生效，原法器及器纹全部保留。')+group(btn('定向炼器','workshopMenu35()')+btn('材料求购','procureMenu35()')))+(rows.join('')||para('本界暂无装备的高阶普通法器')));
}
function startSpirit35(i,gen,k,id){
 let h=G.people[i],e=h?.gear?.[k],r=spiritRecipe35(e);
 if(!h||lifeGen14(h)!==gen||!e||e.id!==id||!spiritEligible35(h,e)||!workshopPay35(r))return note('器灵祭炼条件或材料不足，未开工');
 start19(h,'workshop35',r.years,0,false,true);h.deep19.workshop35={id:++workshopState35().seq,kind:'spirit',name:e.name,gen,world:plane(),k,itemId:id,level:r.level};
 workshopLog35(names(i)+' 祭炼 '+e.name+' · '+r.level+'阶');save(true);spiritMenu35();
}
function finishWorkshop35(h,d){
 let x=d.workshop35,s=workshopState35();
 if(!x||!Number.isSafeInteger(x.id)||x.id<=0||x.id>s.seq||s.finished[x.id]||x.gen!==lifeGen14(h)||h.fallen||x.world!==(h.world||0))return;
 if(x.kind==='craft'&&x.item&&workshopValidSpec35(x.item.q,x.item.k,x.item.set,x.item.variant22)){
  if(s.claims.some(a=>a.id===x.id))return;let e={...x.item,id:++G.gid,maker:names(h.i),marketProtected22:true};s.claims.push({id:x.id,item:e,world:x.world,year:G.year});s.finished[x.id]=true;G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q);G.crafted[1]++;G.bestForge=Math.max(G.bestForge||0,e.q);G.lastForge=e;workshopLog35(names(h.i)+' 炼成 '+quality[e.q]+'·'+e.name+'，等待领取');wonder(h,e.name,e.q,e.k,'定向炼成','天工阁成品安全待领',e);
 }else if(x.kind==='spirit'){
  let e=h.gear?.[x.k];if(e?.id!==x.itemId||x.level!==spiritLevel35(e)+1||x.level>3)return;let before=combatRating33(h);e.spirit35=x.level;s.finished[x.id]=true;workshopLog35(names(h.i)+' '+e.name+' 器灵升至 '+x.level+'阶 · '+ratingDeltaText33(combatRating33(h)-before));wonder(h,e.name+' · 器灵'+x.level+'阶',e.q,e.k,'器灵觉醒','祭炼完成，原器纹保留',e);
 }
}

// A purchase commission matches REAL remaining inventory of a living local
// auction representative, at the displayed fixed unit price. No synthetic goods,
// free credits, escrow minting, hidden conversions, or purchases of unique items.
const procureKinds35=[{key:'ore',grade:1,unit:1,sizes:[12,24,48],minLv:0},{key:'core',grade:1,unit:2,sizes:[8,24,48],minLv:0},{key:'scroll',grade:1,unit:1,sizes:[20,40,80],minLv:1},{key:'jade',grade:2,unit:1,sizes:[4,12,24],minLv:3}];
function procureRow35(t){return Number.isInteger(t)?procureKinds35[t]:null}
function procureEligible35(a,p=plane()){return G.people.some(h=>!h.fallen&&(h.world||0)===p&&h.lv>=a.minLv)}
function procureLimit35(a){let budget=G.stoneWallet14[a.grade]||0,reserve=personalReserve24(a.grade);return Math.max(0,Math.floor((budget-reserve)/a.unit))}
function procureStock35(seat,a){let n=marketNpc22(seat);return Math.max(0,Math.floor(n.goods[a.key]||0))}
function procureMenu35(){
 syncStoneWallet14();let s=workshopState35();
 panel('万宝拍卖会 · 稀材求购',card(para('登记最多20年，以同界在场外宗代表的真实库存逐批成交。按标示单价扣指定品阶，收到实物后才支付，最多支出目标数量×单价；已付不可退，撤销仅取消剩余数量。保持突破储备，不自动拆分灵石。')+para(stoneSummary14())+group(btn('拍卖','auction()')+btn('天工阁','workshopMenu35()')))+card('<b>本界定价求购</b>'+procureKinds35.map((a,t)=>{let old=s.orders.find(x=>x.world===plane()&&x.t===t&&x.status==='open');return card('<b>'+workshopMatNames35[a.key]+' · '+a.unit+' '+stoneNames14[a.grade]+'/份</b>'+para('本宗现有 '+(G[a.key]||0)+' · 当期扣除储备后最多可买 '+procureLimit35(a))+(old?para('已有求购'):procureEligible35(a)?group(a.sizes.map(q=>btn('求购 '+q+' · 最高 '+(q*a.unit)+'枚','startProcure35('+t+','+q+')',procureLimit35(a)>0)).join('')):para('本界需'+realm[a.minLv]+'修士')))}).join(''))+card('<b>三界采购单与历史</b>'+s.orders.slice().reverse().slice(0,30).map(x=>{let a=procureRow35(x.t);return !a?'':card('<b>'+planes[x.world]+' · '+workshopMatNames35[a.key]+' '+(x.qty-x.left)+' / '+x.qty+'</b>'+para('已支出 '+(x.paid||0)+' / '+(x.qty*a.unit)+' '+stoneNames14[a.grade]+' · 到期 '+x.end+' 年 · '+({open:'等待成交',filled:'全部成交',expired:'到期结束',cancelled:'已撤销'}[x.status]||x.status))+(x.status==='open'?btn('撤销剩余','cancelProcure35('+x.id+')'):'') )}).join('')+(!s.orders.length?para('暂无采购单'):''))
 );
}
function startProcure35(t,qty){
 let a=procureRow35(t),s=workshopState35();syncStoneWallet14();
 if(!a||!a.sizes.includes(qty)||!procureEligible35(a)||procureLimit35(a)<=0||s.orders.some(x=>x.world===plane()&&x.t===t&&x.status==='open'))return note('条件、指定品阶余款不足或已有采购单');
 let x={id:++s.seq,t,world:plane(),qty,left:qty,paid:0,year:G.year,end:G.year+20,last:-1,status:'open'};s.orders.push(x);s.orders=s.orders.filter(x=>x.status==='open'||x.end>=G.year-50);workshopLog35('挂牌求购 '+workshopMatNames35[a.key]+' ×'+qty);save(true);procureMenu35();
}
function cancelProcure35(id){let x=workshopState35().orders.find(x=>x.id===id&&x.status==='open');if(!x)return;x.status='cancelled';save(true);procureMenu35()}
function procureTick35(){
 let s=G.workshop35;if(!s?.orders?.length)return;
 for(let x of s.orders)if(x.status==='open'&&G.year>=x.end)x.status='expired';
 // Other realms' orders keep time and expiration, but only trade at real current
 // realm's operational auction session; do not simulate absent sellers.
 let session=marketSession24();if(!session||G.year>=session.end)return;
 for(let x of s.orders){
  if(x.status!=='open'||x.world!==plane()||x.last===G.year)continue;
  let a=procureRow35(x.t);if(!a||!procureEligible35(a))continue;
  x.last=G.year;syncStoneWallet14();let cap=Math.min(x.left,12,procureLimit35(a));
  if(cap<=0)continue;
  for(let r of session.npcs){let seat=r.seat;if(Math.floor(seat/36)!==x.world||!marketNpcSeat24(seat)||worldMineRank28(seat)<a.minLv)continue;
   let n=marketNpc22(seat),count=Math.min(cap,procureStock35(seat,a));if(!count)continue;let price=count*a.unit;
   if(!takeSubStone14({grade:a.grade,qty:price}))break;
   n.goods[a.key]-=count;Hall49.purse(seat,n.wallet,a.grade,price,"交付采购");G[a.key]=(G[a.key]||0)+count;x.left-=count;x.paid+=price;cap-=count;
   workshopLog35('向'+marketNpcName22(seat)+'实际采购 '+workshopMatNames35[a.key]+' ×'+count+' · '+price+' '+stoneNames14[a.grade]);marketLog22('求购成交',null,{buyer:'player',seller:seat,grade:a.grade,qty:price,name:workshopMatNames35[a.key]+' ×'+count});
   if(x.left===0){x.status='filled';break}if(cap<=0)break;
  }
 }
}
// 目标导向培养、真实真传与祖师心得。旧档默认不启用，不改变原 auto19 行为。
const planNames34={realm:'突破',book:'指定功法',sense:'锤炼神识',equip:'按战力整理法器',etch:'指定法宝淬炼'};
function disciplePlan34(h){let p=h?.plan34;return p&&p.round===(h.rounds||0)&&Object.prototype.hasOwnProperty.call(planNames34,p.kind)&&!h.fallen?p:null}
function planRoundRef34(h){return {i:h.i,round:h.rounds||0}}
function heroRef34(r){let h=G.people[r?.i];return h&&!h.fallen&&(h.rounds||0)===r.round?h:null}
function planEtchItem34(h,k){return k===10?h.sigil?.gem13:h.gear?.[k]}
function planTitle34(h,p=disciplePlan34(h)){
 if(!p)return strategyText45(h);
 return p.kind==='realm'?level11(p.target)+'期':p.kind==='book'?books[p.target]+' · '+p.depth+'重':p.kind==='sense'?'神识 '+p.target+'/60':p.kind==='etch'?(p.name||'法器')+' · 剩余 '+Math.max(0,p.attempts||0)+' 批':planNames34[p.kind];
}
function planDone34(h,p){
 if(!p)return true;
 if(p.done)return true;
 if(p.kind==='realm')return step11(h)>=p.target;
 if(p.kind==='book')return (h.skills?.[p.target]||0)>=p.depth&&slot14(h,codex13[p.target]?.slot)===p.target;
 if(p.kind==='sense')return (h.sense19||0)>=p.target;
 if(p.kind==='etch')return !p.attempts&&!h.deep19;
 return false;
}
function planStatus34(h,p=disciplePlan34(h)){
 if(!p)return '未设置专项目标';
 if(p.paused)return '已暂停后续安排';
 if(h.deep19)return label19(h.deep19)+' · 余 '+Math.max(0,h.deep19.end-G.year)+' 年';
 if(planDone34(h,p))return p.doneReason||'目标已完成';
 if(h.bindPending13)return '已有本命预约 · 归峰后结契';
 if(injured(h))return '闭关疗伤 · 余 '+leftYears(h)+' 年';
 if(h.rolling)return '正在渡劫';
 if(h.line!=null||remotePatrolBusy23(h)||h.mode==='返村')return '等待出征归峰';
 if(puppetBusy14(h)||veinGuardBusy14(h)||h.pillJob22||h.mode==='做工'||h.mode==='赴工')return '等待现有事务完成';
 if(G.focus.includes(h.i))return '固定队员优先，解除固定队后执行';
 if(p.kind==='realm'){
  if(h.xp>=limit(h)&&h.sub<2){let req=subCost14(h);if((G.stoneWallet14?.[req.grade]||0)<req.qty||(req.grade===0&&!autoStoneAllowed29(req.qty,0,true)))return '待备 '+subCostText14(h)+'（不动晋升储备）'}
  if(block14(h))return block14(h);
  if(trialReady(h)&&!autoTrial41(h))return '待掌门确认渡劫';
 }
 return p.reason||'等待合适时间安排';
}
function planReady34(h){return !!h&&canTakeTask14(h)&&free19(h)&&h.hp>1&&!h.path?.length&&h.mode!=='赴工'&&!G.focus.includes(h.i)&&!riftActive14&&!G.pendingRift17?.ids?.includes(h.i)&&G.pendingRift17?.i!==h.i}
function planCapacity34(h){
 let all=G.people.filter(v=>!v.fallen);
 if(all.filter(v=>v.deep19).length>=Math.max(1,Math.floor(all.length/3)))return false;
 // 后台各界也保留战斗人数：已有四人以上的同界合适修士至少留三人，不依赖当前视角。
 let here=all.filter(v=>(v.world||0)===(h.world||0)&&!v.life?.locked&&v.life?.policy!==1);
 if(here.length<4)return !here.some(v=>v!==h&&v.deep19?.plan34);
 let free=here.filter(v=>v!==h&&!v.deep19&&!injured(v)&&!v.rolling&&!v.bindPending13&&!veinGuardBusy14(v)&&!puppetBusy14(v)&&v.hp>1);
 return free.length>=patrolLimit36(h.world||0);
}
function planReserve34(){return Math.max(0,Math.min(3,G.reserve||0))}
function planBookDelta34(h,j,depth){
 let p={...h,skills:{...(h.skills||{}),[j]:depth}};
 set14(p,codex13[j].slot,j);
 return combatRating33(h,p)-combatRating33(h);
}
function planSenseDelta34(h,n){return combatRating33(h,{...h,sense19:n})-combatRating33(h)}
function planBestGear34(h){
 let list=(G.bag||[]).filter(e=>canWear(h,e)&&!e.lock&&!pending(e)&&!h.keep15?.[e.k]&&!h.off15?.[e.k]&&!h.gear?.[e.k]?.lock&&!h.gear?.[e.k]?.etch&&!pending(h.gear?.[e.k]));
 return list.map(e=>({e,d:gearRatingDelta33(h,e)})).filter(v=>v.d>0).sort((a,b)=>b.d-a.d||a.e.id-b.e.id)[0];
}
function planBestRelic34(h){
 if(h.sigil?.bound||h.bindPending13)return null;
 let options=catalog.filter(a=>a.k===school(h)&&(G.hoard[a.id]||privateAncientCount24(h,a.id)||h.ancient===a.id)&&!bindEligibility13(h,a.id,-1)).map(a=>({a,d:relicRatingDelta33(h,a.id)}));
 return options.filter(v=>v.d!=null&&v.d>0).sort((a,b)=>b.d-a.d||a.a.id-b.a.id)[0];
}
function planControlsGear34(h){return disciplePlan34(h)?.kind==='equip'}
function planKeepsGear34(h,k){let p=disciplePlan34(h);return !!p&&p.kind==='etch'&&!p.done&&p.target===k&&p.id===planEtchItem34(h,k)?.id}
function planFinish34(h,p,why='目标已完成'){
 if(p.done)return;
 p.done=true;p.doneReason=why;p.reason='';p.finish=G.year;
 chapter(h,'培养计划 · '+why+'（'+planTitle34(h,p)+'）');save();
}
function setDisciplePlan34(i,kind,target=0,depth=0,extra=null){
 let h=G.people[i];if(!h||h.fallen||h.deep19?.kind==='etch34')return note('请等当前淬炼结束，再安排后续计划');
 if(!Object.prototype.hasOwnProperty.call(planNames34,kind))return;
 let p={kind,target,round:h.rounds||0,start:G.year};
 if(kind==='realm'){if(!Number.isSafeInteger(target)||target<=step11(h)||target>35)return note('请选择更高且存在的境界')}
 if(kind==='sense'){if(![10,20,30,40,50,60].includes(target)||target<=(h.sense19||0))return note('神识已达到此目标')}
 if(kind==='book'){
  if(!available13(h,target)||![1,2,3,4,5].includes(depth)||depth<(h.skills?.[target]||0))return note('须选择本境已收录功法和有效重数');
  p.depth=depth;
  if(extra?.mentor){let m=heroRef34(extra.mentor);if(!trueMasterCan34(h,m)||trueMasterOf34(h)!==m||!masterBook34(h,m,target,depth))return note('师承或所授功法不符合条件');p.mentor=extra.mentor}
  if(extra?.ancestor){let a=ancestorEntry34(extra.ancestor);if(!a||!ancestorCan34(h,a,target))return note('未找到可研习的遗赠心得');p.ancestor=a.key}
 }
 if(kind==='etch'){
  if(!Number.isInteger(target)||target<0||target>10||![1,5,10].includes(depth))return;
  let e=planEtchItem34(h,target);if(!etchEligible34(h,e,target))return note('仅完好可用的灵宝及以上法器；请先处理锁定及待选词条');
  p.id=e.id;p.name=e.name;p.attempts=depth;
 }
 h.plan34=p;save(true);cultivationPlan34(i);note('培养目标已设置，恢复时间后安排');
}
function planPause34(i){
 let h=G.people[i],p=disciplePlan34(h);if(!p)return; p.paused=!p.paused;save(true);cultivationPlan34(i)
}
function planClear34(i){
 let h=G.people[i];if(!h||h.fallen)return;if(h.deep19?.kind==='etch34')return note('本次已开工淬炼不可撤回，暂停后续即可');
 delete h.plan34;save(true);cultivationPlan34(i);
}
function planStudy34(h,p){
 let j=p.target,a=codex13[j];
 if(!available13(h,j)){p.reason='境界或收录条件不足';return}
 if((h.skills?.[j]||0)>=p.depth){set14(h,a.slot,j);h.pins14??={};h.pins14[a.slot]=1;planFinish34(h,p);return}
 let m=p.mentor?heroRef34(p.mentor):null,anc=p.ancestor?ancestorEntry34(p.ancestor):null;
 if(p.mentor&&(!m||trueMasterOf34(h)!==m||!trueMasterCan34(h,m)||!masterBook34(h,m,j,(h.skills?.[j]||0)+1))){p.reason='师父已不符合传法条件 · 可修改计划';return}
 if(p.mentor&&(!planReady34(m)||!masterCapacity34(h,m)||remaining(m)<=2)){p.reason='师父正忙，等待其归峰';return}
 let useAncestor=!!anc&&!p.guidanceUsed&&ancestorCan34(h,anc,j);
 if(p.ancestor&&!p.guidanceUsed&&!useAncestor){p.reason='遗赠心得已不符合研习条件';return}
 // 2年指导优惠沿用已有 guide19；只在实际开工时付费，绝不即时提高功法重数。
 let guide=!!m||useAncestor,shadow=guide?{...h,guide19:j}:h;
 let n=studyYears19(shadow,j),cost=bookStudyCost14(h,j),fee=useAncestor?5:0,ins=useAncestor?2:0;
 if(remaining(h)<=n+4){p.reason='余寿不足以安全完成；请先延寿';return}
 if(G.scroll<cost+fee+10*planReserve34()||G.insight<ins){p.reason='待备典籍 '+(cost+fee)+' / 参悟 '+ins+'（保留经营储备）';return}
 if(guide)h.guide19=j;
 G.scroll-=cost+fee;G.insight-=ins;
 if(m){start19(m,'teach34',2,j,false,true);m.deep19.plan34=true; m.deep19.student34=planRoundRef34(h);chapter(m,'亲授《'+books[j]+'》予'+names(h.i)+' · 两年教习')}
 start19(h,'book',n,j,true,true);h.deep19.plan34=true;
 if(m){h.deep19.mentor34=planRoundRef34(m);h.deep19.mentorName34=names(m.i)}
 if(useAncestor){h.deep19.ancestor34=anc.key;p.guidanceUsed=true;h.ancestorUse34??={};h.ancestorUse34[anc.key+':'+j]=h.rounds||0}
 p.reason='';save(true);
}
function etchEligible34(h,e,k){
 return !!e&&Number.isInteger(e.id)&&e.q>=4&&!e.lock&&!pending(e)&&!(e.pins?.length===5&&e.pins.every(Boolean))&&(k===10?!!h.sigil?.bound&&h.sigil.dur>0&&isUnique22(h.ancient):canWear(h,e)&&!h.off15?.[k]);
}
function planEtchReady34(h,p){
 let e=planEtchItem34(h,p.target);
 if(!e||e.id!==p.id){planFinish34(h,p,'目标法宝已更换 · 停止');return}
 if(!etchEligible34(h,e,p.target)){p.reason='法宝被锁、停用、待选或破损';return}
 let grade=rankRegion27(h.world||0)?.grade??0;
 if(grade<1){p.reason='本界晋升山门后可淬炼';return}
 let n=grade>=4?10:5,fee=etchCost(e)*n,res=planReserve34();
 if(G.quench<fee+2*res||G.core<n+res||G.jade<1+res){p.reason='待备淬砂 '+fee+'、妖核 '+n+'、灵髓 1（保留经营储备）';return}
 if(remaining(h)<=6){p.reason='余寿不足，请先延寿';return}
 G.quench-=fee;G.core-=n;
 // RNG 与手动淬炼一致，锁定词条原样保存。候选在开工确定并存档，重载不能重抽。
 let choices=Array.from({length:n},()=>Array.from({length:5},(_,j)=>e.pins?.[j]?{...e.etch[j]}:roll11(e)));
 start19(h,'etch34',2,p.target,false,true);h.deep19.plan34=true;h.deep19.target34={id:e.id,candidates:choices};
 p.attempts--;p.reason='';save(true);
}
function planEtchComplete34(h,d){
 let e=planEtchItem34(h,d.j),target=d.target34;
 if(!target||e?.id!==target.id||!etchEligible34(h,e,d.j)){chapter(h,'淬炼已结束，法宝状态改变，原词条保留');return}
 let a=target.candidates||[],soul=d.j===10,best=null,delta=0;
 for(let v of a){let n=etchRating33(h,e,v,soul);if(n>delta){best=v;delta=n}}
 if(best&&G.jade>=1+planReserve34()){
  G.jade--;e.etch=best;h.hp=Math.min(hpmax(h),h.hp);
  chapter(h,'目标淬炼 · '+e.name+' '+ratingDeltaText33(delta)+'，消耗灵髓1');
 }else chapter(h,'目标淬炼 · 未保存（无正战力提升或灵髓储备不足），原词条保留');
 let p=disciplePlan34(h);if(p?.kind==='etch'&&p.id===target.id&&!p.attempts)planFinish34(h,p,'指定批次已全部完成');
}
function runPlan34(h){
 let p=disciplePlan34(h);if(!p)return false;
 if(p.paused)return true;
 if(planDone34(h,p)){if(!h.deep19)planFinish34(h,p);return true}
 if(!planReady34(h)||G.year<(h.after19||0)){return true}
 if(p.kind==='equip'){
  let x=planBestGear34(h);if(!x){p.reason='暂无法器能够提升战力 · 继续留意';return true}
  let before=combatRating33(h);swap(h,G.bag.indexOf(x.e));chapter(h,'培养计划 · 装入'+x.e.name+' '+ratingDeltaText33(combatRating33(h)-before));p.reason='';h.after19=G.year+1;save(true);return true
 }
 if(p.kind==='realm'){
  if(h.xp>=limit(h)){
   if(h.sub<2&&!block14(h)){gain(h,0);p.reason='修为已圆满，待实际灵石支付';return true}
   if(trialReady(h)&&autoTrial41(h))rollTrial(h);
   p.reason=block14(h)||'圆满后等待渡劫或飞升';return true
  }
 }
 if(!planCapacity34(h)){p.reason='保留同界战斗队员或闭关名额';return true}
 if(p.kind==='realm'){if(remaining(h)<=14){p.reason='余寿不足，请先延寿';return true}start19(h,'qi',10,0,false,true);h.deep19.plan34=true;p.reason='';save(true)}
 if(p.kind==='book')planStudy34(h,p);
 if(p.kind==='sense'){
  if(remaining(h)<=9){p.reason='余寿不足，请先延寿';return true}
  start19(h,'sense',5,0,false,true);h.deep19.plan34=true;p.reason='';save(true);
 }
 if(p.kind==='etch')planEtchReady34(h,p);
 return true
}
function planProfile34(h){let p=disciplePlan34(h);return card('<b>培养目标 · '+planTitle34(h,p)+'</b>'+para(planStatus34(h,p))+group(btn('培养计划','cultivationPlan34('+h.i+')',true)+btn('真传师承','masterHall34('+h.i+')')))}
function cultivationPlan34(i=-1){
 let living=G.people.filter(h=>!h.fallen),h=G.people[i];
 if(!h||h.fallen){
  return panel('弟子培养总览',strategyCard45()+card(para('未设置目标的弟子沿用原自主闭关、分宝；已确认的计划在空闲时消耗真实材料、按实际年份开工。永久本命不自动决定。')+group(btn('总览培养建议','planAdvice34()',true)+btn('祖师堂','ancestralHall34()')))+living.map(v=>card('<b>'+names(v.i)+' · '+stage(v)+'</b>'+para('战力 '+ratingNum33(combatRating33(v))+' · '+planTitle34(v)) +para(planStatus34(v))+btn('安排','cultivationPlan34('+v.i+')',true))).join('')+btn('宗门事务','hub()'));
 }
 let p=disciplePlan34(h),r=step11(h),sense=h.sense19||0,relic=planBestRelic34(h),gear=planBestGear34(h);
 let targets=[r+1,Math.min(35,h.lv*3+2),Math.min(35,(h.lv+1)*3+2),14,26,35].filter((x,j,a)=>x>r&&x<=35&&a.indexOf(x)===j);
 return panel(names(i)+' · 培养计划',card(ratingLine33(h)+para(planTitle34(h,p)+' · '+planStatus34(h,p))+group(p?btn(p.paused?'继续计划':'暂停计划','planPause34('+i+')')+btn('恢复原自主策略','planClear34('+i+')'):'')+group(btn('返回总览','cultivationPlan34()')+btn('个人详情','profile('+i+',1)')))+
 card('<b>指定突破目标</b>'+para('当前 '+stage(h)+' · '+h.xp+'/'+limit(h)+'，'+(h.sub<2?'下一小境须 '+subCostText14(h):trialInfo(h)))+para('每次潜修10年；完整晋升储备保留，小境突破不受提前软储备限制；渡劫按当前安全设置确认，飞升及太初露仍由掌门亲自处理。')+group(targets.map(n=>btn('目标 '+level11(n)+'期','setDisciplePlan34('+i+',\'realm\','+n+')')).join(''))+
 (block14(h)||trialReady(h)?group(btn('前往处理突破','destiny('+i+')',true)):''))+
 card('<b>指定功法与神识</b>'+para('按实际学习时间、典籍成本精研；不即时发放熟练度。')+group(btn('选择功法和目标重数','planBookSelect34('+i+')',true)+btn('师徒授法','masterHall34('+i+')'))+para('当前神识 '+sense+'/60，锤炼每5年+10。')+group([20,40,60].filter(n=>n>sense).map(n=>btn('目标 '+n+' · '+ratingDeltaText33(planSenseDelta34(h,n)),'setDisciplePlan34('+i+',\'sense\','+n+')')).join('')))+
 card('<b>法宝培养</b>'+(gear?para(gear.e.name+' 为目前最优替换：'+ratingDeltaTag33(gear.d)):para('当前未发现合阶且能提升战力的储物法器'))+btn('按战力自动整理 · 一年一件','setDisciplePlan34('+i+',\'equip\')',true)+para('指定已装法器 · 每批实际闭关2年，本界山门5连、仙宗10连；仅保留战力正增长的组，材料开工时扣除。')+group(btn('选择淬炼目标','planEtchSelect34('+i+')')))+
 card('<b>本命候选 · 由掌门永久确认</b>'+(relic?para(relic.a.name+' · '+ratingDeltaTag33(relic.d))+btn('查看并确认契约','bindAsk13('+i+','+relic.a.id+')',true):para(h.sigil?.bound?'已有永久本命':h.bindPending13?'已有预约':'暂无符合条件的本命推荐'))+btn('本命详情 / 自铸','shrine('+i+')'))+
 group(btn('培养建议总览','planAdvice34()')+btn('祖师堂','ancestralHall34('+i+')')))
}
function planAdvice34(p=0){
 let rows=G.people.filter(h=>!h.fallen);p=Math.min(Math.max(0,Number.isInteger(p)?p:0),Math.max(0,Math.ceil(rows.length/8)-1));
 return panel('掌门 · 批量培养建议',para('所有估值使用当前真实战力、实际已持有的候选；同一件宝物可能适合多名弟子，确认时实时核验库存，不会重复绑定。')+group(btn('培养计划总览','cultivationPlan34()',true)+btn('祖师堂','ancestralHall34()'))+rows.slice(p*8,p*8+8).map(h=>{
  let a=planBestRelic34(h),e=planBestGear34(h),s=h.sense19||0;
  return card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para('战力 '+ratingNum33(combatRating33(h))+' · '+planStatus34(h))+
   (a?para('本命建议 '+a.a.name+' · '+ratingDeltaTag33(a.d))+btn('核验本命契约','bindAsk13('+h.i+','+a.a.id+')',true):'')+
   (e?para('法器建议 '+e.e.name+' · '+ratingDeltaTag33(e.d))+btn('预约按战力整理','setDisciplePlan34('+h.i+',\'equip\')',true):'')+
   (s<60?para('下一次神识锤炼5年 · '+ratingDeltaTag33(planSenseDelta34(h,Math.min(60,s+10)))):'')+btn('设置其他目标','cultivationPlan34('+h.i+')'))
 }).join('')+group(p>0?btn('上一页','planAdvice34('+(p-1)+')'):'')+group((p+1)*8<rows.length?btn('下一页','planAdvice34('+(p+1)+')'):'')+para('第 '+(p+1)+' / '+Math.max(1,Math.ceil(rows.length/8))+' 页'))
}
function planBookSelect34(i,p=0,slot=-1){
 let h=G.people[i];if(!h||h.fallen)return cultivationPlan34();
 let list=codex13.filter(a=>available13(h,a.id)&&(slot<0||a.slot===slot)).sort((a,b)=>b.rank-a.rank||a.id-b.id);p=Math.min(Math.max(0,p),Math.max(0,Math.ceil(list.length/12)-1));
 panel('指定功法 · '+names(i),group(btn('全部','planBookSelect34('+i+',0,-1)',slot<0)+roles14.map((s,k)=>btn(s,'planBookSelect34('+i+',0,'+k+')',slot===k)).join(''))+
 list.slice(p*12,p*12+12).map(a=>{
  let l=h.skills?.[a.id]||0;
  return card('<b>'+a.title+' · '+level11(a.rank)+'期</b>'+para('已学 '+l+'重 · '+roles14[a.slot])+
   (l<5?para('下一重 '+bookStudyCost14(h,a.id)+'典籍 / '+studyYears19(h,a.id)+'年 · '+ratingDeltaTag33(planBookDelta34(h,a.id,l+1))):para('已圆满；可直接指定使用此卷'))+
   group([...new Set([Math.max(1,Math.min(5,l+1)),5])].map(n=>btn('目标 '+n+'重 · '+ratingDeltaText33(planBookDelta34(h,a.id,n)),'setDisciplePlan34('+i+',\'book\','+a.id+','+n+')')).join('')))
 }).join('')+group(btn('上一页','planBookSelect34('+i+','+Math.max(0,p-1)+','+slot+')')+btn('下一页','planBookSelect34('+i+','+Math.min(Math.max(0,Math.ceil(list.length/12)-1),p+1)+','+slot+')'))+para('第 '+(p+1)+' / '+Math.max(1,Math.ceil(list.length/12))+' 页')+btn('返回','cultivationPlan34('+i+')'))
}
function planEtchSelect34(i){
 let h=G.people[i];if(!h||h.fallen)return cultivationPlan34();
 // 本命器胚须由原本命淬炼页初始化，不在建议预览中产生物品。
 let rows=[...Array(11).keys()].map(k=>({k,e:planEtchItem34(h,k)})).filter(v=>etchEligible34(h,v.e,v.k));
 return panel('指定法宝淬炼 · '+names(i),para('实际候选战力决定是否保存，淬炼前不能预知随机收益。每批2年，5/10次同手动概率、费用；失败不退材料。仅完好合阶且未锁定的法宝。')+
 rows.map(({k,e})=>card('<b>'+e.name+'</b>'+para('当前淬炼 '+ratingDeltaTag33(currentEtchRating33(h,e,k===10)))+group([1,5,10].map(n=>btn('预约 '+n+' 批','setDisciplePlan34('+i+',\'etch\','+k+','+n+')')).join('')))).join('')+
 (h.sigil?.bound&&isUnique22(h.ancient)&&!h.sigil.gem13?btn('先开启本命淬炼','polishSoul13('+i+')'):'')+btn('返回','cultivationPlan34('+i+')'))
}

// 真传师承独立于日常百业师傅；双方均绑定当前世代。
function trueMasterOf34(h){let r=h?.master34;return h&&r?.studentRound===(h.rounds||0)?heroRef34(r):null}
function trueMasterCount34(m,h){return G.people.filter(v=>v!==h&&!v.fallen&&trueMasterOf34(v)===m).length}
function trueMasterCan34(h,m){return !!h&&!!m&&h!==m&&!h.fallen&&!m.fallen&&(h.world||0)===(m.world||0)&&step11(m)>step11(h)&&remaining(m)>2&&trueMasterCount34(m,h)<3}
function masterBook34(h,m,id,depth){return available13(h,id)&&available13(m,id)&&(m.skills?.[id]||0)>=depth&&depth>(h.skills?.[id]||0)}
function trueMasterSet34(i,j){
 let h=G.people[i],m=G.people[j];if(!h||h.fallen)return;
 if(j===-1){delete h.master34;save(true);masterHall34(i);return}
 if(!trueMasterCan34(h,m))return note('真传师父须同界、境界更高且未收满三徒');
 h.master34={...planRoundRef34(m),studentRound:h.rounds||0,year:G.year};
 chapter(h,'拜'+names(m.i)+'为真传师父');chapter(m,'收'+names(h.i)+'为真传弟子');save(true);masterHall34(i);
}
function masterPlan34(i,id,n){
 let h=G.people[i],m=trueMasterOf34(h);
 if(!trueMasterCan34(h,m)||!masterBook34(h,m,id,n))return note('师承或所修功法已变化');
 setDisciplePlan34(i,'book',id,n,{mentor:planRoundRef34(m)});
}
function masterCapacity34(h,m){
 let all=G.people.filter(v=>!v.fallen),here=all.filter(v=>(v.world||0)===(h.world||0)&&!v.life?.locked&&v.life?.policy!==1);
 if(all.filter(v=>v.deep19).length+2>Math.max(2,Math.floor(all.length/3)))return false;
 if(here.length>=4&&here.filter(v=>v!==h&&v!==m&&!v.deep19&&!injured(v)&&!v.rolling&&!v.bindPending13&&!veinGuardBusy14(v)&&!puppetBusy14(v)&&v.hp>1).length<3)return false;
 return true
}
function masterHall34(i=-1){
 let h=G.people[i];if(!h||h.fallen)return cultivationPlan34();let m=trueMasterOf34(h),valid=trueMasterCan34(h,m);
 let list=G.people.filter(v=>trueMasterCan34(h,v));
 let students=G.people.filter(v=>trueMasterOf34(v)===h&&!v.fallen);
 let rows=valid?codex13.filter(a=>available13(h,a.id)&&available13(m,a.id)&&((m.skills?.[a.id]||0)>(h.skills?.[a.id]||0))).sort((a,b)=>b.rank-a.rank||a.id-b.id):[];
 panel('真传师承 · '+names(i),
 card('<b>同界真传 · '+(m?names(m.i)+' · '+stage(m):'未拜师')+'</b>'+para('此师承与百业日常指导独立。每位师父最多3名在世真传；师父必须真正高于弟子境界并掌握所授功法。两人均空闲时开工、师父实际闭关2年指导，弟子仍需真实学习、支付典籍；世代变化后不能冒用旧师承。')+para(m?(valid?'师承有效':'师承暂不符合资格（飞升界域、境界等改变）'):'尚无真传师父')+(m?btn('解除真传师承','trueMasterSet34('+i+',-1)'):'')+para('亲传弟子 '+students.length+'/3 · '+(students.map(v=>names(v.i)).join('、')||'暂无')))+
 card('<b>选择真传师父</b>'+list.map(v=>btn(names(v.i)+' · '+stage(v)+' · 真传 '+trueMasterCount34(v,h)+'/3','trueMasterSet34('+i+','+v.i+')',v===m)).join('')+(list.length?'':para('没有合适同界修士'))) +
 (valid?card('<b>师父实际修成的合阶功法</b>'+rows.slice(0,30).map(a=>{let n=(h.skills?.[a.id]||0)+1;return para(a.title+' · 师父 '+m.skills[a.id]+'重 · 弟子 '+(n-1)+'重')+btn('传至 '+n+'重 · '+ratingDeltaText33(planBookDelta34(h,a.id,n)),'masterPlan34('+i+','+a.id+','+n+')',true)}).join('')+(rows.length?'':para('暂无高于徒弟掌握程度的合阶功法'))):'')+
 group(btn('培养计划','cultivationPlan34('+i+')',true)+btn('祖师堂','ancestralHall34('+i+')')))
}
// 死亡时只归档已真正学成的合阶功法心得、名号和遗物信息。
// 不复制装备、本命、货币、熟练度、血脉或修为。
function legacyRecord34(h,cause){
 if(h?.i==null)return;let prev=ancestorEntry34(h.i+':'+(h.rounds||0));if(h.ancestorRound34===(h.rounds||0)&&!prev?.revived42)return;if(prev?.revived42)G.ancestral34=G.ancestral34.filter(a=>a!==prev);
 h.ancestorRound34=h.rounds||0;
 let keys=Object.entries(h.skills||{}).map(([j,l])=>({j:Number(j),l:Number(l)})).filter(v=>codex13[v.j]&&v.l>=3&&codex13[v.j].rank<=step11(h)).sort((a,b)=>b.l-a.l||codex13[b.j].rank-codex13[a.j].rank);
 let a={key:h.i+':'+(h.rounds||0),name:names(h.i),rank:step11(h),world:h.world||0,age:h.bio.age,year:G.year,cause,books:keys,bond:h.sigil?.bound?h.sigil.name:null,items:(h.gear||[]).filter(Boolean).map(e=>e.name),students:G.people.filter(v=>!v.fallen&&v.master34?.studentRound===(v.rounds||0)&&v.master34?.i===h.i&&v.master34?.round===(h.rounds||0)).map(v=>names(v.i))};
 G.ancestral34??=[];G.ancestral34.unshift(a);G.ancestral34=G.ancestral34.slice(0,160);
}
function ancestorEntry34(key){return (G.ancestral34||[]).find(a=>a.key===key)}
function ancestorCan34(h,a,j){return !!a&&!a.revived42&&available13(h,j)&&(h.skills?.[j]||0)<5&&a.books?.some(v=>v.j===j&&v.l>(h.skills?.[j]||0))&&h.ancestorUse34?.[a.key+':'+j]!== (h.rounds||0)}
function ancestorPlan34(i,key,j){
 let h=G.people[i],a=ancestorEntry34(key);if(!h||h.fallen||!ancestorCan34(h,a,j))return note('遗赠心得或修士条件不符合');
 setDisciplePlan34(i,'book',j,(h.skills?.[j]||0)+1,{ancestor:key});
}
function ancestralHall34(i=-1,p=0){
 let h=G.people[i];if(!h||h.fallen)h=G.people[focusId]&&!G.people[focusId].fallen?G.people[focusId]:G.people.find(v=>!v.fallen);
 let rows=G.ancestral34||[];p=Math.max(0,Math.min(Math.ceil(rows.length/8)-1,p));
 return panel('祖师堂 · 历代传承',card(para('从本版起实际坐化或陨落时留下真实生平、名号、所学合阶功法与遗物信息。只存信息，不复制任何法宝和灵石。每世弟子可研习同一祖师同一卷心得一次；实际开工另付5典籍2参悟，加原学习费用，缩短2年，仍须出关才增长重数。')+
 (h?para('研习人 '+names(h.i)+' · '+stage(h))+group(G.people.filter(v=>!v.fallen).map(v=>btn(names(v.i),'ancestralHall34('+v.i+','+p+')',v===h)).join('')):'')+
 group(btn('培养计划总览','cultivationPlan34()',true)+btn('实际遗物 / 江湖恩怨','ledger16()')))+
 rows.slice(p*8,p*8+8).map(a=>card('<b>'+a.name+' · '+level11(a.rank)+'期</b>'+para('第 '+a.year+' 年 · '+a.age+' 岁 · '+a.cause+' · '+planes[a.world])+
 (a.bond?para('生前本命 '+a.bond+'（仅记载）'):'')+(a.students?.length?para('曾收真传 '+a.students.join('、')):'')+(a.items?.length?para('生前储物袋 '+a.items.join('、')):'')+
 (a.books?.length?a.books.map(v=>para(books[v.j]+' · '+v.l+'重')+(h&&ancestorCan34(h,a,v.j)?btn('研习此心得 · '+ratingDeltaText33(planBookDelta34(h,v.j,(h.skills?.[v.j]||0)+1)),'ancestorPlan34('+h.i+',\''+a.key+'\','+v.j+')',true):'')).join(''):para('生前无三重及以上的合阶功法心得')))).join('')+
 (!rows.length?card('尚无本版新增的祖师记录，修士自然寿终或陨落后方入册。'):'')+ ((G.teachings34||[]).length?card('<b>历代真传纪事</b>'+(G.teachings34||[]).slice(0,12).map(v=>para('第 '+v.year+' 年 · '+(v.mentorName||'师父')+' → '+(v.studentName||'弟子')+' · 《'+books[v.book]+'》'+v.level+'重')).join('')):'')+
 group(btn('上一页','ancestralHall34('+(h?.i??-1)+','+Math.max(0,p-1)+')')+btn('下一页','ancestralHall34('+(h?.i??-1)+','+Math.min(Math.max(0,Math.ceil(rows.length/8)-1),p+1)+')')))
}
function recordPlanLesson34(h,d){
 if(d.mentor34){let m=heroRef34(d.mentor34);chapter(h,'真传出关 · '+(m?names(m.i):d.mentorName34||'昔日师父')+'所授《'+books[d.j]+'》已实际学成 '+h.skills[d.j]+'重');G.teachings34??=[];G.teachings34.unshift({year:G.year,student:planRoundRef34(h),studentName:names(h.i),mentor:d.mentor34,mentorName:d.mentorName34||'昔日师父',book:d.j,level:h.skills[d.j]});G.teachings34.length=Math.min(120,G.teachings34.length)}
 if(d.ancestor34){let a=ancestorEntry34(d.ancestor34);chapter(h,'祖师心得 · '+(a?.name||'昔日祖师')+'《'+books[d.j]+'》已实际学成 '+h.skills[d.j]+'重')}
}
// Long-term teams are explicit, generation-bound preferences. They never replace
// a manually set local focus or interrupt a running task.
function squadPlans34(){G.squadPlans34??={patrol:{},rift:{}};G.squadPlans34.patrol??={};G.squadPlans34.rift??={};return G.squadPlans34}
function squadRefs34(k,p){let a=squadPlans34()[k];if(!Array.isArray(a[p]))return [];
 if(k==='patrol'){
  let seen=new Set();
  a[p]=a[p].filter(r=>{let h=squadMember34(r);if(!h||patrolWorld23(h)!==p||seen.has(h.i))return false;seen.add(h.i);return true});
 }
 return a[p]}
function squadMember34(ref){let h=G.people[ref?.i];return h&&!h.fallen&&lifeGen14(h)===ref.gen?h:null}
function patrolElite34(p,pool){let list=squadRefs34('patrol',p).slice(0,patrolLimit36(p)).map(squadMember34);if(list.length<1||list.length>3||list.some(h=>!h||(h.world||0)!==p||!pool.includes(h)||h.lv!==list[0]?.lv))return [];return list}
function squadPlanMenu34(k='patrol',p=plane()){
 if(!['patrol','rift'].includes(k))return;
 p=k==='patrol'?Math.max(0,Math.min(2,p|0)):Math.max(0,Math.min(riftZones14.length-1,p|0));
 let a=squadRefs34(k,p),max=k==='patrol'?3:6,z=k==='rift'?riftZones14[p]:null,title=z?realm[z.baseLv]+' · '+z.name:planes[p]+' · 常驻精英队';
 panel('精英小队培养 · '+title,group(btn('常驻1–3人巡猎','squadPlanMenu34(&quot;patrol&quot;,'+plane()+')',k==='patrol')+btn('六人秘境预设','squadPlanMenu34(&quot;rift&quot;,'+riftState14().zone+')',k==='rift'))+
 group((z?riftZones14.map((v,i)=>({name:realm[v.baseLv],i})).sort((a,b)=>riftZones14[a.i].baseLv-riftZones14[b.i].baseLv):planes.map((name,i)=>({name,i}))).map(v=>btn(v.name,'squadPlanMenu34(&quot;'+k+'&quot;,'+v.i+')',p===v.i)).join(''))+
 card('<b>'+title+' '+a.filter(squadMember34).length+'/'+max+'</b>'+para(z?'预设可纳入尚未达到目标境界的弟子，待其修成、健康空闲后方可在秘境地图一键编入。高境回低阶可碾压；队伍预设不跳过百年限次。':'按选择顺序出战，超出人数上限者候补，本界合法且集齐时优先。忙碌、失联或境界不符时其他修士照常出征。')+
 (z?'':patrolSizeUI36(p))+a.map(r=>{let h=squadMember34(r);return para(h?names(h.i)+' · '+stage(h)+' · '+h.mode:'已离世或换代 · 请重新选择')}).join('')+btn('清空此预设','squadClear34(&quot;'+k+'&quot;,'+p+')'))+
 G.people.filter(h=>!h.fallen&&(z||(h.world||0)===p)).map(h=>{let selected=a.some(r=>r.i===h.i&&r.gen===lifeGen14(h));return card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para(planes[h.world||0]+' · '+schoolName[school(h)]+'／'+role31(h).name+' · '+(z?riftZoneEligible14(h,p)?'满足出战条件':riftCanStrike14(h,z)?'等待空闲/次数':'目标尚未达成':h.mode))+btn(selected?'移出':'列入培养','squadToggle34(&quot;'+k+'&quot;,'+p+','+h.i+','+lifeGen14(h)+')',selected))}).join('')+group(btn('返回编队','formationMenu()')+btn('三界历练','patrolOverview23()')));
}
function squadClear34(k,p){if(!['patrol','rift'].includes(k))return;squadPlans34()[k][p]=[];save(true);squadPlanMenu34(k,p)}
function squadToggle34(k,p,i,gen){
 let h=G.people[i];if(!h||h.fallen||lifeGen14(h)!==gen||!['patrol','rift'].includes(k)||!Number.isInteger(p)||p<0||p>=(k==='rift'?12:3)||k==='patrol'&&(h.world||0)!==p)return note('成员或目标已变');
 let a=squadRefs34(k,p).filter(squadMember34),at=a.findIndex(r=>r.i===i&&r.gen===gen);
 if(at>=0)a.splice(at,1);else if(a.length<(k==='patrol'?3:6))a.push({i,gen});else return note('编制已满，请先移出一人');
 squadPlans34()[k][p]=a;save(true);squadPlanMenu34(k,p)
}
function elitePlanSummary34(p){let a=squadRefs34('patrol',p).map(squadMember34).filter(Boolean);return a.length?para('常驻精英：'+a.map(h=>names(h.i)+' '+stage(h)).join('、')):''}
function riftSavePreset34(){if(riftBusy14())return;let r=riftState14();squadPlans34().rift[r.zone]=r.team.map(i=>G.people[i]).filter(Boolean).map(h=>({i:h.i,gen:lifeGen14(h)}));save(true);renderRiftMap14();note('已保存本区六人目标预设')}
function riftApplyPreset34(){if(riftBusy14())return;let r=riftState14(),a=squadRefs34('rift',r.zone).map(squadMember34).filter(h=>riftZoneEligible14(h,r.zone));if(!a.length)return note('预设尚无可出战成员');r.team=a.map(h=>h.i).slice(0,6);riftTrimGuests34(r);riftResult14=null;save(true);renderRiftMap14();note('已编入 '+a.length+' 名合格预设成员，未达标者继续培养')}
function riftPresetControls34(r,busy){let a=squadRefs34('rift',r.zone).map(squadMember34).filter(Boolean),ready=a.filter(h=>riftZoneEligible14(h,r.zone)).length;return '<div style="grid-column:1/-1">'+para('六人目标预设 '+a.length+'/6 · 当前可出战 '+ready)+(a.length?para(a.map(h=>names(h.i)+' '+stage(h)).join('、')):'')+group('<button '+(busy?'disabled ':'')+'onclick="riftApplyPreset34()">编入预设</button><button '+(busy?'disabled ':'')+'onclick="riftSavePreset34()">保存当前本宗队</button>')+para('欲提前选择未达境的候补弟子，可回宗至「编队 · 精英小队培养」编辑。')+'</div>'}

// Named three-stage boss signatures. Only modest bounded encounter effects;
// the fixed enemy HP / attack / round cap and realm gates are unchanged.
const riftPatterns34=[
 ['泉眼护甲','泉潮反噬','破甲',[0,3,4],.045,.025],['寒霜镜壁','冻魄风暴','破阵',[2,3,4],.05,.035],
 ['幻魇分身','晶影袭心','识破幻术',[2,4,5],.04,.035],['玄麟重甲','镇境暴怒','破甲',[0,3,4],.055,.03],
 ['天雷蓄势','万雷坠落','护阵',[1,4,6],.03,.055],['苍木再生','灵枝绞杀','断生',[0,2,3],.04,.04],
 ['烛火焚灵','燎原炎潮','护阵',[1,4,6],.045,.045],['冰阶封脉','雪寂寒息','御寒',[1,5,6],.035,.05],
 ['劫烬余焰','天阙崩落','破阵',[0,3,4],.06,.03],['碧龙灵幕','九霄龙威','控场',[2,3,4],.045,.045],
 ['星轨回环','紫辰陨星','破星',[0,2,5],.055,.035],['终墟法域','玄祖灭界','守御',[1,4,6],.05,.055]
];
const riftRoutes34=[
 {name:'直入主殿',desc:'稳妥路线 · 不消耗额外材料，不改变难度。'},
 {name:'阵眼岔路',desc:'进场支付灵草、玄铁破阵 · 二/三阶段减轻首领技。'},
 {name:'宝箱险径',desc:'二/三阶段反击增强 · 胜利额外取淬砂和玄铁，败退无奖励。'}
];
function riftRouteCost34(z){return {herb:4+z.baseLv,ore:1+Math.floor(z.baseLv/3)}}
function riftRoute34(r){r.route34??={};let n=r.route34[r.zone]||0;return Number.isInteger(n)&&n>=0&&n<riftRoutes34.length?n:0}
function riftRoutePick34(n){if(!riftActive14||riftBusy14()||!Number.isInteger(n)||!riftRoutes34[n])return;let r=riftState14();riftRoute34(r);r.route34[r.zone]=n;save(true);renderRiftMap14()}
function riftPhase34(b){return b.mob/b.enemyMax>2/3?1:b.mob/b.enemyMax>1/3?2:3}
function riftPhaseTitle34(z,phase){let a=riftPatterns34[z.baseLv];return phase===1?'试锋':phase===2?a[0]:a[1]}
function riftRouteReady34(r,z){let c=riftRouteCost34(z);return riftRoute34(r)!==1||G.herb>=c.herb&&G.ore>=c.ore}
function riftRouteCharge34(r,z){let k=riftRoute34(r);if(k===1){let c=riftRouteCost34(z);if(!riftRouteReady34(r,z))return null;G.herb-=c.herb;G.ore-=c.ore}return k}
function riftPhaseEffects34(b,z,phase,activeSchools){
 let a=riftPatterns34[z.baseLv],counter=activeSchools.some(k=>a[3].includes(k)),route=b.route34||0;
 let guard=phase===2?a[4]:phase===3?a[4]*.30:0,ret=phase===3?a[5]:phase===2?a[5]*.40:0;
 if(counter){guard*=.3;ret*=.45}
 if(route===1){guard*=.35;ret*=.35}if(route===2&&phase>1)ret+=.065;
 // Damage modifiers affect only members in the boss's major realm.
 return {damage:1-guard,retaliation:1+ret,counter,phase,name:riftPhaseTitle34(z,phase),hint:a[2]}
}
function riftRouteControls34(r,z,busy){let b=r.battle,route=b?b.route34||0:riftRoute34(r),a=riftPatterns34[z.baseLv],co=riftRouteCost34(z);return '<div style="grid-column:1/-1">'+para('三阶段 · 试锋 → '+a[0]+' → '+a[1])+para('克制：'+a[2]+'（'+a[3].map(i=>schoolName[i]).join('、')+'触发神通）')+group(riftRoutes34.map((v,i)=>'<button '+(busy?'disabled ':'')+'class="'+(route===i?'on':'')+'" onclick="riftRoutePick34('+i+')">'+v.name+'</button>').join(''))+para(riftRoutes34[route].desc+(route===1?' 需灵草 '+co.herb+'、玄铁 '+co.ore+'。':''))+(b?.last?.phase34?para(b.last.phase34.name+(b.last.phase34.counter?' · 神通克制成功':' · 首领技发动')):'')+'</div>'}
function riftRouteReward34(b,z,reward){if((b.route34||0)!==2)return;let q=4+z.baseLv,o=2+z.baseLv;G.quench+=q;G.ore+=o;for(let [name,qty] of [['宝箱淬砂',q],['宝箱玄铁',o]])reward.push({name,qty,kind:'mat',q:3,text:name+' ×'+qty})}

// Guests are real generation-bound NPCs, not copied local disciples. Negative
// battle IDs occupy one normal party slot and participate in the same ledger.
function riftGuestKey34(n){return -1-n.id}
function riftMember34(i){return i>=0?G.people[i]:G.npcs15[-1-i]}
function riftMemberKey34(h){return h.i==null?riftGuestKey34(h):h.i}
function riftMemberName34(h){return h.i==null?h.name+'（援）':names(h.i)}
function riftMemberMax34(h){return h.i==null?view15(h).hp:hpmax(h)}
function riftMemberHP34(h){return h.i==null?riftMemberMax34(h):Math.max(1,h.hp)}
function riftMemberTool34(h){return {...stats15(h),gear:h.gear,last15:null}}
function riftGuestHost34(r,n){
 let z=riftZones14[r.zone];if(!n||n.fallen||n.rest>0||n.study19!=null||remaining(n)<=0||n.lv!==z.baseLv||!riftCanStrike14(n,z)||n.mp<maxi15(n)*.35||n.sp<mind15(n)*.30||G.hunt16?.id===n.id||riftHeroEntry14(r,r.zone,riftGuestKey34(n)))return null;
 return r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone)&&h.lv===z.baseLv&&(h.world||0)===(n.world||0)&&realmAffinity23(h,n)>=70&&(n.world||0)<=G.open).sort((a,b)=>realmAffinity23(b,n)-realmAffinity23(a,n))[0]||null
}
function riftGuestRefs34(r){return Array.isArray(r.guests34)?r.guests34:[]}
function riftGuestParty34(r){
 let out=[];for(let a of riftGuestRefs34(r)){let n=G.npcs15[a.id];if(out.length>=2||r.team.length+out.length>=6)break;if(n&&n.gen===a.gen&&riftGuestHost34(r,n)&&!out.includes(n))out.push(n)}return out
}
function riftTrimGuests34(r){r.guests34=riftGuestParty34(r).map(n=>({id:n.id,gen:n.gen}));return r.guests34}
function riftGuestToggle34(id,gen){
 let r=riftState14(),n=G.npcs15[id];if(!riftActive14||riftBusy14()||!n||n.gen!==gen)return;
 let a=riftTrimGuests34(r),at=a.findIndex(v=>v.id===id&&v.gen===gen);
 if(at>=0)a.splice(at,1);else if(!riftGuestHost34(r,n))return note('同境同界、健康空闲且好感70以上的道友方可助战');else if(a.length>=2||a.length+r.team.length>=6)return note('六人队已满，最多两位外宗援手');else a.push({id,gen});
 save(true);renderRiftMap14()
}
function riftGuestControls34(r,busy){
 let chosen=busy&&r.battle?r.battle.ids.filter(i=>i<0).map(riftMember34).filter(Boolean):riftGuestParty34(r);
 if(busy)return chosen.length?'<div style="grid-column:1/-1">'+para('外宗援手 '+chosen.map(riftMemberName34).join('、'))+'</div>':'';
 let list=G.npcs15.map(n=>({n,h:riftGuestHost34(r,n)})).filter(v=>v.h).sort((a,b)=>realmAffinity23(b.h,b.n)-realmAffinity23(a.h,a.n)||step11(b.n)-step11(a.n)).slice(0,12);
 return '<div style="grid-column:1/-1">'+para('外宗道友助战 · '+chosen.length+'/2（占六人编制）')+para('须已选本宗同界同境好友、道友好感≥70且健康空闲；百年每位仅一次，实际扣法力神识，受创闭关。每位援手胜利分得本场基础玄铁、妖核、典籍约5%；稀有宝物仍归本宗。')+
 (list.length?group(list.map(({h,n})=>'<button class="'+(chosen.includes(n)?'on':'')+'" onclick="riftGuestToggle34('+n.id+','+n.gen+')">'+(chosen.includes(n)?'取消 ':'邀请 ')+n.name+' · '+n.sect+'<small>好友 '+names(h.i)+' · 好感 '+realmAffinity23(h,n)+' · '+stage(n)+'</small></button>').join('')):para('暂无合格援手。可先与外宗同境修士结交，再来邀约。'))+'</div>'
}
function riftGuestDraw34(q,h,x,y,act,t,dead=false){
 q.save();q.translate(x,y);q.globalAlpha=dead?.28:1;q.scale(3.1,3.1);let color=colors[root(h)],move=act===2?Math.sin(t*Math.PI)*3:0;
 // Distinct silver travelling robes identify a borrowed NPC, not a fake disciple sprite.
 q.fillStyle='#152635';q.fillRect(-6,-5,12,4);q.fillStyle='#243b50';q.fillRect(-8,-19,16,15);q.fillStyle='#96c3d4';q.fillRect(-6,-17,12,11);q.fillStyle=color;q.fillRect(-5,-12,10,2);
 q.fillStyle='#312839';q.fillRect(-5,-28,10,10);q.fillStyle='#ffd2a1';q.fillRect(-4,-25,8,6);q.fillStyle='#2b2835';q.fillRect(-5,-29,10,4);q.fillStyle='#ffd98d';q.fillRect(-2,-31,4,3);
 q.fillStyle='#638da0';q.fillRect(-10,-16,4,9);q.fillRect(6+move,-16,4,9);q.fillStyle='#dff8ff';q.fillRect(9+move,-20,2,17);q.restore()
}
function riftGuestSettle34(n,b,j,z,won){
 let u=b.tools15?.[j];if(u){n.mp=Math.min(maxi15(n),Math.max(0,u.mp));n.sp=Math.min(mind15(n),Math.max(0,u.sp));n.charm15=Math.max(0,u.paper||0)}
 n.raids=(n.raids||0)+1;let hp=b.hp[j];if(hp<=1){n.rest=Math.max(n.rest||0,3+z.baseLv*2);n.riftRecovery34=true;n.mode='秘境重伤 · 闭关养伤';chron15(n,'星坠峡助战重伤，闭关 '+n.rest+' 年')}
 else if(hp<b.max[j]*.50){n.rest=Math.max(n.rest||0,1);n.mode='秘境休养'}
 if(!n.rest)delete n.riftRecovery34;if(won&&hp>1)n.xp=Math.min(limit(n),(n.xp||0)+riftLootTable14(z.baseLv).xp);
 chron15(n,'星坠峡 · 外宗助战'+(won?'胜利':'败退/撤离'))
}
function riftShareGuestLoot34(team,z,reward){
 for(let n of team.filter(h=>h.i==null)){
  let world=n.world||0,seat=world?worldSeat28(world,worldFaction28(n,world)):n.id>>3,m=marketNpc22(seat),loot=riftLootTable14(z.baseLv);
  for(let [k,name] of [['ore','玄铁'],['core','妖核'],['scroll','典籍']]){
   let qty=Math.max(1,Math.floor(loot[k]*.05)),entry=reward.find(v=>v.kind==='mat'&&v.name===name);
   if(entry&&entry.qty>=qty&&G[k]>=qty){G[k]-=qty;m.goods[k]=(m.goods[k]||0)+qty;entry.qty-=qty;entry.text=name+' ×'+entry.qty;reward.push({name:n.name+' 分得'+name+' ×'+qty,qty:0,kind:'event',q:0,text:'援手 '+n.name+' · '+name+' ×'+qty})}
  }
 }
}

// Optional exploration encounters are attached to the next normal expedition,
// not a second entry/loot path. The reveal is saved immediately and only
// discarded when a legitimate next battle is committed (even if declined).
const riftDiscoveries45=Object.freeze([
 {name:'古修洞府',enemy:'遗府镇守',color:'#d8c69a',hp:1.00,atk:1.00,desc:'洞壁残卷尚有灵光，击退镇守可取典籍与参悟。',reward:'典籍、参悟'},
 {name:'宝藏守卫',enemy:'藏宝守将',color:'#ffd179',hp:1.08,atk:1.06,desc:'石匣封印需击退更强的守卫，方可取得内藏炼器材料。',reward:'玄铁、淬砂'},
 {name:'稀虫秘巢',enemy:'秘巢守兽',color:'#81eed3',hp:1.04,atk:1.08,desc:'秘巢裂缝现出稀有异虫，守兽反击更猛烈。战胜才可收录或升星。',reward:'本界稀有异虫（满星转灵髓）'},
 {name:'隐藏首领',enemy:'隐相觉醒',color:'#d7a0ff',hp:1.14,atk:1.10,desc:'首领显露隐藏法相，气血、攻击均增强，同境队伍需慎重应战。',reward:'本界一件古宝、灵髓'}
]);
function riftDiscoverySpec45(t){return Number.isInteger(t)&&t>=0&&t<riftDiscoveries45.length?riftDiscoveries45[t]:null}
function riftDiscoveryOffer45(r){
 let x=r.discoveries45?.[r.zone];return x&&riftDiscoverySpec45(x.type)?x:null
}
function riftDiscoveryChoice45(r){
 let x=riftDiscoveryOffer45(r);return x?.selected===true?x.type:null
}
function riftDiscoveryCanScout45(r){
 return riftActive14&&!riftBusy14()&&!(r.readyAt[r.zone]>G.time)&&!riftEntryWait14(r,r.zone)&&riftZoneParty14(r).length>0
}
function riftScout45(){
 let r=riftState14();
 if(!riftDiscoveryCanScout45(r))return note('须本区有合阶可用修士，且首领已刷新、百年仍有名额');
 if(!riftDiscoveryOffer45(r)){
  let n=roll(100),type=n<35?0:n<60?1:n<85?2:3;
  if(!r.discoveries45||typeof r.discoveries45!=='object'||Array.isArray(r.discoveries45))r.discoveries45={};
  r.discoveries45[r.zone]={type,selected:false};save(true)
 }
 let d=riftDiscoverySpec45(riftDiscoveryOffer45(r).type);
 riftGo14(258,316);note('发现 '+d.name+' · 可选择奇遇挑战或普通首领')
}
function riftDiscoverySelect45(use){
 let r=riftState14(),x=riftDiscoveryOffer45(r);if(!x||!riftDiscoveryCanScout45(r))return;
 x.selected=use===true;save(true);renderRiftMap14();note(x.selected?'已选奇遇 · 击退后额外奖励，仍使用本区同一次名额':'已选普通首领 · 本次奇遇不会重新抽取')
}
function riftDiscoveryCommit45(r){
 let choice=riftDiscoveryChoice45(r);if(r.discoveries45)delete r.discoveries45[r.zone];return choice;
}
function riftDiscoveryEnemy45(z,type){let d=riftDiscoverySpec45(type);return z.enemy+(d?' · '+d.enemy:'')}
function riftDiscoveryControls45(r,z,busy){
 let type=r.battle?r.battle.discovery45:riftDiscoveryOffer45(r)?.type,d=riftDiscoverySpec45(type),can=riftDiscoveryCanScout45(r);
 let desc='<div style="grid-column:1/-1"><b>地图奇遇 · 下一次探索</b>'+para('点击地图中的微光或探查奇遇，发现洞府、藏宝守卫、稀虫秘巢或隐藏首领。探查不会领奖或消耗次数；可选择正常挑战，实际开战后才消耗本区一次百年名额。');
 if(r.battle)return desc+para(d?'本场 · '+d.name+' · '+d.reward:'本场 · 普通首领')+'</div>';
 if(!d)return desc+(can?group('<button onclick="riftScout45()">探查地图奇遇</button>'):para('需本区有可出战修士且仍有进入次数、首领已刷新'))+'</div>';
 let sel=riftDiscoveryChoice45(r)===type;
 return desc+'<div style="color:'+d.color+'"><b>'+d.name+'</b></div>'+para(d.desc)+para('本场首领气血 '+Math.round(d.hp*100)+'% · 攻击 '+Math.round(d.atk*100)+'% · 胜利额外：'+d.reward)+
 group('<button '+(!can?'disabled ':'')+'class="'+(sel?'on':'')+'" onclick="riftDiscoverySelect45(true)">挑战奇遇</button><button '+(!can?'disabled ':'')+'class="'+(!sel?'on':'')+'" onclick="riftDiscoverySelect45(false)">普通首领</button>')+para('本次发现已存档，切换地图或重新进入不会改抽；正常补给与普通首领掉落仍保留，败退不发奇遇奖励。')+'</div>'
}
function riftDiscoveryReward45(b,z,reward){
 let t=b.discovery45,d=riftDiscoverySpec45(t);if(!d)return;
 const add=(name,qty,kind='mat',q=3,extra={})=>reward.push({name,qty,kind,q,text:name+(qty>0?' ×'+qty:''),...extra});
 let lv=z.baseLv,p=riftRealmIndex14(lv);
 function mat(key,name,qty){G[key]=(G[key]||0)+qty;add(name,qty)}
 add(d.name,0,'event',4,{text:'奇遇挑战胜利 · '+d.name});
 if(t===0){mat('scroll','洞府典籍',12+4*lv);mat('insight','洞府参悟',8+3*lv)}
 if(t===1){mat('ore','藏宝玄铁',10+3*lv);mat('quench','藏宝淬砂',8+2*lv)}
 if(t===2){
  G.bugs17??={};
  // The last three species in each world are designated rare in the existing
  // collection tables. Never mint another world's insect or exceed five stars.
  let pool=[7,8,9].map(j=>p*10+j).filter(j=>(G.bugs17[j]||0)<5);
  if(pool.length){
   let unowned=pool.filter(j=>!(G.bugs17[j]||0)),eligible=unowned.length?unowned:pool,j=eligible[roll(eligible.length)],n=G.bugs17[j]=Math.min(5,(G.bugs17[j]||0)+1);
   seed40(j+30);add(insects17[j],1,'bug',4,{text:'秘巢异虫 · '+insects17[j]+' '+n+'星',stars:n});log('秘巢收录 · '+insects17[j]+' '+n+'星');
  }else mat('jade','秘巢满星转灵髓',3+lv)
 }
 if(t===3){
  let before=G.hoard.slice();
  if(drop11(0,p)){
   let id=G.hoard.findIndex((n,i)=>n>(before[i]||0)),a=catalog[id];if(a)add(a.name,1,'relic',3,{id,k:a.k,text:'隐藏首领 · 古宝 · '+a.name})
  }
  mat('jade','首领灵髓',4+lv)
 }
 let r=riftState14();r.discoveryHistory45??=[];if(!Array.isArray(r.discoveryHistory45))r.discoveryHistory45=[];
 r.discoveryHistory45.unshift({year:G.year,zone:b.zone,type:t});r.discoveryHistory45=r.discoveryHistory45.slice(0,24)
}
// Three realm administration. Regional inventories remain on their original
// page object; common scrolls, insight, stones and relics are never duplicated.
const realmFocusNames34=['均衡经营','产业优先','历练优先'];
function realmLifeState34(){
 let s=G.realmLife34;
 if(!s||!Array.isArray(s.realms)){
  s=G.realmLife34={realms:Array.from({length:3},(_,p)=>({focus:0,chiefs:p===plane()?(G.staff||[]).map(i=>({i,g:G.people[i]?lifeGen14(G.people[i]):0})):[],made:0,last:'',majorNext:Math.ceil((G.year+1)/100)*100,major:null,majorDone:0,majorLost:0})),lastYear:-1};
 }
 return s;
}
function realmResidents34(p){return G.people.filter(h=>!h.fallen&&(h.world||0)===p&&remaining(h)>0)}
function realmChief34(hOrP,j){
 let p=typeof hOrP==='object'?(hOrP.world||0):hOrP;
 let ref=G.realmLife34?.realms?.[p]?.chiefs?.[j],good=h=>h&&!h.fallen&&(h.world||0)===p&&peak17(h)===j&&remaining(h)>0;
 let h=ref&&G.people[ref.i];
 if(good(h)&&lifeGen14(h)===ref.g)return h.i;
 if(!ref&&p===plane()&&good(G.people[G.staff?.[j]]))return G.staff[j];
 return realmResidents34(p).filter(good).sort((a,b)=>step11(b)-step11(a)||a.i-b.i)[0]?.i??-1;
}
function syncRealmChiefs34(){
 let cfg=realmLifeState34().realms[plane()];G.staff=[0,1,2].map(j=>realmChief34(plane(),j));
 cfg.chiefs=G.staff.map(i=>({i,g:G.people[i]?lifeGen14(G.people[i]):0}));
}
function setRealmChief34(p,j,i,g){
 let h=G.people[i];if(![0,1,2].includes(p)||p>G.open||![0,1,2].includes(j)||!h||h.fallen||(h.world||0)!==p||peak17(h)!==j||lifeGen14(h)!==g)return false;
 realmLifeState34().realms[p].chiefs[j]={i,g};if(p===plane())syncRealmChiefs34();save(true);return true;
}
function realmLifeChiefMenu34(p,j){
 if(p>G.open)return note('该界尚未开放');
 panel(planes[p]+' · '+peaks17[j][2]+'任峰主',realmResidents34(p).filter(h=>peak17(h)===j).map(h=>card(names(h.i)+' · '+stage(h)+btn(realmChief34(p,j)===h.i?'现任':'任命','realmLifeChiefPick34('+[p,j,h.i,lifeGen14(h)]+')',realmChief34(p,j)===h.i))).join('')+btn('返回','realmLifeMenu34('+p+')'));
}
function realmLifeChiefPick34(p,j,i,g){if(!setRealmChief34(p,j,i,g))return note('修士身份、界域或峰籍已变更');realmLifeMenu34(p)}
function realmLifeFocus34(p,n){if(![0,1,2].includes(p)||p>G.open||![0,1,2].includes(n))return;realmLifeState34().realms[p].focus=n;save();realmLifeMenu34(p)}
function realmHousekeeping34(){
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let d=rankRegion27(p),living=realmResidents34(p);if(!d||!living.length)continue;
  // Same twelve-second administrative cycle as the original visible realm.
  G.scroll+=2+(d.zone===2?4:0);d.herb+=d.zone===0?2:0;
  for(let j of [0,2]){
   let h=G.people[realmChief34(p,j)];if(!canTakeTask14(h))continue;
   if(j===0)G.scroll+=1+h.lv;else d.herb+=1+Math.floor(h.lv/2);
  }
  for(let [j,n] of G.novices.entries()){
   let h=G.people[j+6];if(!h||(h.world||0)!==p||!canTakeTask14(h))continue;
   let good=v=>v!==h&&canTakeTask14(v)&&step11(v)>step11(h)&&G.novices.filter((q,k)=>q.teacher===v.i&&k!==j&&!G.people[k+6]?.fallen&&(G.people[k+6]?.world||0)===p&&step11(G.people[k+6])<step11(v)).length<3;
   let m=G.people[n.teacher];if(!living.includes(m)||!good(m))m=living.filter(good).sort((a,b)=>step11(b)-step11(a)||a.i-b.i)[0];
   if(m){n.teacher=m.i;n.xp+=3+m.lv+(n.gift===m.i%3?2:0);m.merit=(m.merit||0)+2;gain(m,1)}else{n.teacher=-1;n.xp++}
   let count=1+n.rank+(n.job===n.gift?1:0);if(n.job===0)G.scroll+=count;if(n.job===2)d.herb+=count;
  }
 }
}
function realmTerritory34(){
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let d=rankRegion27(p),owners=p===plane()?G.over.owners:d?.owners;if(!d||!owners||!realmResidents34(p).length)continue;
  owners.forEach((n,i)=>{if(n)return;d.goods[i%3]++;switch(i){case 0:G.scroll+=5;break;case 1:G.insight+=3;break;case 2:G.over.shard+=3;break;case 3:d.fame+=3;break;case 5:d.herb+=10;break;case 6:d.ore+=6;break;case 7:d.herb+=6;break;case 8:d.core+=3}});
 }
}
function realmWorkSupply34(d,j){
 if(!Number.isInteger(j)||j<0||j>=trades.length)return -1;
 let seen=new Set();while(!seen.has(j)){seen.add(j);let miss=needs[j].find(k=>!(d.stock?.[k]>0));if(miss==null)return j;j=miss}
 return -1;
}
function realmWorkBusy34(h){return !!h?.realmWork34||!!h?.realmJourney34}
function realmWorkRecord34(h,p,j,end){h.realmWork34={p,j,end,g:lifeGen14(h)};h.task=j;h.mode='做工';h.path=[];h.pending=null;h.timer=Math.max(.05,end-G.time);G.queue=G.queue.filter(i=>i!==h.i);}
function captureRealmWork34(p){
 for(let h of realmResidents34(p))if(h.mode==='做工'&&!h.realmWork34&&!h.realmJourney34&&Number.isInteger(h.task)&&h.task>=0&&h.task<trades.length&&h.line==null)
  realmWorkRecord34(h,p,h.task,G.time+Math.max(.05,h.timer||.05));
}
function startRealmWork34(h){
 let p=h.world||0,d=rankRegion27(p),cfg=realmLifeState34().realms[p];if(!d||p===plane()||!canTakeTask14(h)||h.life?.policy===2||G.focus.includes(h.i)||trialReady(h))return false;
 // Reserve an actual available expedition pool. Producers and extra residents
 // can work; healthy combat candidates aren't removed before their next hunt.
 let explicit=h.life?.locked||h.life?.policy===1;
 let candidates=realmResidents34(p).filter(u=>patrolEligible23(u,p)&&G.time-(u.lastPatrol22??-999)>=20);
 if(!explicit&&G.auto&&(cfg.focus===2||candidates.includes(h)&&candidates.length>=1))return false;
 if(!explicit&&G.auto&&cfg.focus===0&&realmResidents34(p).filter(u=>!u.life?.locked&&u.life?.policy!==1&&cap11(u)>=realmFloor37(p)).length>=1&&G.time-(h.lastPatrol22??-999)>=17)return false;
 let life=h.life;if(life.energy<35){life.energy=100;life.food=Math.max(70,life.food);h.remoteIdleAt23=G.time+3;return false;}
 let want=life.locked?h.bio.trade:cfg.focus===1?[0,8,10,19][life.runs%4]:h.bio.trade;
 let j=realmWorkSupply34(d,want);if(j<0)return false;
 for(let k of needs[j])if(!(d.stock[k]>0))return false;
 needs[j].forEach(k=>d.stock[k]--);let duration=5.6-(life.joy>=85?.5:0)-(temper(h)===0?1:0)-Math.min(1,life.xp[j]*.08);
 realmWorkRecord34(h,p,j,G.time+duration);save();return true;
}
function realmCraftCivil34(h,d){
 if(!wearing(h,h.ancient)||catalog[h.ancient]?.t)return;
 let a=catalog[h.ancient].gift;if(a.war||a.j!==0)return;
 let n=a.amount;switch(a.k){case 0:G.insight+=n;break;case 1:d.herb+=n;break;case 2:G.quench+=n;break;case 3:d.core+=n;break;case 4:G.scroll+=n;break;case 5:h.sigil.heat=Math.min(100,h.sigil.heat+n);h.life.energy=Math.min(100,h.life.energy+n);break;case 6:G.pills[3]+=n;break;case 7:G.runes[roll(4)]+=n;break;case 8:G.jade+=n;break;case 9:d.ore+=n;break}
 G.echo12??={};G.echo12[h.ancient]=(G.echo12[h.ancient]||0)+1;
}
function finishRealmWork34(h,jb){
 let p=jb.p,j=jb.j,d=rankRegion27(p),u=h.life;
 if(!d||!Number.isInteger(j)||j<0||j>=trades.length)return;
 let n=qty[j]+(peak17(h)===1?Math.ceil(G.peaks17[1]/2):0)+(h.blood===5?1:0)+Math.min(3,Math.floor(u.xp[j]/4))+(has(h,17)?1:0);
 if(has(h,({0:12,1:1,5:4,9:19,10:18,12:13,20:23})[j]))n*=2;
 realmCraftCivil34(h,d);if(special13(h,"万窍织念录"))G.insight++;if(roll(100)<sectBuff13(h,9))n*=2;n=rankCraftYield27(h,n);
 u.xp[j]++;u.runs++;u.energy=Math.max(0,u.energy-18);u.joy=Math.max(0,u.joy-6);u.food=Math.max(0,u.food-22);d.stock[j]+=n;d.made[j]+=n;
 initLifeStone14();G.salesL+=7+Math.min(10,u.xp[j])+(has(h,20)?5:0);G.tallies[j]++;
 if(has(h,5)&&!roll(6))G.over.shard++;
 let actions=[()=>d.herb+=3,()=>d.herb+=2,()=>d.ore+=2,()=>G.runes[roll(4)]++,()=>d.gate=Math.min(100,d.gate+5),()=>G.pills[3]++,()=>u.food=100,()=>u.joy=100,()=>d.ore+=3,()=>d.ore+=2,()=>d.core++,()=>d.core++,()=>G.insight+=3,()=>realmResidents34(p).forEach(v=>{if(v.hp)patchHP13(v,15)}),()=>G.insight+=2,()=>G.quench+=2,()=>G.insight+=2,()=>G.quench+=2,()=>G.insight++,()=>G.scroll+=5,()=>{d.tracks??=[];let k=p*10+d.zone;d.tracks[k]=(d.tracks[k]||0)+1},()=>G.scroll+=8];
 actions[j]();if(j===19)gain(h,8);if(j===10&&roll(100)<(has(h,18)?15:3))G.jade++;
 let cfg=realmLifeState34().realms[p];cfg.made++;cfg.last='第 '+G.year+' 年 · '+names(h.i)+' '+goodsL[j]+' +'+n;u.notes.unshift(Math.floor(G.time)+'秒　'+cfg.last);u.notes.length=Math.min(8,u.notes.length);d.workLog??=[];d.workLog.unshift(cfg.last);d.workLog.length=Math.min(18,d.workLog.length);
 delete h.realmWork34;h.mode=p===plane()?'闲逛':'本界休整';h.timer=.2;h.remoteIdleAt23=G.time+2;
 if(p===plane())practiceCraft(h,j); // local automatic recipes use their own actual inventory; background produces workshop goods.
 save();
}
function realmWorkTick34(){
 for(let h of G.people){let j=h.realmWork34;if(!j)continue;
  if(h.fallen||lifeGen14(h)!==j.g||(h.world||0)!==j.p||h.deep19||h.rolling||injured(h)||h.line!=null||h.pillJob22){delete h.realmWork34;if(!h.fallen&&h.mode==='做工')h.mode=j.p===plane()?'闲逛':'本界休整';continue;}
  if(G.time>=j.end)finishRealmWork34(h,j);else{h.mode='做工';h.path=[];h.timer=Math.max(.05,j.end-G.time)}
 }
}
function realmLifeMenu34(p=plane()){
 if(![0,1,2].includes(p))p=plane();let s=realmLifeState34().realms[p],d=rankRegion27(p),living=realmResidents34(p);
 panel('三界宗门经营 · '+planes[p],group(planes.map((v,j)=>btn(v+(j>G.open?' · 未开':''),'realmLifeMenu34('+j+')',j===p)).join(''))+
 card('<b>'+d.sect+' · '+grades[d.grade]+'</b>'+para(living.length+' 名本界在世修士 · '+charts[p][0][d.zone]+' · '+(p===plane()?'当前视角':'独立后台经营'))+para('本界库存：灵草 '+d.herb+' · 玄铁 '+d.ore+' · 妖核 '+d.core+'；典籍 '+G.scroll+' · 参悟 '+G.insight+' · 灵髓 '+G.jade+' · 淬砂 '+G.quench+' · 灵石 '+G.cash+' 为三界共有。')+para('后台按实际本界修士、已扣原料和工期产出，行会/矿产不新生灵石；切换视角也不会重复产出。峰设施等级沿用全宗已升级记录。'))+
 (p>G.open?para('待修士真正飞升后开设此界分宗。'):group(realmFocusNames34.map((n,j)=>btn(n,'realmLifeFocus34('+p+','+j+')',s.focus===j)).join(''))+
 [0,1,2].map(j=>card('<b>'+peaks17[j][2]+' · '+(G.people[realmChief34(p,j)]?names(realmChief34(p,j)):'暂无峰主')+'</b>'+para('本界峰籍弟子 '+living.filter(h=>peak17(h)===j).length)+btn('任命本界峰主','realmLifeChiefMenu34('+p+','+j+')'))).join('')+
 card('<b>晋升目标</b>'+para(rankPatrolText25(p))+group(btn('本界历练','patrolOverview23()')+btn('查看本界晋升资料','realmLifeRank34('+p+')',true)))+
 card('<b>实际工坊流水 · 后台累计 '+s.made+' 批</b>'+para(s.last||'暂未完成后台批次')+living.filter(h=>h.realmWork34).map(h=>para(names(h.i)+' · '+goodsL[h.realmWork34.j]+' · 剩余 '+Math.max(0,Math.ceil(h.realmWork34.end-G.time))+'秒')).join('')+'<details><summary>本界百业库存</summary>'+goodsL.map((n,j)=>para(n+' × '+(d.stock?.[j]||0)+' · 累计 '+(d.made?.[j]||0))).join('')+'</details>')+
 group(btn('百年千年机缘','realmEventsMenu34('+p+')',true)+btn('前往此界地图','shiftTo('+p+')')+btn('弟子排班','peopleMenu()')))+btn('返回宗务','hub()'));
}
function realmLifeRank34(p){if(p!==plane()){shiftTo(p);return}sect()}
// Ordinary opportunities now advance on each opened realm's game clock.
function realmOrdinaryState34(p=plane()){
 G.worldEvents14??={};
 return G.worldEvents14[p]??={next:G.year,active:null};
}
function realmEventPeer34(p,rank){
 let pool=G.npcs15.filter(n=>(n.world||0)===p&&!n.fallen&&remaining(n)>0&&step11(n)<=rank&&(!p||n.id>=288));
 if(!p){let local=pool.filter(n=>Math.floor(n.id/48)===G.area14);if(local.length)pool=local;}
 return pool[roll(pool.length)]||null;
}
function realmEventPeerWin34(p,e,title){
 let n=G.npcs15[e.peer];if(!n||n.fallen||lifeGen14(n)!==e.gen||(n.world||0)!==p||remaining(n)<=0)return;
 let ids=codex13.filter(a=>a.rank<=Math.min(step11(n),e.rank)&&!n.scrolls.includes(a.id));if(ids.length)peerLearn15(n,ids[roll(ids.length)].id);
 chron15(n,'先得'+title+'机缘');news15(planes[p]+' · '+n.name+'取得'+title+'遗宝');
}
function realmOrdinaryTick34(){
 let old=G.over.event;
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let existed=!!G.worldEvents14?.[p],s=realmOrdinaryState34(p),d=rankRegion27(p),e=s.active;
  if(e&&G.year>=e.until){if(stories[e.kind])realmEventPeerWin34(p,e,stories[e.kind][0]);s.active=null;s.next=G.year+30+roll(51)}
  let residents=realmResidents34(p);
  if(!s.active&&G.year>=s.next&&residents.length){
   let rank=Math.min([14,26,35][p],Math.max(...residents.map(step11))),n=realmEventPeer34(p,rank),kind=!existed&&p===plane()&&Number.isInteger(old)&&stories[old]?old:roll(stories.length);
   s.active={kind,world:p,zone:d?.zone||0,rank,peer:n?.id,gen:n?lifeGen14(n):0,who:n?.name||'本界古遗址',start:G.year,until:G.year+8+roll(8)};
   news15(planes[p]+' · '+s.active.who+'传来'+stories[kind][0]+'消息');
  }
 }
 G.over.event=realmOrdinaryState34().active?.kind??null;
}
const realmMajorKinds34=[
 {name:'古仙遗府',paths:['参悟石壁','深入藏宝室'],book:true},
 {name:'异虫秘巢',paths:['寻灵髓泉','追踪异虫巢'],bug:true},
 {name:'沉星灵矿',paths:['勘测矿脉','探险古矿井'],mineral:true},
 {name:'外宗求援',paths:['护送受伤者','共破残阵'],friend:true}
];
function realmMajorType34(e){return realmMajorKinds34[e.kind]||realmMajorKinds34[0]}
function realmMajorName34(e){return (e.grand?'千年 · ':'百年 · ')+realmMajorType34(e).name}
function realmMajorEligible34(h,p,e){return !!h&&!h.fallen&&(h.world||0)===p&&remaining(h)>10&&step11(h)>=e.rank&&canTakeTask14(h)&&free19(h)&&!G.focus.includes(h.i)&&h.hp>=hpmax(h)*.65&&!trialReady(h)}
function realmJourneyHero34(p,e){let h=G.people[e.i];return h&&!h.fallen&&lifeGen14(h)===e.g&&(h.world||0)===p&&step11(h)>=e.rank?h:null}
function realmReleaseJourney34(h,e){
 if(h?.realmJourney34?.id!==e.id)return;
 delete h.realmJourney34;if(!h.fallen&&!injured(h)&&['机缘远行','机缘待命'].includes(h.mode)){h.mode=(h.world||0)===plane()?'闲逛':'本界休整';h.timer=.3;h.remoteIdleAt23=G.time+.3;}
}
function realmMajorFinish34(p,s,e,win,msg){
 let h=G.people[e.i];realmReleaseJourney34(h,e);s.major=null;s.majorNext=Math.max(s.majorNext||0,Math.ceil((G.year+1)/100)*100);
 if(win)s.majorDone++;else s.majorLost++;s.majorLast='第 '+G.year+' 年 · '+realmMajorName34(e)+' · '+msg;
 news15(planes[p]+' · '+s.majorLast);
 if(h&&!h.fallen&&lifeGen14(h)===e.g)chapter(h,s.majorLast);
 save();
}
function realmMajorReward34(p,s,e,h){
 let d=rankRegion27(p),a=realmMajorType34(e),lv=Math.floor(e.rank/3),x=e.grand?3:1,path=e.route===1,scale=(1+lv)*x;
 let success=!path||roll(100)<Math.min(95,58+Math.floor(h.bio.mind/5)+Math.min(20,(step11(h)-e.rank)*5));
 if(!success){h.hp=Math.max(1,Math.round(hpmax(h)*.2));h.restUntil=G.time+6*(2+lv);h.mode='养伤';realmEventPeerWin34(p,e,realmMajorName34(e));return realmMajorFinish34(p,s,e,false,'冒险失败 · 归峰疗伤 '+(2+lv)+' 年，外宗先得遗藏')}
 // Every reward is paid once by the actual expedition result. No stones are
 // minted, no direct breakthrough, no duplicate unique named treasure.
 let text=[];d.herb+=5*scale;d.ore+=3*scale;d.core+=2*scale;G.jade+=scale;G.quench+=2*scale;G.insight+=4*scale;G.scroll+=8*scale;
 text.push('灵草 '+5*scale+' · 玄铁 '+3*scale+' · 妖核 '+2*scale+' · 灵髓 '+scale+' · 淬砂 '+2*scale+' · 典籍 '+8*scale);
 if(a.book||e.grand){
  let id=pick14(1,e.rank,Math.max(0,lv*3-3));if(id!=null&&receive14(id,{source:realmMajorName34(e),rank:e.rank}))text.push('功法 '+books[id]);
 }
 if(a.bug&&path){let k=p*10+roll(10),v=G.bugs17[k]||0;if(v<5){G.bugs17[k]=v+1;seed40(k+30);text.push('异虫 '+insects17[k]+' +1星')}else{G.jade+=scale;text.push('满星异虫转化额外灵髓 '+scale)}}
 if(a.mineral&&path){d.goods[2]+=scale; text.push(charts[p][4][2]+' ×'+scale)}
 if(a.friend){let n=G.npcs15[e.peer];if(n&&lifeGen14(n)===e.gen&&(n.world||0)===p){let msg=realmEventFriend34(p,n,h);if(msg)text.push(msg.replace(/^；/,''))}}
 if(path&&e.grand&&roll(100)<25){let tier=lv>=8&&roll(100)<12?2:1,idList=catalog.filter(a=>a.t===tier&&a.p===p&&!worldUniqueOwned28(a.id));if(idList.length){let a=idList[roll(idList.length)];G.hoard[a.id]=1;text.push(a.name);wonder(h,a.name,3+tier,9,'千年重宝出世','由实名修士取回，万宝录唯一')}}
 realmMajorFinish34(p,s,e,true,text.join(' · '));
}
function realmMajorTick34(){
 let state=realmLifeState34();
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let s=state.realms[p],e=s.major,people=realmResidents34(p);
  if(e){
   let h=realmJourneyHero34(p,e);
   if(G.year>=e.until||e.phase!=='offer'&&!h){realmEventPeerWin34(p,e,realmMajorName34(e));realmMajorFinish34(p,s,e,false,'限期未完成 · 外宗取走机缘');continue;}
   if(e.phase==='scout'&&G.year>=e.end){h.mode='机缘待命';e.phase='choice';e.end=0; s.majorLast='第 '+G.year+' 年 · '+names(h.i)+' 勘察完成，待选择路线';save();continue;}
   if(e.phase==='venture'&&G.year>=e.end){realmMajorReward34(p,s,e,h);continue;}
  }else if(people.length&&G.year>=s.majorNext){
   let milestone=Math.floor(G.year/100)*100||100,grand=milestone%1000===0;
   let maxRank=Math.min([14,26,35][p],Math.max(...people.map(step11))),rank=Math.max(Math.floor(maxRank/3)*3,maxRank-1),n=realmEventPeer34(p,rank);
   s.majorNext=Math.ceil((G.year+1)/100)*100;
   s.major={id:p+':'+G.year,kind:roll(realmMajorKinds34.length),grand,rank,phase:'offer',start:G.year,until:G.year+(grand?48:28),peer:n?.id,gen:n?lifeGen14(n):0,who:n?.name||'无人占得'};
   news15(planes[p]+' · '+realmMajorName34(s.major)+' 出现，须派遣合阶弟子勘察');save();
  }
 }
}
function realmMajorSend34(p,i,g,id,path=-1){
 let s=realmLifeState34().realms[p],e=s?.major,h=G.people[i],d=rankRegion27(p);
 let held=h&&h.realmJourney34?.id===id&&e?.phase==='choice'&&path>=0&&!h.fallen&&(h.world||0)===p&&!injured(h)&&!h.rolling&&!h.deep19&&h.line==null&&step11(h)>=e.rank;
 if(!e||e.id!==id||G.year>=e.until||!held&&!realmMajorEligible34(h,p,e)||lifeGen14(h)!==g||!d)return note('机缘、界域或修士状态已改变');
 let lv=Math.floor(e.rank/3),scale=e.grand?2:1,years,cost;
 if(path===-1){if(e.phase!=='offer')return;years=2+Math.floor(lv/3);cost=(4+lv)*scale}
 else{if(e.phase!=='choice'||e.i!==i||e.g!==g||![0,1].includes(path))return;years=(path===0?3:6)+Math.floor(lv/2);cost=(path===0?5+lv:10+2*lv)*scale}
 if(d.herb<cost||remaining(h)<=years||G.year+years>=e.until)return note('本界灵草、剩余寿元或机缘限期不足');
 d.herb-=cost;e.i=i;e.g=g;e.end=G.year+years;e.phase=path===-1?'scout':'venture';e.route=path;
 h.realmJourney34={id,p,g};h.mode='机缘远行';h.path=[];h.pending=null;h.timer=1;G.queue=G.queue.filter(j=>j!==i);save(true);realmEventsMenu34(p);
}
function realmEventsMenu34(p=plane()){
 if(![0,1,2].includes(p)||p>G.open)return note('本界尚未开放');
 realmOrdinaryTick34();realmMajorTick34();
 let s=realmLifeState34().realms[p],e=s.major,normal=realmOrdinaryState34(p).active,a=e&&realmMajorType34(e);
 let details=e?card('<b>'+realmMajorName34(e)+'</b>'+para(level11(e.rank)+'期及以上合阶修士 · 第 '+e.until+' 年失效 · 对手 '+e.who)+
 (e.phase==='offer'?para('第一阶段：派遣实名修士勘察，消耗本界灵草 '+(4+Math.floor(e.rank/3))*(e.grand?2:1)+'，耗时 '+(2+Math.floor(Math.floor(e.rank/3)/3))+' 年。')+
 realmResidents34(p).filter(h=>step11(h)>=e.rank).map(h=>card(names(h.i)+' · '+stage(h)+(realmMajorEligible34(h,p,e)?btn('派遣勘察','realmMajorSend34('+[p,h.i,lifeGen14(h),"'"+e.id+"'"].join(',')+')',true):para('需健康空闲、余寿充足且境界相符')))).join(''):
 e.phase==='scout'||e.phase==='venture'?para('实名执行：'+names(e.i)+' · '+(e.phase==='scout'?'勘察':'深入机缘')+' · 剩 '+Math.max(0,e.end-G.year)+' 年'):
 para('第二阶段：'+names(e.i)+' 已完成勘察，选择保守或冒险路线。保守收获基础材料，冒险耗更多灵草和时间，可能失手受伤；千年冒险有极小概率发现本界唯一重宝。')+group(a.paths.map((n,j)=>btn(n+' · '+(j?'冒险':'保守'),'realmMajorSend34('+[p,e.i,e.g,"'"+e.id+"'",j].join(',')+')',j===0)).join('')))):card('尚无百年/千年机缘 · 下一次约第 '+s.majorNext+' 年');
 panel(planes[p]+' · 百年千年机缘',group(planes.map((v,j)=>j<=G.open?btn(v,'realmEventsMenu34('+j+')',p===j):'').join(''))+card('<b>普通奇遇</b>'+para(normal?stories[normal.kind][0]+' · 余 '+(normal.until-G.year)+' 年':'暂无普通奇遇 · 第 '+realmOrdinaryState34(p).next+' 年后')+(normal?btn('查看本界普通奇遇',p===plane()?'fortune()':'realmOrdinaryMenu34('+p+')',true):''))+details+para('已完成 '+s.majorDone+' 次 · 失去 '+s.majorLost+' 次')+para(s.majorLast||'')+group((e?btn('放弃本次机缘',"realmMajorAbandon34("+p+",'"+e.id+"')"):'')+btn('返回三界经营','realmLifeMenu34('+p+')')+btn('返回宗门','closePanel()')));
}
function realmOrdinaryMenu34(p=plane()){
 if(![0,1,2].includes(p)||p>G.open)return note('本界尚未开放');realmOrdinaryTick34();
 let s=realmOrdinaryState34(p),e=s.active,a=e&&stories[e.kind],eligible=e&&realmResidents34(p).some(h=>step11(h)>=e.rank);
 panel(planes[p]+' · 山野奇遇',(a?card('<b>'+a[0]+'</b>'+para(charts[p][0][e.zone]+' · '+e.who+' · '+level11(e.rank)+'期')+para('第 '+e.until+' 年失效（余 '+(e.until-G.year)+' 年）。若失约外宗先取。任选一项，另有机会获同境功法。')+(eligible?a.slice(1).map((v,k)=>group(btn(v,p===plane()?'resolveLuck('+k+')':'resolveRealmLuck34('+p+','+k+','+e.start+')',!k))).join(''):para('须本界实际在世合阶弟子'))):para('下一次奇遇约第 '+s.next+' 年。'))+btn('百年千年机缘','realmEventsMenu34('+p+')',true));
}
function resolveRealmLuck34(p,k,start=null){
 if(![0,1].includes(k)||p>G.open)return;
 let st=realmOrdinaryState34(p),e=st.active,d=rankRegion27(p);
 if(!e||e.world!==p||G.year>=e.until||start!=null&&start!==e.start||!realmResidents34(p).some(h=>step11(h)>=e.rank))return note('奇遇已失效，或本界无合阶修士');
 switch(e.kind){case 0:if(k)d.herb+=8;else{if(d.herb<3)return note('本界灵草不足');d.herb-=3;d.tracks[p*10]=(d.tracks[p*10]||0)+1}break;case 1:k?G.scroll+=12:G.insight+=6;break;case 2:k?G.runes[0]+=3:d.ore+=9;break;case 3:if(k)d.herb+=12;else{if(!pay(100,0))return;G.over.shard+=4}break;case 4:k?d.core+=5:G.jade+=2;break;
 case 5:k?G.scroll+=20:G.insight+=15;break;case 6:if(k)d.ore+=8;else{if(d.herb<5)return note('本界灵草不足');d.herb-=5;d.fame+=15}break;case 7:if(k)G.quench+=4;else pages14()[Math.floor(e.rank/3)]+=2;break;case 8:k?d.core+=8:d.fame+=10;break;case 9:if(k)d.tracks[p*10]=(d.tracks[p*10]||0)+2;else d.herb+=10;break;}
 let n=G.npcs15[e.peer],friend='';if(n&&lifeGen14(n)===e.gen&&(n.world||0)===p&&!n.fallen){chron15(n,'与本宗分享'+stories[e.kind][0]);friend=realmEventFriend34(p,n)}
 if(roll(100)<35)unlock14(1,e.rank,'奇遇');shard14(1,p);
 st.active=null;st.next=G.year+30+roll(51);if(p===plane()){G.over.event=null;$('luck').textContent='奇遇'}save(true);closePanel();note('奇遇奖励已入库'+friend);
}
function realmEventFriend34(p,n,chosen=null){
 if(!n||n.fallen||G.npcs15[n.id]!==n||(n.world||0)!==p||n.rest>0||n.study19!=null||remaining(n)<=0)return '';
 if(p===plane()&&!chosen)return realmAffinityEvent23(n);
 let h=chosen||realmResidents34(p).filter(h=>!h.deep19&&!injured(h)&&!h.rolling&&h.hp>0&&Math.abs(h.lv-n.lv)<=2&&realmAffinity23(h,n)<100&&G.year>=(h.affinityNext23||0)&&G.year>=(realmAffinityRecord23(h,n)?.next||0)).sort((a,b)=>Math.abs(a.lv-n.lv)-Math.abs(b.lv-n.lv))[0];
 if(!h||h.fallen||Math.abs(h.lv-n.lv)>2||G.year<(h.affinityNext23||0)||G.year<(realmAffinityRecord23(h,n)?.next||0))return '';
 let r=realmAffinityRecord23(h,n,true),old=realmAffinity23(h,n);r.score=Math.min(100,old+Math.max(4,12-Math.abs(h.lv-n.lv)*4));r.visits=(r.visits||0)+1;r.next=G.year+10;h.affinityNext23=G.year+5;
 let msg='奇遇结交 · 好感 +'+(r.score-old)+'（'+r.score+'/100）';r.last='第'+G.year+'年 · '+msg;chapter(h,'与'+n.name+' · '+msg);chron15(n,'与'+names(h.i)+' · '+msg);return '；'+names(h.i)+'结交'+n.name;
}
function realmMajorAbandon34(p,id){
 let s=realmLifeState34().realms[p],e=s?.major;if(!e||e.id!==id)return;
 realmEventPeerWin34(p,e,realmMajorName34(e));realmMajorFinish34(p,s,e,false,'主动放弃，已投入材料不返还');realmEventsMenu34(p);
}
function realmLifeTick34(){
 let s=realmLifeState34();
 for(let h of G.people){let j=h.realmJourney34;if(j&&(!s.realms[j.p]?.major||s.realms[j.p].major.id!==j.id||lifeGen14(h)!==j.g||h.fallen)){delete h.realmJourney34;if(!h.fallen&&['机缘远行','机缘待命'].includes(h.mode))h.mode='闲逛'}
  if(!h.fallen&&(h.world||0)!==plane()&&h.mode==='做工'&&!h.realmWork34&&!h.realmJourney34&&Number.isInteger(h.task)&&h.line==null)realmWorkRecord34(h,h.world||0,h.task,G.time+Math.max(.05,h.timer||.05));
  if(!h.fallen&&(h.world||0)!==plane()&&h.mode==='赴工'&&!h.realmWork34){h.mode='本界休整';h.path=[];h.pending=null;}
 }
 realmWorkTick34();
 if(s.lastYear!==G.year){s.lastYear=G.year;realmOrdinaryTick34();realmMajorTick34()}
}
// Art state stays out of saves. The renderer never samples the game RNG.
const img39=url=>{let image=new Image();image.src=url;return image};
const kings39=img39('./asset-14.webp'),relics39=img39('./asset-15.webp');
// Reuse the map image already embedded in the atlas stylesheet.
const skies39=new Image();
if(typeof getComputedStyle==='function'){
 let test39=document.createElement('div');test39.className='atlas';test39.style.display='none';document.body.appendChild(test39);
 let bg=getComputedStyle(test39).backgroundImage.match(/url\(["']?([^"')]+)/);if(bg)skies39.src=bg[1];test39.remove()
}
if(document.documentElement?.style){document.documentElement.style.setProperty("--king39","url("+kings39.src+")");document.documentElement.style.setProperty("--relic39","url("+relics39.src+")")}
const names39=['赤角鹿王','焚天龙君','玄霜麟王','九尾灵尊','幽冥蛟王','碧鳞妖圣','太初麒麟','烛日金乌','混沌天龙','裂穹吞霞犼'];
const spells39=['赤枫震野','流火焚江','霜棘封峦','九尾狐灯','冥潮锁魂','千鳞毒雨','麒麟天印','三足曜轮','苍穹雷狱','虚空碎裂'];
const tint39=['#ff9762','#ff6136','#99efff','#ff93cb','#bf8aff','#97ff69','#ffdc69','#ffae31','#85b8ff','#ff486b','#46f7ff','#ffbd57','#60cfff','#fff5eb','#aaaaff','#61ffdd','#88ff82','#db86ff','#aceeff','#ffe489'];
const full39=2*Math.PI,bursts39=[];
function bossId39(f){return plane()*3+(G.zone+(f.formWild??f.id??0))%3}
function sprite39(im,i,x,y,w,frame=0){
 if(!im.naturalWidth)return;
 let n=im.naturalWidth/5;
 c.drawImage(im,i%5*n,(frame*2+Math.floor(i/5))*n,n,n,x-w/2,y-w/2,w,w)
}
function ray39(pts,col,w=1,fill=false){
 c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);
 if(fill){c.closePath();c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
}
function glint39(x,y,r,col){
 ray39([[x-r,y],[x-r*.19,y-r*.2],[x,y-1.45*r],[x+r*.19,y-r*.2],[x+r,y],[x+r*.15,y+r*.2],[x,y+1.45*r],[x-r*.15,y+r*.2]],col,1,true)
}
function mist39(x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,g)
}
function halo39(x,y,r,t,col){
 c.save();c.translate(x,y);c.scale(1,.36);stroke(0,0,r,0,7,col+'a0',1.4);
 for(let j=0;j<6;j++){let a=t+j*full39/6;stroke(0,0,r*.83,a,a+.58,col,1);glint39(cos(a)*r,sin(a)*r,2.7,cream)}
 c.restore()
}
function king39(i,x,y,s,t,p=-1,hurt=0){
 let col=tint39[i],move=p>=0&&p<1,jump=move?sin(Math.PI*p):0;
 let frame=move?8+Math.min(5,Math.floor(p*6)):hurt>.13?14:Math.floor(t*(4+i%4)+i*3)%8;
 c.save();c.translate(x,y);c.scale(s,s);
 c.save();c.scale(1,.27);orb(0,0,26,'#060d24a6');c.restore();halo39(0,-2,29,t*(i%2?1:-1),col);
 let lift=-(i===7||i===4||i===8?6:2)*(1+sin(t*3+i));
 let z=-29+lift-jump*[10,6,3,8,6,2,8,12,5,3][i];
 mist39(0,z,39,col+'77');
 if(i===6||i===7||i===9)for(let k=0;k<3;k++)stroke(0,z,29+k*2,t+k*2.1,t+k*2.1+1.45,col,1.2);
 sprite39(kings39,i,Math.max(0,hurt)*9,z,75,frame);
 if(hurt>0)glint39(4,z,Math.min(10,hurt*37),'#fffbe3');
 for(let k=0;k<4;k++){let a=k*2.3+t;glint39(cos(a)*30,z+sin(a*2)*21,1.4+.6*cos(t*4+k),col)}
 c.restore()
}
function stamp39(i,x,y,w){sprite39(relics39,i,x,y,w)}
function relicIcon39(a){
 if(a.t!==2)return icon11(a.k,4+a.t);
 let j=a.id-200;
 return '<span class="sup39" role="img" aria-label="'+a.name+'" style="background-position:'+j%5*25+'% '+(j<5?0:100)+'%"></span>'
}
function blade39(x,y,angle,l,col){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(l/30,l/30);
 ray39([[-11,-2],[10,-1.6],[17,0],[10,1.6],[-11,2]],col,1,true);
 ray39([[-10,0],[16,0]],'#ffffff',1.5);box(-17,-1,7,2,'#774540');box(-11,-4,2,8,gold);glint39(-10,0,2,cream);c.restore()
}
// Draw individual attack motifs, in local world coordinates at any supported zoom.
function burst39(i,x,y,X,Y,u,size=1){
 if(u<0||u>=1)return;
 let col=tint39[i],a=full39*u,e=sin(Math.PI*u),w=1-(1-u)**3,r=9+30*w,dx=X-x,dy=Y-y;
 c.save();c.translate(X,Y);c.scale(size,size);c.globalAlpha*=Math.min(1,e*3);c.lineCap='round';
 mist39(0,0,40*e+.1,col+'77');
 let each=(n,fn)=>{for(let j=0;j<n;j++){let d=full39*j/n;c.save();c.rotate(d);fn(j,d);c.restore()}};
 let slash=(angle,rr)=>{c.save();c.rotate(angle);ray39([[-rr,6],[-3,-6*e],[rr,-9],[6,1]],col,1,true);ray39([[-rr,6],[0,0],[rr,-9]],cream,1.4);c.restore()};
 switch(i){
 case 0:c.save();c.scale(1,.44);for(let j=0;j<3;j++)stroke(0,0,r+j*7,0,7,col,2.4-j*.6);each(9,()=>ray39([[12,0],[22,3],[r+10,-4]],'#fff5b1',1.6));c.restore();break;
 case 1:for(let j=0;j<6;j++){let p=(u*1.4+j/6)%1,k=(j-2.5)*9;ray39([[k+34-p*34,-98+p*96],[k+21-p*34,-68+p*96]],col,5);orb(k+21-p*34,-68+p*96,4,cream)}break;
 case 2:for(let j=-3;j<=3;j++){let h=(48-Math.abs(j)*8)*e;ray39([[j*9-7,8],[j*13,-h],[j*9+6,8]],col,1,true);ray39([[j*9,6],[j*13,-h]],'#ffffff',2)}break;
 case 3:each(9,j=>{let d=a+j*.1;let k=42-30*u;mist39(k*cos(d),k*sin(d),12,col);glint39(k*cos(d),k*sin(d),4,cream)});break;
 case 4:for(let j=0;j<4;j++){c.rotate(1.57);ray39(Array.from({length:18},(_,k)=>[(3*k+3)*cos(a+k*.16),(3*k+3)*sin(a+k*.16)]),j%2?col:'#e4c5ff',2.5)}break;
 case 5:for(let j=0;j<16;j++){let v=(j*.619+u)%1;c.save();c.translate((j*23%67)-31,-66+93*v);c.rotate(.45);ray39([[0,-9],[3,-1],[0,6],[-3,-1]],j%2?col:'#f7ffd6',1,true);c.restore()}break;
 case 6:c.rotate(-.28);for(let j=0;j<3;j++){let b=r-j*5;c.strokeStyle=j===1?'white':col;c.lineWidth=2;c.strokeRect(-b,-b,2*b,2*b)}glint39(0,0,21*e,col);break;
 case 7:orb(0,0,22*e,col);orb(0,0,16*e,cream);c.rotate(a);each(12,()=>ray39([[17,0],[46*e+17,6],[25,7]],col,1,true));break;
 case 8:for(let j=-1;j<=1;j++){let k=17*j;let pts=[[k+19,-85],[k-6,-44],[k+9,-47],[k-9,-19],[k+1,-20],[k,10]];ray39(pts,col,6*e);ray39(pts,cream,1.6)}break;
 case 9:orb(0,0,e*22,'#190d2e');stroke(0,0,23*e,0,7,col,3);each(8,j=>ray39([[14*e,0],[28,-6],[27,0],[r+9*j%14,7]],j%2?cream:col,1.5));break;
 case 10:for(let j=-1;j<=1;j++){slash(-.6+j*.41,55*e);stroke(0,0,24+j*6,a,a+2,col,2)}break;
 case 11:stroke(0,0,31,0,7,col,2.5);each(6,()=>{ray39([[23,-13],[23,13],[34,9],[38,0],[34,-9]],'#ffbd5788',1,true);ray39([[34,-9],[38,0],[34,9]],cream,1.4)});break;
 case 12:for(let j=0;j<5;j++)for(let v=0;v<7;v++){let h=(u*70+v*3+j*14)%70;orb(21*sin(h*.089+j*2),30-h,(7-v)*.53,v?col:cream)}break;
 case 13:c.rotate(.31);stroke(0,0,31,-1,a-1,'#171733',7);stroke(0,0,32,-1,a-1,cream,1.7);slash(-1.5,41*e);each(8,j=>orb(j%2?26:40,3,2,'#1c1731'));break;
 case 14:c.rotate(a*.45);stroke(0,0,r,0,7,col);each(7,()=>{ray39([[r,0],[-r*.23,r*.975]],cream,1);glint39(r,0,6,col)});break;
 case 15:for(let j=0;j<4;j++){let v=(j*.25+u)%1;stroke(0,0,4+v*43,0,7,col,3*(1-v))}each(5,()=>glint39(r,0,3,cream));break;
 case 16:each(9,()=>{c.rotate(a*.23);ray39([[0,0],[12,-9],[32*e+2,0],[13,8]],'#7dff96ad',1,true);ray39([[0,0],[30*e,0]],cream)});box(-2,-11,4,22,cream);box(-11,-2,22,4,cream);break;
 case 17:for(let j=0;j<3;j++){c.rotate(2.1);stroke(0,0,29,a,a+1.6,col,7);stroke(0,0,32,a,a+1.6,cream,1.4)}break;
 case 18:each(8,()=>blade39(56-47*w,0,Math.PI,32,col));glint39(0,0,22*e,cream);break;
 case 19:for(let j=0;j<5;j++){let b=(j-2)*12,z=22-(u*68+j*9)%68;ray39([[b-11,z-8],[b,z],[b+11,z-8]],j%2?cream:col,2.6)}break;
 }
 c.restore();
 if(dx*dx+dy*dy>36){
  let p=Math.min(1,u*2.15);
  for(let j=0;j<9;j++){let v=Math.max(0,p-j*.027);orb(x+dx*v,y+dy*v-sin(v*Math.PI)*17*size,(3.4-j*.31)*size,j?col:cream)}
 }
}
function queue39(i,x,y,X,Y){
 if(patrolContext23!==null||![x,y,X,Y].every(Number.isFinite))return;
 bursts39.push({i,x,y,X,Y,world:plane(),zone:G.zone,at:clock});if(bursts39.length>24)bursts39.shift()
}
function paintBursts39(){
 for(let j=bursts39.length-1;j>=0;j--){
  let f=bursts39[j],u=(clock-f.at)/(f.i>=10?.55:.86);
  if(u>=1||f.world!==plane()||f.zone!==G.zone){bursts39.splice(j,1);continue}
  burst39(f.i,f.x,f.y,f.X,f.Y,u);if(f.i>=10)stamp39(f.i-10,f.x,f.y-24-13*u,32)
 }
}
function cast39(h,m,party){
 let j=h.ancient-200;if(!(j>=0&&j<10))return;
 let targets=[1,5,6].includes(j)?party:[j===2||j===9?h:j===7?party.filter(v=>v.hp>0).sort((u,v)=>u.hp/hpmax(u)-v.hp/hpmax(v))[0]||h:m];
 let effects=Y42.state().firstRelic??={};if(!effects[j]&&Number.isInteger(h.i)&&G.people[h.i]===h){let e=effects[j]={...Y42.ref(h),y:G.year,t:targets.map(v=>v===m?'敌方':v.i!=null&&G.people[v.i]?names(v.i):v.name||'同伴').join('、')};record41('至宝',e.n+' 初次催动 '+catalog[200+j].name+' → '+e.t,h)}
 for(let u of targets)queue39(10+j,h.x,h.y-15,u.x,u.y-15)
}
function mountTitle39(h){return h.mount===-3?'化光':h.mount>=0&&h.mount!=null?familiars[h.mount]:'御剑'}
function mountMenu39(i){
 let h=G.people[i];if(!h||h.fallen||h.lv<1)return;
 let trained=Object.keys(G.pets).map(Number).filter(j=>G.pets[j]?.trust>0&&partner40(h)===j);
 panel('遁法 · '+names(i),card('<b>'+stage(h)+'　'+mountTitle39(h)+'</b>'+para('筑基可御剑或骑乘契约灵兽，元婴可化光。每只坐骑同时只能由一名修士骑乘。战斗和闭关时暂不可换。')+group(btn('御剑 · 攻势','ride39('+i+',-1)',h.mount===-1)+(h.lv>=3?btn('化光 · 疾行','ride39('+i+',-3)',h.mount===-3):'')))+
 card('<b>御兽 · 护体</b>'+group(trained.map(j=>btn(familiars[j],'ride39('+i+','+j+')',h.mount===j)).join('')||btn('驯服灵兽','work(3)')))+group(btn('试飞三种遁法','gallery39(2,0)')+btn('返回弟子','profile('+i+')')))
}
function ride39(i,j){
 let h=G.people[i];if(!h||h.fallen||h.lv<1||h.deep19||h.rolling||h.line!=null||remotePatrolBusy23(h)||riftActive14||spar15||injured(h))return note('请在空闲时切换遁法');
 if(j!==-1&&!(j===-3&&h.lv>=3)){
  if(!Number.isInteger(j)||j<0||!G.pets[j]?.trust)return note('请先驯服灵兽');
  if(partner40(h)!==j)return note('请先与该灵兽结契');let owner=G.people.find(v=>v!==h&&!v.fallen&&v.mount===j);if(owner)return note(names(owner.i)+' 正在骑乘')
 }
 h.mount=j;save(true);mountMenu39(i);note('已切换 · '+mountTitle39(h))
}
function fly39(h,x,y,t){
 let j=h.mount,p=h.path?.[0],theta=p?Math.atan2(p[1]-y,p[0]-x):[1.57,0,-1.57,Math.PI][h.dir],b=sin(t*5+h.i),glow=['#6efffc','#ffd17c','#adffad','#d6acff','#ff986c','#96caff'][h.i%6];
 let {age,bank}=pathArt42(h,x,y,theta,t);let v=(j===-3?1:j===-1?.68:.48)*(.18+.82*age);
 if(j>=0)b=.65*sin(t*8)+.45*Math.abs(cos(t*4));
 c.save();c.translate(x,y-6+2*b-(j===-3?12:0));c.rotate(theta);
 for(let n=0;n<(G.lowPower22?2:4);n++){
  let pts=[];for(let k=0;k<13;k++){let d=k*6*v;pts.push([-d,(n-1.5)*(2+d*.04)+sin(t*8+n*2-d*.13)*(1+d*.08)])}
  ray39(pts,glow+(n===1?'cf':'72'),n===1?2:1)
 }
 for(let k=0;k<8;k++){let d=(t*72+k*13)%76;glint39(-d*v,8*sin(d*.11+k),1.9*(1-d/76),k%2?glow:cream)}
 if(j===-3){
  mist39(0,0,12+age*11,glow);c.scale(.55+.45*age,1.25-.25*age);ray39([[-53,0],[0,-6],[13,0],[0,6]],glow,1,true);ray39([[-36,0],[4,-3],[12,0],[4,3]],cream,1,true);
  for(let n=0;n<3;n++){let a=t*6+n*2.094;glint39(12*cos(a),10*sin(a),3,cream)}
  c.save();c.scale(.36,1);stroke(0,0,15+b*3,0,7,glow,2);c.restore();c.restore();return
 }
 if(j===-1){
  mist39(0,0,15,glow+'aa');blade39(0,0,.06*b+bank,44,glow);
  for(let n of [-1,1])blade39(-11+5*b,n*(8+b*2),-.1*n,16,glow)
 }else{
  c.rotate(-theta);c.scale(h.dir===3?-1:1,1);
  for(let d of [-1,1]){
   c.save();c.scale(d,1);c.rotate(.42*sin(t*8));
   for(let n=0;n<5;n++){
    let q=34-4*n,z=-16+6*n;
    ray39([[4,0],[13,-8],[q,z],[q-7,z+4],[6,6]],n%2?glow+'bc':'#edfffbc9',1,true);
    ray39([[6,3],[q,z]],glow,1.1)
   }c.restore()
  }
  if(partner40(h)===j&&art40.naturalWidth)drawPet41(j,0,13,1.75,t,phase41(effective41(h,seed40(j))));else beastlet(j,0,-3,1.65,t)
 }
 c.restore()
}
function vista39(p,x,y,w,h,t){
 if(skies39.naturalWidth)c.drawImage(skies39,p*512+2,0,508,Math.min(1024,Math.round(508*h/w)),x,y,w,h);
 else box(x,y,w,h,['#29573e','#1b2049','#705985'][p]);
 let v=c.createLinearGradient(0,y,0,y+h);
 v.addColorStop(0,['#254d4226','#180f4a18','#79487412'][p]);v.addColorStop(1,['#10372cc4','#12163cce','#3e2351af'][p]);box(x,y,w,h,v)
}
function weather39(p,t,top,bottom,width=720,x0=-180){
 c.save();
 let tone=['#ffd0e1','#6cffe1','#fff2ac'][p],height=bottom-top;
 for(let i=0;i<(G.lowPower22?24:67);i++){
  let q=((i*.618+t*(p===0?.048:-.038))%1+1)%1;
  let x=x0+width*((i*.382+t*.019+.025*sin(t+i*2))%1),y=top+height*q;
  c.globalAlpha=.34+.48*sin(i*4+t*2)**2;
  if(!p){c.save();c.translate(x,y);c.rotate(i+t*2);box(-2,-1,5,2,tone);box(-1,-2,2,2,'#fff4e7');c.restore()}
  else if(p===1){orb(x,y,1.8,tone);if(i%3===0)stroke(x,y,3+3*q,0,7,'#95ddffaa')}
  else glint39(x,y,1.7+2.4*sin(i+t)**2,tone)
 }
 c.restore()
}
function realmGround39(p,t){
 if(!skies39.naturalWidth||edit)return;
 c.save();c.imageSmoothingEnabled=true;
 vista39(p,-180,mapTop,720,340-mapTop,t);
 let tone=['#ffd691','#88ffec','#fff2a7'][p];
 // Three levels of windblown mist, drifting behind the summit buildings.
 for(let i=0;i<7;i++){
  let x=-295+(i*153+t*(6+i%3))%960;
  c.save();c.translate(x,mapTop+60+i*68);c.scale(1,.18);mist39(0,0,115,p===1?'#9584ff88':'#fff6e682');c.restore()
 }
 for(let i of [-1,1]){
  let cx=180+i*285;
  if(p===1){
   for(let j=0;j<6;j++){
    let u=j*2.5+t*.45,y=20+j*40+17*sin(u),x=cx+24*cos(u);
    mist39(x,y,34,'#4afafb80');ray39([[x,y-22],[x+8,y],[x,y+17],[x-8,y]],'#99fcf9',1,true);ray39([[x,y-22],[x-8,y],[x,y+17]],'#4286cf',1,true)
   }
  }else if(p===2){
   for(let j=0;j<3;j++){let x=cx+i*22*cos(j*4),y=20+j*90+sin(t+j)*5;
    halo39(x,y,33,t,tone);ray39([[x-30,y],[x+30,y],[x,y+50]],'#706086',1,true);
    for(let n=0;n<3;n++){box(x-10,y-14-14*n,20,14,'#bf7949');box(x-5,y-10-14*n,10,10,tone);ray39([[x-23,y-14*n-12],[x,y-14*n-24],[x+23,y-14*n-12]],'#453c6e',1,true)}
   }
  }else for(let j=0;j<5;j++){
   let x=cx+cos(j*5)*31,y=10+j*58+5*sin(t+j);mist39(x,y,28,'#ffaa5599');tile(x-5,y-8,11,15,'#f46137');box(x-3,y-6,6,11,gold);box(x,y+7,1,8,gold)
  }
 }
 c.restore()
}
function realmWild39(p,t){
 if(edit)return;
 c.save();let top=340,h=mapEnd-top;
 if(p===2&&skies39.naturalWidth){
  c.drawImage(skies39,1026,516,508,506,-180,top,720,h);
  box(-180,top,720,h,'#523d7990')
 }else box(-180,top,720,h,p?'#09184a52':'#132d2442');
 let x=180,y=612,col=['#ffde95','#77ffed','#fff5b4'][p];
 c.save();c.translate(x,y);c.scale(1,.57);c.globalAlpha=.27;
 for(let k=0;k<3;k++)stroke(0,0,116+k*14,0,7,col,1.4);
 for(let n=0;n<12;n++){c.rotate(Math.PI/6);glint39(135,0,6,col);stroke(0,0,101,t*.2,t*.2+.24,col,2)}
 c.restore();
 if(p>0){
  for(let j of [-1,1]){
   c.save();c.translate(180+j*47,342);box(-5,-48,10,54,'#393257');box(-2,-52,4,56,col);glint39(0,-57,12,col);c.restore()
  }
  mist39(180,328,57,p===1?'#89f9ffba':'#ffd992c7');
  for(let k=0;k<3;k++)stroke(180,333,33+k*4,t+k*2,t+k*2+4,col,1.7)
 }
 c.restore()
}
let reel39=null;
function gallery39(tab=0,j=0){
 const groups=['妖王','至宝','遁法','三界'],titles=[names39,catalog.slice(200,210).map(a=>a.name),['踏剑乘风','御兽凌空','元婴化光'],planes];
 let arr=titles[tab];j=(j+arr.length)%arr.length;
 let text=[()=>spells39[j]+' · '+(j===9?'空间节点守关':planes[Math.floor(j/3)]+'野外妖王'),()=>catalog[200+j].gift.title+' · '+catalog[200+j].gift.desc,()=>['筑基解锁 · 剑随身转，双剑环绕','筑基解锁 · 与灵兽结契后在弟子页切换','元婴解锁 · 凝聚灵光，疾掠留痕'][j],()=>['人界 · 飞花、溪山与长明灯','灵界 · 悬晶、幽瀑与星门','仙界 · 云海、天阙与日轮'][j]][tab]();
 reel39={j,tab,start:clock};
 panel('三界天鉴', '<div class="legend39">'+group(groups.map((s,k)=>btn(s,'gallery39('+k+',0)',tab===k)).join(''))+
 '<div class="stage39"><canvas id="reel39" width="720" height="450"></canvas><span>演示 · 不计消耗</span></div>'+
 '<div class="run39">'+btn('‹','gallery39('+tab+','+(j-1)+')')+'<b>'+arr[j]+'　'+(j+1)+' / '+arr.length+'</b>'+btn('›','gallery39('+tab+','+(j+1)+')')+'</div>'+para(text)+(tab===1&&G.y42?.firstRelic?.[j]?para('初次催动 · '+G.y42.firstRelic[j].y+'年 '+G.y42.firstRelic[j].n+' → '+G.y42.firstRelic[j].t):'')+(tab===0?para(bossTraits41[j]+(j<9?' · 半血后大招蓄力间隔缩短。':' · 越境无法出手。')):'')+
 '<div class="grid39 '+(tab>=2?'short39':'')+'">'+arr.map((s,k)=>btn((tab<2?'<span class="piece39 '+(tab?'relic39':'king39')+'" style="background-position:'+k%5*25+'% '+(tab?(k<5?0:100):(k<5?0:100/29))+'%"></span>':'')+'<small>'+s+'</small>','gallery39('+tab+','+k+')',k===j)).join('')+'</div></div>');
 paintGallery39()
}
function paintGallery39(){
 let canvas=$('reel39');if(!reel39||!canvas)return;
 let before=c;c=canvas.getContext('2d');
 try{
  let {tab,j,start}=reel39,t=clock-start,world=tab===0?(j===9?1:Math.floor(j/3)):tab===1?Math.min(2,Math.floor(j/4)):j;
  c.setTransform(2,0,0,2,0,0);box(0,0,360,225,'#172232');c.imageSmoothingEnabled=true;
  vista39(world,0,0,360,tab===3?520:255,t);
  box(0,0,360,225,tab===3?'#141d3015':'#111d368f');
  weather39(world,t,0,225,360,0);
  if(tab===0){
   let u=t%3.5,p=(u-1.09)/.82;
   halo39(179,173,86,t,tint39[j]);
   king39(j,182,174,2.24,t,p,u>2.75&&u<3.08?3.08-u:0);
   if(u<1.09)for(let k=0;k<5;k++)glint39(182+cos(k*1.257+t)*82,106+sin(k*1.257+t)*63,5*u,tint39[j]);
   if(p>=0&&p<=1)burst39(j,182,108,117,172,p,1.59);
   if(u>2.75&&u<3.08)blade39(100+(u-2.75)*300,134,-.55,45,cream)
  }else if(tab===1){
   let p=t%3.4,u=(p-.64)/1.39;
   halo39(180,185,90,t,tint39[j+10]);mist39(180,106,98,tint39[j+10]+'8c');
   c.save();c.translate(180,105+sin(t*3)*6);c.rotate(.14*sin(t*2));stamp39(j,0,0,164);c.restore();
   if(u>=0&&u<1)burst39(j+10,180,114,180,128,u,2)
  }else if(tab===2){
   let x=90+190*(.5-.5*cos(t*1.53)),y=131+23*sin(t*3.06),d=sin(t*1.53)>=0?1:3;
   let h={i:0,dir:d,mount:[-1,7,-3][j],path:[[d===1?390:-30,y+16*cos(3*t)]]};
   c.save();c.translate(x,y);c.scale(2.45,2.45);h.path[0][0]-=x;h.path[0][1]-=y;
   fly39(h,0,0,t);if(j<2)doll(0,0,(j===1?-18:-8)+2*sin(t*5),d,0,t%1,1.08);c.restore()
  }else{
   c.save();c.scale(.5,.5);c.translate(180,-mapTop);realmGround39(world,t);c.restore();
   for(let n=0;n<3;n++)king39(j*3+n,72+108*n,181+10*cos(n*3),1.17,t)
  }
 }finally{c=before}
}
// Collection identifiers 0–29 beasts, 30–59 insects. Stars stay in the old save tables.
const art40=img39('./asset-16.webp'),list40=[...familiars,...insects17],grades40=['灵品','奇才','天骄','绝世天骄'],dyes40=['#a3e6cb','#8fceff','#edabff','#ffdc75'];
const gifts40=['沐灵 · 修行 +30%','灵动 · 协攻冷却 −20%','雷脉 · 协攻伤害 +25%','涅槃 · 渡劫率 +10%','归元 · 协攻回法 3%','同心 · 协攻回血 2%'];
const skills40=['春雨','灼心','霜缚','护山','碎甲','唤雷','回潮','蚀骨','破空','甘露','凝时','震岳'];
const info40=['主人回血 5%','追加 60% 伤害','定身 0.55 秒','全队护盾 0.8 秒','破甲 1.2 秒','阵势 +9','主人回法 7%','破甲 1.6 秒','追加 45% 伤害','全队回血 2%','定身 0.45 秒','阵势 +12'];
const home40=j=>Math.floor(j%30/10),stars40=j=>j<30?G.pets[j]?.lv||0:G.bugs17[j-30]||0,kind40=j=>j<30?j%6:6+j%6,spell40=j=>list40[j].slice(0,2)+'·'+skills40[kind40(j)];
function seed40(j){
 if(!stars40(j))return null;
 let p=j<30?G.pets[j]:(G.insects40[j]??={trust:1});
 if(p.grade40==null){
 let roll40=roll(100);p.grade40=roll40<3?3:roll40<15?2:roll40<47?1:0;
 p.root17??=Math.min(4,Math.floor(j%30/6));p.gift40=roll(6);p.owner17??=-1;p.xp17??=0;p.r17??=[0,15,27][home40(j)];
 if(G.ready40)entry42(j);if(G.ready40)record41('收录',grades40[p.grade40]+' · '+list40[j]+'，'+gifts40[p.gift40]);if(p.grade40>=2&&G.ready40){let msg='灵光冲霄 · '+grades40[p.grade40]+' '+list40[j];log(msg);note(msg)}
 }
 p.power17=7+stars40(j)*1.5+p.trust+p.grade40*2;return p
}
function init40(){
 G.insects40??={};G.seals40??=[0,0,0];G.eggs40??=1;
 const seen=new Set;
 for(let j=0;j<60;j++)if(stars40(j)){
 if(!G.ready40&&j>=30)G.insects40[j]??={trust:1,r17:bugRank22(j-30)};
 let p=seed40(j),i=p.owner17;
 // The starter and creatures imported from old saves already have a grade.
 if(!G.y42?.collection?.seen?.[j])entry42(j);
 if(!G.people[i]||G.people[i].fallen||seen.has(i)||!p.trust)p.owner17=-1;
 else seen.add(i)
 }
 if(!G.ready40&&G.pets[0]?.trust&&G.pets[0].owner17<0&&!seen.has(0)&&!G.people[0].fallen&&Object.keys(G.pets).length===1&&!G.wins)G.pets[0].owner17=0;
 sync40();
 G.ready40=true;G.bonds.fill(-1);G.bugTeams22=G.bonds.slice();G.active17=-1;
 for(let h of G.people)if(h.mount!=null&&h.mount>=0&&G.pets[h.mount]?.owner17!==h.i)h.mount=-1
}
function partner40(h){
 if(!h||h.i==null||h.fallen||!G.insects40)return -1;
 return h.spirit40??-1
}
function sync40(){
 for(let h of G.people)h.spirit40=-1;
 for(let j=0;j<60;j++){let p=j<30?G.pets[j]:G.insects40[j],h=G.people[p?.owner17];if(p&&h&&!h.fallen&&p.trust)h.spirit40=j;else if(p)p.owner17=-1}
}
function busy40(h){return h&&!h.fallen&&(h.line!=null||h.rolling||h.deep19||remotePatrolBusy23(h)||riftActive14||spar15)}
function pact40(j,i){
 let p=seed40(j),h=G.people[i],old=G.people[p?.owner17];
 if(!p?.trust||busy40(old)||busy40(h))return note('请先驯服，并等契主结束出战或闭关');
 if(i!==-1&&(!h||h.fallen||partner40(h)>=0||old&&!old.fallen))return note('一人一契，请先解契');
 if(old?.mount===j)old.mount=-1;
 if(old)archivePet41(j,p,old);p.hold41=i<0;p.owner17=i;if(h){bonds42(h,p);p.service41=0}sync40();if(h)record41('结契',names(i)+' 与 '+list40[j]+' 结契',h);save(true);detail40(j);note(i<0?'已解契 · 修为保留':names(i)+' 与 '+list40[j]+' 缔结灵契')
}
function cultivate40(j,n){
 let p=seed40(j),h=G.people[p?.owner17];if(!h||h.fallen||!p.trust||p.r17>=35)return;
 let cap=cap41(h);
 p.xp17=Math.min(need17(p),p.xp17+(n*(has41(h,6)?1.2:1)*(1+.18*p.grade40+.05*stars40(j)+.03*p.root17+(p.gift40===0?.3:0))));
 if(p.r17>=cap||p.xp17<need17(p))return;
 if(p.r17%3===2&&roll(100)>=odds40(p)){p.xp17=Math.floor(.7*need17(p));return log(list40[j]+' 渡劫受阻，保留七成修为')}
 p.r17++;p.xp17=0;let evolved=evolve41(j,p,h);let s=list40[j]+' 随 '+names(h.i)+' 突破至'+level11(p.r17);log(s);if(p.r17%3===0&&!evolved)note(s)
}
const odds40=p=>Math.min(96,50+p.trust*7+3*p.grade40+(p.gift40===3?10:0));
function years40(){
 sync40();if(G.entrust41)applyPacts41();let tutor=forebears41();
 for(let h of G.people){let j=partner40(h);if(j>=0){let p=seed40(j);p.years41=(p.years41||0)+1;cultivate40(j,(tutor&&p.r17<6?3:0)+(slot41===2?3:0)+seasonBonus41(h)+3+G.peaks17[2]+Math.floor(step11(h)**2/30))}}
}
function win40(){harvest41(F);
 for(let i of F.team){let h=G.people[i],j=partner40(h);if(j>=0&&h.hp>0&&strikeOK(h)){linkedWin41(h,j);cultivate40(j,(F.type===2?30:12)+2*G.peaks17[2])}}
 if(F.kind<=1)G.seals40[plane()]+=F.type===2?4:F.kind===1?2:1
}
function give40(j){
 if(stars40(j)>=5)return;
 if(j<30){let p=G.pets[j]??={lv:0};p.lv++;p.trust=Math.max(1,p.trust||0);caught12(j)}
 else G.bugs17[j-30]=stars40(j)+1;
 let p=seed40(j);log('获得 '+grades40[p.grade40]+' · '+list40[j]+' ★'+stars40(j));save(true);detail40(j)
}
const price40=j=>((j<30?petBoss(j):j%10>=7)?36:16);
function buy40(j){
 let w=home40(j);if(!list40[j]||w>G.open||stars40(j)>=5||G.seals40[w]<price40(j))return note('本界灵印不足或已满星');
 G.seals40[w]-=price40(j);give40(j)
}
function hatch40(w){
 if(![0,1,2].includes(w)||w>G.open)return;
 let pool=list40.map((_,i)=>i).filter(j=>home40(j)===w&&stars40(j)<5);
 if(!pool.length)return note('本界已全部满星');
 let fresh=pool.filter(j=>!stars40(j));if(fresh.length)pool=fresh;
 let d=stock41(w);if(!d)return;if(G.eggs40>0)G.eggs40--;else if(G.tokens41>0)G.tokens41--;else if(d.core>=12&&d.herb>=8){d.core-=12;d.herb-=8}else return note('需要 12 妖核、8 灵草');
 give40(pool[roll(pool.length)])
}
function feed40(j){
 let p=seed40(j);let d=stock41(home40(j));if(!p||p.trust>=5)return;if(!d||d.herb<3)return note(planes[home40(j)]+'灵草不足');d.herb-=3;
 p.trust++;save(true);detail40(j)
}
function can40(h,r){
 let j=partner40(h);if(j<0)return false;
 let p=seed40(j);return !!p?.trust&&p.owner17===h.i&&effective41(h,p)>=r
}
const cd40=p=>(4.5-.2*p.trust)*(p.gift40===1?.8:1);
function companion40(j,x,y,k,t){drawPet41(j,x,y,k,t)}
function follow17(h){fieldPet41(h)}
let view40=[0,0,-1],show40=-1;
function icon40(j){let e=petGrade41(j);if(e)return '<i class="pic40" style="background-image:var(--forms41);background-position:'+j%10*100/9+'% '+((e-1)*6+Math.floor(j/10))*100/47+'%"></i>';return '<i class="pic40" style="background-position:'+j%10*100/9+'% '+Math.floor(j/10)*100/47+'%"></i>'}
if(document.documentElement?.style)document.documentElement.style.setProperty('--art40','url('+art40.src+')');
function menu40(w=plane(),mode=0,who=-1){
 show40=-1;view40=[w,mode,who];
 let rows=list40.map((_,j)=>j).filter(j=>filters42(j,w,mode));
 let score=j=>{let p=seed40(j);return p?10000+p.r17*100+p.grade40*10+stars40(j):0};
 rows.sort((a,b)=>score(b)-score(a)||a-b);
 let s='<div class="wrap40">'+group(['万灵','已获','灵兽','异虫','未契','可骑','协战','缺踪'].map((n,i)=>btn(n,'menu40('+[w,i,who]+')',mode===i)).join(''))+
 (mode===1?'':group(planes.map((n,i)=>btn(n,'menu40('+[i,mode,who]+')',i===w)).join('')))+
 '<div class="tip40"><b>'+(who>=0?names(who)+' · 选择灵契':'收集 '+list40.filter((_,j)=>stars40(j)).length+'/60')+'</b><span>'+planes[w]+'灵印 '+G.seals40[w]+'</span></div>'+
 group((w<=(G.open||0)?btn(G.eggs40?'初遇 · 免费孵化':G.tokens41?'孵化符 ×'+G.tokens41:planes[w]+'孵化 · 12 核 8 草','hatch40('+w+')',true):'')+btn('自动捕兽 '+(G.opts.catch?'开':'关'),'G.opts.catch=!G.opts.catch;save(true);menu40(...view40)'))+
 group(btn('寒霜狐 · 五阶预览','evolution41(2,4)')+btn('配契托管'+(G.entrust41?' · 开':' · 关'),'keepers41()',true)+btn('合击战报','replay41()')+btn('万灵成长'+(spiritPending45().length?' · 待领取':''),'spiritMilestoneMenu45()',true))+fold42('按技能筛选 · '+(skills40[mode-8]||'全部'),group(skills40.map((n,i)=>btn(n,'menu40('+[w,i+8,who]+')',mode===i+8)).join('')))+fold42('孵化概率与升星',para('灵品 53% · 奇才 32% · 天骄 12% · 绝世 3%。本界优先等概率补未得品种，重复 +1 星，五星封顶。满星不再孵出，野外重复折为灵印。'))+creature42(w)+petCount42(w)+recommend41(G.people[who])+
 '<div class="roster40">'+rows.map((j,n)=>{
 let p=seed40(j);return '<button class="'+(p?'own40':'')+'" onclick="detail40('+j+')"><em>'+(n+1)+'</em>'+icon40(j)+'<b>'+list40[j]+'</b><small style="color:'+(p?dyes40[p.grade40]:'#9bb3b0')+'">'+(p?grades40[p.grade40]+' ★'+stars40(j):j<30?'灵兽':'异虫')+'</small><small>'+(p?level11(p.r17):'未收录')+'</small><small>'+(p?p.owner17>=0?'契 · '+names(p.owner17):'可结契':petStock41(j)&&j<30?'足迹 ×'+petStock41(j):'')+'</small></button>'
 }).join('')+'</div></div>';
 panel('万灵榜 · 一人一契',s)
}
function detail40(j){
 formView41=-1;play40=clock;let p=seed40(j),w=home40(j),k=kind40(j),h=G.people[p?.owner17],cost=price40(j),who=view40[2];show40=j;
 let s=group(btn('‹ 万灵榜','menu40(...view40)')+(who>=0?btn('返回弟子','profile('+who+')'):'')+btn('试演合击','preview40()'))+
 '<canvas id="duo40" width=720 height=296 style="width:100%;border-radius:12px;display:block"></canvas>'+
 '<div class="tip40"><b>'+list40[j]+' · '+(j<30?'灵兽':'异虫')+'</b><span style="color:'+(p?dyes40[p.grade40]:'#eee')+'">'+(p?grades40[p.grade40]+' ★'+stars40(j):planes[w]+' · 未收录')+'</span></div>'+
 masterList41(j,who)+capture42(j,p,h)+petSummary41(j,p,h)+roles41(j)+card('<b>'+spell40(j)+'</b>　'+info40[k]+para('野外先由契主命中，目标存活才协攻。秘境每逢奇数轮按技能辅助。'+(p?'冷却 '+cd40(p).toFixed(1)+' 秒 · 野外协战 '+(p.count40||0)+' 次':'首次获得时随机生成天资与天赋。')));
 if(p){
 let cap=h?cap41(h):0;
 s+=card('<div class="tip40"><b>'+level11(p.r17)+'</b><span>'+(p.r17===35?'圆满':Math.floor(p.xp17)+' / '+need17(p))+'</span></div>'+track(p.r17===35?1:p.xp17,p.r17===35?1:need17(p))+para(gifts40[p.gift40]+'　天资修行 +'+p.grade40*18+'% · 灵根 +'+(3*p.root17)+'%')+para(h?'契主 '+names(h.i)+' · 实战 '+level11(effective41(h,p))+' · 同修上限 '+level11(cap)+' · 大境渡劫 '+odds40(p)+'%':'结契后逐年修炼、历练得道，可随主人修至道祖。')+
 group((p.trust<5?btn((p.trust?'默契 '+p.trust+'/5':'驯服')+' · '+planes[w]+' 3 草','feed40('+j+')'):'默契已满')+(h?btn('查看契主','profile('+h.i+')')+btn('解契','confirm40('+j+')'):btn(p.hold41?'允许托管':'为此宠留位','holdPet41('+j+')')) ) )
 }
 s+=card('<b>'+planes[w]+' · 获取</b>'+para((j<30?petPlace(j)+'掉落足迹 ×1，消耗 '+(petBoss(j)?2:1)+' 诱灵丸。现有足迹 '+(petStock41(j)||0)+'，药丸 '+G.pills[3]+'。':(j%10>=7?'秘境、妖王':'巡野、秘境、妖王')+'、空间节点可捕获。')+'孵化优先未收录，重复升星。巡野、秘境、妖王胜利分别得 1、2、4 灵印。')+
 (stars40(j)===5?'已满五星':w>(G.open||0)?'抵达此界后解锁':group(btn('兑换 · '+G.seals40[w]+'/'+cost+' 印','buy40('+j+')')+(j<30&&petStock41(j)?btn('足迹捕捉','catchPet('+j+')',true)+btn('手动追踪','huntPet('+j+')'):''))));
 panel('万灵榜 · '+list40[j],s);paint40()
}
function confirm40(j){panel('解除灵契',card('解除后保留星级、境界和天赋，停止协战与同修，骑乘也将取消。'+group(btn('保留','detail40('+j+')',true)+btn('确认解契','pact40('+j+',-1)'))))}
let play40=0;
function preview40(){play40=clock;paint40()}
function paint40(){
 let canvas=$('duo40'),j=show40;if(!canvas||j<0)return;
 let old=c;c=canvas.getContext('2d');
 try{
 let p=j<30?G.pets[j]:G.insects40[j],h=G.people[p?.owner17]||G.people[view40[2]]||G.people.find(h=>!h.fallen)||G.people[0],t=clock-play40,u=t%3.8,v=Math.max(0,Math.min(1,(u-.54)/.85)),on=u<1.6;
 c.setTransform(2,0,0,2,0,0);box(0,0,360,148,'#102435');vista39(home40(j),0,-24,360,248,t);box(0,0,360,148,'#10162e8c');
 halo39(142,114,103,t,'#7ce4da');drawPet41(j,177,109,3.35,t,formView41<0?petGrade41(j):formView41,sin(P*v));
 c.imageSmoothingEnabled=false;if(heroes40.naturalWidth)portrait40(h,75+sin(P*v)*10,123-10*sin(P*v),110,t);else doll(h.i,78,119,on?1:0,on?3:0,on?u/1.6:t%1,2.8);
 king39(home40(j)*3+1,305,115,1.32,t,-1,v>.57&&v<1?.18:0);
 if(v>0&&v<1)petRay41(kind40(j),192,66,[0,3,5,6,9,11].includes(kind40(j))?75:305,85,v);
 label('合击演示 · 不计消耗',180,138,10,'#ffe6aa')
 }finally{c=old}
}
function hero40(i,side,back,fx,trim,coat,step,swing,cast,hit,front){
 let h=G.people[i],schoolId=h?school(h):i%8,r=h?.lv||0,t=clock*3+i,a=sin(t)*.85;
 c.save();c.scale(.5,.5);
 if(!front){
 for(let s of [-1,1]){
 let drift=side?-1:s;
 for(let j=0;j<15;j++){
 let x=s*7+drift*(j*.67+sin(j*.36+t)*2+Math.abs(step)*j*.4),y=-24+j*1.3+a+sin(j*.28+t)*2;
 box(x-2,y,4,3,ink);box(x-1,y,3,2,j%6===0?gold:trim);box(x,y,1,1,coat)
 }}
 if(r>=1||cast)for(let n=0;n<Math.min(8,2+r);n++){let a=t+n*2.4;box(cos(a)*21,-16+sin(a)*8-((clock*12+n*7)%21),2,2,fx)}
 if(swing>.05){stroke(3,-20,31,-2.1,-2.1+3*swing,fx,3);stroke(3,-20,28,-1.9,-1.9+3*swing,cream,1)}
 }else{
 let z=(h?.bio?.hat??schoolId)%4;
 for(let s of [-1,1]){
 if(side&&s===1)continue;
 for(let j=0;j<7+z;j++){let x=s*(7+j*.76),y=-46-j*(.45+z*.26);box(x,y,3,3,ink);box(x,y,2,2,j%4?gold:fx)}
 for(let j=0;j<8;j++)box(s*15+sin(j*.36+t),-40+j,1,2,j%3===0?fx:gold);
 box(s*15+a,-32,2,4,fx)
 }
 if(!back){for(let j=0;j<5;j++)box((side?6:0)-j,-48+j,2,2,trim);box(side?6:-1,-45,3,3,fx)}
 if(r>=3||h?.bio?.grade===4){let y=-64+a;stroke(0,y,5,t,t+5,gold,1.6);box(-1,y-1,3,3,fx)}
 if(cast)for(let q=0;q<5;q++)glint39(24*cos(t+q*1.256),-24+20*sin(t+q*1.256),3,fx)
 }
 c.restore()
}
function profileSpirit40(i){
 let h=G.people[i],j=partner40(h);view40=[h.world||0,1,i];if(j>=0)detail40(j);else menu40(...view40)
}
function release40(h){
 let j=partner40(h);if(j<0)return;
 let p=seed40(j);if(p?.owner17===h.i){archivePet41(j,p,h);p.owner17=-1}
 h.spirit40=-1;if(h.mount===j)h.mount=-1
}
const heroes40=img39('./asset-17.webp');
function portrait40(h,x,y,w,t){
 let i=h.i<6?h.i:6+((h.model??h.i)%12),f=Math.floor(t*8)%8;
 c.save();c.imageSmoothingEnabled=true;
 c.drawImage(heroes40,i%6*140,(f*3+Math.floor(i/6))*140,140,140,x-w/2,y-w+2*sin(t*3),w,w);markFace42(h,x,y+2*sin(t*3),w);c.restore()
}
// 问道长生 · one source for trial risk, local stock and bonded ranks
const pct41=x=>Number(x.toFixed(4))+'%';
function trial41(h){
 const sky=Math.max(0,Math.min(100,h.rolling?.p??odds(h))),soul=chance(h),win=sky*soul/100,die=deathRate(h);
 return {sky,soul,win,die,risk:(100-win)*die/100}
}
function forecast41(h){
 if(h.lv>=11)return '道祖 · 不再渡大境天劫';
 if(sealed(h))return block14(h);
 let a=trial41(h);
 return '晋升 '+pct41(a.win)+' · 本次陨落 '+pct41(a.risk)
}
function riskCard41(h){
 let i=h.i;
 if(h.lv>=11||sealed(h))return card(para(forecast41(h)));
 let a=trial41(h);return W49.path(h)+card('<div class="w41stats"><div>本次晋升<b>'+pct41(a.win)+'</b></div><div>受伤存活<b>'+pct41(100-a.win-a.risk)+'</b></div><div>本次陨落<b>'+pct41(a.risk)+'</b></div></div>'+
 para('引雷 '+pct41(a.sky)+(h.lv===2?' × 结婴 '+pct41(a.soul):'')+' · 失败后陨落 '+pct41(a.die)+' · 幸存养伤 '+years12(h)+' 年'+(G.people.filter(v=>!v.fallen).length===1?' · 末位在世弟子免陨落':''))+
 '<b>个人渡劫偏好</b>'+Y42.rolls(h)+group(['跟随宗门','稳健','冲关','手动'].map((s,k)=>btn(s,'stormMode41('+i+','+k+')',effectiveStormMode45(h)===k)).join(''))+
 para((h.storm41==null&&G.cautious45?autoCautiousText45(h)+'；可单独选择跟随、手动或冲关。':'稳健需胜率 ≥70%、总陨落率 ≤2% 且余寿足够疗伤。')+'冲关接受低胜率。宗门总开关和高阶确认优先。'+(autoTrial41(h)?'符合自动条件。':'目前不会自动引雷。')))
}
function stormMode41(i,k){let h=G.people[i];if(!h||h.rolling)return note('已开始渡劫');h.storm41=k;save(true);destiny(i)}
function autoTrial41(h){
 let mode=effectiveStormMode45(h);
 if(!G.opts.storm||G.safeStorm&&h.lv>=2||mode===3||sealed(h))return false;
 if(G.y42?.areas?.[h.world||0]?.lock?.pill>=G.pills[2]&&G.y42?.areas?.[h.world||0]?.lock?.pill)return false;
 if(h.road42?.min||h.road42?.keep)if(Y42.demand(h))return false;
 if(h.storm41==null&&G.cautious45&&mode===1)return autoCautious45(h);
 if(mode!==1)return true;
 let a=trial41(h);return a.win>=70&&a.risk<=2&&remaining(h)>years12(h)
}
function valid41(v){
 const num=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max,dict=o=>o&&typeof o==='object'&&!Array.isArray(o);
 if(!v||!v.people||!v.pets||typeof v.pets!=='object')return false;
 if(v.seals40!=null&&(!Array.isArray(v.seals40)||v.seals40.length!==3||v.seals40.some(x=>!num(x,0,1e12))))return false;
 if(v.eggs40!=null&&!num(v.eggs40,0,1e7))return false;
 if(v.tokens41!=null&&!num(v.tokens41,0,99)||v.nursery41!=null&&!num(v.nursery41,0,4))return false;
 const owners=new Set;
 for(let [k,n] of Object.entries(v.bugs17||{}))if(!num(+k,0,29)||!num(n,0,5))return false;
 for(let insect of [false,true])for(let [k,a] of Object.entries(insect?v.insects40||{}:v.pets)){
  if(a==null&&!v.ready40)continue;
  let j=Number(k);
  if(String(j)!==k||!num(j,insect?30:0,insect?59:29)||!dict(a))return false;
  if(!num(insect?v.bugs17?.[j-30]:a.lv,1,5))return false;
  for(let [key,lo,hi] of [['r17',0,35],['trust',0,5],['root17',0,4],['gift40',0,5],['grade40',0,3],['owner17',-1,v.people.length-1]])if(a[key]!=null&&!num(a[key],lo,hi))return false;
  if(a.xp17!=null&&(!Number.isFinite(a.xp17)||a.xp17<0||a.xp17>need17(a)+.00001))return false;
  if(a.old41!=null&&(!Array.isArray(a.old41)||a.old41.length>6))return false;
  if(a.service41!=null&&(!num(a.service41,0,2)||a.service41&&(a.r17!==35||a.owner17>=0)))return false;
  if(v.ready40&&a.owner17>=0){if(owners.has(a.owner17)||!a.trust||v.people[a.owner17].fallen)return false;owners.add(a.owner17)}
 }
 if(v.history41!=null&&(!Array.isArray(v.history41)||v.history41.length>120||v.history41.some(x=>!dict(x)||!num(x.w,0,2)||!Number.isFinite(x.y)||typeof x.m!=='string')))return false;
 if(v.ancestors41!=null&&(!Array.isArray(v.ancestors41)||v.ancestors41.length>36||v.ancestors41.some(x=>!dict(x)||!Array.isArray(x.mem)||!Number.isFinite(x.age))))return false;
 if(v.reports41!=null&&(!Array.isArray(v.reports41)||v.reports41.length>16||v.reports41.some(a=>!dict(a)||!dict(a.s)||!num(a.w,0,2)||!Number.isFinite(a.secs)||a.secs<0||!['hero','pet','aids','hp','mp','cost','mind','casts','miss'].every(k=>Number.isFinite(a.s[k])&&a.s[k]>=0))))return false;
 if(v.ready40&&(!dict(v.insects40)||!Array.isArray(v.seals40)||!num(v.eggs40,0,1e7)))return false;
 for(let d of [v,...(Array.isArray(v.pages)?v.pages:[])])if(d){
  if(d.camp41!=null&&!num(d.camp41,0,3))return false;
  let q=d.expedition41;if(q!=null&&(!dict(q)||!num(q.end,0,1e12)||!num(q.wins,0,1e12)||!num(q.kings,0,q.wins)||typeof q.done!=='boolean'))return false
 }
 if(v.ageBook41!=null&&(!dict(v.ageBook41)||Object.entries(v.ageBook41).some(([k,o])=>!num(+k,0,11)||!dict(o)||!Number.isFinite(o.age)||typeof o.name!=='string')))return false;
 return true
}
function stock41(w){return w>=0&&w<=G.open?rankRegion27(w):null}
function catch41(j,hand=false){
 let w=home40(j),d=stock41(w),n=petBoss(j)?2:1;
 if(j>=30||!d?.tracks?.[j]||stars40(j)>=5||G.pills[3]<n){note('足迹或药丸不足，或已满星');return false}
 d.tracks[j]--;consumePill22(3,n);countPill21(3,n);
 let p=G.pets[j]??={lv:0,trust:0};p.lv++;if(hand)p.trust=Math.min(5,1+p.trust);
 caught12(j);seed40(j);log(planes[w]+'捕获 '+familiars[j]);save(true);detail40(j);note(hand?'追踪成功 · 默契 +1':p.trust?'升星成功':'已捕获 · 喂养后结契');return true
}
const cap41=h=>Math.min(step11(h)+1,[G.link14?14:12,26,35][h.world||0]);
function effective41(h,p){return Math.min(p?.r17||0,cap41(h))}
function petStock41(j){return stock41(home40(j))?.tracks?.[j]||0}
function sameWorld41(h,v){return !!v&&!remotePatrolBusy23(v)&&!realmWorkBusy34(v)&&(v.world||0)===(h.world||0)}
function validPet41(v){return !!v&&!v.fallen&&v.hp>0}
// Five forms, from hatchling to ancestor. Display the saved rank, fight at the current bond cap.
const forms41=img39('./asset-18.webp'),ranks41=[0,6,15,27,33],titles41=['幼生','灵化','觉醒','仙相','道祖'];
const lines41=['扶风','燃霞','霜华','悬星','照夜','沧溟','天青','晓金','幻月','飞雪','长庚','无相'];
const phase41=r=>r>=33?4:r>=27?3:r>=15?2:r>=6?1:0;
const formName41=(j,a)=>j===2?['寒霜狐','三尾冰狐','六尾玄狐','九尾天狐','太阴狐祖'][a]:a===0?list40[j]:[null,'灵纹','返祖','仙羽','道祖'][a]+'·'+list40[j];
const shifts41=['回春','灼魂','冰缚','金盾','破阵','引雷','潮生','蚀骨','裂空','甘霖','凝时','战鼓'];
function nameStage41(j,s){return s?formName41(j,s):list40[j]}
function petGrade41(j){let p=j<30?G.pets[j]:G.insects40?.[j];return phase41(p?.r17||0)}
function drawPet41(j,x,y,k,t,e=petGrade41(j),hit=0){
 if(j<0||j>=60||!art40.naturalWidth)return;
 const use=e&&forms41.naturalWidth,im=use?forms41:art40,cell=use?72:80,f=use?((e-1)+4*(sin(t*4+j)>0?1:0)):Math.floor(t*9+j)%8;
 let w=k*(use?33+e:28),pulse=sin(t*4+j);
 c.save();c.translate(x,y-k*w*.002+pulse*k);
 if(e>=2){c.save();c.globalAlpha=.54;c.scale(1,.32);stroke(0,-w*.56,w*.37,t,t+5,dyes40[e-1],k*.7);c.restore()}
 if(hit>0){c.translate(Math.min(23,k*5)*hit,-hit*5);c.rotate(hit*.17)}
 if(j>=30){let n=list40[j];if(/[蝶蛾蜂]/.test(n))c.translate(w*.085*cos(t*4+j),w*.068*sin(t*5+j));else if(/蜈/.test(n))c.rotate(.17*sin(t*6));else if(/蛛/.test(n))c.translate(w*.06*Math.round(sin(t*3)),0);insect42(j,w,t,false)}
 c.imageSmoothingEnabled=true;c.drawImage(im,j%10*cell,(f*6+Math.floor(j/10))*cell,cell,cell,-w/2,-w*.82,w,w);
 if(j>=30)insect42(j,w,t,true);if(e>=3&&!G.lowPower22&&!G.y42?.p0)for(let i=0;i<3;i++)glint39(w*.42*sin(t+i*2),-w*.36+w*.28*cos(t+i*2),k*.97,dyes40[e-1]);
 c.restore()
}
function talent41(j){
 let q=Math.floor(j%30/6);
 return (j===2?'霜锁 · 每场首次命中蓄力延长 1.3 秒。':j===30?'蓄灵 · 低于 35% 法力额外回法 6%。':'')+['开锋 · 敌血七成以上协击增强 20%','危时 · 主人低于四成血回法 4%','破阵 · 对护甲已破的目标增伤 22%','护主 · 主人低于四成血额外回复 3%','猎王 · 对妖王增伤 22%'][q]
}
function evolution41(j,n=-1){
 const p=seed40(j),s=phase41(p?.r17||0);if(n<0)n=s;
 show40=j;formView41=n;play40=clock;
 panel('血脉 · '+list40[j],'<div class="banner41"><small>'+planes[home40(j)]+'　/　'+(j<30?'灵兽':'异虫')+'　/　'+(p?level11(p.r17)+'期':'未收录')+'</small><h3>'+formName41(j,n)+'</h3><canvas id="duo40" width="720" height="296"></canvas></div>'+
 '<div class="ladder41">'+titles41.map((name,i)=>btn(name+'<small>'+level11(ranks41[i])+'</small>','evolution41('+j+','+i+')',i===n)).join('')+'</div>'+
 card('<b>'+(!p||n>s?'预览 · 尚未到达':n===s?'当前形态':'已觉醒的形态')+'</b>'+para('每个有效小阶增加 1% 协击威力，每次进化另加 8%。实战采用契主能承载的境界。')+para(spell40(j)+' · '+info40[kind40(j)])+para(talent41(j))+
 (p?para('相伴 '+(p.years41||0)+' 年 · 同胜 '+(p.wins41||0)+' 场 · 救援 '+(p.saves41||0)+' 次')+para('历任契主　'+((p.old41||[]).map(escape41).join('、')||'暂无')):'') )+
 group(btn('返回灵宠','detail40('+j+')',true)+btn('试演合击','preview40()')));paint40()
}
let formView41=-1;
function petSummary41(j,p,h){
 let w=home40(j),d=stock41(w),s=phase41(p?.r17||0),r=h?effective41(h,p):0;
 let verdict=h?(cap41(h)<p.r17?'跟随新主压阶至 '+level11(r):p.r17>=cap41(h)&&r<35?'等待契主晋升或飞升':p.r17>=35?'道祖圆满':'同修中'):'';
 return '<div class="petInfo41">'+btn((p?formName41(j,s):'查看血脉')+'　·　五阶进化 ›','evolution41('+j+')',true)+
 (p?para(talent41(j)+' · '+(verdict||'尚未结契'))+para('真实合击 '+(p.count40||0)+' 次 · 进化 '+s+'/4')+btn('万灵成长','spiritMilestoneMenu45()')+(h?para('协战成长加成 '+(phase41(r)*8+r)+'% · '+(effective41(h,p)<step11(h)?'低于契主，暂不能对同阶目标协攻':'可协击同阶目标')):''):'')+
 (d?'<small>'+planes[w]+'库存　妖核 '+d.core+'　灵草 '+d.herb+'</small>':'')+'</div>'
}
function matchPet41(h,j){
 let k=kind40(j),p=seed40(j),a=school(h),rank=Math.min(step11(h),p.r17);
 let pref=[[4,7,2],[0,3,9],[6,10,11],[1,8,5],[6,2,0],[11,5,8],[6,3,9],[3,0,1]][a]||[];
 return 100*(p.trust>0)+4*p.grade40+stars40(j)+Math.min(16,rank)+(pref.includes(k)?17:0)-(p.r17<step11(h)?16:0)
}
function recommend41(h){
 if(!h||partner40(h)>=0)return '';
 let candidates=list40.map((_,j)=>j).filter(j=>stars40(j)&&seed40(j).owner17<0);
 candidates.sort((a,b)=>matchPet41(h,b)-matchPet41(h,a));
 return candidates.length?card('<b>推荐契宠 · '+schoolName[school(h)]+'</b>'+group(candidates.slice(0,3).map(j=>btn(list40[j]+' · '+shifts41[kind40(j)],'detail40('+j+')')).join(''))+para('按出战境界、流派、星级和天资综合推荐。')):''
}
function escape41(s){return String(s??'').replace(/[<>&"']/g,v=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[v]))}
function record41(topic,msg,h=null){if(topic==='归墟')notice42(3,msg);if(topic==='结契'||topic==='合击')observe42(topic);
 G.history41??=[];G.history41.unshift({y:G.year,w:h?.world??plane(),t:topic,m:String(msg).slice(0,122),i:h?.i??-1,g:h?.rounds||0});
 if(G.history41.length>120)G.history41.length=120
}
function evolve41(j,p,h){
 if(!ranks41.includes(p.r17))return false;
 let str=names(h.i)+' 的 '+list40[j]+' 进化为 '+formName41(j,phase41(p.r17));
 record41('进化',str,h);chapter(h,str);
 if(patrolContext23===null)wonder(h,formName41(j,phase41(p.r17)),5,9,'血脉觉醒',str);return true
}
function archivePet41(j,p,h){
 if(!p||!h)return;
 bonds42(h,p,true);p.old41=[names(h.i)+'·第'+((h.rounds||0)+1)+'世',...(p.old41||[])].slice(0,6);
 record41('离别',names(h.i)+' 与 '+list40[j]+' 解契，保留 '+level11(p.r17)+' 修为',h)
}
const livePetFx41=new Map();
function pulsePet41(h,j,p,m,k){
 if(patrolContext23!==null)return;
 let back=[0,3,5,6,9,11].includes(k);
 livePetFx41.set(h.i,{j,at:clock,k,back,world:plane(),zone:G.zone,x:m.x,y:m.y});
 effect(h,spell40(j),dyes40[p.grade40])
}
function petRay41(k,x,y,X,Y,u){
 if(u<=0||u>=1)return;
 let tone=['#91ffa7','#ff9353','#92e9ff','#ffd378','#ffcc9c','#aadbff','#73e7ff','#f6b9fb','#78d9ff','#abffc3','#b8b6ff','#ffcf66'][k];
 c.save();c.globalAlpha=sin(P*u);let d=Math.min(1,u*1.75),xx=x+(X-x)*d,yy=y+(Y-y)*d-sin(P*d)*16;
 ray39([[x,y],[xx,yy]],tone,1.4);glint39(xx,yy,5,tone);
 if(d>.85){
 if([0,3,5,6,9,11].includes(k)){halo39(X,Y+7,23,clock,tone);for(let i=0;i<6;i++)glint39(X+16*cos(i*2),Y-16*u+6*sin(i),2,tone)}
 else{for(let i=0;i<5;i++){let a=clock*2+i*P*.4;ray39([[X,Y],[X+cos(a)*22*u,Y+sin(a)*22*u]],tone,2)}stroke(X,Y,17*u,0,7,tone,1)}
 }c.restore()
}
function fieldPet41(h){
 let j=partner40(h);if(j<0||h.rolling||injured(h)||!h.hp||h.mount===j&&h.line==null&&h.path?.length)return;
 let a=livePetFx41.get(h.i),u=a?(clock-a.at)/.82:2,now=u<1&&a.j===j&&a.world===plane()&&a.zone===G.zone;
 let x=h.x+(h.dir===3?18:-18),y=h.y+1,sz=.83;
 drawPet41(j,x,y,sz,clock,phase41(effective41(h,seed40(j))),now?sin(u*P):0);
 if(now)partyBuff41(h,j,a.k);if(now)petRay41(a.k,x,y-12,a.back?h.x:a.x,a.back?h.y-12:a.y-12,u)
}
function assist40(h,m){
 if(!h.hp||!m.hp||!F.team.includes(h.i)||!strikeOK(h)||!can40(h,F.enemyRank))return;
 let j=partner40(h),p=seed40(j);if(G.time<(p.next40||0))return;
 let r=effective41(h,p),k=kind40(j),q=Math.floor(j%30/6),tier=phase41(r),high=m.hp>m.max*.7,low=h.hp<hpmax(h)*.4;
 let bonus=q===0&&high?.2:q===2&&F.break>0?.22:q===4&&m.type===2?.22:0;
 let n=p.power17*(1+bonus+tier*.08+.01*r)*(p.gift40===2?1.25:1)*(k===1?1.6:k===8?1.45:1)*(1+sectBuff13(h,11)/100);
 let old=m.hp,mp=h.mp,hp=h.hp;
 p.next40=G.time+cd40(p);p.count40=(p.count40||0)+1;
 injure(m,n,h);
 if(k===0||p.gift40===5||q===3&&low)h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*((k===0?.05:0)+(p.gift40===5?.02:0)+(q===3&&low?.03:0))));
 if(k===6||p.gift40===4||q===1&&low)h.mp=Math.min(maxi15(h),h.mp+Math.ceil(maxi15(h)*((k===6?.07:0)+(p.gift40===4?.03:0)+(q===1&&low?.04:0))));
 if(k===9)for(let u of alive()){let last=u.hp;u.hp=Math.min(hpmax(u),u.hp+Math.ceil(.02*hpmax(u)));if(u!==h)stat41(F).hp+=u.hp-last}
 if(low&&h.hp>hp)p.saves41=(p.saves41||0)+1;
 if(j===2&&F.warn>0&&!F.frost41){F.frost41=true;F.warn+=1.3;stat41(F).delay42=1.3;effect(m,'霜缚 · 延迟蓄力','#aadfff')}
 if(j===30&&h.mp<maxi15(h)*.35)h.mp=Math.min(maxi15(h),h.mp+maxi15(h)*.06);
 if(k===2||k===10)F.stun=Math.max(F.stun,k===2?.55:.45);
 if(k===3){F.shield=Math.max(F.shield,.8);F.protect42=G.time+.8}
 if(k===4||k===7)F.break=Math.max(F.break,k===4?1.2:1.6);
 if(k===5||k===11)F.charge=Math.min(100,F.charge+(k===5?9:12));
 let s=stat41(F);s.pet+=old-m.hp;s.aids++;s.hp+=h.hp-hp;s.mp+=Math.max(0,h.mp-mp);
 if(low&&h.hp>hp)p.saves42=(p.saves42||0)+1;if(p.count40===1)record41('合击',names(h.i)+' 与 '+list40[j]+' 首次使出 '+spell40(j),h);
 pulsePet41(h,j,p,m,k)
}
function stat41(f){return f.recap41??={hero:0,pet:0,aids:0,hp:0,mp:0,cost:0,mind:0,started:G.time,casts:0,miss:0,stun:0}}
function after41(f,win){
 if(!f.team.length)return;
 let t=stat41(f),group=f.team.map(i=>G.people[i]).filter(Boolean);
 let low=group.some(h=>!strikeOK(h,f)),dry=group.some(h=>h.mp<maxi15(h)*.15||h.sp<mind15(h)*.15);
 let rank=f.enemyRank||0;
 let row={w:plane(),y:G.year,win:!!win,foe:f.type===2?bossName(f):level11(rank)+'期 · '+(f.kind===1?'秘境':'巡猎'),r:rank,party:group.map(h=>names(h.i)).join('、'),s:{...t},secs:Math.max(0,G.time-t.started),why:!win?(low?'有人受到境界压制，换入合阶同伴':dry?'法力或神识见底，尝试省蓝或回法灵宠':'减伤不足，可添体修、医修或玄武阵'):!t.aids?'没有联击，检查灵宠境界与契约，秒杀时也可能不触发':'灵契合击已生效'};
 (G.reports41??=[]).unshift(row);G.reports41.length=Math.min(16,G.reports41.length);delete f.recap41;
 if(!win)observe42('战败');if(win&&f.type===2)record41('斩王',row.party+' 合力斩杀 '+row.foe,group[0])
}
function linkedWin41(h,j){
 let p=seed40(j);if(!p)return;
 p.wins41=(p.wins41||0)+1;
 if(p.trust<5&&p.wins41%6===0){p.trust++;record41('同心',names(h.i)+' 与 '+list40[j]+' 默契升至 '+p.trust,h)}
}
// Fate, ecology and persistent history. Simulation uses only game time.
const souls41=['照微','伏虎','观星','问心','琉璃','归元','灵泉','不屈'];
const soulDesc41=['闭关与日常修为 +8%','野外对妖王伤害 +9%','出手后恢复神识上限 3%','晋升引雷率 +3 个百分点','同境野外受击减伤 6%','催动神通后恢复法力上限 5%','灵宠同修进度 +20%','受伤恢复年数缩短 15%'];
function mark41(h){return (h.i*5+(h.bio?.bone||0)+(h.bio?.mind||0)*3+7*(h.rounds||0))%8}
function has41(h,n){return h&&h.i!=null&&h.path41?.gen===(h.rounds||0)&&h.path41?.mark===n}
function path41(h){
 if(h.path41?.gen!==(h.rounds||0))h.path41={gen:h.rounds||0,mark:-1,exp:0,spent:0,kings:0,top:step11(h)};
 return h.path41
}
function awaken41(h,why){
 let r=path41(h);if(r.mark>=0||h.fallen)return;
 r.mark=mark41(h);r.at=h.bio.age;r.cause=why;
 let msg=names(h.i)+' · '+why+'，觉醒「'+souls41[r.mark]+'」';
 chapter(h,msg);record41('悟道',msg,h);
 if(h.i===G.star||h.i===0)note(msg)
}
function farewell41(h,why){
 lastWill42(h);Y42.exit(h,why);
 let r=path41(h),pet=partner40(h);
 let name=names(h.i);
 let info={name,gen:h.rounds||0,age:h.bio.age,school:schoolName[school(h)],stage:stage(h),why,pet:pet<0?'':list40[pet],end:G.year,wins:r.kings||0,mem:(h.chapters||[]).slice(0,4)};
 (G.ancestors41??=[]).unshift(info);G.ancestors41.length=Math.min(36,G.ancestors41.length);
 record41('归墟',name+' · '+stage(h)+'，'+why+'，享年 '+info.age+' 岁',h)
}
function year41(){
 Y42.annual();
 const valid=G.people.filter(h=>!h.fallen);
 for(let h of valid){
  let r=path41(h);
  if(r.mark<0&&(h.bio.age>=60||h.lv>=2||h.scars>=2))awaken41(h,h.scars>=2?'劫后悟道':h.lv>=2?'丹成见性':'六十知命');
  let now=h.merit||0;if(r.last!=null)r.rate=(r.rate??0)*.7+.3*Math.max(0,now-r.last);r.last=now;
  if(r.top<step11(h))r.top=step11(h);
  if(h.bio.age%100===0){let msg=names(h.i)+' '+h.bio.age+' 岁 · '+stage(h)+'，历战 '+(h.battles||0)+' 场';record41('百岁',msg,h);chapter(h,msg)}
  if(step11(h)===35&&h.xp>=limit(h)&&!r.dao){r.dao=true;record41('道祖',names(h.i)+' 问道圆满，留下一脉真传',h)}
 }
 for(let w=0;w<=G.open;w++){
  let d=stock41(w);if(!d)continue;
  if(w&&d.camp41>=3&&valid.some(h=>h.world===w))d.herb++;if(G.year%20===1)record41('天时',planes[w]+' · '+climate41(w).name+'，'+climate41(w).text);
  if(G.year%50===0){let q=d.expedition41;if(q&&G.year>q.end)delete d.expedition41}
 }
 if(!G.ageBook41)G.ageBook41={};
 for(let h of valid)if(h.lv>=2){let k=h.lv,age=h.marks14?.[k]||h.bio.age;if(!G.ageBook41[k]||G.ageBook41[k].age>age)G.ageBook41[k]={name:names(h.i),age,y:G.year,link:!!G.link14}}
 if(typeof chronicleYear45==='function')chronicleYear45();
}
const seasons41=[
 [['花朝','丹峰每年多收 2 草'],['月满','同修额外获得 2 修为'],['松风','斩王多得 1 灵印']],
 [['灵潮','巡野每胜多得 1 灵印'],['鸣泉','灵宠同修额外获得 4 修为'],['星坠','斩王多得 3 妖核']],
 [['天门','斩王多得 3 灵印'],['日华','全界修为 +8%'],['道音','灵宠同修额外获得 8 修为']]
];
function climate41(w){let i=Math.floor(((G.year||1)-1)/20)%3,[name,text]=seasons41[w][i];return {name,text,i,left:20-((G.year||1)-1)%20}}
function seasonBonus41(h){let w=h.world||0,i=climate41(w).i;return w===0&&i===1?2:w===1&&i===1?4:w===2&&i===2?8:0}
function challenge41(w){
 let d=stock41(w);if(!d)return;
 let x=d.expedition41;if(x&&G.year<=x.end)return note('已有本界悬赏');
 d.expedition41={end:G.year+30,wins:0,kings:0,done:false};
 save(true);world41(w)
}
function prize41(w){
 let d=stock41(w),x=d?.expedition41;if(!x||x.done||x.wins<3||x.kings<1||G.year>x.end)return note('条件未达成或悬赏已结束');
 x.done=true;d.cleared41=true;if(typeof chronicleFortune45==='function')chronicleFortune45('bounty',w);G.seals40[w]+=12;d.core+=4;record41('悬赏',planes[w]+' 讨妖有功 · 灵印 +12，妖核 +4');save(true);world41(w);note('悬赏已领取')
}
function harvest41(f){
 if(f.kind>1)return;let stat=Y42.decade(plane());stat.win++;if(f.type===2)stat.kings++;stat.marks+=f.type===2?4:f.kind===1?2:1;let w=plane(),d=stock41(w),k=climate41(w).i;if(!d)return;
 let x=d.expedition41;
 if(x&&!x.done&&G.year<=x.end){x.wins++;if(f.type===2)x.kings++}
 if(w===1&&k===0&&f.kind===0)G.seals40[w]++;
 if(f.type!==2)return;
 if(typeof chronicleKing45==='function')chronicleKing45(bossId39(f),w,f.enemyRank);
 if(slot41===1)G.seals40[w]+=3;
 if(w===0&&k===2)G.seals40[w]++;
 if(w===1&&k===2)d.core+=3;
 if(w===2&&k===0)G.seals40[w]+=3;
 for(let id of f.team){
 let h=G.people[id];if(!h.hp||!strikeOK(h,f))continue;
 let r=path41(h);r.kings++;
 if(activeSoul41(h)){
  let s=h.sigil;if(s.spiritXP41>=9)continue;s.spiritXP41=Math.min(9,(s.spiritXP41||0)+1);
  if(s.spiritXP41===3||s.spiritXP41===9){let msg=names(id)+' 的 '+(catalog[h.ancient]?.name||'本命')+' · '+(s.spiritXP41===3?'器灵初醒':'人宝合一');record41('器灵',msg,h);chapter(h,msg)}
 }
 }
}
function activeSoul41(h){return Ops42.sigil(h)&&h.sigil?.bound&&h.sigil.dur>0&&(h.sigil.craft!=null||h.ancient!=null&&wearing(h,h.ancient))}
function weapon41(h){return activeSoul41(h)?(h.sigil.spiritXP41||0):0}
function tactic41(h,u){
 if(h.next15!=null||h.policy41!==1||!F.mob.some(v=>v.hp>0))return -1;
 let k=h.hp<hpmax(h)*.36?7:F.warn>0?3:h.mp<maxi15(h)*.32?1:h.sp<mind15(h)*.36?8:-1;
 if(k<0||!u.gear?.[k]||u.off?.[k]||h.lv<gearMinLv22(u.gear[k]))return -1;
 let [a,b]=itemCosts15(u,k);return h.mp>=a&&h.sp>=b?k:-1
}
function settleTool41(h,u,act){
 let t=stat41(F),k=act.k;t.cost+=Math.max(0,h.mp-u.mp);t.mind+=Math.max(0,h.sp-u.sp);if(k!==-1)t.casts++;else{t.miss++;let [mp,sp]=itemCosts15(u,11);if(t.dry==null&&(h.mp<mp||h.sp<sp))t.dry=G.time-t.started}
 if(has41(h,2)&&k!==-1)u.sp=Math.min(u.maxSp,u.sp+.03*u.maxSp);
 if(has41(h,5)&&k===11)u.mp=Math.min(u.maxMp,u.mp+.05*u.maxMp);
 if(weapon41(h)>=3&&k===11){u.sp=Math.min(u.maxSp,u.sp+.04*u.maxSp);if(weapon41(h)>=9)u.mp=Math.min(u.maxMp,u.mp+.04*u.maxMp)}
}
function spiritRift41(b,j,h,z,spell){
 if(b.round%2!==1||!can40(h,z.baseLv*3+2))return;
 let id=partner40(h),p=seed40(id),k=kind40(id),s=.015+.005*p.grade40;
 spell.mult+=.12+.04*p.grade40;b.lastTools15.push(spell40(id));
 if(k===0||k===9)b.hp[j]=Math.min(b.max[j],b.hp[j]+Math.round(b.max[j]*s));
 else if(k===3||k===2||k===10)b.guards15[j]=Math.max(b.guards15[j]||0,s*2);
 else if(k===4||k===7)b.expose15=Math.max(b.expose15||0,s);
 else if(k===6||k===5||k===11){let u=b.tools15[j];u.mp=Math.min(u.maxMp,u.mp+u.maxMp*s*2)}
 else spell.mult+=.14;
}
const bossTraits41=['震地 · 延后出手','炎牙 · 灼去法力','冰棘 · 冻结神识','迷魂 · 消耗神识','冥潮 · 汲取气血','毒鳞 · 化解破甲','天印 · 削去阵势','曜日 · 灼法','雷狱 · 打乱阵脚','碎空 · 破界守关'];
function bossPower41(f,m,h){
 if(h.lv>f.enemyLv||f.shield>0||!h.hp)return;
 let n=bossId39(f);if(n===0)h.cd+=.4;if(n===8)f.charge=Math.max(0,f.charge-8);
 if(n===1)h.mp=Math.max(0,h.mp-maxi15(h)*.07);if(n===7)h.mp=Math.max(0,h.mp-h.mp*.15);
 if(n===2){h.sp=Math.max(0,h.sp-mind15(h)*.035);h.cd+=.16}if(n===3)h.sp=Math.max(0,h.sp-mind15(h)*.075);
 if(n===4)m.hp=Math.min(m.max,m.hp+Math.round(m.max*.015));
 if(n===5){f.break=0;f.toolExpose15=0}if(n===6)f.charge=Math.max(0,f.charge-5)
}
function bossAwake41(f,m){
 if(m.hp<=m.max*.5&&!f.awake41){f.awake41=true;f.ultTimer=Math.min(f.ultTimer,2);effect(m,'妖王觉醒','#ffd580');log(bossName(f)+' 半血变招 · '+bossTraits41[bossId39(f)])}
}
function collect41(){
 let a=G.history41||[],pr=G.ancestors41||[];
 panel('宗门春秋 · '+G.year+' 年',group(btn('实战回顾','replay41()',true)+btn('百年千年纪事','chronicleMenu45()',true)+btn('三界巡览','world41()')+btn('长生卷','epilogue41()')+btn('恩怨','ledger16()'))+
 card('<b>宗门里程碑</b>'+para('累计胜场 '+G.wins+' · 获得灵宠 '+list40.filter((_,j)=>stars40(j)).length+'/60 · '+(G.link14?'灵脉已通':'灵脉未通'))+
 Object.entries(G.ageBook41||{}).map(([k,o])=>para(realm[k]+' · '+escape41(o.name)+'，'+o.age+' 岁')).join(''))+
 (pr.length?'<details class="fold41"><summary>先贤传　'+pr.length+' 人</summary>'+pr.map(v=>card('<b>'+escape41(v.name)+' · 第 '+(v.gen+1)+' 世</b>'+para(escape41(v.stage+' '+v.school+' · '+v.why+' · '+v.age+' 岁'))+para('共斩妖王 '+v.wins+' · 灵契 '+escape41(v.pet||'无'))+v.mem.map(x=>para(escape41(x))).join(''))).join('')+'</details>':'')+
 (a.length?a.map(v=>'<div class="event41"><small>'+v.y+' 年 · '+planes[v.w]+'</small><b>'+escape41(v.t)+'</b><span>'+escape41(v.m)+'</span></div>').join(''):card('开山伊始。首次合击、斩王、觉醒和进化将自动写入宗史。')))
}
function replay41(n=0){
 let all=G.reports41||[],r=all[n],t=r?.s;
 panel('战报 · 近期历练',!r?card('还没有战报。回山门让弟子出村历练，战斗结束后会记录最近 16 场。'+group(btn('组队历练','warRoom()',true))):
 '<div class="banner41"><small>'+planes[r.w]+' · '+r.y+' 年　'+r.secs.toFixed(1)+' 秒</small><h3>'+ (r.win?'凯旋':'撤回')+' · '+escape41(r.foe)+'</h3>'+para(escape41(r.party))+'</div>'+
 card('<b>命中记录</b>'+para('弟子主击 '+pretty13(t.hero)+'　灵契伤害 '+pretty13(t.pet)+'　协战 '+t.aids+' 次')+
 para('契主回血 '+pretty13(t.hp)+'　回法 '+Math.floor(t.mp)+'　催动 '+t.casts+' 次')+para('法力净消耗 '+Math.floor(t.cost)+'　神识净消耗 '+Math.floor(t.mind)+'　回气 '+t.miss+' 次')+
 para('受控覆盖 '+(r.secs?Math.min(100,100*(t.control49||0)/r.secs).toFixed(1):0)+'% · 盟军额外减伤 '+(t.allied49||0))+para('最强主击 '+escape41(t.name||'无')+' '+pretty13(t.max||0)+' · 定身 '+(t.stun||0).toFixed(1)+' 秒'+(t.dry!=null?' · '+t.dry.toFixed(1)+' 秒时法力或神识不足':''))+para('护盾减伤 '+pretty13(t.blocked||0)+' · 破招 '+(t.cuts||0)+' 次 · 出援 '+(t.aided||0)+' 次')+(t.reason?para(escape41(t.reason)):'')+para(escape41(r.why))+(t.ids?group(btn('沿用原队','reteam42('+n+',true)')+btn('调整战术','combat42()')):'')+group(btn('调整阵容','adjustPatrol41('+r.w+')')+btn('选择契宠','menu40('+r.w+')',true)))+
 group(all.map((v,i)=>btn(v.y+'年 '+(v.win?'胜':'退')+' · '+planes[v.w],'replay41('+i+')',i===n)).join('')))
}

// A compact dashboard. All intervention happens via the existing authoritative actions.
if(document.documentElement?.style)document.documentElement.style.setProperty('--forms41','url("'+forms41.src+'")');
if(document.documentElement?.style&&skies39.src)document.documentElement.style.setProperty('--land41','url("'+skies39.src+'")');
function adjustPatrol41(w){squadPlanMenu34('patrol',w)}
function heading41(w,title,line,sub=''){
 return '<div class="banner41" style="--skyX:'+w*50+'%"><small>'+line+'</small><h3>'+title+'</h3>'+sub+'</div>'
}
function world41(w=plane()){
 let d=stock41(w),live=G.people.filter(h=>!h.fallen&&(h.world||0)===w),e=climate41(w),q=d?.expedition41;
 let tabs=group(btn('总览与界令','domains42()'))+group(planes.map((n,j)=>btn(n+(j===plane()?' · 此界':j>G.open?' · 未至':''),'world41('+j+')',w===j)).join(''));
 let cap=w===0?G.link14?'灵脉已通 · 化神后期':'灵气稀薄 · 化神初期':w===1?'渡劫后期 · 可飞升仙界':'道祖后期 · 问道圆满';
 let seek=group(btn('空间节点','node14()')+btn('飞升台','sky()')+btn('三界天鉴','gallery39()'));
 let title=heading41(w,planes[w]+' · '+e.name,'第 '+G.year+' 年　/　'+e.left+' 年后换季',para(e.text+'　·　'+cap));
 let intro=['化神可探索空间节点，打通灵脉可破除人界上限。','从人界通过空间节点或飞升前往灵界。','灵界修士修满本界境界后飞升仙界。'][w];
 if(!d)return panel('三界巡览',tabs+title+card('<b>尚无驻地</b>'+para(intro)+seek)+group(btn('预览此界灵宠','menu40('+w+')')));
 let completed=q&&q.wins>=3&&q.kings>0,expired=!q||G.year>q.end;
 let bounty=expired?'30 年内野外获胜 3 场，至少斩杀 1 只妖王。':q.done?'已领赏 · '+(q.end+1)+' 年再来':q.end+' 年前 · 胜场 '+q.wins+'/3　妖王 '+q.kings+'/1';
 panel('三界巡览',tabs+title+
 card('<div class=w41stats><div>门人<b>'+live.length+'</b></div><div>妖核<b>'+d.core+'</b></div><div>灵印<b>'+G.seals40[w]+'</b></div></div>'+
 group(btn(w===plane()?'查看此界地图':'切换至'+planes[w],w===plane()?'atlasMenu()':'shiftTo('+w+')',true)+btn('安排巡猎','adjustPatrol41('+w+')')+btn('分宗','realmLifeMenu34('+w+')')))+
 card('<b>讨妖悬赏　</b>灵印 ×12 · 妖核 ×4'+para(bounty)+(expired?group(btn('接取悬赏','challenge41('+w+')',true)):q.done?'':group(completed?btn('领取悬赏','prize41('+w+')',true):btn('巡猎战报','replay41()'))))+
 firstCamp41(w)+card('<b>破界</b>'+para(intro)+seek)+group(btn('宗门春秋','collect41()')+btn('万灵榜','menu40('+w+')')+btn('他宗天骄','realmPeers14('+w+')')))
}
function goal41(){
 let all=list40.map((_,j)=>j).filter(j=>stars40(j)),bond=G.people.filter(h=>!h.fallen&&partner40(h)>=0);
 let a=[
 [!G.eggs40,'初遇 · 孵化一只灵宠','万灵榜可免费孵化一次。','menu40()'],
 [bond.length>1||G.entrust41,'同心 · 选择一名契主','选一名空闲弟子，与你的灵宠缔结灵契。','keepers41()'],
 [all.some(j=>seed40(j).count40),'并肩 · 完成首次合击','契主与灵宠都要达到出手境界。优先挑战同阶敌人。','adjustPatrol41('+plane()+')'],
 [G.people.some(h=>h.lv>0),'问道 · 首次筑基','安排专心修炼，圆满后在渡劫页查看成功率。','cultivationPlan34()'],
 [G.history41?.some(x=>x.t==='斩王')||G.people.some(h=>h.path41?.kings),'扬名 · 斩杀妖王','查看妖王与阵容，遇到蓄力时引雷破招。','warRoom()'],
 [G.people.some(h=>h.lv>=2),'金丹 · 丹成见性','关注弟子灵根和寿元，为渡劫做准备。','cultivationPlan34()'],
 [G.link14,'天门 · 贯通灵脉','集齐裂界碎片，派化神修士探索空间节点。','node14()'],
 [G.open>=2,'叩仙 · 飞升仙界','从灵界继续修炼，达到门槛后飞升。','sky()'],
 [G.people.some(h=>step11(h)>=35),'长生 · 证道','在仙界培养一位道祖后期修士。','cultivationPlan34()']
 ];
 let n=G.guide41||0;for(let k=n;k<a.length;k++)if(!a[k][0])return {i:k,title:a[k][1],sub:a[k][2],go:a[k][3]};
 return {i:9,title:'山河有记 · 问道长生',sub:'回看宗门历代足迹，接取三界悬赏。',go:'collect41()'}
}
function skip41(i){G.guide41=i===9?0:i+1;save(true);hub()}
function locateHero41(i){
 let h=G.people[i];if(!h||h.fallen)return peopleMenu();
 if((h.world||0)!==plane())return world41(h.world);
 trackHero42(i)
}
function deskCard41(){
 let q=goal41(),h=G.people[G.star];
 if(!h||h.fallen)h=G.people.find(x=>!x.fallen&&partner40(x)>=0)||G.people.find(x=>!x.fallen);
 let j=h?partner40(h):-1,latest=G.history41?.[0],risk=btn('查看宗门待办','inbox42()');
 return heading41(plane(),q.title,planes[plane()]+'　/　第 '+G.year+' 年　/　'+(q.i<9?'目标 '+(q.i+1)+' · 9':'自由经营'),para(q.sub)+group(btn('前往',''+q.go,true)+btn(q.i===9?'重看目标':'跳过','skip41('+q.i+')')))+
 (h?fold42('关注 · '+names(h.i)+'　'+stage(h),card('<div class=row><button aria-label="跟拍弟子" class="faceBtn42" onclick="locateHero41('+h.i+')">'+medallion42(h)+'</button><b>'+(G.star===h.i?'★ ':'')+names(h.i)+'　·　'+stage(h)+'</b>'+btn('跟拍','locateHero41('+h.i+')')+'</div>'+para((j>=0?formName41(j,petGrade41(j))+' · ':'')+h.bio.age+' 岁　余寿 '+remaining(h)+' 年　'+h.mode)+track(h.xp,limit(h))+road42(h,true)+
 group(btn('查看弟子','profile('+h.i+')')+btn('灵契','profileSpirit40('+h.i+')')+btn('培养','cultivationPlan34('+h.i+')')))):'')+
 card(risk+(latest?'<div class="line41">'+latest.y+' 年　'+escape41(latest.m)+'</div>':''))+
 links42([['峰务','store42()'],['征战','deck42(1)'],['三界','domains42()'],['手札','deck42()'],['待办','inbox42()'],['偏好','options42()']])+'<details class=fold41 id=quick42><summary>常用入口</summary><div class="links41">'+[['掌门决策','decisionCenter34()'],['三峰议事','summits17()'],['开山收徒','recruit()'],['宗门春秋','collect41()'],['实战回顾','replay41()'],['存档管理','saveManager14()']].map(([a,b])=>btn(a,b)).join('')+'</div></details>'
}
function heroCard41(h){
 let a=h.path41,r=a?.gen===(h.rounds||0)?a:null,i=h.i,rate=Math.round(r?.rate||0),gap=limit(h)-h.xp,st=injured(h)?'养伤还需 '+leftYears(h)+' 年':gap>0?(rate?'约 '+Math.ceil(gap/rate)+' 年圆满':'等待年度修为记录'):trialInfo(h);
 return '<div class="line41"><b>'+(emergency41(h)||st)+'</b>'+para('修为 '+pretty13(h.xp)+' / '+pretty13(limit(h))+(rate?'　近年 +'+pretty13(rate)+'/年':''))+para(h.world===2?'本界上限 · 道祖后期':h.world===1?'本界上限 · 渡劫后期':G.link14?'灵脉已通 · 上限化神后期':'上限化神初期 · 通过空间节点解除')+(needsDew14(h)?group(btn('寻找太初露','dewGuide14('+i+')')):'')+
 (r?.mark>=0?'<b>道心 · '+souls41[r.mark]+'</b>　'+soulDesc41[r.mark]:'道心未醒 · 六十岁、结丹或两次劫伤可悟道')+'</div>'
}
function journalCard41(h){
 let a=G.history41?.filter(e=>e.i===h.i&&e.g===(h.rounds||0))||[];
 return a.length?'<details class=fold41 open><summary>此世大事 · '+a.length+'</summary>'+a.slice(0,8).map(v=>para(v.y+' 年　'+escape41(v.m))).join('')+'</details>':''
}
function switchPolicy41(i){let h=G.people[i];h.policy41=1-(h.policy41||0);save(true);profile(i)}
function toolCard41(h){
 let u=stats15(h),[a,b]=itemCosts15(u,11),n=Math.floor(Math.min(u.mp/Math.max(a,1),u.sp/Math.max(b,1))),k=weapon41(h);
 return '<div class="line41"><div class=row><b>可施神通 '+n+' 次</b>'+btn('应急催宝 '+(h.policy41?'开':'关'),'switchPolicy41('+h.i+')',!!h.policy41)+'</div>'+
 para('每次耗法力 '+Math.ceil(a)+'、神识 '+Math.ceil(b)+'。'+tactics41(h))+
 (h.policy41?para('危急时优先治疗、格挡、回法、恢复神识。手动指令优先。'):'')+
 (h.sigil?.bound?para('器灵 · 同行斩王 '+k+'/9　'+(k>=9?'催动神通返还 4% 法力和神识':k>=3?'催动神通返还 4% 神识':'三次斩王后觉醒')):'')+'</div>'
}

// Read-only matching helps a new keeper see the effect before accepting a pact.
function chooseMaster41(j,i){
 let p=seed40(j),h=G.people[i];if(!p||!h||h.fallen||!p.trust||partner40(h)>=0||p.owner17>=0)return detail40(j);
 if(busy40(h))return note('等待弟子出战、闭关或渡劫结束');
 let r=effective41(h,p),top=Math.min(cap11(h),r);
 panel('结契确认',heading41(h.world||0,names(i)+' 与 '+list40[j],schoolName[school(h)]+'　/　'+stage(h),para(spell40(j)+' · '+info40[kind40(j)]))+
 card('<b>共同出手上限　'+level11(top)+'期</b>'+para('灵宠真实修为 '+level11(p.r17)+' · 本次有效 '+level11(r))+para(top<step11(h)?'当前灵宠尚需同修，跟不上契主时无法发动协攻。':'双方达到出手门槛，命中后有机会发动协攻。')+para('一人一契。解契保留修为、默契与天赋，取消骑乘。')+
 group(btn('再选一人','detail40('+j+')')+btn('缔结灵契','pact40('+j+','+i+')',true))))
}
function masterList41(j,who){
 let p=seed40(j);if(!p||!p.trust||p.owner17>=0)return '';
 let rows=G.people.filter(h=>!h.fallen&&partner40(h)<0).sort((a,b)=>Number(busy40(a))-Number(busy40(b))||Number(b.i===who)-Number(a.i===who)||matchPet41(b,j)-matchPet41(a,j));
 return card('<b>选择契主</b>'+para('优先列出空闲、流派相合的弟子，点名字预览。')+group(rows.map((h,n)=>btn(names(h.i)+(busy40(h)?' · 忙':!n?' · 推荐':''),'chooseMaster41('+j+','+h.i+')',!n&&!busy40(h))).join('')||'暂无空闲契位'))
}
function partyBuff41(h,j,k){
 let s=livePetFx41.get(h.i);if(!s||s.j!==j||![3,9].includes(k)||G.lowPower22)return;
 let f=G.fronts[h.line];if(!f)return;
 for(let i of f.team){let v=G.people[i];if(v&&v!==h&&v.hp>0)petRay41(k,h.x-14,h.y-14,v.x,v.y-12,(clock-s.at)/.82)}
}
function roles41(j){
 let p=seed40(j);if(p?.r17!==35)return '';
 return card('<b>道祖灵宠 · 归山护法</b>'+para('独立职责需解契。守脉每年在仙界采得 1 核，授业使全宗未结丹灵宠年修为增加 3 点，不叠加。再次结契即卸任。')+
 group(['随行','守脉','授业'].map((v,k)=>btn(v,'service41('+j+','+k+')',(p.service41||0)===k)).join('')))
}
function service41(j,k){
 let p=seed40(j);if(!p||p.r17!==35||k<0||k>2)return;
 if(k&&p.owner17>=0)return note('先与契主解契，方可独自护山');
 if(k===2&&list40.some((v,z)=>z!==j&&stars40(z)&&seed40(z).service41===2))return note('已有灵宠授业');
 p.service41=k;record41('归山',list40[j]+' · '+['退隐','镇守仙脉','指点灵宠'][k]);save(true);detail40(j)
}
function forebears41(){
 let tutor=false;
 for(let p of [...Object.values(G.pets),...Object.values(G.insects40||{})]){
  if(!p||p.owner17>=0||p.r17!==35)continue;
  if(p.service41===1&&stock41(2))stock41(2).core++;
  if(p.service41===2)tutor=true
 }
 return tutor
}
const epilogues41=['万灵归山','三界共治','道统延续'];
function honors41(){
 let alive=G.people.filter(h=>!h.fallen),known=list40.filter((_,j)=>stars40(j)).length,r=[0,1,2].filter(w=>alive.some(h=>(h.world||0)===w)&&stock41(w)?.cleared41).length;
 let dao=alive.some(h=>h.lv===11),pupils=alive.filter(h=>h.lv>=9).length;
 return [[known>=60&&dao,'收集 '+known+'/60 种灵宠，门内有道祖'],[r===3,'三界均有弟子驻守，且各完成悬赏 '+r+'/3'],[dao&&pupils>=3,'培养一名道祖，共 '+pupils+'/3 名真仙以上修士']]
}
function epilogue41(){
 let hs=honors41(),a=G.endings41||{},m=G.ancestors41?.[0];
 panel('长生卷 · 三条道途',heading41(2,'一门春秋','宗门第 '+G.year+' 年',para('任一成就皆可留名，达成后照常经营。'))+
 hs.map(([ok,desc],k)=>card('<b>'+epilogues41[k]+'</b>'+para(desc)+(a[k]?para(escape41(a[k])):ok?group(btn('落款留名','inscribe41('+k+')',true)):'尚待有缘人'))).join('')+
 (m?card('近世先贤 · '+escape41(m.name)+'　'+escape41(m.stage)):'')+group(btn('三界悬赏','world41()')+btn('宗门春秋','collect41()')+btn('另开山门','seasonsMenu41()')))
}
function inscribe41(k){
 if(!honors41()[k]?.[0]||G.endings41?.[k])return;
 let live=G.people.filter(h=>!h.fallen).sort((a,b)=>step11(b)-step11(a)),h=live[0];
 let msg=G.year+' 年，'+names(h.i)+'以'+stage(h)+'率同门 '+live.length+' 人，历经 '+G.wins+' 胜，成就「'+epilogues41[k]+'」。';
 (G.endings41??={})[k]=msg;record41('长生',msg,h);save(true);epilogue41();note('长生卷已落款')
}
const slotNames41=['云根旧山','灵气枯潮','万灵共生'];
function seasonsMenu41(){
 let desc=['延续默认宗门进度。','人界未贯通前修行速度降低 15%，斩王额外获得 3 印。','开山赠三次孵化，灵宠每年同修多 3 点。人界修士自身修行减慢 8%。'];
 panel('另开山门 · 独立存档',para('每种规则拥有独立进度，切换前会保存当前山门。重新打开默认文件会进入云根旧山。')+
 slotNames41.map((v,k)=>{let d=parseSave14(readSave14(keyOf41(k)));return card('<b>'+v+' · '+(k===slot41?'当前山门':d?'第 '+(Number(d.year)||1)+' 年':'未开山')+'</b>'+para(desc[k])+(k===slot41?'':group(btn(d?'继续该山门':'开山','switchSlot41('+k+')',true))))}).join('')+
 group(btn('存档管理','saveManager14()')+btn('返回宗门','hub()')))
}
function switchSlot41(k){
 if(![0,1,2].includes(k)||k===slot41)return;
 save(true);if(saveConflict14||saveWarn14||!readSave14(key))return note('当前存档未写入，请先导出备份');
 location.hash=k?'branch'+k:'';location.reload()
}
function baseRealm41(h){return (h.world||0)!==0?1:slot41===1&&!G.link14?.85:slot41===2?.92:1}
function firstCamp41(w){
 let d=stock41(w);if(!w||!d)return '';
 let h=G.people.filter(h=>!h.fallen&&h.world===w),c=d.camp41||0;
 return card('<b>开疆 · '+(c>=3?'驻点已建':'勘察 '+c+'/3')+'</b>'+para(!h.length?'需本界有在世弟子':c<3?'本界有空闲弟子时，可每年勘察一次。建成后每年收获 1 草。':h.length>=2?'同门已会合，协同巡猎。':'再接引一位弟子来此会合。')+
 group(c<3?btn('勘察驻点','explore41('+w+')',true):btn('查看飞升条件','sky()')))
}
function explore41(w){
 let d=stock41(w);if(!w||!d||d.camp41>=3)return;
 if(d.survey41===G.year)return note('这一年已经勘察过了');
 let h=G.people.find(h=>h.world===w&&free19(h)&&h.line==null&&!h.fallen&&!h.rolling&&!h.path?.length);
 if(!h)return note('需要本界空闲弟子');
 d.survey41=G.year;d.camp41=(d.camp41||0)+1;d.core+=1;
 record41('勘察',names(h.i)+' 找到 '+planes[w]+' 灵泉，妖核 +1'+(d.camp41===3?'，驻点落成':''),h);
 save(true);world41(w)
}
function emergency41(h){
 if(!h||!h.hp||h.fallen)return '';
 if(injured(h))return '疗伤还需 '+leftYears(h)+' 年';
 if(remaining(h)<=10)return '余寿 '+remaining(h)+' 年，优先续命';
 if(h.rolling)return '正在引雷 · '+forecast41(h);
 if(h.deep19)return label19(h.deep19)+' · 余 '+Math.max(0,h.deep19.end-G.year)+' 年';
 if(h.xp>=limit(h))return block14(h)||trialInfo(h);
 if(disciplePlan34(h))return planTitle34(h)+' · '+planStatus34(h);
 return ''
}
function tactics41(h){
 let u=stats15(h),[a,b]=itemCosts15(u,11),n=Math.min(3,Math.floor(Math.min(u.mp/Math.max(a,1),u.sp/Math.max(b,1))));
 return '不计恢复，前三轮连施 '+n+' 次耗法 '+n*a+'、神识 '+n*b+'。'+(u.mp*b<u.sp*a?'法力':'神识')+'先不足。'
}
function saveView41(entry){if(!entry)return;entry.open41=['gearMore41','profileMore41','affairs41','searchMore41'].filter(id=>$(id)?.open)}
function restoreView41(entry){for(let id of entry.open41||[])if($(id))$(id).open=true}

// Pact suggestions never change an existing contract. A manually released spirit stays reserved.
function pactProposals41(){
 let out=[],pool=list40.map((_,j)=>j).filter(j=>{
  if(!stars40(j)||home40(j)>G.open)return false;
  let p=seed40(j);return p.owner17===-1&&p.trust>0&&!p.service41&&!p.hold41
 });
 let vacant=G.people.filter(h=>validPet41(h)&&!busy40(h)&&!injured(h)&&partner40(h)<0);
 vacant.sort((a,b)=>Number(b.i===G.star)-Number(a.i===G.star)||step11(b)-step11(a)||a.i-b.i);
 for(let h of vacant){
  let order=pool.filter(j=>home40(j)<=(h.world||0)).sort((j,k)=>matchPet41(h,k)-matchPet41(h,j)||j-k);
  if(!order.length)continue;
  let j=order[0];out.push([j,h.i]);pool.splice(pool.indexOf(j),1)
 }
 return out
}
function applyPacts41(user=false){
 let rows=pactProposals41();
 for(let [j,i] of rows){
  let p=seed40(j),h=G.people[i];
  if(!p||p.owner17!==-1||!p.trust||partner40(h)>=0||busy40(h)||p.hold41||p.service41)continue;
  p.owner17=i;bonds42(h,p);h.spirit40=j;
  record41('结契',names(i)+' 与 '+list40[j]+' 结契',h)
 }
 if(rows.length){sync40();log('万灵堂 · 新增 '+rows.length+' 对契约')}
 if(user){save(true);keepers41();note(rows.length?'新增 '+rows.length+' 对契约':'没有可安排的契约')}
}
function autoPacts41(){G.entrust41=!G.entrust41;if(G.entrust41)applyPacts41();save(true);keepers41()}
function holdPet41(j){let p=seed40(j);if(!p||p.owner17!==-1)return;p.hold41=!p.hold41;save(true);detail40(j)}
function keepers41(){
 let rows=pactProposals41(),bound=G.people.filter(h=>partner40(h)>=0),free=list40.filter((_,j)=>stars40(j)&&seed40(j).owner17<0).length;
 panel('万灵堂 · 配契',heading41(plane(),bound.length+' 对契约　'+free+' 只待缘','托管每年检查一次',para('按流派、资质与可出手境界选择。跳过出战、受伤和闭关弟子。手动解契会保留契位，直到你允许托管。'))+
 group(btn('自动配契 '+(G.entrust41?'开':'关'),'autoPacts41()',!!G.entrust41)+btn('全部灵宠','menu40('+plane()+',1)'))+
 (rows.length?card('<b>等待确认</b>'+rows.map(([j,i])=>para(names(i)+'　·　'+formName41(j,petGrade41(j))+'　'+shifts41[kind40(j)])).join('')+group(btn('确认 '+rows.length+' 对配契','applyPacts41(true)',true))):card('暂时没有可自动匹配的组合。已有契约永不自动拆散。'))+
 (bound.length?'<h3>同行弟子</h3>'+bound.map(h=>{let j=partner40(h),p=seed40(j),e=effective41(h,p);return card('<div class=row><b>'+names(h.i)+' · '+formName41(j,petGrade41(j))+'</b>'+btn('查看','detail40('+j+')')+'</div>'+para('实战 '+level11(e)+'期 · '+(e<step11(h)?'同修追赶中':'可随契主战同阶')+' · 协战 '+(p.count40||0)+' 次'))}).join(''):'')+
 card('<b>灵兽繁育师与驭兽师</b>'+para('完成 5 次繁育可得 1 枚孵化符，代替一次付费孵化。驭兽师生产诱灵丸，备足药丸后在万灵榜打开自动捕兽。')+para('繁育进度 '+(G.nursery41||0)+'/5 · 孵化符 '+(G.tokens41||0))+group(btn('百业排班','industry()')+btn('万灵榜','menu40()'))))
}
function seasonTrade41(j,h){
 if(j===20){
  G.nursery41=(G.nursery41||0)+1;
  if(G.nursery41>=5){G.nursery41=0;G.tokens41=Math.min(99,(G.tokens41||0)+1);record41('繁育',names(h.i)+' 完成灵宠繁育，获得一枚孵化符',h)}
 }
}
function index41(){
 return '<details class=fold41 id="searchMore41"><summary>按问题找玩法</summary>'+
 '<input id="query41" type="search" style="width:100%;padding:11px" placeholder="缺蓝、结婴、找药、飞升…" oninput="lookup41(this.value)">'+
 '<div class=links41 id="answers41">'+lookup41('',true)+'</div></details>'
}
function lookup41(s,html=false){
 let terms=[
 ['缺蓝 / 神识','储物袋 神通 法力 省蓝','profile('+(G.people.find(h=>!h.fallen)?.i??0)+')'],
 ['结婴 / 渡劫','养伤 突破 天劫 风险 结丹','work(4)'],['找药 / 炼丹','丹药 生产 灵草','work(1)'],['炼器 / 器灵','天工阁 生产','workshopMenu35()'],
 ['灵宠 / 灵兽','异虫 抓宠 获取 升星','menu40()'],['配契 / 合击','契宠 协同攻击 契主 自动','keepers41()'],
 ['飞升 / 偷渡','空间节点 化神 界隙','node14()'],['太初露','化神 种子 机缘',G.people.some(needsDew14)?'dewGuide14('+G.people.find(needsDew14).i+')':'node14()'],
 ['招人 / 天骄','气运 招募 弟子','recruit()'],['出征 / 打怪','组队 战斗 历练','warRoom()'],['传承 / 功法','学书 藏经阁 传功','manual(0)'],
 ['灵石 / 灵脉','矿 采集','veinMenu14()'],['轮回 / 夺舍','转世 坐化 寿元','family()'],['恩怨 / 和谈','追杀 复仇','ledger16()'],['存档 / 导入','备份 导出 恢复','saveManager14()']
 ];
 let res=terms.filter(([a,b])=>(a+' '+b).includes(s.trim())).map(([a,b,c])=>btn(a,c)).join('')||'未找到相关功能';
 if(html)return res;$('answers41').innerHTML=res
}
// 可持久化状态保存在本世、本宗及对应界域。所有年结与收益均使用游戏时钟。
const Y42=(()=>{
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),state=()=>G.y42??={},
 wld=(p=plane())=>rankRegion27(p),
 get=(i,gen)=>{let h=G.people[i];return h&&!h.fallen&&(gen==null||gen===(h.rounds||0))?h:null},
 ref=h=>({i:h.i,g:h.rounds||0,n:names(h.i)}),
 here=(p=plane())=>G.people.filter(h=>!h.fallen&&(h.world||0)===p),
 alive=h=>!!h&&!h.fallen&&h.hp>0,
 A=h=>{if(h.road42?.g!==(h.rounds||0))h.road42={g:h.rounds||0,start:G.year,top:step11(h),ten:[]};return h.road42},
 sum=a=>a.reduce((n,x)=>n+x,0);
 function append(a,v,max){a.unshift(v);if(a.length>max)a.length=max}
 function enter(h,k){
  let s=state(),r=A(h),m=s.first??={};
  if(k==='开脉'||k==='入灵'||k==='登仙'||k==='化神'||k==='金丹'||k==='元婴'||k==='道祖'||k==='道祖后期'||k==='圆满'||k==='节点'){
   let data={...ref(h),age:h.bio.age,y:G.year,grade:h.bio.grade,w:h.world||0,open:!!G.link14,dew:!!h.seed14};m[k]??=data;
   if(!r[k]){r[k]=data.y;let e=s.spread??={},bucket=e[k+'·'+h.bio.grade+'·'+(+data.open)+'·'+(+data.dew)]??={n:0,ages:[]};bucket.n++;bucket.ages.push(data.age);if(bucket.ages.length>100)bucket.ages.shift()}
  }
 }
 function birthStep(h){
  let r=A(h),j=step11(h);if(j<=r.top)return;
  r.top=j;r.at=G.year;r.step=j;
  let b=codex13.filter(a=>a.rank===j&&known14(a.id)).map(a=>a.title);
  let gear=h.gear?.filter(e=>e&&gearMinLv22(e)===h.lv&&!h.sub).map(e=>e.name)||[];
  r.new='可战至 '+level11(cap11(h))+'期 · '+(b.length?'可研 '+b.slice(0,2).join('、'):'本阶暂无新藏书')+(gear.length?' · 可催动 '+gear.slice(0,2).join('、'):'');
  chapter(h,r.new);if(h.i===G.star)note(r.new);
  if(!h.sub)enter(h,realm[h.lv]);if(j===35)enter(h,'道祖后期')
 }
 function afterCross(h,first){notice42(2,names(h.i)+'飞升');enter(h,h.world===1?'入灵':'登仙');if(first){enter(h,'开脉');let x=here(0).length;record41('灵脉','人界 '+x+' 人受益 · 修为倍率 0.66 → 1.40，化神上限升至后期',h)}}
 function theory(h,id,train=false){
  let a=codex13[id];if(!a||h.i==null)return {delta:0,waste:0,points:0,parts:[]};
  let list=builds14(h),old=list[a.slot],parts=[],extra=0,delta=0,points=0;
  let lev=Math.min(5,(h.skills[id]||0)+Number(train))||1;
  for(let k of new Set([a.main,a.aux,codex13[old]?.main,codex13[old]?.aux])){
   if(k==null)continue;
   let raw=0;for(let i=0;i<3;i++){let j=list[i];if(j!=null&&i!==a.slot)raw+=raw14(codex13[j],k,depth14(h,j))}
   let x=old!=null?raw14(codex13[old],k,depth14(h,old)):0;
   let y=raw14(a,k,lev+Number(h.bio.elements.includes(a.el))),cap=Math.max(0,bookCaps14[k]-raw),dif=Math.min(cap,y)-Math.min(cap,x);
   if(y>cap)extra+=(y-cap)/bookCaps14[k];if(dif)parts.push(units13[k]+' '+(dif>0?'+':'')+Number(dif.toFixed(2)));
   delta+=dif/bookCaps14[k];points+=Math.max(0,dif)/bookCaps14[k]
  }
  return {delta,waste:extra,points,parts}
 }
 // Only evaluate cap overflow on a shortlist, never on a rendering frame.
 function choose(h,k,id){
  if(id==null||slot14(h,k)===id)return id;
  let score=theory(h,id);
  if(!h.skills[id]&&((score.points===0&&k!==2)||score.delta<-.2||remaining(h)<=studyYears19(h,id)+3))return slot14(h,k);
  return id
 }
 function studied(h,j){
  let b=(state().authors??={})[j]??={},v=h.skills[j];b.last=ref(h);b.y=G.year;
  if(!b.best||b.best.nv<v)b.best={...ref(h),nv:v};let t=G.people[G.novices[h.i-6]?.teacher];if(t&&!t.fallen&&t.skills?.[j])b.teacher=ref(t)
 }
 function exit(h,reason){
  let s=state(),r=A(h),a=h.i,b=partner40(h),p=b<0?null:seed40(b);
  let mate=spouse14(h);
  let v={...ref(h),age:h.bio.age,y:G.year,top:Math.max(r.top,step11(h)),reason,pet:b,mate:mate?spouseName14(mate):'无',kings:h.path41?.kings||0,art:h.sigil?.bound?h.sigil.name:'无',master:r.master||'',pupils:G.novices.map((u,i)=>u.teacher===a?names(i+6):null).filter(Boolean).slice(0,8),battle:r.best||'尚未留下战例',notes:(h.chapters||[]).slice(0,3)};
  append(s.life??=[],v,60);let x=(s.deaths??={})[h.bio.grade+'·'+(+!!G.link14)]??={n:0,miss:Array(4).fill(0)};x.n++;[2,3,4,11].forEach((lv,i)=>{if(v.top<lv*3)x.miss[i]++});
  if(p)p.past42={...ref(h),time:p.years41||0,wins:p.wins41||0};
  for(let d of Object.values(G.debt16||{}))if(d.target===a)delete d.target;
  if(G.hunt16?.hero===a)G.hunt16=null;
  if(G.star===a)G.star=-1
 }
 function demand(h){
  let n=G.pills[2]||0,rate=trial41(h),r=h.road42;
  if(!G.opts.storm)return '宗门未开启自动渡劫';
  if(G.safeStorm&&h.lv>=2)return '高阶天劫需要确认';
  if(h.storm41===3)return '个人选择手动';
  if(sealed(h))return block14(h);
  if(r?.min&&rate.win<r.min)return '低于个人胜率线 '+r.min+'%';
  if(G.y42?.areas?.[h.world||0]?.lock?.pill&&n<=G.y42.areas[h.world||0].lock.pill)return '丹峰预留护劫丹，等待补给';
  if(r?.keep&&n<=r.keep)return '保留护劫丹 '+r.keep+' 枚';
  if(h.storm41==null&&G.cautious45&&!autoCautious45(h))return h.world===2&&h.lv>=8?'仙劫参悟 · 当前陨落率 '+pct41(rate.risk)+'，查看天劫详情':'尚未达到宗门稳健要求，查看天劫详情';
  if(h.storm41===1&&(rate.win<70||rate.risk>2||remaining(h)<=years12(h)))return '稳健档要求晋升 ≥70%、陨落 ≤2% 且有时间养伤';
  return ''
 }
 function setting(h,k){let a=A(h);if(k==='min')a.min=({0:50,50:70,70:85,85:95,95:0})[a.min||0];if(k==='keep')a.keep=((a.keep||0)+1)%4;save(true);destiny(h.i)}
 function rolls(h){let a=h.road42||{};return group(btn('最低 '+(a.min||0)+'%','Y42.setting(G.people['+h.i+'],&quot;min&quot;)')+btn('留丹 '+(a.keep||0)+' 枚','Y42.setting(G.people['+h.i+'],&quot;keep&quot;)'))+para(demand(h)||'策略允许，达到圆满且空闲时执行。')}
 function stock(w){return (state().areas??={})[w]??={}}
 function clampGrant(h){let w=h.world||0,x=G.y42?.areas?.[w]?.edict;
  let f=w===1&&h.lv>=5?1+.08*(h.lv-4):w===2?1.32+.08*(h.lv-8):1;
  if(x===1)f*=w===0?1.07:w===1?1.12:1.16;
  return f
 }
 function autoMaterials(k,n,w=plane()){
  let a=G.y42?.areas?.[w],d=wld(w);return (d?.[k]||0)-n>=(a?.lock?.[k]||0)
 }
 function account(n,side,v,source){
  if(!n)return;let s=state(),a=s.ledger??=[];append(a,{y:G.year,w:plane(),from:side,to:v,n,msg:source},100)
 }
 function decade(w){
  let q=stock(w);let a=q.craft??=[];let i=Math.floor((G.year-1)/100);
  if(a[0]?.i!==i)append(a,{i,p:0,f:0,high:0,h:0,o:0,c:0,broken:0,used:0,win:0,kings:0,marks:0},8);return a[0]
 }
 function make(h,item,q,n=1){
  let w=plane(),d=decade(w),is=typeof item==='number';
  if(is){d.p+=n;d.c+=pillRecipes21[item].core;d.h+=herbs(item)}
  else {d.f++;d.o+=5;d.c+=2}
  let name=is?pills[item]:item.name;
  if(h&&h.i!=null){
   let r=A(h);r[is?'pill':'forge']=(r[is?'pill':'forge']||0)+1;
   if(r[is?'pill':'forge']===12)master(h,is?'丹师':'铸师')
  }
  if(q>=3){
   d.high++;let who=h?.i==null?'宗门':names(h.i);
   let best=here(w).filter(u=>is||canWear(u,item)).sort((a,b)=>is?remaining(a)-remaining(b):gearRatingDelta33(b,item)-gearRatingDelta33(a,item))[0];
   let msg=who+' · '+quality[q]+name+' ×'+n+' → '+(is?'丹房':'器库')+(best?' · 推荐 '+names(best.i):'');
   if(!is){let t=itemTraits15(item);msg+=' · 暴击 '+Math.round(100*(t?.crit||0))+'%'}
   append(state().goods??=[],{msg,id:is?null:item.id,j:is?item:null,y:G.year,w},40);record41('百工',msg,h)
  }
 }
 function master(h,t){let r=A(h);if(r.master?.includes(t))return;r.master=(r.master?r.master+'、':'')+t;record41('名师',names(h.i)+' 获授「'+t+'」',h);chapter(h,t+' · 可传授后辈')}
 function prod(h,j){Hall49.produced(j);let u=h.life.xp[j];if(u===12)master(h,['药师','丹师','工坊师傅','符师','阵师'][j]||trades[j]);if(u>=12&&u%3===0)G.stock[j]++;if(j===19&&u>=12)master(h,'传功长老')}
 function action(h){
  let r=A(h),j=partner40(h),w=h.world||0;
  if(!r.ten.length||r.ten[0].y!==G.year)append(r.ten,{y:G.year,v:h.merit||0,k:step11(h),b:h.battles||0},11);
  if(!r.svc||r.svc!==h.mode){r.svc=h.mode;r.since=G.year}
  if(h.mode==='候队'&&G.year-r.since>=4&&h.line==null&&!h.rolling&&!h.deep19&&!realmWorkBusy34(h)&&!remotePatrolBusy23(h)){
   G.queue=G.queue.filter(i=>i!==h.i);h.mode='闲逛';h.timer=.3;r.unstuck=(r.unstuck||0)+1
  }
  if(h.sigil?.bound&&r.mend&&h.sigil.dur<=25&&canTakeTask14(h)&&autoMaterials('ore',5,w)&&autoMaterials('core',2,w)){
   let d=wld(w);d.ore-=5;d.core-=2;h.sigil.dur=100;record41('修复',names(h.i)+' 修复本命，根基需另行重塑',h)
  }
  if(r.mend&&h.sigil?.bound&&h.sigil.loss>0&&h.sigil.dur===100&&canTakeTask14(h)&&G.jade>=2&&autoMaterials('herb',10,w)){
   G.jade-=2;wld(w).herb-=10;h.sigil.loss=0;record41('修复',names(h.i)+' 重塑根基',h)
  }
  if(h.lv===11&&h.sub===2&&h.xp>=limit(h))enter(h,'圆满')
 }
 function annual(){
  let s=state();if(s.year===G.year)return;s.year=G.year;autoLine42();
  let live=G.people.filter(u=>!u.fallen);
  for(let h of live)action(h);W49.year(live);if(G.year%20===1)cue42();
  for(let w=0;w<=G.open;w++){
   let q=stock(w),d=wld(w),hh=live.filter(h=>h.world===w);if(!d)continue;
   if(q.edict===2&&hh.length&&G.year%5===0){
    if(!w)d.herb+=4;else if(w===1)d.core+=2;else G.scroll+=4
   }
   if(q.march&&G.year>=q.march.end){let z=q.march,m=get(z.i,z.g);delete q.march;
    if(m&&m.world===w){G.seals40[w]+=z.reward;record41('远征',names(m.i)+' 护送商队归来 · '+planes[w]+'灵印 +'+z.reward,m)}
    else record41('远征',planes[w]+' 护送中断，未获报酬')
   }
   if(!q.enc||q.enc.end<G.year)q.enc={end:G.year+14,j:w*10+7+(Math.floor(G.year/15)+w)%3,kind:Math.floor(G.year/15)%4};
   if(q.story&&q.story.at<=G.year){let b=q.story;delete q.story;let h=get(b.i,b.g);if(h){d.herb+=b.herb;G.seals40[w]+=b.sign;record41('后缘',b.n+' 获旧友回礼 · '+b.herb+' 草 '+b.sign+' 印',h)}}
  }
  for(let [k,v] of Object.entries(s.later||{}))if(v<=G.year)delete s.later[k];
  if(G.year%10===0&&s.ledger?.length){let z=s.ledger[0];if(z.y<G.year-100)s.ledger=[]}
  if([10,50,100].includes(G.year)){
   let a=(s.peers??={})[G.year]=[];for(let j=0;j<36;j++){let ids=G.npcs15?.slice(j*8,j*8+8)||[];a.push([Math.max(0,...ids.map(n=>step11(n))),ids.reduce((s,n)=>s+(n.kings42||0),0),ids.reduce((s,n)=>s+(n.rares42||0),0)])}
   a.push([Math.max(0,...live.map(step11)),live.reduce((s,h)=>s+(h.path41?.kings||0),0),s.rare||0])
  }
 }
 function reserve(g){return Math.max(g===3?1:0,G.y42?.floor?.[g]||0)}
 function setReserve(g){let s=state();s.floor??=[0,0,0,1];let r=[1,10,50,100];let i=r.indexOf(s.floor[g]);s.floor[g]=i===3?(g===3?1:0):r[i+1];save(true);store42()}
 function autoBudget(w=plane()){let q=stock(w);return !q.deadline||G.year>q.deadline?null:q}
 function manager(){
  let q=autoBudget();if(!q||q.budget<=0||!G.opts.dan||G.pills[2]>=q.target||!G.staff||!get(G.staff[1]))return;
  if(!G.people.some(h=>h.pillJob22?.j===2)&&G.herb>=herbs(2)+5*G.reserve&&G.core>=2+G.reserve){
   let before=G.core;if(startPillJob22(2,true)&&G.core<before)q.budget--
  }
 }
 function info(s){return escape41(s)}
 return {state,A,wld,here,get,ref,enter,birthStep,afterCross,theory,choose,studied,exit,demand,setting,rolls,stock,clampGrant,autoMaterials,account,decade,make,master,prod,annual,reserve,setReserve,manager,append,autoBudget}
})();
// 战斗侧只接收当前队伍，不切换地图、库存、场景或全局队列。
const Ops42=(()=>{
 const s=Y42.state,who=Y42.get,ward=(h,f)=>h.hp&&strikeOK(h,f);
 const same=(h,v)=>h&&v&&h!==v&&!v.fallen&&h.world===v.world&&(spouse14(h)===v||G.novices[h.i-6]?.teacher===v.i||G.novices[v.i-6]?.teacher===h.i);
 const squad=f=>f.team.map(i=>G.people[i]).filter(h=>h&&h.hp>0&&!h.fallen);
 function policy(f){return G.y42?.battle?.[f.id]||0}
 function threshold(f){
  let mode=policy(f);if(mode===1)return .38;if(mode===2)return .17;
  let people=squad(f);return people.length&&people.every(h=>temper(h)===4)?.32:people.length&&people.every(h=>temper(h)===5)?.19:.22
 }
 function attack(f,h){
  if(!ward(h,f))return 0;
  let team=squad(f).filter(v=>ward(v,f));if(team.length===2&&f.team.length===2&&team.every(v=>v.lv===f.enemyLv))return 1.045;
  return 1
 }
 function protect(h,f,damage){
  if(!f||f.phase!=='交战'||!f.team.includes(h.i)||!ward(h,f)||h.lv!==f.enemyLv)return damage;
  let rel=f.team.some(i=>same(h,G.people[i])&&ward(G.people[i],f));
  let shield=f.protect42>G.time&&f.shield>0;
  let saved=Math.floor(damage*((f.team.length===1?.045:rel?.035:0)+(shield?.035:0)));
  if(shield)stat41(f).blocked=(stat41(f).blocked||0)+Math.floor(damage*.035);
  if(f.sponsored42&&f.allyUntil49>=G.time){let assist=Math.min(Math.max(0,damage-saved-1),Math.floor(damage*.035));saved+=assist;stat41(f).allied49=(stat41(f).allied49||0)+assist}return Math.max(1,damage-saved)
 }
 function carrier(a,b){return squad(a).filter(h=>ward(h,b)&&ward(h,a)&&h.sp>=mind15(h)*.04&&h.mp>=maxi15(h)*.06&&h.hp/hpmax(h)>=(temper(h)===4?.45:temper(h)===5?.18:.28)).sort((h,k)=>Number(temper(k)===5)-Number(temper(h)===5)||k.hp/hpmax(k)-h.hp/hpmax(h))[0]}
 function support(a,b,dt){
  let q=a.relay42,h=carrier(a,b);if(!h||!b.mob.some(m=>m.hp)){delete a.relay42;a.help=null;return false}
  if(!q||q.to!==b.id||q.i!==h.i){
   let limit=Math.min(3,Math.max(.45,Math.hypot(a.cx-b.cx,a.cy-b.cy)/180));
   q=a.relay42={...Y42.ref(h),to:b.id,eta:G.time+limit,at:G.time};
  }
  if(G.time<q.eta)return false;
  delete a.relay42;h.mp-=.06*maxi15(h);h.sp-=.04*mind15(h);h.cd+=.38;stat41(a).aided=(stat41(a).aided||0)+1;return true
 }
 function ended(f,win){
  for(let v of G.fronts){
   if(v.help===f.id||v.relay42?.to===f.id){v.help=null;delete v.relay42;delete v.arc}
   for(let m of v.mob||[])if(m.chain!=null&&f.team.includes(m.chain)){delete m.chain;delete m.pulse}
  }
  delete f.relay42;delete f.arc;f.help=null;
  let t=stat41(f);t.ids=f.team.map(i=>Y42.ref(G.people[i]));
  for(let id of f.team){let h=G.people[id];if(!h)continue;
   let r=Y42.A(h);if(win&&ward(h,f)&&(f.type===2||!r.best))r.best=G.year+' 年 '+planes[plane()]+' · '+(f.type===2?bossName(f):level11(f.enemyRank)+' 巡猎')+' · 同队有效主击 '+pretty13(t.hero);
   if(win&&ward(h,f)&&f.type===2){let j=partner40(h);if(j>=0&&can40(h,f.enemyRank)){let p=seed40(j);p.kings42=(p.kings42||0)+1}}
  }
  let q=Y42.stock(plane()),a=q.agreement;if(win&&a&&a.until>=G.year&&a.usedAt===f.fight42&&f.sponsored42&&a.help>0){Hall49.payout(f,a);f.sponsored42=false}
 }
 function aid(f){let q=G.y42?.areas?.[plane()]?.agreement;
  if(!q||q.until<G.year||f.type!==2||f.remoteWorld23!=null)return;
  if(grudge16(q.d)>0||!G.treat14?.[q.d]){q.until=G.year-1;return record41('盟约','因结怨或友盟解除，协防终止')}
  let n=G.npcs15.slice(q.d*8,q.d*8+8).find(v=>!v.rest&&v.lv>=f.enemyLv&&step11(v)>=f.enemyRank);
  if(!n||q.last===G.year)return log('盟军未到 · '+(!n?'无合阶修士':'本年已出援'));
  q.last=G.year;q.usedAt=f.fight42;f.allyUntil49=G.time+1.6;f.sponsored42=true;q.help++;f.shield=Math.max(f.shield||0,1.6);log(n.name+' 出援，开战护阵 1.6 秒')
 }
 function duel(d,k,u,v,same,spell){
  if(!same||!d.animals42||d.rift17||d.death16||u.hits%3!==1)return;
  let p=d.animals42[k];
  if(!p||p.r<v.rank)return;
  spell.mult+=.08+.02*p.g;
  if([0,9].includes(p.kind))d.hp[k]=Math.min(u.hp,d.hp[k]+Math.floor(.03*u.hp));
  if([6,5,11].includes(p.kind))u.mp=Math.min(u.maxMp,u.mp+.04*u.maxMp);
  if([2,3,10].includes(p.kind))u.guard=Math.max(u.guard||0,.07)
 }
 function matches(pair){
  if(!G.y42?.petsDuel)return null;
  let a=pair.map(o=>{let h=o.i!=null&&who(o.i),j=h?partner40(h):-1,p=j>=0&&seed40(j);return p&&{kind:kind40(j),g:p.grade40,r:effective41(h,p)}});
  return a.every(Boolean)?a:null
 }
 function smart(h,u){if(h.next15!=null||!h.policy41)return -1;
  let hp=h.hp/hpmax(h),boss=F.type===2,urgent=hp<.35;
  let pri=urgent?[7,3]:F.warn>0?[2,3,8]:u.mp<u.maxMp*.3?[1]:u.sp<u.maxSp*.35?[8]:[];
  for(let k of pri){let e=u.gear[k];if(!e||W49.skip(u,e)||u.off[k]||u.lv<gearMinLv22(e))continue;
   let [m,g]=itemCosts15(u,k);if(u.mp>=m&&u.sp>=g)return k}
  if(!boss&&u.mp<.46*u.maxMp)return -2;return -1
 }
 function prepare(h,u){
  if(h.next15!=null||!h.policy41)return;
  let cap=h.road42?.toolFloor||0,save={...u.off};
  for(let e of u.gear)if(e){
   let [m,a]=itemCosts15(u,e.k);
   if((F.type!==2&&m>u.maxMp*.24)||(F.type===2&&!F.warn&&itemTraits15(e).stun)||(u.mp-m<u.maxMp*cap/100&&![1,7,8].includes(e.k)))save[e.k]=true
  }
  u.off=save
 }
 function noteAct(h,u,act,cmd){
  let r=stat41(F);if(act.k<0){
   let k=cmd>=0?cmd:11,[m,g]=k===10?[0,0]:itemCosts15(u,k===11||u.gear[k]?k:11);
   let why=cmd===-2?'保留法力':k===10?'符不足':u.off[k]?'已禁用':k<10&&!u.gear[k]?'空槽':h.mp<m?'法力不足':h.sp<g?'神识不足':'主动回气';
   r.reason=names(h.i)+' · '+why
  }
  if(act.k>=0&&act.k<10&&u.sp>=u.maxSp*.6&&act.traits?.stun&&F.warn>0&&F.type===2&&h.lv===F.enemyLv){
   F.warn=0;F.ultTimer=4.8;u.sp-=u.maxSp*.08;r.cuts=(r.cuts||0)+1;effect(h,'洞察破招',gold)
  }
 }
 function sigil(h){return !h?.road42?.mend||h.sigil?.dur>25}
 function season(h){return h.lv>=4&&!h.world&&G.link14?1:h.world===1&&h.lv>=5?1+.08*(h.lv-4):h.world===2?1.32+.08*(h.lv-8):1}
 return {threshold,attack,protect,carrier,support,ended,aid,duel,matches,smart,prepare,noteAct,sigil,season,same}
})();
// 三界问道 · 掌门案头。展示层只读战斗公式，不消耗随机数。
function fold42(title,html,id=''){return '<details class="fold41" '+(id?'id="'+id+'"':'')+'><summary>'+title+'</summary>'+html+'</details>'}
function links42(a){return '<div class=links41>'+a.map(v=>btn(...v)).join('')+'</div>'}
function urgent42(){
 let out=new Map(),s=G.y42?.later||{};
 for(let x of decisionTargets34().sort((a,b)=>b.priority-a.priority)){
  if(s[x.go]>G.year)continue;
  if(out.has(x.go)){out.get(x.go).many++;continue}out.set(x.go,{...x,many:1})
 }return [...out.values()]
}
function inbox42(){
 let q=urgent42(),s=Y42.state(),k=q.filter(x=>x.priority>=80).length;
 panel('决策 · '+k+' 件紧要',heading41(plane(),q.length?'先办临期与不可逆事项':'眼下无需干预','第 '+G.year+' 年',para('同一处理入口合并显示，情况解除后自动销案。'))+
 Hall49.heirs()+q.map((x,i)=>card('<b class="'+(x.priority>=80?'warn41':'')+'">'+x.title+(x.many>1?' 等 '+x.many+' 件':'')+'</b>'+para(x.detail)+group(btn(x.label,x.go,true)+btn('延后一年','later42('+i+')')))).join('')+
 group((Object.keys(s.later||{}).length?btn('恢复延后事项','later42(-1)'):'')+btn('全部决策','decisionCenter34()')))
}
function later42(i){let s=Y42.state();if(i<0)s.later={};else{let a=urgent42()[i];if(a)(s.later??={})[a.go]=G.year+1}save(true);inbox42()}
function deck42(p=0){
 let pages=[['山门','三界调度','domains42()','峰主委托','store42()','弟子名册','peopleMenu()','三峰议事','summits17()','问道生平','memory42()','百工与账簿','store42(2)'],['征战','阵法与支援','combat42()','万灵寻踪','menu40()','地图机缘','atlas42()','仙盟与恩怨','clans42()','实战回顾','replay41()','空间节点','node14()'],['典藏','三界榜单','hall14()','藏经阁','manual(0)','宗门春秋','collect41()','唯一归属','vault42()','长生卷','epilogue41()','存档管理','saveManager14()']];
 let s=pages[p],a=[];for(let i=1;i<s.length;i+=2)a.push([s[i],s[i+1]]);
 panel('掌门手札',group(pages.map((v,i)=>btn(v[0],'deck42('+i+')',p===i)).join(''))+links42(a)+group(btn('提醒与显示','options42()')+btn('宗门事务','hub()')))
}
function road42(h,brief=false){
 let r=h.road42,ten=r?.ten?.at(-1),rate=Math.round(h.path41?.rate||0),gap=Math.max(0,limit(h)-h.xp),n=rate?Math.ceil(gap/rate):0;
 let cap=h.world===2?'道祖后期':h.world===1?'渡劫后期 · 圆满飞升':G.link14?'化神后期 · 通脉增益已生效':'化神初期 · 探索节点可解';
 let wait=injured(h)?'养伤 '+leftYears(h)+' 年':h.deep19?label19(h.deep19)+' · '+(h.deep19.end-G.year)+' 年后出关':sealed(h)?block14(h):!gap&&h.sub===2?(Y42.demand(h)||'待渡劫'):!gap?'待晋阶 · 检查灵石':n?'约 '+n+' 年圆满'+(n>=remaining(h)?' · 先延寿':''):'积累修为中';
 let diff=ten?G.year-ten.y:0,f=h.line!=null?G.fronts[h.line]:null;
 let line=diff?'近 '+diff+' 年　升 '+Math.max(0,step11(h)-ten.k)+' 阶 · 历战 '+Math.max(0,(h.battles||0)-ten.b)+' 场':'本世初记 · '+ways[temper(h)];
 if(f?.enemyRank!=null)line+=' · 正对阵 '+(f.type===2?bossName(f):level11(f.enemyRank)+'妖兽');
 return para(line)+(brief?'<b>'+escape41(wait)+'</b>':para('上限 '+cap)+(r?.new?para(r.at+' 年 · '+r.new):'')+para('下一步 · '+escape41(wait))+Hall49.support(h))
}
function notice42(k,msg){
 if(!G.y42?.stops?.[k]||paused||patrolContext23!==null)return;
 paused=true;$('pause').textContent='▶';note(msg+' · 已暂停，点 ▶ 继续')
}
function planBook42(h){
 let known=Object.keys(G.shelf14).map(Number).filter(j=>codex13[j]&&available13(h,j)&&(h.skills[j]||0)<5);
 return known.map(j=>({j,s:Y42.theory(h,j,true)})).filter(z=>z.s.points>0&&z.s.delta>0).sort((a,b)=>b.s.delta-a.s.delta)
}
function career42(i){
 let h=Y42.get(i);if(!h)return memory42();let d=h.deep19,r=h.road42,a=planBook42(h).filter(x=>!h.pins14?.[codex13[x.j].slot]&&d?.j!==x.j).slice(0,3);
 let rem=remaining(h)-(d?d.end-G.year:0),z=a.map(({j,s})=>{
  let y=studyYears19(h,j);rem-=y;
  return card('<b>'+roles14[codex13[j].slot]+' · '+books[j]+'</b>'+para(s.parts.join('　')||'能力已达上限')+para(y+' 年 · '+(rem>0?'届时余寿 '+rem+' 年':'寿元危险，先延寿'))+btn('对比并研习','sutra13('+i+','+j+')'))
 });
 let kind=temper(h),info=kind===4?'同队皆谨慎时，三成二血量即求退。':kind===5?'全队好战时追至一成九血量，不越大境界。':kind===2?'优先研习高阶功法。':'全员同阶时单人闪避、双人合击，三人可布阵。';
 panel('问道 · '+names(i),heading41(h.world,stage(h)+' · 余寿 '+remaining(h)+' 年',ways[kind]+' / '+(r?.master||'山中修行'),road42(h))+quick42(h)+card(rootExplain(h.bio)+para(info)+para('本事已持续 '+Math.max(0,G.year-(r?.since||G.year))+' 年 · 候队超时疏通 '+(r?.unstuck||0)+' 次'))+
 (d?card(progress19(h)+para('结束时余寿 '+(remaining(h)-d.end+G.year)+' 年')+(['qi','book','sense'].includes(d.kind)?group(btn('应急出关','emergencyExit42('+i+')')):'')):'')+
 group(btn('培养安排','cultivationPlan34('+i+')',true)+btn('传承','manual('+i+')')+btn('延寿','fateBook('+i+')'))+
 marked42(h)+'<h3>研修建议 · 依当前收益排列</h3>'+para('按现有藏书推算，不替换锁定槽。各卷独立比较，学成后重排。')+(z.join('')||para('当前没有增益更高的可用书卷。可前往秘境寻书。')))
}
function emergencyExit42(i,ok=false){
 let h=Y42.get(i),d=h?.deep19;if(!d||!['qi','book','sense'].includes(d.kind))return;
 if(!ok)return panel('中止 · '+label19(d),card(para('保留已积累的修为。损失 '+(G.year-d.start)+' 年研修进度，不退典籍，不增长层数与神识。八年内不再自主闭关。')+group(btn('继续闭关','career42('+i+')',true)))+group(btn('放弃进度，立即出关','emergencyExit42('+i+',true)')));
 if(d.march42)delete Y42.stock(h.world).march;delete h.deep19;h.mode='闲逛';h.timer=.3;h.after19=G.year+8;chapter(h,'应急出关 · 保留修为');save(true);career42(i)
}
function compareBook42(h,j){
 let v=Y42.theory(h,j,true),b=G.y42?.authors?.[j],r=G.bookHistory14?.[j],a=codex13[j],y=studyYears19(h,j),old=slot14(h,a.slot);
 let who=G.people.filter(t=>!t.fallen&&t.skills?.[j]),best=G.people.filter(t=>!t.fallen&&available13(t,j)&&remaining(t)>studyYears19(t,j)).map(t=>[t,Y42.theory(t,j,true).delta]).sort((a,b)=>b[1]-a[1])[0];
 return card('<b>对比 '+(books[old]||'空槽')+' · '+y+' 年</b>'+para(v.parts.join('　')||'数值无提升')+para((v.waste?'部分增益溢出 · ':'')+(remaining(h)<=y?'寿元不足，暂缓':('完成后余寿 '+(remaining(h)-y)+' 年'))+(best&&best[1]>0?' · 宜传 '+names(best[0].i):''))+
 (known14(j)?para('初获 '+(r?r.year+' 年 '+r.source:G.shelf14[j])+' · 传授 '+(b?.teacher?.n||'宗门')+' · 最深 '+(b?.best?b.best.n+' '+b.best.nv+' 层':'未记')+' · 末传 '+(b?.last?.n||'无')):'')+
 (who.length===1&&remaining(who[0])<30?'<b class=warn41>仅余一位传人，尽快另择弟子研习。</b>':''))
}
function memory42(n=0){
 let a=Y42.state().life||[],v=a[n],h=v&&G.people[v.i],same=h&&(h.rounds||0)===v.g;
 panel('长灯 · 历世传记',(!v?card('尚无离世记录。可在命簿查看在世弟子的寿元。'):heading41(plane(),escape41(v.n)+' · '+level11(v.top)+'期',v.y+' 年 · 第 '+(v.g+1)+' 世',para(v.reason+' · 享年 '+v.age+' 岁'))+
 card(para('道侣 '+v.mate+' · 契宠 '+(list40[v.pet]||'无'))+para('弟子 '+(v.pupils?.join('、')||'无')+' · '+(v.master||'未授名师'))+para(v.battle)+para('本命 '+v.art+' · 重修随身保留，其他战利品查归属簿')+v.notes.map(x=>para(escape41(String(x)))).join(''))+
 group((same?btn('命簿与轮回','fateBook('+v.i+')',true):'')+btn('归属簿','vault42()')))+group(btn('轮回殿','family()')+a.map((e,j)=>btn(e.y+'·'+e.n,'memory42('+j+')',j===n)).join('')))
}
function secondLife42(i,v){
 let h=G.people[i];if(!h?.departed)return;
 panel(v?'夺舍重修':'转世投胎',card(para('均保留血脉、本命与根基伤势、功法和百业。道侣、队伍、旧契约不继承。')+para('转世 · 免费，重返练气初期，重掷灵根与天命，保留一项旧天命。')+para('夺舍 · 3 仙晶，保留天资，回落两个大境界。两条路都从十八岁重修。')+btn('暂留轮回殿','fateBook('+i+')',true))+group(btn(v?'消耗 3 仙晶夺舍':'确认轮回','reborn('+i+','+v+')')))
}
let undo42;
function signature42(h){return JSON.stringify([h.gear,G.bag,personalGear24(h),h.off15,h.keep15])}
function organize42(h){
 let pre=[h.gear.slice(),G.bag.slice(),personalGear24(h).slice()],owners=pre.flat().map(e=>e?.personalOwner24),v=optimize(h);
 if(v)undo42={h,y:G.year,t:G.time,pre,owners,post:signature42(h)};return v
}
function revert42(i){
 let h=Y42.get(i),a=undo42;if(!a||h!==a.h||G.year!==a.y||G.time!==a.t||signature42(h)!==a.post||!canChangeGear22(h))return note('物品或时间已变化，无法撤销');
 let [b,c,d]=a.pre;h.gear=b;G.bag=c;let list=personalGear24(h);list.splice(0,list.length,...d);
 a.pre.flat().forEach((e,i)=>{if(e){if(a.owners[i]==null)delete e.personalOwner24;else e.personalOwner24=a.owners[i]}});
 undo42=null;save(true);profile(i);note('已恢复整理前的法器')
}
function estimate42(h,e){
 let u=stats15(h),gear=u.gear.slice();gear[e.k]=e;u.gear=gear;
 let [m,x]=itemCosts15(u,e.k),a=Math.floor(u.mp/Math.max(1,m)),b=Math.floor(u.sp/Math.max(1,x)),t=itemTraits15(e);
 return '<b>'+e.name+' · '+pretty13(estimate15(h,e))+'</b>'+para('一击耗 '+m+' 法 / '+x+' 识 · 可连发 '+Math.min(a,b)+' 次 · '+(a<=b?'法力':'神识')+'先竭')+para((t.guard?'护体 '+t.guardTime.toFixed(1)+' 秒':t.heal?'应急治疗':t.stun?'破招控场':t.mpReturn?'回法续战':t.spReturn?'回神':'瞬发输出')+' · '+(canWear(h,e)?'可用':'境界未达')+' · 不计暴击和返还')
}
function tools42(h,e){
 let options=G.bag.filter(x=>x.k===e.k).sort((a,b)=>estimate15(h,b)-estimate15(h,a)).slice(0,4);
 return W49.threshold(h,e)+fold42('同槽比较 · '+options.length+' 件',card(estimate42(h,e))+options.map(x=>card(estimate42(h,x))).join('')+para('同一修士对同阶无减伤目标，仅比较催动，不叠加常驻装备或套装。'))
}
function supplies42(h){
 let u=stats15(h),m=u.mp,b=u.sp,w=[],r=Y42.A(h),s=h.sigil;u.preview42=true;
 for(let j=1;j<=3;j++){let a=choose15(u,(h.strike||0)+j,h.hp/hpmax(h),j===1?h.next15??-1:-1);w.push(a.name)}
 return card('<b>三轮推演 · '+w.join(' → ')+'</b>'+para('净耗 '+Math.round(m-u.mp)+' 法 / '+Math.round(b-u.sp)+' 识 · 余 '+Math.floor(u.mp)+' / '+Math.floor(u.sp))+para('按当前血量、袋内次序，不计暴击、战中回补和临场换招。神识六成以上时控器可破妖王蓄力。')+
 group(btn('智能留法 '+(r.toolFloor||0)+'%','reserve42('+h.i+',0)')+(s?.bound?btn('托修 '+(r.mend?'开':'关'),'reserve42('+h.i+',1)',!!r.mend):''))+
 (s?.bound?para('本命耐久 '+s.dur+' · 托修开启后 ≤25 停用。空闲年结消耗 5 铁 2 核，根基另需 2 髓 10 草。'+(s.dur<=25?'缺铁 '+Math.max(0,5-G.ore)+' / 核 '+Math.max(0,2-G.core):'')):''))
}
function reserve42(i,k){let h=Y42.get(i);if(!h)return;let a=Y42.A(h);if(k)a.mend=!a.mend;else{a.toolFloor=((a.toolFloor||0)+20)%80;if(a.toolFloor)h.policy41=1}save(true);profile(i);let e=$('gearMore41');if(e)e.open=true}
function filters42(j,w,m){
 let p=seed40(j),h=G.people[p?.owner17],rank=G.fronts.find(f=>f.phase==='交战')?.enemyRank??0;
 if(m===1)return !!p;
 if(home40(j)!==w)return false;
 return !m||m===2&&j<30||m===3&&j>=30||m===4&&p&&!h||m===5&&p&&j<30&&p.trust>0&&(!h||h.lv>=1)&&(!G.people[view40[2]]||partner40(G.people[view40[2]])===j&&G.people[view40[2]].lv>=1)||m===6&&h&&can40(h,rank)||m===7&&j<30&&!petStock41(j)&&stars40(j)<5||m>=8&&kind40(j)===m-8
}
function capture42(j,p,h){
 let w=home40(j),z=petZone(j),a=j<30,b=petBoss(j),bug=Object.keys(G.bugs17).length>0;
 let count=list40.slice(w*10,w*10+10).filter((_,i)=>petZone(i)===z&&petBoss(i)===b).length;
 let info=a?petPlace(j)+' · 同类胜场足迹率 '+(100/count).toFixed(1)+'% · '+(!petStock41(j)?'缺足迹':G.pills[3]<(b?2:1)?'缺诱灵丸':'材料齐备'):'人灵仙三界各自掉落 · 首次异虫必掉，后续普通 23%、秘境 52%、妖王 75%。当前指定种 '+(j%10>=7?'仅秘境或妖王':('普通 '+((bug?23:100)/7).toFixed(1)+'%'))+'，秘境 '+(bug?5.2:10)+'%，妖王 '+(bug?7.5:10)+'%';
 let pool=G.people.filter(v=>!v.fallen&&v.world>=w&&partner40(v)<0&&!busy40(v)).sort((l,r)=>p?matchPet41(r,j)-matchPet41(l,j):step11(r)-step11(l));
 let old=p?.past42,m=old&&G.people[old.i],meet=m&&!m.fallen&&m.rounds>old.g&&partner40(m)<0&&!h;
 return fold42('寻踪与历任契主 · '+(a?charts[w][0][z]:'异虫'),para(info)+para('本界敌阶 '+level11([0,15,27][w])+' 至 '+level11([G.link14?14:12,26,35][w])+' · '+(pool.length?'推荐 '+names(pool[0].i):'暂无空位'))+
 group(btn('定位驻地',w===plane()?'regions('+(a?z:-1)+')':'world41('+w+')')+btn('合阶寻踪','Hall49.guide('+j+')')+btn('继续孵化','menu40('+w+')')+(!stars40(j)?btn('标记目标','collectTarget42('+j+')'):''))+
 (p?para('随行 '+(p.years41||0)+' 年 · 斩王 '+(p.kings42||0)+' 次 · 救急 '+(p.saves42||0)+' 次')+(p.bonds42||[]).map(e=>para(e.n+' 第'+(e.g+1)+'世 · '+e.y+' 年 · 救急 '+e.s+' · 斩王 '+e.k)).join(''):'')+(meet?group(btn('与转世的'+names(m.i)+'重逢','pact40('+j+','+m.i+')',true)):''))
}
function bonds42(h,p,out=false){
 let v={y:p.years41||0,k:p.kings42||0,s:p.saves42||0},a=p.start42;
 if(out){for(let k in v)v[k]-=a?.[k]||0;let e={...Y42.ref(h),...v};Y42.append(p.bonds42??=[],e,12);p.past42=e;delete p.start42}
 else p.start42=v
}
function creature42(w){
 let q=Y42.stock(w),a=q.enc;if(!a||a.done||a.end<G.year)return '';
 let label=['灵兽迁徙','灵潮奇遇','无伤救助','妖王遗孤'][a.kind],cond=['备 12 灵草','灵潮期间或消耗 3 妖核','气血全满，备 6 灵草','本世斩过妖王'][a.kind];
 return group(btn(label+' · '+list40[a.j]+'　'+(a.end-G.year+1)+' 年','encounter42('+w+')',true))+para(cond+' · 需 8 灵印')
}
function encounter42(w,i=-1){
 let q=Y42.stock(w),d=stock41(w),a=q.enc;if(!a||a.done||!d||a.end<G.year||q.story)return note('当前奇遇已结束或旧缘未了');
 let can=h=>h&&h.world===w&&canTakeTask14(h)&&free19(h)&&(a.kind!==2||h.hp>=hpmax(h))&&(a.kind!==3||h.path41?.kings>0);
 if(i<0)return panel('山海奇缘',card(creature42(w)+para('派出空闲弟子，获得指定灵宠一星。善缘数年后会有回报。')+group(Y42.here(w).filter(can).map(h=>btn(names(h.i)+' · '+ways[temper(h)],'encounter42('+w+','+h.i+')')).join('')||'还没有符合条件的弟子')));
 let h=Y42.get(i),x=[12,0,6,0][a.kind],y=a.kind===1&&!climate41(w).name.includes('潮')?3:0;
 if(!can(h)||stars40(a.j)>=5||d.herb<x||d.core<y||G.seals40[w]<8)return note('资源不足、弟子忙碌或已经满星');
 a.done=true;d.herb-=x;d.core-=y;G.seals40[w]-=8;
 q.story={...Y42.ref(h),at:G.year+3+temper(h)%3,herb:temper(h)===3?12:6,sign:1+Number(h.sigil?.bound===true)+Number(!Object.values(G.debt16||{}).some(v=>v.v>0))};
 chapter(h,'救助 '+list40[a.j]+' · '+q.story.at+' 年后有缘再见');give40(a.j)
}
function domains42(){
 panel('三界 · 常驻与补给',planes.map((n,w)=>{
  let d=stock41(w),a=Y42.here(w),q=Y42.stock(w),b=a.slice().sort((a,b)=>step11(b)-step11(a))[0],z=a.filter(h=>patrolEligible23(h,w)),m=q.march;
  let short=d?['herb','core','ore'].map((k,i)=>[Math.max(0,[20,6,10][i]-d[k]),['草','核','铁'][i]]).filter(x=>x[0]>0).map(x=>x[1]+' −'+x[0]).join('　'):'';
  return heading41(w,n+' · '+a.length+' 人',b?stage(b)+' / 可出战 '+z.length+' 人':'尚无常驻',para(climate41(w).name+'　'+(d?short||'基础库存充裕':'尚未抵达')))+
  card(para([G.link14?'化神后期圆满飞升':'化神寻节点，贯通灵脉','渡劫后期圆满飞升','道祖后期圆满证道'][w])+group(btn('查看'+n,'world41('+w+')',true)+(b?btn(names(b.i),'career42('+b.i+')'):''))+
  (d?para('界令互斥 · 人口常驻时每五年结算采集')+group(['休养',['潜修 +7%','灵脉 +12%','道统 +16%'][w],['药园 +4 草','驻守 +2 核','参法 +4 卷'][w]].map((e,k)=>btn(e,'edict42('+w+','+k+')',(q.edict||0)===k)).join(''))+
  (w?group(btn(m?'商队 '+m.end+' 年归来':'跨界护运','march42('+w+')')):'')+creature42(w):''))
 }).join('')+group(btn('空间节点','node14()')+btn('飞升台','sky()')))
}
function edict42(w,k){if(!stock41(w)||![0,1,2].includes(k))return;Y42.stock(w).edict=k;save(true);domains42()}
function march42(w,i=-1){
 let d=stock41(w),a=Y42.here(w),q=Y42.stock(w),n=w*2+3,can=h=>h&&h.world===w&&canTakeTask14(h)&&free19(h)&&remaining(h)>n+4&&h.mode!=='做工'&&h.lv>=[0,4,8][w];
 if(!w||!d||q.march)return note('尚未开放或商队在途');
 if(i<0)return panel('护运 · '+planes[w]+'往返'+planes[w-1],card(para('至少一位修士留守。备 12 草 3 核，用时 '+n+' 年。占用闭关时段，沿途潜修，归来得本界 6 灵印。中断或离世不返还补给。')+group(a.filter(can).map(h=>btn(names(h.i)+' · 归来余寿 '+(remaining(h)-n),'march42('+w+','+h.i+')')).join('')||'暂无空闲护送人选')));
 let h=Y42.get(i);if(!can(h)||a.filter(v=>v!==h&&v.hp>0&&!injured(v)).length<1||d.herb<12||d.core<3)return note('补给或留守人手不足');
 d.herb-=12;d.core-=3;q.march={...Y42.ref(h),end:G.year+n,reward:6};start19(h,'qi',n,0,false,true);h.deep19.march42=true;save(true);domains42()
}
function combat42(){
 let a=Y42.state();
 panel('阵前 · 决策与援军',heading41(plane(),'出村兵法',planes[plane()]+' / '+(G.autopull?'自动撤回已开':'当前仅手动撤退'),para('单人同阶闪避 4.5% · 双人同阶合击 +4.5% · 三人合阶方能结阵。'))+
 G.fronts.slice(0,capacity()).map(f=>{
  let formation=forms20[formWanted20(f)],missing=f.team.filter(i=>G.people[i].lv<formation.lv),t=f.relay42,ids=f.team.map(i=>G.people[i]);
  return card('<b>'+titles[f.id]+'队 · '+f.phase+'</b>'+para((ids.map(h=>names(h.i)).join('、')||'尚未编队')+'　'+formation.name+(f.team.length!==3?'缺 '+(3-f.team.length)+' 人':missing.length?' · '+missing.map(names).join('、')+' 未达 '+realm[formation.lv]:' · 可用'))+
  (t?para('→ 支援 '+titles[t.to]+'队 · '+Math.max(0,t.eta-G.time).toFixed(1)+' 秒 · 消耗 6% 法、4% 识及 0.38 秒冷却'):'')+
  ids.map(h=>para(names(h.i)+' · '+(partner40(h)<0?'未契约':can40(h,f.enemyRank??0)?spell40(partner40(h))+' · '+info40[kind40(partner40(h))]:'灵宠未达敌阶'))).join('')+
  group(['常规求援','谨慎撤退 38%','追击至 17%'].map((n,j)=>btn(n,'stance42('+f.id+','+j+')',j===(a.battle?.[f.id]||0))).join(''))+
  (ids.length?group(btn('跟随','watch('+f.id+')')+btn('调整原队','reteam42('+f.id+')')):''))
 }).join('')+group(btn('出征','warRoom()',true)+btn('研习阵法','formationMenu()')+btn(a.petsDuel?'约战可带宠':'切磋禁宠','stance42(-1,0)'))+
 fold42('协战规则与十王预警',para('切磋不掉袋。约战可带宠时，双方都有契宠且同境才生效，每三击检查协攻。秘境另按回复、破甲、控制结算。')+
 [...bossTraits41.slice(0,9),'裂穹 · 吞霞'].map((b,i)=>para('<b>'+['赤角鹿王','焚天龙君','玄霜麟王','九尾灵尊','幽冥蛟王','碧鳞妖圣','太初麒麟','烛日金乌','混沌天龙','裂穹吞霞犼'][i]+'</b> '+b+' · '+['留护体挡延迟','回法后连击','神识留六成破招','携带返识器','控场压制汲取','蓄力结束再破甲','先释放阵势','延后回法','打断阵势扰乱','保留神识化解吞霞'][i])).join('')))
}
function stance42(i,j){let s=Y42.state();if(i<0)s.petsDuel=!s.petsDuel;else(s.battle??={})[i]=j;save(true);combat42()}
function reteam42(i,report=false){
 let a=report?G.reports41?.[i]?.s?.ids:G.fronts[i]?.team.map(i=>Y42.ref(G.people[i]));
 if(!a?.length||a.some(o=>Y42.get(o.i,o.g)?.world!==plane()))return note('本界队员不齐，请先切换驻地');
 G.focus=a.map(o=>o.i);save(true);warRoom()
}
function atlas42(m=0){
 let teams=plane()?[]:walkers16(),spots=plane()?[]:spots16(),rows=[];
 if(m!==2)for(let u of G.herds.filter(x=>!m||x.type===2)){
  let t=teams.find(x=>goal16(x)===u),a=Y42.here().filter(h=>patrolEligible23(h,plane())&&cap11(h)>=u.rank);
  rows.push(card('<b>'+level11(u.rank)+'期 · '+(u.type===2?'妖王':wild()[u.type])+'</b>'+para('可战 '+a.length+' 人 · '+(t?sects14[t.d]+' 正在争夺'+Hall49.arrival(t,u):'暂无竞争者') )+Hall49.journey(u)+
  para('法器、妖核、足迹'+(u.type===2?'、高阶异虫':''))+group(btn('地图定位','locate16('+u.x+','+u.y+')')+btn('选择队伍','adjustPatrol41('+plane()+')'))))
 }
 if(m!==1)for(let p of spots){
  let t=teams.find(x=>goal16(x)===p);
  rows.push(card('<b>'+siteNames16[p.id]+' · '+(p.ready?'开放':'休整')+'</b>'+Hall49.journey(p)+para(t?sects14[t.d]+' · '+fieldName16(t)+' · '+Math.ceil(Math.max(0,Math.hypot(p.x-t.x,p.y-t.y)-42)/(26+(captain16(t)?.lv||0)*8))+' 秒抵达':'暂无竞争者')+group(btn('抢先','place16('+p.id+')',true)+(t&&p.ready?btn('协商','accord42('+t.k+','+p.id+')'):'')+btn('查看','locate16('+p.x+','+p.y+')'))))
 }
 panel('机缘 · '+charts[plane()][0][G.zone],group(['全部','妖王','奇遇'].map((n,i)=>btn(n,'atlas42('+i+')',m===i)).join(''))+para('往返按地图距离估算，未计交战。')+(rows.join('')||card('本界暂无此类机缘。'))+group(btn('切换驻地','regions()')))
}
function accord42(k,id,j=-1){
 let t=walkers16()[k],p=spots16()[id];if(!p?.ready||!t||goal16(t)!==p||G.fronts.some(f=>f.site16===id&&f.team.length)||G.order16===id)return note('机缘归属已变或本门已出发');
 if(j<0)return panel('会盟 · '+sects14[t.d],card(para('盟友共享可得 4 草。交易交付 10 典籍换 2 妖核。礼让可减 2 仇怨。对方均会取得此地收益。')+group(btn('盟友共享','accord42('+k+','+id+',0)')+btn('交易','accord42('+k+','+id+',1)')+btn('礼让','accord42('+k+','+id+',2)'))));
 if(j===0&&!G.treat14?.[t.d]||j===1&&G.scroll<10)return note('需已结盟或足够典籍');
 if(j===0)G.herb+=4;else if(j===1){G.scroll-=10;G.core+=2}else addDebt16(t.d,-2);
 grant16(t,id);closeSite16(p);idle16(t);record41('机缘',siteNames16[id]+' 归 '+sects14[t.d]+' · '+['共享','交易','礼让'][j]);save(true);atlas42(2)
}
function clans42(){
 let a=Y42.stock(0).agreement;
 panel('山河 · 宗门往来',heading41(0,'诸宗盟书','人界 36 宗',para('盟军每年最多出援一次，合阶才出阵。开战护阵 1.6 秒，胜场每累计减免队伍总气血的 3% 得 1 灵印，单场至多 2 枚。结怨自动失约。'))+
 group(btn('州域宗门','peers14()')+btn('仇怨与赔偿','ledger16()')+btn('切磋排名','hall14()'))+honor42()+
 fold42('盟约履历', (a?para(sects14[a.d]+' · '+(a.until>=G.year?'协防至 '+a.until+' 年':'已结束')+' · 累计减伤 '+(a.value49||0)+'，待结算 '+(a.credit49||0)):'')+(G.y42?.cases49||[]).map(t=>para(t.y+' 年 · '+sects14[t.d]+' 结怨 '+t.n+' · 提前解约')).join('')+btn('处理旧怨','ledger16()'))+
 Hall49.finds()+sects14.map((n,d)=>{
  let e=G.npcs15.slice(d*8,d*8+8),v=e.slice().sort((x,y)=>step11(y)-step11(x))[0],l=e.filter(x=>x.lastMatch42).sort((x,y)=>y.lastMatch42.y-x.lastMatch42.y)[0];
  return card('<b>'+n+' · '+(G.treat14?.[d]?'盟友':'仇怨 '+grudge16(d))+'</b>'+para((v?stage(v)+' · '+v.name:'')+(l?' · '+l.lastMatch42.y+' 年 '+l.name+(l.lastMatch42.win?' 胜 ':' 负 ')+l.lastMatch42.op:''))+
  group(btn('查看门人','school14('+[Math.floor(d/6),d%6,Math.max(0,G.star)]+')')+(G.treat14?.[d]?btn(a&&a.d===d&&a.until>=G.year?'协防至 '+a.until+' 年':'立协防约 · 30 年','treaty42('+d+')'):'')+(grudge16(d)>0?btn('止戈与比试','feud42('+d+')'):'')))
 }).join(''))
}
function treaty42(d,talk=false){
 let q=Y42.stock(0),a=q.agreement;if(plane())return note('请回人界议事');
 if(talk){if(grudge16(d)<=0||G.scroll<20)return note('仇怨已解或典籍不足');G.scroll-=20;addDebt16(d,-10);record41('和谈',sects14[d]+' · 仇怨 −10')}
 else{if(!G.treat14?.[d]||grudge16(d)||a&&a.until>=G.year)return note('已有有效盟约或双方不睦');q.agreement={d,until:G.year+29,last:-1,help:0};record41('盟约',sects14[d]+' · 三十年协防')}
 save(true);clans42()
}
function vault42(m=0){
 let rows=catalog.filter(x=>x.t>0&&(!m?worldUniqueOwned28(x.id):m===x.t));
 panel('唯一宝物 · 去向',group(['已现世','通天灵宝','玄天至宝'].map((n,i)=>btn(n,'vault42('+i+')',i===m)).join(''))+
 (rows.map(a=>{let n=worldRelicHolder28(worldRelicOwner28(a.id)),u=owner11(a.id)[0],v=G.hoard[a.id];
 return card('<div class=row>'+relicIcon39(a)+'<b>'+a.name+'</b><small>'+(u?names(u.i):v?'宗门宝库':n?n.name:'未现世')+'</small></div>'+para(a.gift.title+' · '+schoolName[a.k]+'专属')+
 ((v&&n)||v>1?'<b class=warn41>归属冲突，请从备份恢复</b>':'')+(u?btn('查看持有者','profile('+u.i+')'):''))
 }).join('')||card('本局还没有唯一宝物现世，首胜妖王后查看寻宝途径。'))+group(btn('十宝图鉴','gallery39(1,0)')))
}
function autoLine42(){
 let s=G.y42;if(!s?.lineage||G.year%5||spar15||riftActive14||G.year===s.lineYear||G.people.filter(h=>!h.fallen).length>=4)return;
 s.lineYear=G.year;let h=G.people.find(h=>h.departed);
 if(h){reborn(h.i,0,true);return}
 // Only one path may spend stones. Never use a player's existing shortlist.
 if(!recruitSettings45().enabled&&G.stoneWallet14[0]>=110)dynastyRecruit45(true);
}
function switch42(j,k=0){
 let q=Y42.stock(plane()),s=Y42.state();
 if(j===0){if(Y42.autoBudget())q.deadline=0;else{q.deadline=G.year+10;q.budget=3;q.target=3;G.opts.dan=true}}
 if(j===1){let a=q.lock??={},b=['herb','ore','core','pill'][k],cap=[10,5,2,1][k];a[b]=(((a[b]||0)/cap+1)%4)*cap}
 if(j===2){if(!s.lineage&&!k)return panel('托管香火',card(para('每五年审视宗门。不足四人先让一位离世弟子免费转世，重掷天资。无人待转世且初品至少 110 时，扣 45 招收一人，保留天骄席与候选。若已开启年度补招，由年度计划统一扣款，每年最多一人。不自动夺舍、追杀或冒险偷渡。')+btn('暂缓','store42()',true))+group(btn('授权自动转世和补员','switch42(2,1)')));s.lineage=!s.lineage}
 save(true);store42()
}
function txn42(kind,a,b){
 let x=b.qty??a?.price;if(!(x>0))return;
 let owner=u=>u==='player'?'宗门':u==null?'拍行':typeof u==='number'?G.npcs15[u]?.name||'客商':String(u);
 if(kind==='退款'||kind==='竞价托管'||kind==='成交')Y42.account(x,kind==='竞价托管'?owner(b.buyer):'拍行',kind==='退款'?owner(b.buyer):kind==='成交'?owner(a.seller):'拍行',kind+' · '+stoneNames14[b.grade??a.grade]+' #'+a.id)
}
function split42(g,qty){
 let n=G.stoneWallet14[g],z=Y42.reserve(g);
 if(![1,2,3].includes(g)||![1,10,50].includes(qty)||n-qty<z)return note('低于预留数量');marketChange22(g,qty);if(G.stoneWallet14[g]===n-qty){Y42.account(qty,'宗库','拆分',stoneNames14[g]+' → '+stoneNames14[g-1]+' ×'+qty*10);save(true)}store42(3)
}
function store42(k=0){
 let w=plane(),q=Y42.stock(w),s=Y42.state(),a=Y42.autoBudget(w),b= Math.max(0,3-G.pills[2]),x=herbs(2)*b,y=pillRecipes21[2].core*b,u=pillWorkers22(2),v=Y42.here(w);
 let forecast=needs42(w);let top=group(['峰务','百业','收支','灵石'].map((n,j)=>btn(n,'store42('+j+')',k===j)).join(''));
 let z='';
 if(!k)z=Hall49.duties()+heading41(w,'十年备劫 · 三人份',planes[w]+' / '+(a?'剩 '+(a.deadline-G.year)+' 年 · 预算 '+a.budget+' 炉':'可委托'),para('还缺 '+b+' 丹、'+forecast.herb+' 草、'+forecast.core+' 核 · '+(b?'优先安排'+forecast.work+' · ':'')+(u.length?'预计至多 '+b+' 个炉年':'暂无空闲丹师')))+
 card(para('额外委托最多三炉，备齐或到期即停。常规炼丹独立运行。')+group(btn(a?'停止委托':'委托丹峰','switch42(0)',true)+btn('安排人手','industry()'))+
 para('留给关键目标，普通自动生产及自动渡劫遵守底线。')+group(['草','铁','核','护劫丹'].map((n,i)=>btn('留 '+(q.lock?.[['herb','ore','core','pill'][i]]||0)+' '+n,'switch42(1,'+i+')')).join('')))+
 card(peaks17.map((p,i)=>{let list=v.filter(h=>peak17(h)===i).sort((a,b)=>step11(b)-step11(a));return '<div class=row><b>'+p[2]+' · '+(list.length?names(list[0].i):'暂无主事')+'</b>'+btn(['调兵','备药','契宠'][i],['combat42()','work(1)','keepers41()'][i])+'</div>'}).join(''))+
 card(para('香火托管 · 不足四人时优先免费轮回，其次招新。')+group(btn(s.lineage?'停止补员':'设置自动补员','switch42(2)',s.lineage)+btn('手动收徒','recruit()')))+group(btn('三峰议事','summits17()')+btn('库存账簿','ledger()'));
 if(k===1)z=group(btn('工坊排班','industry()',true))+trades.map((n,j)=>{
  let next=trades.filter((v,k)=>needs[k].includes(j)),staff=G.people.filter(h=>!h.fallen&&h.bio.trade===j);
  return card('<b>'+n+'　'+goodsL[j]+' ×'+G.stock[j]+'</b>'+Hall49.plan(j)+para((needs[j].map(i=>goodsL[i]+(G.stock[i]?'':'（缺）')).join(' + ')||'本地采集')+' → '+goodsL[j]+' → '+(next.join('、')||'行会与宗门'))+para(staff.length?staff.map(h=>names(h.i)+' '+(h.life.xp[j]||0)+' 工').join(' · '):'暂无专职'+(next.length?' · 下游缺料时停工':'')))
 }).join('');
 if(k===2)z=Hall49.audit()+card('<b>'+planes[w]+' · 百年投产</b>'+para('现存草 '+G.herb+' · 铁 '+G.ore+' · 核 '+G.core+' · 丹 '+G.pills.reduce((n,x)=>n+x,0))+(q.craft||[]).map(d=>para(d.i*100+1+'–'+(d.i+1)*100+' 年 · 草 '+d.h+' / 铁 '+d.o+' / 核 '+d.c+' · 丹 '+d.p+' 器 '+d.f+' · 失败 '+d.broken+' · 上品及以上 '+d.high+' · 耗丹 '+d.used+' · 十年抽样 '+(d.samples49||0)+' 次，缺丹 '+(d.low49||0)+' 次，积压 '+(d.high49||0)+' 次')).join(''))+
 fold42('珍品去向', (s.goods||[]).map(e=>para(e.y+' 年 · '+e.msg)).join('')||para('等待首件珍品'))+
 fold42('最近百笔 · 拆分、拍卖、津贴与继承',(s.ledger||[]).map(e=>para(e.y+' 年 · '+escape41(e.from)+' → '+escape41(e.to)+'　'+e.n+' '+escape41(e.msg))).join('')||para('暂无收付'));
 if(k===3){syncStoneWallet14();let need=Math.max(110,rankReserve27()+120,!G.link14?300:0);
 z=card('<b>近期周转 · '+need+' 初品</b>'+para('预留晋升、招新及破界中最大一笔。拆一得十，保留最后一枚极品。')+para(stoneSummary14()))+[1,2,3].map(g=>{
 let n=G.stoneWallet14[g],r=Y42.reserve(g),d=Math.min(n-r,Math.ceil(((g===1?need:veinReserve14(g-1))-G.stoneWallet14[g-1])/10));
 return card('<b>'+stoneNames14[g]+' ×'+n+'</b>'+para(d>0?'建议拆 '+d+' · 拆后余 '+(n-d):'无需拆分或已触及保留线')+group(btn('保留 '+r,'Y42.setReserve('+g+')')+[1,10,50].filter(x=>n-x>=r).map(x=>btn('拆 '+x+' 余 '+(n-x),'split42('+g+','+x+')',x===d)).join('')))
 }).join('')+btn('灵脉与开采','veinMenu14()')}
 panel('峰主理事 · '+planes[w],top+z)
}
function options42(){
 let q=Y42.state(),v=q.stops||{};q.p6??=true;
 panel('偏好与提醒',W49.prefs()+card('<b>遇到这些事时暂停</b>'+group(['极品出世','首件唯一','跨界飞升','坐化陨落'].map((t,i)=>btn(t+' '+(v[i]?'开':'关'),'toggle42('+i+')',!!v[i])).join('')))+
 card('<b>音画与易读性</b>'+group(['减闪','减震','隐去常规飘字','大字号','战斗声','环境声','事件声'].map((t,i)=>btn(t+' '+(q['p'+i]?'开':'关'),'toggle42('+(i+4)+')',!!q['p'+i])).join(''))+group(btn('音乐音量','musicMenu34()')+btn('闭关与托管','store42()')))+
 card(para('自愿在本机记录入门操作，包含游戏年、当前目标、点击的控件、首契与战败，不记录姓名和输入，也不上传。')+group(btn(q.observe?'停止记录':'开始记录','toggle42(11)',q.observe)+btn('查看记录','observation42()'))))
}
function toggle42(i){let q=Y42.state();if(i<4){let v=q.stops??={};v[i]=!v[i]}else if(i===11)q.observe=!q.observe;else q['p'+(i-4)]=!q['p'+(i-4)];css42();save(true);options42()}
function css42(){document.body?.classList?.toggle?.('large42',!!G.y42?.p3);document.body?.classList?.toggle?.('quiet42',!!(G.y42?.p0||G.y42?.p1))}
function observation42(){let q=Y42.state();panel('本机试玩记录',Watch49.view()+group(btn('清除记录','clear42()'))+(q.touches||[]).map(t=>para(t.y+'年 · 目标 '+t.g+' · '+escape41(t.text))).join(''))}
function clear42(){Watch49.clear();delete Y42.state().survey49;Y42.state().touches=[];save(true);observation42()}
function observe42(t){if(G.y42?.observe)Y42.append(G.y42.touches??=[],{y:G.year,g:goal41().i+1,text:t},150)}
document.addEventListener('click',e=>{if(!G?.y42?.observe)return;let b=e.target?.closest?.('button');if(b){let cmd=b.getAttribute('onclick')||'';observe42(cmd.split('(')[0].slice(0,28)||b.id||'快捷操作')}else if(e.target?.tagName==='CANVAS')observe42('地图触点')},true);
let ring42=0;
function cue42(battle=false){if(!toneCtx||!G.opts.sound||document.hidden||!G.y42?.['p'+(battle?4:5)]||toneCtx.currentTime<ring42)return;
 let a=toneCtx,t=a.currentTime,g=a.createGain(),o=a.createOscillator();ring42=t+(battle?.2:4);o.type=battle?'triangle':'sine';o.frequency.setValueAtTime(battle?480:960,t);o.frequency.exponentialRampToValueAtTime(battle?68:780,t+.08);g.gain.setValueAtTime(.03*W49.volume(battle?0:1),t);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.19)}
document.addEventListener('visibilitychange',()=>{last=0;livePetFx41.clear();if(document.hidden)toneCtx?.suspend?.()});
// 同门关系按世代校验，不以显示名寻人。
function kin42(i){
 let h=Y42.get(i);if(!h)return memory42();
 let s=h.road42||{},w=h.world||0,l=Y42.here(w).filter(v=>v!==h);
 panel('同道 · '+names(i),heading41(w,ways[temper(h)]+' · '+stage(h),'师承 / 道侣 / 同伴',para('师徒或道侣同队，同阶协防减伤 3.5%。独行同阶减伤 4.5%。'))+
 card(para('共同闭关 · 双方空闲且寿余超过 8 年，闭关 3 年。同门一起潜修，师徒或道侣还可互赠修行心得。')+para('送药 · 从本界药园支出 6 草 1 核，为受伤同门缩短一年，空间裂伤除外。')+para('托付 · 离世后从已有私产中转交至多 5 枚初品灵石。若继承者先离世，留在遗产中。')+(s.will?group(btn('撤回对 '+s.will.n+' 的托付','bondAct42('+i+',-1,2)')):''))+
 l.map(v=>card('<b>'+names(v.i)+' · '+stage(v)+'</b>'+para((Ops42.same(h,v)?'师门亲友 · ':'同门 · ')+v.mode+' · 余寿 '+remaining(v)+' 年')+group(btn('共修','bondAct42('+i+','+v.i+',0)')+(injured(v)?btn('送药','bondAct42('+i+','+v.i+',1)'):'')+btn('托付','bondAct42('+i+','+v.i+',2)')))).join('')+group(btn('个人灵石','personalMenu24('+i+')')+btn('道侣','ties()')))
}
function bondAct42(i,j,k){
 let h=Y42.get(i),v=Y42.get(j);if(!h)return;
 if(k===2&&j===-1){delete Y42.A(h).will;save(true);return kin42(i)}
 if(!v||v===h||v.world!==h.world)return note('需两名同界修士');
 if(k===2)Y42.A(h).will=Y42.ref(v);
 if(k===1){
  let d=stock41(v.world);if(!canTakeTask14(h)||!free19(h)||!injured(v)||v.riftRecovery14||!d||d.herb<6||d.core<1)return note('需空闲同门、普通伤势及足够草核');
  d.herb-=6;d.core--;recover12(v,1);chapter(v,names(i)+' 送药 · 伤期缩短一年')
 }
 if(k===0){
  if(![h,v].every(x=>x.world===plane()&&canTakeTask14(x)&&free19(x)&&remaining(x)>8&&x.mode!=='做工'&&x.xp<limit(x)))return note('请在本界选两位空闲、修为未满且寿元充足的同门');
  for(let [x,y] of [[h,v],[v,h]]){start19(x,'qi',3,0,false,true);x.deep19.peer42=Y42.ref(y);chapter(x,'与 '+names(y.i)+' 共修三年')}
 }
 save(true);kin42(i)
}
function lastWill42(h){
 let a=h.road42?.will;if(!a)return;let u=Y42.get(a.i,a.g),n=Math.min(5,personalWallet24(h)[0]);
 if(!u||u===h||!n||!personalDebit24(h,0,n,'临终托付'))return;
 if(!personalCredit24(u,0,n,'同门遗赠')){personalCredit24(h,0,n,'托付退回');return}
 Y42.account(n,names(h.i),names(u.i),'遗赠 · 初品');record41('遗赠',names(h.i)+' 托付 '+names(u.i)+' 初品灵石 ×'+n,u)
}
function sharedStudy42(h,d){
 if(!d.peer42)return;let v=Y42.get(d.peer42.i,d.peer42.g);
 if(v&&v.deep19?.peer42?.i===h.i&&v.deep19.end===G.year&&Ops42.same(h,v)){G.scroll+=2;record41('共修',names(h.i)+' 与 '+names(v.i)+' 共研 · 典籍 +2',h)}
}
function historyOf42(u){let n=u.i!=null?G.people[u.i]:G.npcs15[u.id],v=n?.lastMatch42;return v?para(v.y+' 年 · '+(v.win?'胜 ':'负 ')+v.op+(v.same?' · 同阶技艺':' · 跨阶论道')):para('暂无有效胜负')}
function feud42(d,k=0){
 if(!grudge16(d)||plane())return note('需在人界处理有效仇怨');
 let q=G.debt16[d];
 if(!k)return panel('止戈 · '+sects14[d],card('<b>仇怨 '+q.v+'</b>'+para('个人目标 '+(Y42.get(q.target)?names(q.target):'无')+' · '+(G.treat14?.[d]?'盟约存续':'无协防')+' · '+(q.until42>G.year?'停战至 '+q.until42+' 年':'未停战'))+
 para('和谈用 20 典籍化解 10 点。停战耗 8 典籍，追兵撤离十年。公开切磋胜出化解 15 点，败北化解 3 点，双方不掉袋。')+
 group(btn('和谈','treaty42('+d+',true)')+btn('十年停战','feud42('+d+',1)')+btn('赔偿 '+q.v*4+' 灵石','peace16('+d+')')))+
 card('<b>代表宗门公开比试</b>'+para('由同职双方各出一人，每十年一次。需在目标州，参赛者空闲。')+group(Y42.here(0).map(h=>btn(names(h.i)+' · '+stage(h),'settleFeud42('+d+','+h.i+')')).join(''))+btn('前往'+provinces[Math.floor(d/6)],'go14('+Math.floor(d/6)+')')));
 if(G.scroll<8||q.until42>G.year)return note('已停战或典籍不足');
 G.scroll-=8;q.until42=G.year+10;q.after=Math.max(q.after||0,G.time+60);if(G.hunt16?.d===d)G.hunt16=null;tale16(sects14[d]+' 停战十年');save(true);feud42(d)
}
function settleFeud42(d,i){
 let q=G.debt16[d],h=Y42.get(i),a=Math.floor(d/6);if(plane()||!q?.v||!h||a!==G.area14||h.world||q.lastArena42>G.year-10)return note('请先到目标州，且每十年只能比试一次');
 let k=school(h),n=G.npcs15[8*d+k];if(!n||n.rest>0||spar15)return note('对手正在休养');
 match14(a,i,0,k,d%6);if(spar15&&spar15.pair[1]?.id===n.id){spar15.feud42=d;q.lastArena42=G.year}
}
function entry42(j){
 let q=Y42.state(),a=q.collection??={seen:{}};if(a.seen[j])return;
 a.seen[j]=G.year;let n=Object.keys(a.seen).length;if((n===10||n===60)&&!a['at'+n]){a['at'+n]=G.year;record41('图鉴','收集 '+n+' 种灵宠 · 第 '+G.year+' 年')}
}
function collectTarget42(j){
 let s=Y42.state(),a=s.collection??={seen:{}};if(!stars40(j)){a.target=j;a.start=G.year;save(true);detail40(j);note('已标记寻踪目标')}
}
function petCount42(w=plane()){
 let a=G.y42?.collection,t=a?.target;
 let missing=list40.map((_,j)=>j).filter(j=>home40(j)===w&&!stars40(j)),cost=missing.reduce((n,j)=>n+price40(j),0);
 let route=missing.length?fold42(planes[w]+' · 缺 '+missing.length+' 种',para(w>G.open?'飞升后开放':'逐种兑换需 '+cost+' 枚本界灵印，尚缺 '+Math.max(0,cost-G.seals40[w])+' 枚。也可用本界妖核、灵草孵化，优先补齐。')+group(missing.map(j=>btn(list40[j]+' · '+price40(j)+' 印','detail40('+j+')')).join(''))):para(planes[w]+' · 全部收录');
 return route+(t==null?'':para('定向 '+list40[t]+' · '+(a.seen[t]?'已收集，用时 '+(a.seen[t]-a.start)+' 年':'已追踪 '+(G.year-a.start)+' 年')))+(!a?.at10?'':para('十种 · 第 '+a.at10+' 年'+(a.at60?'　全图鉴 · 第 '+a.at60+' 年':'')))
}
function marked42(h){
 if(!h)return '';
 let a=h.road42?.will;
 return (a?para('本世托付 · '+a.n):'')+group(btn('同门共修与托付','kin42('+h.i+')')+btn('关心的弟子','peopleMenu()'))
}
// 只读演出。镜头和粒子不参与战斗模拟，不写入存档。
let followed42=null;
const trail42=new WeakMap();
function pathArt42(h,x,y,a,time){
 let b=trail42.get(h),same=b&&b.world===plane()&&b.zone===G.zone&&time>=b.t&&time-b.t<.15&&Math.hypot(b.x-x,b.y-y)<55;
 let turn=same?Math.atan2(sin(a-b.a),cos(a-b.a)):0;
 let birth=same&&Math.abs(turn)<1.3?b.birth:time,age=Math.min(1,(time-birth)*4.2);
 let bank=Math.max(-.4,Math.min(.4,turn*.8+(same?b.bank*.79:0)));
 trail42.set(h,{t:time,x,y,a,world:plane(),zone:G.zone,birth,bank});return {age,bank}
}
function trackHero42(i){let h=Y42.get(i);if(!h||h.world!==plane())return h?world41(h.world):peopleMenu();closePanel();followed42=Y42.ref(h);follow=-1;zoom=1.35;draw()}
function camera42(){
 if(edit||spar15||modal||gesture)return;
 let h=followed42&&Y42.get(followed42.i,followed42.g);
 if(h&&(h.world!==plane()||remotePatrolBusy23(h))||followed42&&!h){followed42=null;return}
 let f=G.fronts[follow],team=f?.team.map(i=>G.people[i]).filter(v=>v&&!v.fallen);
 if(!h&&team?.length&&['交战','出村'].includes(f.phase))h=team[0];if(!h)return;
 let x=h.x,y=h.y;if(y<340){x=180+(x-180)*compact;y=340+(y-340)*compact}
 if(!followed42&&team?.length&&f.phase==='交战'){x=(x+f.cx)*.5;y=(y+f.cy)*.5}
 if(Number.isFinite(x+y)){left=x-180/zoom;cam=y-257/zoom}
}
function far42(){return zoom<.69&&!spar15&&!edit}
function inView42(x,y,m=72){return x>=left-m&&x<=left+360/zoom+m&&y>=cam-m&&y<=cam+540/zoom+m}
function badge42(f){return Watch49.tag(f)}
function flags42(x,y){return y>=340&&far42()&&Watch49.choose(x,y)}
function aidRoute42(){
 for(let f of G.fronts){
 let a=f.relay42,b=G.fronts[a?.to];if(!b||f.phase!=='交战'||b.phase!=='交战')continue;
 let p=Y42.get(a.i,a.g);if(!p)continue;let X=b.cx,Y=b.cy-22,t=fit((G.time-a.at)/Math.max(.01,a.eta-a.at),0,1);
 c.save();c.setLineDash?.([5,4]);ray39([[p.x,p.y-20],[X,Y]],'#77e8d3',1.8);c.restore();
 let x=p.x+(X-p.x)*t,y=p.y-20+(Y-p.y+20)*t;
 glint39(x,y,5,cream);label(titles[b.id]+'援 '+Math.max(0,a.eta-G.time).toFixed(1)+'秒',x,y-17,far42()?15:10,'#caffef')
 }
}
function insect42(j,w,t,front){
 let name=list40[j],s=w/32,a=sin(t*9+j),v=cos(t*9+j),p=home40(j),tone=['#c6faf0','#eed4ff','#ffe9a3'][p];
 c.save();c.scale(s,s);c.translate(0,-10);
 function limb(points,d=1){ray39(points,'#202b3e',d+1.5);ray39(points,tone,d)}
 if(!front){
  for(let x of [-1,1]){
   c.save();c.scale(x,1);
   if(/螳/.test(name)){limb([[5,-2],[13+a*2,-14],[19,-11+a*3],[10+a,-1]],1.6);limb([[10,1],[14,4],[18+v,4]],1)}
   else if(/蝎/.test(name)){limb([[6,0],[13,-3],[17,-6+a],[14,-8]],1.8);limb([[17,-6+a],[20,-8]],1)}
   else if(/蛛/.test(name)){for(let n=0;n<4;n++)limb([[3,0],[11+n,-8+4*n+v],[20-n*1.5,-6+5*n+a*3]],1.1)}
   else if(/蜈/.test(name)){for(let n=0;n<8;n++){let z=8+n*1.5;limb([[0,n],[z*.73,n+a],[z,n+sin(n+t*8)*3]],.8)}}
   else if(/[蝶蛾]/.test(name)){c.scale(.84+v*.25,1);ray39([[1,-4],[16,-15],[21,-14],[18,-2],[14,5],[4,4]],p===0?'#f693cbbe':p===1?'#ae88e5c0':'#69cbf5c5',1,true);limb([[4,-4],[17,-12],[14,-2],[19,5],[5,4]],1);glint39(14,-7,2,tone)}
   else if(/甲/.test(name)){limb([[1,-7],[6,-13],[5,-17],[2,-14]],2);limb([[4,2],[12,1],[16,5+a]],1.3)}
   else limb([[6,-3],[13,-6+a],[14,-10+v]],.8);
   c.restore()
  }
  if(/蝎/.test(name)){limb([[0,1],[10,5],[17,2],[20,-9],[16,-17],[8+a*3,-19+v],[9+a*3,-13]],2);glint39(9+a*3,-13,2,'#ff705e')}
 }else if(/甲/.test(name)){limb([[0,1],[0,6]],1.2);glint39(0,0,2,tone)}
 c.restore()
}
function aura42(i,x,y,u,front){
 let h=G.people[i];if(!h||!pal[i]||h.fallen)return;
 let [coat,trim,hair,hi,tone]=pal[i],r=h.lv,side=h.dir===3?-1:1,t=clock*1.7+i;
 if(!r&&G.star!==i)return;
 c.save();c.translate(x,y);c.scale(side*u,u);
 if(!front){
  if(r>=4&&!G.lowPower22){c.save();c.scale(1,.43);for(let n=0;n<6;n++)stroke(0,0,17,t+n*P/3,t+n*P/3+.7,tone,1);c.restore()}
  if(r>=3&&!far42()){c.save();c.globalAlpha=.35;stroke(0,-22,13,0,7,tone,1);for(let n=-2;n<=2;n++)ray39([[n*6,-20],[n*7,-26],[n*4,-37+n*n],[n*5,-27]],trim,1.1);c.restore()}
  if(r>=1){let a=school(h)%4;let s=-12-2*sin(t);c.save();c.translate(s,-17+2*cos(t));c.rotate(.3+.15*sin(t));
   if(!a)blade39(0,0,-1.18,13,tone);
   else if(a===1){stroke(0,0,4,0,7,trim,1.6);box(-1,-1,2,2,tone)}
   else if(a===2){ray39([[0,-7],[-4,1],[0,6],[4,1],[0,-7]],tone,1,true);box(-1,-3,2,5,trim)}
   else{box(-2,-5,4,9,gold);box(0,-4,1,7,coat);box(1,4,1,4,tone)}c.restore()
  }
 }else{
  if(r>=2){glint39(0,-9,1.7+.5*sin(3*t),gold);box(-1,-10,2,2,cream)}
  if(G.star===i||followed42?.i===i){let z=-37+sin(t)*1.5;ray39([[-5,z],[0,z+5],[5,z],[0,z+2]],gold,1,true);glint39(0,z-2,2,cream)}
 }c.restore()
}
function move42(i,t,cast=false){return Watch49.move(i,t,cast)}
function hitMark42(h,m){
 if(patrolContext23!==null||G.lowPower22||G.y42?.p0)return;
 let a=school(h)%5;marks42.push({a,w:plane(),z:G.zone,x:m.x,y:m.y-18,c:pal[h.i][4],t:clock});if(marks42.length>18)marks42.shift()
}
let marks42=[];
function hits42(){
 for(let k=marks42.length-1;k>=0;k--){
  let v=marks42[k],u=(clock-v.t)/.29;if(u>=1||v.w!==plane()||v.z!==G.zone){marks42.splice(k,1);continue}
  c.save();c.translate(v.x,v.y);c.globalAlpha=1-u;c.rotate(.56+v.a*.88);let r=24*u;
  if(v.a===0||v.a===4){ray39([[-r,-1],[9,0],[r*1.7,1]],v.c,3);ray39([[-r,1],[r*1.3,1]],cream,1)}
  else if(v.a===1){stroke(0,0,r,0,7,v.c,2);stroke(0,0,r*.76,0,7,cream,1)}
  else for(let j=0;j<3+v.a;j++){c.rotate(2*P/(3+v.a));ray39([[1,0],[r,3],[r*1.5,0]],v.c,1.2)}
  c.restore()
 }
}
let scenery42=null,frameMean42=16,slow42=0;
function frame42(ms){Watch49.frame(ms);
 if(ms<=0||ms>500||modal||document.hidden)return;
 frameMean42=frameMean42*.92+.08*ms;
 if(frameMean42>42)slow42=Math.min(110,slow42+3);else if(frameMean42<28)slow42=Math.max(0,slow42-1)
}
function setupCanvas42(){
 let density=G.lowPower22?1.5:slow42>=65?2:3;
 if(scene.width!==360*density){scene.width=360*density;scene.height=540*density}
 return density
}
function ground42(){
 if(edit||typeof CanvasRenderingContext2D==='undefined'||!backdrop.naturalWidth||!fieldImage.naturalWidth||!skies39.naturalWidth||zoom>.8&&!G.lowPower22&&slow42<65)return ground();
 const key=plane()+'_'+G.zone+'_'+G.area14+'_'+G.year+'_'+G.peaks17.join('-')+'_'+(zoom>.8),step=G.lowPower22?.34:.14;
 let d=zoom>.8?2:1.5,w=Math.ceil(720*d),h=Math.ceil((mapEnd-mapTop)*d);
 if(!scenery42)scenery42={can:document.createElement('canvas'),key:'',at:-1};
 let q=scenery42,b=q.can;
 if(q.key!==key||clock-q.at>step||q.at>clock){
  if(b.width!==w||b.height!==h){b.width=w;b.height=h}
  let hold=c;
  try{c=b.getContext('2d');c.save();c.setTransform(d,0,0,d,180*d,-mapTop*d);c.imageSmoothingEnabled=false;ground();q.at=clock;q.key=key}
  finally{c.restore();c=hold}
 }
 c.drawImage(b,0,0,w,h,-180,mapTop,w/d,h/d)
}
function medallion42(h){
 let j=h.i<6?h.i:6+((h.model??h.i)%12),x=j%6,y=Math.floor(j/6),shade=pal[h.i]?.[1]||'#e2bd70';
 return '<i aria-hidden="true" class="portrait42" style="background-position:'+20*x+'% '+(y/23*100)+'%;border-color:'+shade+';--badge49:'+shade+';--hair49:'+(pal[h.i]?.[0]||'#172231')+';--angle49:'+((mark41(h)%4)*45)+'deg;--cross49:'+(mark41(h)>3?'#fff4da':'transparent')+'"></i>'
}
function markFace42(h,x,y,w){
 let p=pal[h.i],n=h.bio?.hat||0;if(!p)return;
 Watch49.id(h,x,y-w*.12,0,w/64);c.save();c.translate(x,y-w*.32);c.scale(w/100,w/100);
 ray39([[-21,16],[-5,19],[18,15],[18,18],[-5,23],[-21,20]],p[0],1,true);ray39([[-19,18],[-2,21],[17,16]],p[1],1.3);
 for(let i=0;i<2+n%3;i++)glint39(-11+6*i,19,2,p[4]);
 c.restore()
}
function chip42(t){
 let p=goal16(t),x=t.x,y=t.y;if(!inView42(x,y,100))return;
 let n=captain16(t);if(!n)return;
 let dist=p?Math.max(0,Math.hypot(x-p.x,y-p.y)-42):0;
 let eta=Math.ceil(dist/(26+n.lv*8));c.save();c.translate(x,y);
 box(-3,-23,3,23,'#331f21');ray39([[0,-25],[24,-23],[19,-14],[24,-6],[0,-7]],['#99543d','#41629c','#8e4e69'][t.d%3],1,true);
 label(sects14[t.d].slice(0,1),10,-15,13,cream,null);
 label(p?(t.key==='s'?siteNames16[p.id]:'讨妖')+(eta?' '+eta+'秒':'中'):t.mode,0,-38,12,cream);c.restore()
}
// 规则和导入约束。旧档可不含本版字段，异常数据整体拒绝，不修剪成另一个进度。
function valid42(v){
 const obj=q=>q&&typeof q==='object'&&!Array.isArray(q),count=(n,m=1e12)=>Number.isSafeInteger(n)&&n>=0&&n<=m;
 if(v.hoard&&Array.isArray(v.hoard))for(let j=100;j<210;j++){
  let n=v.hoard[j]??0;if(!count(n,1)||n&&v.worldFactions28?.relics?.[j])return false
 }
 let holders=new Set();
 for(let h of v.people||[]){
  if(!h)return false;
  let id=h.ancient;
  if(id>=100&&id<210&&(!h.fallen||h.sigil?.bound)){
   if(!Number.isInteger(id)||holders.has(id)||v.worldFactions28?.relics?.[id])return false;
   holders.add(id)
  }
 }
 let s=v.y42;if(s==null)return true;
 if(!obj(s))return false;
 if(s.levels49!=null&&(!Array.isArray(s.levels49)||s.levels49.length!==3||s.levels49.some(t=>!count(t,100))))return false;
 for(let k of ['cash49','qualityYears49','drops49','cases49','heirs49','previous49'])if(s[k]!=null&&(!Array.isArray(s[k])||s[k].length>120||s[k].some(t=>!obj(t))))return false;
 if(s.cases49?.some(r=>!count(r.y)||!count(r.d,35)||!Number.isFinite(r.n)))return false;
 if(s.money49!=null&&(!obj(s.money49)||Object.entries(s.money49).some(([k,a])=>!/^\d+$/.test(k)||!obj(a)||['start','flow'].some(p=>!Array.isArray(a[p])||a[p].length!==4||!a[p].every(Number.isSafeInteger)))))return false;
 if(s.drops49?.some(v=>!count(v.w,2)||!count(v.y)||!['team','owner','name'].every(k=>typeof v[k]==='string')))return false;
 if(s.cash49?.some(v=>!count(v.g,3)||!Number.isSafeInteger(v.n)||!count(v.end)||!count(+v.id,107)||!['采矿','付款或托管','收款或解押','交付采购'].includes(v.why)))return false;
 for(let h of v.people){let m=h.road42?.floors49;if(m!=null&&(!obj(m)||Object.entries(m).some(([k,n])=>!/^\d+$/.test(k)||!count(n,60)||n%15)))return false}
 for(let name of ['life','goods','ledger','touches'])if(s[name]!=null&&(!Array.isArray(s[name])||s[name].length>160||s[name].some(x=>!obj(x))))return false;
 for(let name of ['areas','first','peers','authors','later','battle','stops','deaths','spread','firstRelic'])if(s[name]!=null&&!obj(s[name]))return false;
 if(s.floor!=null&&(!Array.isArray(s.floor)||s.floor.length!==4||s.floor.some(n=>!count(n,100))))return false;
 if(s.lineage!=null&&typeof s.lineage!=='boolean')return false;
 for(let [w,a] of Object.entries(s.areas||{})){
  if(!count(+w,2)||!obj(a)||a.edict!=null&&!count(a.edict,2))return false;
  if(a.lock&&(!obj(a.lock)||Object.values(a.lock).some(n=>!count(n,30))))return false;
  if(a.march&&(!(+w)||!count(a.march.i,v.people.length-1)||!count(a.march.end)||a.march.reward!==6))return false;
  if(a.story&&(!count(a.story.i,v.people.length-1)||!count(a.story.at)||!count(a.story.herb,12)||!count(a.story.sign,3)))return false;
  if(a.enc&&(!count(a.enc.j,29)||Math.floor(a.enc.j/10)!==+w||!count(a.enc.kind,3)||!count(a.enc.end)))return false;
  if(a.agreement&&(!count(a.agreement.d,35)||!count(a.agreement.help,30)||!count(a.agreement.until)))return false
 }
 for(let h of v.people){
  let r=h.road42;if(!r)continue;
  if(!obj(r)||!count(r.g)||!count(r.top,35)||!Array.isArray(r.ten)||r.ten.length>11||r.ten.some(t=>!obj(t)||!count(t.y)))return false;
  if(r.sky49&&(!count(r.sky49.lv,10)||r.sky49.lv<8||!count(r.sky49.years,576)||!count(r.sky49.last,v.year)))return false;
  if(r.min!=null&&!count(r.min,100)||r.keep!=null&&!count(r.keep,3)||r.toolFloor!=null&&!count(r.toolFloor,60))return false
 }
 return true
}
function needs42(w){
 let d=stock41(w),a=Y42.stock(w);if(!d)return null;
 let gap=Math.max(0,(a.target||3)-G.pills[2]),cost=pillRecipes21[2];
 let herb=Math.max(0,herbs(2)*gap+G.reserve*5-d.herb),core=Math.max(0,cost.core*gap+G.reserve-d.core);
 let want=core/Math.max(1,cost.core)>herb/Math.max(1,herbs(2))?10:0;
 return {gap,herb,core,want,work:herb||core?trades[want]:'丹师'}
}
function shiftWork42(h,want){let repair=Hall49.assign(h);if(repair>=0)return repair;let newTask=Hall49.dispatch(h);if(newTask>=0)return newTask;
 let u=h.life;if(u.locked||!G.y42?.areas?.[plane()]?.deadline||!Y42.autoBudget()||!G.opts.dan)return want;
 let need=needs42(plane());if(!need?.gap||!(need.core||need.herb))return want;
 if(!Y42.stock(plane()).budget)return want;
 return facilities(need.want)?need.want:want
}
function target42(h){
 let r=h.road42,age=remaining(h);
 if(age<=10)return '寿元仅余 '+age+' 年 · 优先延寿';
 if(injured(h))return '步入疗伤 · '+leftYears(h)+' 年';
 if(h.deep19)return label19(h.deep19)+' · 剩 '+(h.deep19.end-G.year)+' 年';
 let sub=step11(h);if(sub===35)return h.xp>=limit(h)?'已证道 · 可传承':'道祖后期 · 向圆满修行';
 if(h.line!=null)return '随'+titles[h.line]+'队 · '+(G.fronts[h.line]?.phase||'历练');
 if(h.pillJob22)return '开炉备药 · '+Math.ceil((h.pillJob22.end-G.time)/6)+' 年后出炉';
 if(sealed(h))return block14(h);
 if(h.sub===2&&h.xp>=limit(h)){
  if(normal(h))return '可飞升 · 请移步飞升台';
  let q=Y42.demand(h),d=G.people.find(x=>x.pillJob22?.j===2);
  return q+(q&&d?' · '+Math.ceil((d.pillJob22.end-G.time)/6)+' 年出丹':'')||'准备渡劫 · '+forecast41(h)
 }
 if(h.xp>=limit(h)){let t=subCost14(h);return '缺 '+stoneNames14[t.grade]+' '+Math.max(0,t.qty-G.stoneWallet14[t.grade])+' 枚或筹备晋升'}
 if(h.world===0&&!G.link14&&h.lv===4)return '探索空间节点 · 破界前需化神守关';
 let goal=level11(Math.min(35,sub+1))+'期';
 return (h.mode==='候队'?'候队 · ':h.mode==='做工'?trades[h.task]+' · ':'修炼 · ')+'准备升至'+goal
}
function roots42(){return fold42('天灵根、天骄与越阶规则',para('单属性是天灵根。根骨加悟性达到 165 才算天骄，达到 182 为极品天骄。天骄只能在同一大境界内越一小阶，无法以筑基挑战金丹。四属性为伪灵根，筑基后期止步。'))}
function fee42(h){
 let r=h.road42||{};if(!h.sigil?.bound||!r.mend||h.sigil.dur>25&&!h.sigil.loss)return '';
 return card('<b>待修复 · '+names(h.i)+'</b>'+para(h.sigil.dur<=25?'耐久 '+h.sigil.dur+' · 停用中，先备 5 铁和 2 核':'重塑根基需要 2 灵髓和 10 草')+btn('准备物资','store42()'))
}
function honor42(){
 let v=G.y42?.peers||{};
 return fold42('六州同场 · 十年、五十年、百年快照', [10,50,100].map(y=>{
  let a=v[y];if(!a)return para('第 '+y+' 年 · 尚无历史数据');
  let wins=a.reduce((s,x)=>s+x[1],0),rare=a.reduce((s,x)=>s+x[2],0);
  return fold42('第 '+y+' 年',a.map((x,i)=>para((i===36?G.sect:sects14[i])+'　'+level11(x[0])+' · 斩王 '+x[1]+'（'+Math.round(x[1]*100/Math.max(1,wins))+'%） · 记录机缘 '+x[2]+'（'+Math.round(x[2]*100/Math.max(1,rare))+'%）')).join(''))
 }).join('')+para('各宗按在册成员和本世战绩统计。野外点位和唯一宝物分项记录，不代表宝物掉率。'))
}
function quick42(h){
 if(!h||h.fallen)return '';
 let a=Y42.stock(h.world),valid=h.world===0&&G.link14;
 return para(escape41(target42(h)))+ (valid?para('灵脉贯通 · 同样基础修为由 ×0.66 提至 ×1.4，约 +112%'):'')+fee42(h)
}
function askStore42(){panel('存档空间不足',card('当前内存仍保留进度。请在关闭页面前导出。'+group(btn('导出当前进度','exportSave14()',true)+btn('存档管理','saveManager14()'))))}
// TapTap H5 host provides tap.createRewardedVideoAd. No SDK download, fake ad or adUnitId.
// All rewards are optional, use the existing game state, and are awarded only after a full close.
const adRules42=Object.freeze({revive:1,dew:1,recruit:2,supply:2});
const adLabels42={revive:'还魂',dew:'太初露',recruit:'气运 +500',supply:'宗门补给'};
let adPending42=null,adRetry42=0,adOverlay42=null;
const adDay42=()=>Math.floor((Date.now()+8*3600000)/86400000);
function adHost42(){return typeof tap!=='undefined'&&typeof tap.createRewardedVideoAd==='function'}
function adLedger42(){
 const a=G.adRewards42,day=adDay42(),today=Number.isSafeInteger(a?.day)?Math.max(day,a.day):day;
 const counts={};for(const k of Object.keys(adRules42))counts[k]=a?.day===today?Math.max(0,Math.min(adRules42[k],Math.floor(Number(a.counts?.[k])||0))):0;
 return {day:today,counts,last:Number.isFinite(a?.last)?a.last:0};
}
function adReviveWhy42(h){
 if(!h||!h.fallen||h.departed)return '仅意外陨落可还魂，寿尽或主动坐化不适用';
 if(h.adRevivedGen42===lifeGen14(h))return '此世已使用过一次还魂';
 if(!Number.isFinite(h.mortality)||G.time<h.mortality||G.time-h.mortality>180)return '已超出陨落后30年的还魂期限';
 if(remaining(h)<=0)return '寿元已尽';
 if(G.fronts?.some(f=>f.team?.includes(h.i))||remotePatrolBusy23(h))return '战斗结算完成后才可还魂';
 if(h.i>=6&&occupiedNovices14()>=limitPeople())return '弟子名额已满，须先腾出名额';
 return '';
}
function adTargetWhy42(k,i){
 if(k==='revive')return adReviveWhy42(G.people[i]);
 if(k==='dew')return G.seeds>0?'已有太初露库存，请先使用':(i<0?G.people.some(needsDew14):needsDew14(G.people[i]))?'':'仅元婴后期圆满、尚缺化神机缘时开放';
 if(k==='recruit')return i===-1?'':'无效招募奖励';
 if(k==='supply')return i===plane()&&i<=G.open&&G.people.some(h=>!h.fallen&&(h.world||0)===i)?'':'须进驻有在世宗门弟子的界域';
 return '无效奖励';
}
function adQty42(p){return [20,10,5].map(n=>n*(2**p))}
function adText42(k,i){
 if(k==='revive'){const h=G.people[i];return '完整观看后还魂，保留年龄、境界及寿元；修为最多保留六成，1血并养伤 '+Math.max(5,years12(h))+' 年。不返还遗袋、道侣或契宠；每世仅一次。'}
 if(k==='dew')return '完整观看后领取太初露 ×1（不是灵石），仍须按原规则赐予弟子、渡劫。';
 if(k==='recruit')return '完整观看后领取500气运，供50/200气运天骄寻访使用；不改变45初品灵石纳徒费、资质或人数上限。';
 let [a,b,c]=adQty42(i);return '完整观看后领取本界灵草 ×'+a+'、玄铁 ×'+b+'、妖核 ×'+c+'。不含灵石、稀有宝物、境界或秘境次数。';
}
function adOffer42(k,i=-1){
 const why=adTargetWhy42(k,i),s=adLedger42();
 if(why)return k==='revive'?para(why):'';
 const left=adRules42[k]-s.counts[k],label='广告 · '+(k==='revive'?'还魂':k==='dew'?'领太初露 ×1':k==='recruit'?'领取500气运':'领取补给');
 return '<div class="adOffer42">'+para(adText42(k,i)+' 每日剩余 '+left+'/'+adRules42[k]+'（北京时间）')+
 (adHost42()?(left>0?para('广告为可选福利，素材时长和交互由 TapTap 决定；可按原玩法正常获取资源。')+btn(label,"requestAd42('"+k+"',"+i+")"):para('今日额度已用完')):para('仅在 TapTap 小游戏宿主内可观看；本地试玩不发广告奖励。'))+'</div>';
}
function adRecruitIntro42(){return adOffer42('recruit',-1)}
function adBlock42(msg,cancel=null){
 if(!adOverlay42){
  adOverlay42=document.createElement('div');adOverlay42.id='adOverlay42';
  adOverlay42.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#061717d9;display:grid;place-items:center;color:#f4e7cf;padding:24px;text-align:center;touch-action:none;';
  adOverlay42.setAttribute('role','status');document.body.appendChild(adOverlay42);
 }
 adOverlay42.textContent=msg;
 if(cancel){let b=document.createElement('button');b.textContent='取消等待 · 不领奖';b.style.cssText='max-width:240px;margin:12px auto;padding:12px;color:#f4e7cf;background:#244d42;border:1px solid #a4c2af;border-radius:12px';b.onclick=cancel;adOverlay42.appendChild(b)}
}
function adUnblock42(){if(adOverlay42){adOverlay42.remove();adOverlay42=null}}
function adReady42(){
 if(saveBoot14||saveConflict14||checkSaveConflict14())return false;
 save(true);try{return localStorage.getItem(key)===JSON.stringify(G)}catch{return false}
}
function adSuccess42(msg){
 save(true);
 // The award is in the current save and shares one write with its cap. If host storage fails
 // after a valid video, preserve the in-memory reward and tell the player to export.
 try{if(localStorage.getItem(key)!==JSON.stringify(G))return note(msg+'；本页保存未确认，请立即导出存档')}catch{return note(msg+'；本页保存未确认，请立即导出存档')}
 note(msg);
}
function adErrorText42(err){
 const code=Number(err?.errCode??err?.errno);
 return code===1004?'暂无可用广告，请稍后再试':code===2004||code===2005?'广告请求过于频繁，请稍后再试':'广告暂时不可用，请正常游玩';
}
function adRefresh42(k,i){
 if(k==='revive')return G.people[i]?.fallen?memorial(i):profile(i);
 if(k==='dew')return i>=0&&needsDew14(G.people[i])?dewGuide14(i):sectShop14();
 if(k==='recruit')return G.batch&&occupiedNovices14()<limitPeople()?recruit():peopleMenu();
 return resources();
}
function adApplyRevive42(h){
 const i=h.i,gen=lifeGen14(h),years=Math.max(5,years12(h));
 // No restoration of previously dropped items, released pet, mate, or already settled inheritance.
 if(!h.sigil?.bound)delete h.ancient;
 release40(h);unlinkMate14(h,'还魂须重新结交');
 for(let k of ['deep19','pillJob22','bindPending13','realmWork34','realmJourney34','remotePatrol23','riftRecovery14','lampRest21','pending','friend','friendGen41','pillBuff21'])delete h[k];
 h.fallen=false;h.departed=false;h.adRevivedGen42=gen;
 h.historicalCause42=h.cause||'界隙';delete h.cause;
 h.rolling=null;h.line=null;h.path=[];h.delay=0;h.anim=0;h.action=0;h.x=180;h.y=290;
 h.hp=1;h.mp=0;h.sp=0;h.timer=1;h.mode='养伤';h.restUntil=G.time+6*years;
 h.xp=Math.min(h.xp,Math.floor(limit(h)*.6));h.scars=(h.scars||0)+1;h.warned=null;
 G.queue=G.queue.filter(x=>x!==i);G.focus=G.focus.filter(x=>x!==i);
 let a=ancestorEntry34(i+':'+gen);if(a)a.revived42=true;
 harm13(h,15);h.hp=1;
 chiefs17();chapter(h,'渡过生死关，广告还魂归峰，养伤 '+years+' 年');
 record41('还魂',names(i)+' · '+h.historicalCause42+'后还魂，原有遗物未返还',h);
}
function requestAd42(k,i=-1){
 if(!Object.prototype.hasOwnProperty.call(adRules42,k)||!Number.isInteger(i))return;
 if(!adHost42())return note('仅在 TapTap 小游戏内支持广告');
 if(adPending42)return note('正在处理一条广告，请勿重复点击');
 if(!modal||riftActive14||spar15||modal==='cup')return note('请在正常管理页面观看，战斗中不打断');
 let why=adTargetWhy42(k,i);if(why)return note(why);
 let s=adLedger42(),now=Date.now();
 if(s.counts[k]>=adRules42[k])return note('今日该广告奖励已领完');
 if(now<Math.max(s.last+30000,adRetry42))return note('广告间隔不足，请稍后再试');
 if(!adReady42())return note('存档不可写或有冲突，请导出/重载后再观看');
 let p={k,i,state:G,world:plane(),hero:k==='revive'?G.people[i]:null,gen:k==='revive'?lifeGen14(G.people[i]):null,ad:null,stage:'loading',timer:0,finished:false};
 adPending42=p;musicStop34();
 const done=(ended,reason)=>{
  if(adPending42!==p||p.finished)return;
  p.finished=true;clearTimeout(p.timer);adRetry42=Date.now()+10000;
  try{p.ad?.offClose?.(closed)}catch{}try{p.ad?.offError?.(failed)}catch{}try{p.ad?.destroy?.()}catch{}
  adPending42=null;adUnblock42();musicStart34();
  if(!ended)return note(reason||'未完整观看视频，未发放奖励');
  if(G!==p.state||checkSaveConflict14()||p.world!==plane())return note('存档或界域已变化，未写入奖励；请重新打开当前页面');
  let why=adTargetWhy42(k,i),ledger=adLedger42();
  if(why||ledger.counts[k]>=adRules42[k]||(k==='revive'&&(G.people[i]!==p.hero||lifeGen14(p.hero)!==p.gen)))return note('领取条件已变化，未重复发奖');
  // Ledger and reward are written into the same save; no extra coin/gear, no replay on duplicate close.
  ledger.counts[k]++;ledger.last=Date.now();G.adRewards42=ledger;
  if(k==='revive')adApplyRevive42(p.hero);
  else if(k==='dew'){G.seeds=(G.seeds||0)+1;log('激励视频 · 太初露 ×1')}
  else if(k==='recruit'){G.fortune19=(G.fortune19||0)+500;log('激励视频 · 宗门气运 +500')}
  else{let [a,b,c]=adQty42(i);G.herb+=a;G.ore+=b;G.core+=c;log('激励视频 · '+planes[i]+'补给，灵草 '+a+' 玄铁 '+b+' 妖核 '+c)}
  save(true);adRefresh42(k,i);adSuccess42('广告奖励已发放 · '+adLabels42[k]);
 };
 const closed=res=>{if(p.stage==='showing')done(res?.isEnded===true,'未完整观看视频，未发放奖励')};
 const failed=err=>done(false,adErrorText42(err));
 adBlock42('正在加载 TapTap 激励视频，请稍候…',()=>{if(p.stage==='loading')done(false,'已取消广告，未发奖励')});
 try{
  p.ad=tap.createRewardedVideoAd({orientation:'portrait'});
  p.ad.onClose(closed);p.ad.onError(failed);if(p.finished)return;
  p.timer=setTimeout(()=>done(false,'广告加载超时，请稍后再试'),20000);
  Promise.resolve(p.ad.load()).then(()=>{
   if(adPending42!==p||p.finished)return;
   clearTimeout(p.timer);p.stage='showing';adBlock42('TapTap 激励视频播放中；完整观看后领取奖励');
   p.timer=setTimeout(()=>done(false,'广告响应超时，请稍后再试'),180000);
   return p.ad.show()
  }).catch(failed)
 }catch(e){failed(e)}
}
// Mobile rendering only; does not change combat, random generation, rewards or saved clock.
const idleWildCache43=new Map(), ground43={canvas:null,key:'',time:-1};
let idleWildMode43='', lastMapUI43=-99;
function mapPixelScale43(){return G.lowPower22?mapScale43:3}
function setCanvasScale43(){let k=mapPixelScale43();if(scene.width!==360*k||scene.height!==540*k){scene.width=360*k;scene.height=540*k;ground43.key='';idleWildCache43.clear()}return k}
function visibleMap43(x,y,margin=100){return x+margin>=left&&x-margin<=left+360/zoom&&y+margin>=cam&&y-margin<=cam+540/zoom}
// Draw only idle roaming beasts from a bounded frame cache; active combat keeps original rendering.
// Cache cells share the same realm, type, boss form and idle animation phase.
function idleBeast43(m,pack){
 if((!G.lowPower22&&zoom>1.25)||m.attack>0||m.hurt>0||m.rift||!m.hp||m.hp!==m.max){beast(m);return}
 if(typeof document.createElement!=='function'){beast(m);return}
 let level=plane(),scale=G.lowPower22?2:3,form=m.type===2?(m.king39??bossId39(F)):0;
 let keyRealm=[level,G.zone,scale,+!!kings39.naturalWidth].join(':');
 if(idleWildMode43!==keyRealm){idleWildMode43=keyRealm;idleWildCache43.clear()}
 let frames=G.lowPower22?6:12,phase=Math.floor(clock*frames)%frames,key=[m.type,form,phase].join(':');
 let cell=idleWildCache43.get(key);
 if(!cell){
  const w=144,h=136,ax=72,ay=106;
  let canvas=document.createElement('canvas');canvas.width=w*scale;canvas.height=h*scale;let q=canvas.getContext('2d');
  if(!q){beast(m);return}
  let old=c;
  try{c=q;c.imageSmoothingEnabled=false;c.setTransform(scale,0,0,scale,0,0);beast({...m,x:ax,y:ay})}finally{c=old}
  cell={canvas,w,h,ax,ay};cappedCache43(idleWildCache43,key,cell,G.lowPower22?36:60);
 }
 c.drawImage(cell.canvas,m.x-cell.ax,m.y-cell.ay,cell.w,cell.h)
}
// Ground consists of map artwork and ambient motion only. Refresh on movement or every
// 160 ms; combat effects, characters, labels, and click hitboxes remain at the normal rate.
function groundLayer43(k){
 if(!G.lowPower22||edit){ground();return}
 const signature=[plane(),G.zone,G.area14||0,zoom,left,cam,k,G.sect,G.staff.join(','),backdrop.naturalWidth,fieldImage.naturalWidth,skies39.naturalWidth].join('|');
 if(!ground43.canvas){ground43.canvas=document.createElement('canvas')}
 const canvas=ground43.canvas;
 if(canvas.width!==scene.width||canvas.height!==scene.height){canvas.width=scene.width;canvas.height=scene.height;ground43.key=''}
 if(ground43.key!==signature||clock-ground43.time>=.16){
  let q=canvas.getContext('2d'),old=c;
  if(!q){ground();return}
  try{c=q;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.imageSmoothingEnabled=false;c.setTransform(k,0,0,k,0,0);c.save();c.scale(zoom,zoom);c.translate(-left,-cam);box(-180,340,720,1550,'#153731');ground();c.restore()}finally{c=old}
  ground43.key=signature;ground43.time=clock;
 }
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(canvas,0,0);c.restore();
}
const mapTextCache43=new Map(),npcSpriteCache43=new Map();
let mapScale43=2,renderStress43=0,renderCool43=0,perfLast43=0;
function noteRenderCost43(ms){
 if(!G.lowPower22||typeof window.tap==='undefined'){renderStress43=0;return}
 // Adaptive backing-store resolution, not simulation speed. 540x810 remains above the typical CSS viewport.
 if(ms>37){renderStress43=Math.min(24,renderStress43+1);renderCool43=0}
 else if(ms<14){renderCool43++;renderStress43=Math.max(0,renderStress43-1)}
 else{renderStress43=Math.max(0,renderStress43-.2);renderCool43=0}
 if(renderStress43>=18&&mapScale43>1.5){mapScale43=1.5;renderStress43=0;renderCool43=0;ground43.key=''}
 else if(renderCool43>=240&&mapScale43<2){mapScale43=2;renderCool43=0;ground43.key=''}
}
function cappedCache43(cache,key,value,limit){if(cache.size>=limit)cache.delete(cache.keys().next().value);cache.set(key,value)}
function cachedMapLabel43(s,x,y,size,f,bg){
 if(!G?.lowPower22||c!==ctx||typeof s!=='string'||s.length>80){labelRaw43(s,x,y,size,f,bg);return}
 let key=[s,size,f,bg].join('\u0001'),a=mapTextCache43.get(key);
 if(!a){
  let canvas=document.createElement('canvas'),q=canvas.getContext('2d');if(!q){labelRaw43(s,x,y,size,f,bg);return}
  q.font='bold '+size+'px sans-serif';let w=Math.ceil(q.measureText(s).width+20),h=Math.ceil(size*2.2+8),scale=2;
  canvas.width=w*scale;canvas.height=h*scale;let old=c;
  try{c=q;c.setTransform(scale,0,0,scale,0,0);labelRaw43(s,w/2,h/2,size,f,bg)}finally{c=old}
  a={canvas,w,h};cappedCache43(mapTextCache43,key,a,160)
 }
 c.drawImage(a.canvas,x-a.w/2,y-a.h/2,a.w,a.h)
}
function npcDoll43(i,x,y,d,a,t,k){
 if(!G.lowPower22){doll(i,x,y,d,a,t,k);return}
 let h=G.people[i],eq=h?.gear||[],frame=Math.floor(t*8)%8;
 let key=[i,h?.model??-1,eq[0]?.q??-1,eq[1]?.set??-1,d,a,frame,k].join(':');
 let s=npcSpriteCache43.get(key);
 if(!s){
  let canvas=document.createElement('canvas'),w=100,z=100,scale=2;canvas.width=w*scale;canvas.height=z*scale;let q=canvas.getContext('2d'),old=c;
  if(!q){doll(i,x,y,d,a,t,k);return}
  try{c=q;c.imageSmoothingEnabled=false;c.setTransform(scale,0,0,scale,0,0);doll(i,50,77,d,a,frame/8,k)}finally{c=old}
  s=canvas;cappedCache43(npcSpriteCache43,key,s,90)
 }
 c.drawImage(s,x-50,y-77,100,100)
}
// Player onboarding and optional dynasty stewardship. The paid actions are
// opt-in; all actual new members use the same treasury-checked hire() path.
const recruitTargets45=[6,8,10,12],recruitReserves45=[1,2,4];
function initOnboarding45(){
 let p=G.recruitPolicy45;
 if(!p||typeof p!=='object'||Array.isArray(p))p={};
 G.recruitPolicy45={enabled:p.enabled===true,target:recruitTargets45.includes(p.target)?p.target:8,reserve:recruitReserves45.includes(p.reserve)?p.reserve:2,last:Number.isInteger(p.last)&&p.last<=G.year?p.last:0};
 let claims=G.spiritClaims45;
 G.spiritClaims45=claims&&typeof claims==='object'&&!Array.isArray(claims)?Object.fromEntries(spiritMilestones45.map(m=>[m.id,claims[m.id]===true])):{};
}
function recruitSettings45(){
 return G.recruitPolicy45??{enabled:false,target:8,reserve:2,last:0};
}
function dynastyStats45(){
 let p=recruitSettings45(),live=G.people.filter(h=>!h.fallen),soon=live.filter(h=>remaining(h)<=10);
 return {live:live.length,soon:soon.length,target:p.target,reserve:p.reserve,room:Math.max(0,limitPeople()-occupiedNovices14()-p.reserve),occupied:occupiedNovices14(),max:limitPeople(),departed:G.people.filter(h=>h.departed).length}
}
function recruitPolicyCard45(){
 let p=recruitSettings45(),q=dynastyStats45();
 return card('<b>宗门后继 · '+q.live+' 位在世弟子</b>'+para('近十年余寿告急 '+q.soon+' 人 · 托管目标 '+q.target+' 人 · 保留 '+q.reserve+' 个天骄名额')+para('普通弟子可从事生产、驻守与传承。托管 '+(p.enabled?'已开':'未开')+'，只用宗门初品灵石，不消耗气运。')+group(btn('补招与托管设置','recruitPolicyMenu45()',true)+(q.departed?btn('轮回殿 · '+q.departed+' 人','family()'):'')))
}
function recruitPolicyMenu45(){
 let p=recruitSettings45(),q=dynastyStats45();
 panel('宗门传承 · 补招设置',recruitPolicyCard45()+card('<b>常驻宗门目标人数（不计坐化）</b>'+group(recruitTargets45.map(n=>btn(n+' 人','setRecruitTarget45('+n+')',n===p.target)).join(''))+
 para('每年检查一次；最多招一人，每人45枚初品灵石。从三位新普通候选中挑选，已有寻访候选（含付费刷新或气运定向寻访）不替换、不扣额外气运。已达晋升储备和经营灵石优先；十年内后备不足五人时优先保障补招。')+
 '<b>为天骄保留名额</b>'+group(recruitReserves45.map(n=>btn(n+' 席','setRecruitReserve45('+n+')',p.reserve===n)).join(''))+
 para('当前占用 '+q.occupied+'/'+q.max+'；可用于普通托管 '+q.room+' 席，坐化弟子仍保留轮回名额。')+
 group(p.enabled?btn('关闭自动补招','toggleRecruitPolicy45(false)',true):btn('开启自动补招（每人45初品）','confirmRecruitPolicy45()',true))+para('开启后在世人数不足，或十年内有弟子即将坐化且后备不足时补招。不会改变寿元、境界或已有弟子身份。'))+
 group(btn('手动寻访','recruit()')+btn('返回宗门','hub()')+btn('继续时间','closePanel()')))
}
function setRecruitTarget45(n){if(!recruitTargets45.includes(n))return;G.recruitPolicy45??=recruitSettings45();G.recruitPolicy45.target=n;save(true);recruitPolicyMenu45()}
function setRecruitReserve45(n){if(!recruitReserves45.includes(n))return;G.recruitPolicy45??=recruitSettings45();G.recruitPolicy45.reserve=n;save(true);recruitPolicyMenu45()}
function confirmRecruitPolicy45(){let p=recruitSettings45();panel('确认自动补招',card('<b>授权宗门每年最多自动收徒一位</b>'+para('每位实际扣除45枚初品灵石，目标 '+p.target+' 人，保留 '+p.reserve+' 个天骄席位。晋升储备及基本经营优先，不拆分高品、不消耗气运，随时暂停。')+group(btn('确认开启','toggleRecruitPolicy45(true)',true)+btn('取消','recruitPolicyMenu45()'))))}
function toggleRecruitPolicy45(on){
 if(typeof on!=='boolean')return;G.recruitPolicy45??=recruitSettings45();G.recruitPolicy45.enabled=on;save(true);recruitPolicyMenu45()
}
function dynastyRecruit45(lineageOnly=false){
 let p=recruitSettings45();if((!p.enabled&&!(lineageOnly===true&&G.y42?.lineage&&G.y42.lineYear===G.year))||p.last===G.year||saveBoot14||saveConflict14||patrolContext23!==null)return false;
 let q=dynastyStats45();if(!q.room||q.live-q.soon>=p.target||q.live>=p.target+2||!autoStoneAllowed29(45,lifeReserve29(),q.live-q.soon<5))return false;
 // Save the pre-existing paid candidate list; no reroll or selection can
 // replace it. Candidate generation is only triggered by a legal purchase.
 let held=G.batch,batch=[birth(),birth(),birth()];
 let idx=batch.map((x,i)=>({i,s:x.bio.bone+x.bio.mind+20*x.bio.grade-2*x.bio.age})).sort((a,b)=>b.s-a.s||a.i-b.i)[0].i;
 let before=G.people.length;G.batch=batch;
 try{hire(idx,true,true)}finally{G.batch=held}
 if(G.people.length!==before+1)return false;
 p.last=G.year;let h=G.people.at(-1);record41('传承',names(h.i)+' · 自动补招消耗45枚初品灵石',h);log('宗门后继 · '+names(h.i)+' 入门（45初品）');save(true);return true
}
function starterSteps45(){
 let bonded=G.people.filter(h=>!h.fallen&&partner40(h)>=0).length,owned=list40.filter((_,j)=>stars40(j)).length;
 return [
  {ok:!G.eggs40,title:'灵卵 · 免费孵化',desc:'万灵榜领取初生灵宠，不扣材料。',go:'menu40()'},
  {ok:bonded>=2||G.entrust41,title:'同心 · 配契安排',desc:bonded+' 份在世灵契 / '+owned+' 种已获灵宠；可选择契主，也可自愿开启配契托管。',go:'keepers41()'},
  {ok:G.novices.length>0,title:'山门 · 收首位弟子',desc:'初品灵石 ×45 纳徒，灵脉会自动采集；天骄另需气运。',go:'recruit()'}
 ];
}
function starterCard45(){
 let a=starterSteps45(),n=a.filter(x=>x.ok).length;if(n===3||G.year>100)return '';
 return card('<b>开山三件事 · '+n+'/3</b>'+para('免费孵化、灵契与纳徒。每项完成后回到地图推进时间，灵脉驻守自动产出灵石。')+
 a.map(x=>para((x.ok?'✓ ':'待办 · ')+x.title+' · '+x.desc)+(x.ok?'':btn('前往 '+x.title,x.go,true))).join('')+
 group(btn('补招托管设置','recruitPolicyMenu45()')+btn('万灵里程碑','spiritMilestoneMenu45()')))
}
function starterAttention45(){
 if(G.year>12)return null;
 let a=starterSteps45(),x=a.find(x=>!x.ok);
 if(!x)return null;
 // If the only remaining item needs unavailable funds, point to the correct
 // source; no ads required.
 if(x.go==='recruit()'&&!canSubStone14({grade:0,qty:45}))return ['开山收徒 · 先积45初品灵石','veinMenu14()'];
 return [x.title,x.go];
}
// A fixed, global reward ledger: actual saved combat assists and achieved
// evolution phases only (not previews, simulations or refreshing the panel).
const spiritMilestones45=[
 {id:'a1',title:'初次合击',key:'assists',n:1,herb:4,core:1},
 {id:'a10',title:'十次合击',key:'assists',n:10,herb:6,core:2},
 {id:'a50',title:'五十次合击',key:'assists',n:50,herb:10,core:3},
 {id:'a150',title:'百五十次合击',key:'assists',n:150,herb:15,core:5},
 {id:'e1',title:'达到一阶血脉',key:'phase',n:1,herb:8,core:2},
 {id:'e2',title:'达到二阶血脉',key:'phase',n:2,herb:12,core:3},
 {id:'e3',title:'达到三阶血脉',key:'phase',n:3,herb:18,core:4},
 {id:'e4',title:'达到四阶血脉',key:'phase',n:4,herb:24,core:6}
];
function spiritProgress45(){
 let a=0,p=0;for(let v of [...Object.values(G.pets||{}),...Object.values(G.insects40||{})])if(v){a+=Math.max(0,Math.floor(Number(v.count40)||0));p=Math.max(p,phase41(v.r17||0))}
 return {assists:a,phase:p}
}
function spiritPending45(){let s=spiritProgress45();return spiritMilestones45.filter(m=>G.spiritClaims45?.[m.id]!==true&&s[m.key]>=m.n)}
function spiritMilestoneMenu45(){
 let s=spiritProgress45();
 panel('万灵成长 · 合击与进化',card('<b>真实合击 '+s.assists+' 次 · 最高血脉阶段 '+s.phase+'/4</b>'+para('合击按实际战斗次数；血脉按已经达到的阶段（高阶获得也算），形态预演不计入。每项只可领取一次；一人一契与大境界压制不变。奖励存入人界材料仓，不送灵石、高阶装备或修为。')+group(btn('查看实际战报','replay41()',true)))+
 spiritMilestones45.map(m=>card('<b>'+m.title+'</b>'+para(Math.min(m.n,s[m.key])+' / '+m.n+' · 灵草 '+m.herb+' / 妖核 '+m.core)+(G.spiritClaims45?.[m.id]===true?'✓ 已领取':s[m.key]>=m.n?btn('领成长礼',"claimSpiritMilestone45('"+m.id+"')",true):'待达成'))).join('')+
 group(btn('万灵榜','menu40()')+btn('配契托管','keepers41()')+btn('回宗门','hub()')))
}
function claimSpiritMilestone45(id){
 let m=spiritMilestones45.find(x=>x.id===id),d=stock41(0);if(!m||!d||G.spiritClaims45?.[id]===true||spiritProgress45()[m.key]<m.n)return false;
 G.spiritClaims45??={};G.spiritClaims45[id]=true;d.herb+=m.herb;d.core+=m.core;record41('万灵礼',m.title+' · 人界材料入库');log('万灵成长 · '+m.title+'；灵草 +'+m.herb+'、妖核 +'+m.core);save(true);spiritMilestoneMenu45();return true
}
// Chronicle objectives consume no resources, track observed results, and never grant
// gear, extra lifespan, realm access, or power. Fortune rewards share the normal
// recruit balance; old saves are seeded from actual evidence without retroactive payout.
const chronicleBounds45=[1000,3000,5000,10000];
function chronicleYearNum45(){return Math.max(1,Math.min(Number.MAX_SAFE_INTEGER-100,Math.floor(Number(G.year)||1)))}
function chronicleGeneration45(){return Math.floor((chronicleYearNum45()-1)/100)}
function chronicleSnapshot45(root=G) {
 let c=root.chronicle45,live=root.people.filter(h=>!h.fallen),seen=c?.relics||[];
 return {wins:Math.max(0,Number(root.wins)||0),kings:(c?.kings||[]).reduce((s,k)=>s+(k?.count||0),0),pets:list40.filter((_,j)=>stars40(j)>0).length,
  pacts:live.filter(h=>partner40(h)>=0).length,live:live.length,highest:live.length?Math.max(...live.map(step11)):-1,
  rank:[0,1,2].reduce((s,w)=>s+Math.max(0,Number(rankRegion27(w)?.grade)||0),0),
  realm:Math.max(0,Number(root.open)||0),relics:seen.filter(Boolean).length,quests:root.claims?.length||0,
  bounties:c?.bountyCount?.reduce((s,n)=>s+n,0)||0};
}
function chronicleObservedRare45(j){
 if(!stars40(j))return -1;
 let p=j<30?G.pets?.[j]:G.insects40?.[j-30];
 return Number.isInteger(p?.grade40)&&p.grade40>=2?p.grade40:-1;
}
function chronicleEnsure45(){
 if(G.chronicle45)return G.chronicle45;
 let y=chronicleYearNum45(),c=G.chronicle45={v:1,start:y,kings:Array(10).fill(null),relics:Array(10).fill(0),rare:Array(60).fill(false),
  quests:[...new Set((G.claims||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<100))],bountyEnd:[0,0,0],bountyCount:[0,0,0],millennia:[],history:[],centuries:0,lastFortune:[],earned:0,top:-1,current:null};
 // Exact name matches in true victory records are evidence only; don't infer
 // encounters from merely unlocked maps, art previews or generic battle totals.
 for(let r of G.reports41||[]){
  let i=names39.indexOf(r.foe);
  if(!r.win||i<0||i>=9||!Number.isInteger(r.w)||r.w!==Math.floor(i/3)||!Number.isFinite(r.y))continue;
  let at=Math.min(y,Math.max(1,Math.floor(r.y))),old=c.kings[i];
  c.kings[i]={first:old?Math.min(old.first,at):at,count:(old?.count||0)+1,best:Math.max(old?.best??0,Math.max(0,Math.min(35,Math.floor(r.r||0))))}
 }
 // The bounded historical log can at least confirm a named victory no longer
 // in the last sixteen reports. It cannot prove duplicate count or rank.
 for(let r of G.history41||[]){
  if(r.t!=='斩王'||!Number.isFinite(r.y)||typeof r.m!=='string')continue;
  let i=names39.findIndex((name,k)=>k<9&&r.m.endsWith('合力斩杀 '+name)&&r.w===Math.floor(k/3));
  if(i>=0){let at=Math.min(y,Math.max(1,Math.floor(r.y)));if(c.kings[i])c.kings[i].first=Math.min(c.kings[i].first,at);else c.kings[i]={first:at,count:1,best:0}}
 }
 for(let h of G.people)if((h.chapters||[]).some(v=>typeof v==='string'&&v.includes('斩裂穹吞霞犼，机缘')))c.kings[9]={first:y,count:1,best:12};
 for(let j=0;j<10;j++)if((G.hoard?.[200+j]||0)>0)c.relics[j]=y;
 for(let j=0;j<60;j++)if(chronicleObservedRare45(j)>=2)c.rare[j]=true;
 for(let w=0;w<=Math.min(2,G.open||0);w++){let x=stock41(w)?.expedition41;if(x?.done&&Number.isSafeInteger(x.end))c.bountyEnd[w]=x.end;if(stock41(w)?.cleared41)c.bountyCount[w]=1}
 c.top=chronicleSnapshot45().highest;
 c.current={id:chronicleGeneration45(),start:y,base:chronicleSnapshot45(),claimed:-1};
 return c
}
function chronicleGift45(q,label){
 if(!Number.isSafeInteger(q)||q<=0)return 0;
 let c=chronicleEnsure45(),n=Number(G.fortune19)||0;if(!Number.isSafeInteger(n)||n<0||n>Number.MAX_SAFE_INTEGER-q)return 0;
 G.fortune19=n+q;c.earned+=q;c.lastFortune.unshift({y:chronicleYearNum45(),q,m:label});c.lastFortune.length=Math.min(c.lastFortune.length,12);
 log('天命机缘 · '+label+' · 气运 +'+q);return q
}
function chronicleKing45(id,w,rank){
 if(!Number.isInteger(id)||id<0||id>=10||!Number.isInteger(w)||w<0||w>2||w>(G.open||0)||w!==(id===9?0:Math.floor(id/3)))return false;
 let c=chronicleEnsure45(),k=c.kings[id],best=Math.max(0,Math.min(35,Math.floor(Number(rank)||0)));
 if(!k){c.kings[id]={first:chronicleYearNum45(),count:1,best};chronicleGift45(id===9?20:5+3*w,'首斩'+names39[id]);}
 else{k.count++;k.best=Math.max(k.best,best)}
 return true
}
function chronicleFortune45(kind,w){
 if(kind!=='bounty'||!Number.isInteger(w)||w<0||w>2||w>(G.open||0))return false;
 let c=chronicleEnsure45(),x=stock41(w)?.expedition41;
 if(!x?.done||!Number.isSafeInteger(x.end)||x.end<=c.bountyEnd[w]||x.wins<3||x.kings<1||chronicleYearNum45()>x.end)return false;
 c.bountyEnd[w]=x.end;c.bountyCount[w]++;chronicleGift45([4,6,8][w],planes[w]+'讨妖悬赏');return true
}
function chronicleQuest45(i){
 if(!Number.isInteger(i)||i<0||i>=100||!G.claims?.includes(i))return false;
 let c=chronicleEnsure45();if(c.quests.includes(i))return false;
 c.quests.push(i);chronicleGift45(3,'宗门令完成');return true
}
function chronicleScan45(){
 let c=chronicleEnsure45(),y=chronicleYearNum45();
 for(let j=0;j<10;j++)if(!c.relics[j]&&G.hoard?.[200+j]>0){c.relics[j]=y;chronicleGift45(12,'至宝入宗 · '+catalog[200+j].name)}
 for(let j=0;j<60;j++)if(!c.rare[j]){
  let g=chronicleObservedRare45(j);if(g>=2){c.rare[j]=true;chronicleGift45(g===3?5:3,'稀有灵宠 · '+list40[j])}
 }
 let s=chronicleSnapshot45();c.top=Math.max(c.top,s.highest)
}
function chronicleGoals45(now,base){
 return [
  {name:'斩妖卫道',detail:'本世纪新增巡猎胜场及实记妖王胜绩',progress:[Math.max(0,now.wins-base.wins),Math.max(0,now.kings-base.kings)],need:[6,1],units:['胜场','斩王']},
  {name:'万灵同心',detail:'本世纪新收录灵宠，并维持至少三对在世契约',progress:[Math.max(0,now.pets-base.pets),now.pacts],need:[3,3],units:['新宠','灵契']},
  {name:'宗门薪传',detail:'本世纪实际完成宗门令/三界悬赏，并保持至少六名弟子',progress:[Math.max(0,now.bounties-base.bounties)+Math.max(0,now.quests-base.quests),now.live],need:[3,6],units:['任务','在世弟子']}
 ]
}
function chronicleGoalDone45(x){return x.progress.every((n,i)=>n>=x.need[i])}
function chronicleRoll45(){
 let c=chronicleEnsure45(),id=chronicleGeneration45();if(c.current.id===id)return c;
 // One snapshot only; saves created mid-century don't pretend earlier years were observed.
 let end=chronicleSnapshot45(),old=c.current,goals=chronicleGoals45(end,old.base);
 c.history.unshift({id:old.id,start:old.start,end:Math.min((old.id+1)*100,chronicleYearNum45()),delta:Math.max(0,end.wins-old.base.wins),kings:Math.max(0,end.kings-old.base.kings),pets:end.pets,pacts:end.pacts,live:end.live,highest:end.highest,realm:end.realm,claimed:old.claimed,ready:goals.map(chronicleGoalDone45)});
 c.history.length=Math.min(20,c.history.length);
 c.current={id,start:chronicleYearNum45(),base:end,claimed:-1};return c
}
function chronicleYear45(){chronicleScan45();let c=chronicleRoll45();if(chronicleYearNum45()%1000===0)record41('千年纪事','开宗 '+chronicleYearNum45()+' 年 · 独立妖王 '+c.kings.filter(Boolean).length+'/10 · 玄天至宝 '+c.relics.filter(Boolean).length+'/10')}
function chronicleClaim45(id,j){
 if(!Number.isSafeInteger(id)||!Number.isInteger(j)||j<0||j>2)return;
 let c=chronicleRoll45(),now=chronicleSnapshot45(),row=c.current.id===id?c.current:c.history.find(r=>r.id===id);
 if(!row||row.claimed!==-1)return note('此世纪已领奖或记录不存在');
 let ready=row===c.current?chronicleGoalDone45(chronicleGoals45(now,row.base)[j]):row.ready[j];
 if(!ready)return note('目标尚未完成');
 row.claimed=j;c.centuries++;chronicleGift45(20,'百年纪事 · '+chronicleGoals45(now,now)[j].name);record41('百年功业','第 '+(id+1)+' 世纪 · '+chronicleGoals45(now,now)[j].name+'，气运 +20');
 save(true);chronicleMenu45(0)
}
function chronicleMills45(c,now=chronicleSnapshot45()){
 let kings=c.kings.filter(Boolean).length,treasures=c.relics.filter(Boolean).length;
 return [
 {y:1000,n:'千年开宗',desc:'灵脉已通，完成至少三个世纪功业',ok:!!G.link14&&c.centuries>=3,q:40},
 {y:3000,n:'三千问灵',desc:'开启灵界，亲证六位妖王胜绩',ok:G.open>=1&&kings>=6,q:60},
 {y:5000,n:'五千登仙',desc:'开启仙界，亲证八位妖王，收录三件玄天至宝',ok:G.open>=2&&kings>=8&&treasures>=3,q:80},
 {y:10000,n:'万载天命',desc:'宗内有人曾证道祖后期，十大妖王与十大至宝全部收录',ok:Math.max(c.top,now.highest)>=35&&kings===10&&treasures===10,q:120}
 ]
}
function chronicleMillClaim45(i){
 let c=chronicleEnsure45(),m=chronicleMills45(c)[i];if(!m||chronicleYearNum45()<m.y||!m.ok||c.millennia.includes(m.y))return note('千年功业未达成或已领奖');
 c.millennia.push(m.y);chronicleGift45(m.q,m.n);record41('千年功业',m.n+' · 气运 +'+m.q);save(true);chronicleMenu45(2)
}
function chronicleMenu45(tab=0){
 let c=chronicleEnsure45(),now=chronicleSnapshot45(),r=c.current,goals=chronicleGoals45(now,r.base);
 let body=group(btn('百年纪事','chronicleMenu45(0)',tab===0)+btn('三界征途','chronicleMenu45(1)',tab===1)+btn('千年立碑','chronicleMenu45(2)',tab===2))+card('<b>开山 '+G.year+' 年 · 自然机缘气运 +'+c.earned+'</b>'+para('额外气运来自实际任务、首斩、稀有收录及百年/千年功业。每世纪仅可领一种功业；稀有藏品每年核验一次。不改变灵脉、寿元或境界，不依赖广告。'));
 if(tab===0){
  body+=card('<b>第 '+(r.id+1)+' 世纪 · '+(r.id*100+1)+'—'+(r.id+1)*100+' 年</b>'+para('本卷自 '+r.start+' 年记事 · 已完成百年功业 '+c.centuries+' 次。'+(r.claimed>=0?'本世纪已领赏。':'三选一，完成后可领 20 气运。')))+goals.map((x,i)=>card('<b>'+x.name+'</b>'+para(x.detail)+x.progress.map((p,j)=>para(x.units[j]+' '+p+'/'+x.need[j])+track(Math.min(p,x.need[j]),x.need[j])).join('')+(r.claimed===-1&&chronicleGoalDone45(x)?btn('领取 20 气运','chronicleClaim45('+r.id+','+i+')',true):'')+group(btn(['前往出征','万灵榜','宗门令'][i],['warRoom()','menu40()','sect(3)'][i])))).join('');
  body+='<h3>历届宗门纪事</h3>'+(!c.history.length?para('尚未有完整的世纪记录。'):c.history.map(h=>card('<b>'+h.start+'—'+h.end+' 年 · '+(h.claimed>=0?'已立功':'未领功')+'</b>'+para('获胜 '+h.delta+' · 斩王 '+h.kings+' · 收录 '+h.pets+' · 灵契 '+h.pacts+' · 在世 '+h.live+' · '+(h.highest<0?'无人':level11(h.highest)+'期')+' · '+planes[h.realm])+(h.claimed===-1?group(h.ready.map((yes,i)=>yes?btn('补领 '+goals[i].name+' · 20 气运','chronicleClaim45('+h.id+','+i+')'):'' ).join('')):''))).join(''))
 }else if(tab===1){
  body+=card('<b>三界悬赏</b>'+[0,1,2].map(w=>{let d=w<=G.open?stock41(w):null,x=d?.expedition41;return para(planes[w]+' · '+(!d?'未开放':x&&x.done?'已领本期':x?'胜场 '+x.wins+'/3 · 妖王 '+x.kings+'/1 · 截止 '+x.end:'尚可接取')+' · 累计完成 '+c.bountyCount[w]+' 次')+(d?btn('前往'+planes[w],'world41('+w+')'):'')}).join(''))+'<h3>十大妖王 · '+c.kings.filter(Boolean).length+'/10</h3>'+names39.map((name,i)=>{let k=c.kings[i],w=i===9?0:Math.floor(i/3);return card('<b>'+name+' · '+(k?'已斩':'待挑战')+'</b>'+para((i===9?'空间节点·破界守关':planes[w]+'妖王')+(k?' · 实记 '+k.count+' 胜，首次记录 '+k.first:' · 未收录实际胜绩'))+(w<=G.open?btn(i===9?'前往空间节点':'前往本界',''+(i===9?'node14()':'world41('+w+')')):''))}).join('')+'<h3>玄天至宝 · 实际曾获 '+c.relics.filter(Boolean).length+'/10</h3>'+catalog.slice(200,210).map((a,j)=>card('<b>'+a.name+' · '+(c.relics[j]?'已入宗史':'待收录')+'</b>'+para((c.relics[j]?'首次记录 '+c.relics[j]+' 年 · ':'')+(G.hoard[a.id]?'当前持有':worldRelicOwner28(a.id)?'外宗持有':'当前未持有'))+btn('万宝录','review('+a.id+')'))).join('')
 }else{
  body+=chronicleMills45(c,now).map((m,i)=>card('<b>'+m.n+' · '+m.y+' 年</b>'+para(m.desc)+para(c.millennia.includes(m.y)?'已领赏':G.year<m.y?'年数不足':m.ok?'功业完成':'条件未齐')+(G.year>=m.y&&m.ok&&!c.millennia.includes(m.y)?btn('领取 '+m.q+' 气运','chronicleMillClaim45('+i+')',true):''))).join('');
 }
 if(c.lastFortune.length)body+='<h3>近期自然气运记录</h3>'+c.lastFortune.map(v=>para(v.y+' 年 · '+v.m+' · +'+v.q)).join('');
 panel('天命长卷 · 百年千年纪事',body+group(btn('宗门春秋','collect41()')+btn('三界巡览','world41()')+btn('返回宗门','closePanel()',true)))
}
function validChronicle45(v){
 let c=v?.chronicle45;if(c==null)return true;
 const int=(n,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=min&&n<=max,arr=(a,len,check)=>Array.isArray(a)&&a.length===len&&a.every(check),bool=n=>typeof n==='boolean',obj=o=>!!o&&typeof o==='object'&&!Array.isArray(o),claim=n=>int(n,-1,2),vyear=Math.max(1,Number(v.year)||1);
 const snap=o=>obj(o)&&['wins','kings','pets','pacts','live','rank','realm','relics','quests','bounties'].every(k=>int(o[k]))&&int(o.highest,-1,35)&&o.realm<=2&&o.pets<=60&&o.relics<=10;
 if(!obj(c)||c.v!==1||!int(c.start,1,vyear)||!int(c.earned)||!int(c.centuries)||!int(c.top,-1,35))return false;
 if(!arr(c.kings,10,k=>k===null||obj(k)&&int(k.first,1,vyear)&&int(k.count,1)&&int(k.best,0,35))||!arr(c.relics,10,n=>int(n,0,vyear))||!arr(c.rare,60,bool)||!arr(c.bountyEnd,3,n=>int(n,0,vyear+30))||!arr(c.bountyCount,3,n=>int(n)))return false;
 let uq=(a,len,check)=>Array.isArray(a)&&a.length<=len&&new Set(a).size===a.length&&a.every(check);
 if(!uq(c.quests,100,n=>int(n,0,99))||!uq(c.millennia,4,n=>chronicleBounds45.includes(n)&&n<=vyear)||!Array.isArray(c.lastFortune)||c.lastFortune.length>12||!c.lastFortune.every(r=>obj(r)&&int(r.y,1,vyear)&&int(r.q,1,120)&&typeof r.m==='string'&&r.m.length<100))return false;
 if(!obj(c.current)||!int(c.current.id,0,Math.floor((vyear-1)/100))||!int(c.current.start,1,vyear)||Math.floor((c.current.start-1)/100)!==c.current.id||!claim(c.current.claimed)||!snap(c.current.base)||!Array.isArray(c.history)||c.history.length>20)return false;
 if(new Set(c.history.map(r=>r?.id)).size!==c.history.length)return false;
 return c.history.every(r=>obj(r)&&int(r.id,0,c.current.id-1)&&int(r.start,1,vyear)&&int(r.end,r.start,vyear)&&Math.floor((r.start-1)/100)===r.id&&r.end<=(r.id+1)*100&&int(r.delta)&&int(r.kings)&&int(r.pets,0,60)&&int(r.pacts)&&int(r.live)&&int(r.highest,-1,35)&&int(r.realm,0,2)&&claim(r.claimed)&&arr(r.ready,3,bool))
}
// Events are separate from persistent tasks. Real gameplay is unchanged;
// notifications have stable identities and are shown once, even after reload.
let noticeGame47=null,noticeCache47=[],noticeBanner47=null,noticeUntil47=0,noticeNextAt47=0,noticeLastScan47=-1;
function pendingEvents47(){
 const result=[],living=G.people.filter(h=>!h.fallen),p=plane(),q=dynastyStats45(),heroKey=h=>h.i+':'+lifeGen14(h)+':'+(h.world||0),add=(key,title,go,priority=60,episode=false,quiet=false,detail='待处理事项，提示只出现一次；可随时返回此处')=>result.push({key,title,go,priority,episode,quiet,detail});
 if(!living.length&&q.departed)add('empty','宗门无人 · 立即转世重修','family()',120,true);
 else if(q.live<4)add('population-critical','宗门后继 · 在世仅 '+q.live+' 人',q.departed?'family()':'recruitPolicyMenu45()',104,true);
 else if(q.live-q.soon<Math.min(q.target,6))add('population','宗门后继 · 建议补招','recruitPolicyMenu45()',93,true);
 for(let h of living){
  let k=heroKey(h),step=step11(h);
  if(remaining(h)<=10)add('life:'+k+':'+spanYears(h),names(h.i)+' · 余寿 '+remaining(h)+' 年','fateBook('+h.i+')',100);
  if(normal(h))add('ascent:'+k,names(h.i)+' · 飞升条件已达成','sky()',94);
  if(needsDew14(h)){let stock=G.seeds>0?'赐太初露':canSubStone14(taichuPrice14)?'购买太初露':'太初露待准备';add('dew:'+k,names(h.i)+' · '+stock,'dewGuide14('+h.i+')',91)}
  if(trialReady(h)&&!autoTrial41(h))add('trial:'+k+':'+step,names(h.i)+' · '+stage(h)+'圆满，可渡劫','destiny('+h.i+')',85);
  if(injured(h))add('wound:'+k+':'+h.restUntil,names(h.i)+(h.riftRecovery14?' · 秘境重伤，闭关恢复':' · 受伤待疗养'),h.riftRecovery14?'deepMenu19('+h.i+')':'destiny('+h.i+')',65,false,!!h.riftRecovery14);
 }
 for(let h of G.people)if(h.fallen)add('fallen:'+heroKey(h)+':'+(h.departed?'departed':h.mortality??'fallen'),names(h.i)+' · '+(h.departed?'已坐化':'已陨落'),h.departed?'fateBook('+h.i+')':'memorial('+h.i+')',h.departed?79:95);
 let rank=rankRequirements14(),funding=fundingTarget29();
 if(rank.ready)add('rank:'+p+':'+rank.n,planes[p]+' · 宗门条件已达成，可晋升','sect()',96);
 if(funding?.kind==='rank'&&funding.p!==p&&G.stoneWallet14[0]>=funding.fee)add('rank:'+funding.p+':'+funding.n,planes[funding.p]+' · 可进驻提交晋升','shiftTo('+funding.p+')',96);
 if(!G.cash)add('cash-empty','灵石告罄 · 前往灵脉采集','veinMenu14()',97,true);
 if(funding?.kind==='rank'&&G.stoneWallet14[0]<funding.fee)add('rank-funds:'+funding.p+':'+funding.n,planes[funding.p]+' · 晋升资金缺 '+(funding.fee-G.stoneWallet14[0])+' 初品','veinMenu14()',83);
 if(G.stoneWallet14[0]<45&&G.stoneWallet14[1]>0&&q.live-q.soon<Math.min(q.target,6))add('recruit-funds','补招需初品灵石 · 查看拆分','veinMenu14()',82,true);
 if(G.veinAuto14!==false&&guardAutoQuota14()>G.veinGuards14.length&&!(G.puppets14||[]).some(x=>x.job==='vein'&&(x.dur14??100)>0))add('guard-short','灵脉缺驻守 · 等空闲弟子','veinGuardMenu14()',76,true);
 if(!G.node14&&!G.link14&&enough14()&&living.some(qual17))add('node-ready','裂界碎片集齐 · 探明空间节点','node14()',86);
 if(!G.link14&&G.seeds&&living.some(h=>h.lv===3&&!h.seed14)&&!living.some(needsDew14))add('dew-distribute','已有太初露 · 可分配准备化神','node14()',89,true);
 // These already notify from the original event producer (raid, merit popup,
 // competition registration/loot, chase). They only add explicit inbox routes.
 if(G.alarm)add('raid:'+G.season,'宗门遇袭 · 小队自动迎敌',G.alarm.engaged?'warRoom()':'siegeMenu()',115);
 if(G.cup||cupDue24()){let edition=G.cup?.scheduledYear24||cupSchedule24().next;add('cup:'+edition+':'+(G.cup?.done?'prize':'open'),cupBadge24(),'tourney()',88)}
 if(G.newUnlock)add('unlock:'+p+':'+G.grade,'宗门新解锁 · '+grades[G.grade],'unlocks()',70,false,true);
 if(G.choice.length)add('treasure:'+p,'首领秘宝待选 × '+G.choice.length,'sect(3)',72,false,true);
 if(G.archive.length&&G.ack!==G.archive[0].id)add('history:'+G.archive[0].id,'新异象记录 · '+G.archive[0].type,'historyPage()',35,false,true);
 if(G.hunt16&&!p)add('hunt','追杀令 · 当前追兵','ledger16()',101,true,true);
 for(let b of G.bags16||[])if(b.expire&&b.expire>G.time&&b.expire-G.time<=15)add('bag:'+b.id,'江湖遗袋 · 即将被拾取','ledger16()',78);
 let starter=starterAttention45();if(starter)add('starter:'+starter[1],starter[0],starter[1],80);
 for(let m of spiritPending45())add('spirit:'+m.id,'万灵成长 · '+m.title+'待领','spiritMilestoneMenu45()',57);
 if(fulfilled())add('order:'+p+':'+(G.delivered||0),'行会订单可交付','orderBoard()',56);
 // Named real event identities, not dynamic countdown or map view.
 for(let w=0;w<=G.open;w++){
  let e=G.worldEvents14?.[w]?.active;
  if(e&&G.year<e.until)add('ordinary:'+w+':'+e.start+':'+e.kind,planes[w]+' · '+(stories[e.kind]?.[0]||'山野奇遇'),'realmEventsMenu34('+w+')',68);
  let major=G.realmLife34?.realms?.[w]?.major;
  if(major&&G.year<major.until&&['offer','choice'].includes(major.phase))add('major:'+major.id+':'+major.phase,planes[w]+' · '+realmMajorName34(major)+(major.phase==='choice'?'待选路线':'出现'),'realmEventsMenu34('+w+')',82);
  let s=G.market22?.sessions24?.[w];
  if(s&&G.year<s.end)add('auction:'+w+':'+s.round,planes[w]+' · 新一届万宝拍卖会',w===p?'auction()':'shiftTo('+w+')',32);
  let b=stock41(w)?.expedition41;
  if(b&&!b.done&&G.year<=b.end&&b.wins>=3&&b.kings>=1)add('bounty:'+w+':'+b.end,planes[w]+' · 讨妖悬赏可领奖','world41('+w+')',62);
 }
 if(G.node14||G.link14){
  let r=riftState14(),party=riftAlive14();
  for(let z=0;z<riftZones14.length;z++){
   if(r.readyAt[z]>G.time||riftEntryWait14(r,z))continue;
   let entries=riftRecent14(r,z),used=new Set(entries.flatMap(e=>e.ids));
   if(party.filter(h=>riftCanStrike14(h,riftZones14[z])&&!used.has(h.i)).length<6)continue;
   // Newly available after each actual entry or century, never per redraw.
   let count=entries.length,when=r.entries14[z]?.at(-1)?.year||0;
   add('rift:'+z+':'+count+':'+when,riftZones14[z].name+' · 秘境可挑战','openRiftMap14()',59)
  }
 }
 let chron=G.chronicle45;if(chron?.current){let now=chronicleSnapshot45(),goals=chronicleGoals45(now,chron.current.base);if(chron.current.claimed===-1&&goals.some(chronicleGoalDone45))add('chron:'+chron.current.id,'百年纪事 · 功业奖励待领','chronicleMenu45()',58);for(let h of chron.history||[])if(h.claimed===-1&&h.ready.some(Boolean))add('chron:'+h.id,'历届百年纪事 · 功业待领','chronicleMenu45()',35);for(let m of chronicleMills45(chron,now))if(G.year>=m.y&&m.ok&&!chron.millennia.includes(m.y))add('mill:'+m.y,'千年纪事 · '+m.n+'待领奖','chronicleMenu45(2)',76)}
 return result;
}
function resetNoticeSession47(){
 noticeGame47=G;noticeCache47=[];noticeBanner47=null;noticeUntil47=noticeNextAt47=0;noticeLastScan47=-1;
}
function initNotices47(fresh=false){
 resetNoticeSession47();let v=G.notice47;
 const clean=a=>Array.isArray(a)?a.filter(k=>typeof k==='string'&&k.length<=100):[];
 const seen=Object.create(null);
 if(v&&v.seen&&typeof v.seen==='object'&&!Array.isArray(v.seen))for(let [k,y] of Object.entries(v.seen))if(k.length<=100&&Number.isSafeInteger(y)&&y>=0&&y<=G.year)seen[k]=y;
 noticeCache47=pendingEvents47();
 // Upgrade: previously visible old tasks (including legacy queued items) are
 // acknowledged, not presented again on first launch. Fresh games are empty.
 let migrated=v?.v!==2;
 if(migrated&&!fresh){
  for(let k of [...clean(v?.active),...clean(v?.waiting),...noticeCache47.map(o=>o.key)])seen[k]=G.year;
 }
 G.notice47={v:2,seen,active:migrated?(fresh?[]:noticeCache47.map(o=>o.key)):clean(v.active),waiting:migrated?[]:clean(v.waiting)};
}
function scanNotices47(force=false){
 if(patrolContext23!==null||saveConflict14||adPending42)return;
 if(noticeGame47!==G||!G.notice47)initNotices47(false);
 if(!force&&G.time-noticeLastScan47<1)return;noticeLastScan47=G.time;
 let s=G.notice47,events=pendingEvents47();noticeCache47=events;
 let active=new Set(events.map(o=>o.key)),waiting=new Set(s.waiting.filter(k=>active.has(k))),changed=false;
 for(let o of events){
  // Persist observed identities immediately. A condition flickering off/on,
  // changing realm view, timing out, or being reloaded cannot create a replay.
  if(Object.prototype.hasOwnProperty.call(s.seen,o.key))continue;
  s.seen[o.key]=G.year;changed=true;
  if(!o.quiet&&G.y42?.live49)waiting.add(o.key);
 }
 let newActive=[...active],newWaiting=[...waiting];
 if(newActive.join('|')!==s.active.join('|')||newWaiting.join('|')!==s.waiting.join('|'))changed=true;
 s.active=newActive;s.waiting=newWaiting;if(changed)save();
}
function dismissNotice47(){noticeBanner47=null;noticeUntil47=0}
function currentNotice47(){
 if(noticeGame47!==G||!G.notice47||modal||paused||edit||riftActive14||spar15||adPending42||document.hidden)return null;
 let now=Date.now();
 if(now<noticeNextAt47||!G.notice47.waiting.length||!$('note').hidden)return null;
 scanNotices47(true);
 let s=G.notice47,keys=new Set(s.waiting),batch=noticeCache47.filter(o=>keys.has(o.key)&&!o.quiet).sort((a,b)=>b.priority-a.priority);
 s.waiting=[];save(true);
 if(!batch.length)return null;
 // One batch, one toast. The fixed inbox remains the source for every task.
 noticeNextAt47=now+20000;
 note(batch.length===1?batch[0].title:'新增 '+batch.length+' 项宗门待办 · 点击待办查看');
 return batch[0];
}
function displayAttention47(){return ['宗门待办 · 点击查看','inbox42()']}
// 静默首页、主动查看的手札、随修士本世保存的策略。
const W49=(()=>{
 const state=()=>Y42.state(),saveNow=()=>save(true);
 function live(){
  let s=state();s.live49=!s.live49;
  initNotices47(false);G.notice47.waiting=[];G.notice47.active=noticeCache47.map(n=>n.key);
  for(let n of noticeCache47)G.notice47.seen[n.key]=G.year;
  announces.length=0;showing=null;$('prizeBanner').hidden=true;$('note').hidden=true;saveNow();options42()
 }
 function volume(i){return (sclip(state().levels49?.[i])/100)}
 function sclip(n){return Number.isFinite(n)?Math.max(0,Math.min(100,n)):100}
 function mix(i){let m=state().levels49??=[100,100,100];m[i]=(sclip(m[i])+25)%125;state()['p'+(4+i)]=m[i]>0;saveNow();options42()}
 function prefs(){return card('<b>分轨音量</b>'+group(['战斗','环境','事件'].map((v,i)=>btn(v+' '+Math.round(100*volume(i))+'%','W49.mix('+i+')')).join('')))+card('<b>首页 · '+(state().live49?'新事件单次提示':'安静模式')+'</b>'+para('待办入口始终固定，安静模式仅记录事件；开启单次提示后，同一事件不重复弹出，所有待处理事项仍可在待办查看。')+group(btn(state().live49?'切回安静模式':'开启单次提示','W49.live()')+btn('打开村报','W49.read()')))}
 function read(){openPanel('log')}
 function logs(){return group(btn('收获归属','W49.archive()')+btn('待办','inbox42()')+btn('提醒偏好','options42()'))}
 function archive(){
  panel('收获与归属',Hall49.ordinary()+group(btn('宗门纪事','collect41()')+btn('百工出品','store42()'))+G.archive.slice(0,60).map(t=>card('<b>'+t.year+' 年 · '+escape41(t.who)+'　'+escape41(t.title)+'</b>'+para(escape41(t.type+' · '+(t.desc||'')))+btn('查看详情','prizeDetail('+t.id+')'))).join(''))
 }
 function skip(u,e){let n=u.floor49?.[e?.id];return n>0&&u.mp-itemCosts15(u,e.k)[0]<u.maxMp*n/100}
 function threshold(h,e){return e?.id!=null?group(btn('此宝留法 '+(h.road42?.floors49?.[e.id]||0)+'%','W49.cycle('+h.i+','+e.k+','+e.id+')')):''}
 function cycle(i,k,id){
  let h=G.people[i],e=h?.gear?.[k];if(!e||e.id!==id||h.fallen)return note('法器已变更');
  let m=Y42.A(h).floors49??={};m[id]=((m[id]||0)+15)%75;if(!m[id])delete m[id];saveNow();refresh49(h,k)
 }
 function refresh49(h,k){slotView(h.i,k,chosenMod)}
 function insight(h){
  let q=h.road42?.sky49;
  return q&&q.lv===h.lv&&h.world===2&&h.lv>=8&&h.lv<=10&&h.sub===2?Math.min(48,Math.floor(q.years/12)):0
 }
 function charge(h){
  if(h.world!==2||h.lv<8||h.lv>10||h.sub!==2||h.fallen||h.rolling||h.deep19||injured(h)||h.xp<limit(h))return;
  let r=Y42.A(h),q=r.sky49;
  if(!q||q.lv!==h.lv)q=r.sky49={lv:h.lv,years:0,last:0};
  if(q.last>=G.year||q.years>=576)return;
  q.last=G.year;q.years++;
 }
 function path(h){
  if(h.world!==2||h.lv<8||h.lv>10||h.sub!==2)return '';
  let terms=cautiousTerms45(h),risk=deathRate(h),now=odds(h),a=insight(h),target=Math.max(terms.win,risk?Math.ceil(100-100*terms.risk/risk):0);
  let q=h.road42?.sky49,n=q&&q.lv===h.lv?q.years:0,m=target-now;
  return card('<b>仙劫参悟 · '+n+' 年</b>'+para('圆满后每满 12 个有效年，引雷成功率提高 1 个百分点，当前积累 '+a+' 点。每境最多积累 48 点，参悟最多把成功率推至 78%，不降低原有更高概率。')+para('养伤、闭关、渡劫期间不累计。晋阶后重新参悟，失败保留心得。')+
   para(h.storm41==null&&G.cautious45&&m>0?(target>78||m+a>48?'仍需护劫丹、功法等助力':'按当前条件，距离宗门安全线约 '+Math.max(1,m*12-n%12)+' 个有效年'):'渡劫仍遵守个人偏好与宗门留丹设置。'))
 }
 function year(live){Hall49.yearly(live);
  let s=state();if(!s.stars49)s.stars49={};
  let p=Object.keys(s.collection?.seen||{}).length;
  if(p>=10)s.stars49.ten??=G.year;if(p===list40.length)s.stars49.all??=G.year;
  for(let h of live){
   charge(h);let a=Y42.A(h);if(a.exit49!==h.mode){a.moves49=(a.moves49||0)+1;a.exit49=h.mode}
   if(h.sigil?.bound&&a.mend&&h.sigil.dur<=25){let d=rankRegion27(h.world||0);a.lack49=[Math.max(0,5-(d?.ore||0)),Math.max(0,2-(d?.core||0))]}else delete a.lack49
  }
 }
 return {insight,charge,path,volume,mix,live,prefs,read,logs,archive,skip,threshold,cycle,year}
})();
// 独立于展示层的收支、传承与小队事务。只保留近期明细和按百年的统计。
const Hall49=(()=>{
 const s=()=>Y42.state(),push=(a,b,n=48)=>Y42.append(a,b,n),clan=()=>Y42.stock(plane());
 function purse(id,w,g,n,why){
  let x=s(),a=(x.money49??={})[id]??={start:w.slice(),flow:[0,0,0,0]};
  if(!Number.isSafeInteger(n)||!Number.isSafeInteger(w[g]+n)||w[g]+n<0)return false;
  w[g]+=n;a.flow[g]+=n;
  push(x.cash49??=[],{id,g,n,why,t:G.year,end:w[g]},120);return true
 }
 function audit(){
  let x=s(),all=Object.entries(x.money49||{}),bad=all.filter(([k,a])=>a.flow.some((n,g)=>a.start[g]+n!==G.market22?.npcs?.[k]?.wallet?.[g]&&a.start[g]+n!==marketNpc22(+k).wallet[g]));
  return fold42('诸宗账目 · '+all.length+' 户'+(bad.length?' · 差异 '+bad.length:' · 已平衡'),
   para('按品级核对期初加净收支。明细保留最近 120 笔。')+bad.map(([k])=>para(marketNpcName22(+k)+' 有差额')).join('')+
   (x.cash49||[]).map(v=>para(v.t+' 年 · '+marketNpcName22(v.id)+' · '+v.why+' '+(v.n>0?'+':'')+v.n+' '+stoneNames14[v.g]+' · 余 '+v.end)).join(''))
 }
 function rare(id,q){
  let a=(s().quality49??={})[id]??=[0,0];a[0]++;if(q>=4)a[1]++
 }
 function finds(){
  let r=s().quality49||{},names=['本宗',...sects14];
  return fold42('巡猎掉落实录',para('按实际取得的法器计算四品及以上数量与占比，不以胜场或积分代替。')+
   names.map((n,i)=>{let a=r[i-1];return !a?'':para(n+' · '+a[1]+' / '+a[0]+' 件　'+(100*a[1]/a[0]).toFixed(1)+'%')}).join('')+
   (s().qualityYears49||[]).map(v=>para('第 '+v.y+' 年 · 本宗 '+v.own.join('/')+'，外宗合计 '+v.others.join('/'))).join(''))
 }
 function recordRoute(h,mode){
  if(!h?.bio||h.i==null||h.fallen)return;
  let a=Y42.A(h);if(h.path?.length&&h.mode!==mode){
   a.changes49=(a.changes49||0)+1;
   push(a.path49??=[],{y:G.year,from:h.mode,to:mode},5)
  }
 }
 function support(h){
  let a=h.road42||{},l=a.lack49,t=a.path49||[];
  return (l&&l.some(Boolean)?card('本命待修 · 缺玄铁 '+l[0]+' / 妖核 '+l[1]+group(btn('委托备料','Hall49.task('+h.i+')')+btn('采购','resources()'))):'')+
   fold42('差遣记录 · 改道 '+(a.changes49||0)+' 次',para('当前任务 '+Math.max(0,G.year-(a.since||G.year))+' 年 · 解队 '+(a.unstuck||0)+' 次')+t.map(v=>para(v.y+' 年 '+v.from+' → '+v.to)).join(''))
 }
 function task(i){
  let h=Y42.get(i);if(!h||h.world!==plane()||!h.road42?.mend||!h.sigil?.bound||h.sigil.dur>25)return note('该修士不在本界或无需修复');
  clan().repair49={...Y42.ref(h),until:G.year+9};save(true);store42()
 }
 function assign(h){
  let q=clan(),t=q.repair49,r=t&&Y42.get(t.i,t.g);if(!t||!r||!r.road42?.mend||r.world!==plane()||t.until<G.year||r.sigil?.dur>25)return -1;
  let j=G.ore<5+(q.lock?.ore||0)?8:G.core<2+(q.lock?.core||0)?11:-1;
  return j>=0&&!h.life.locked&&facilities(j)?j:-1
 }
 function commission(k){
  let x=clan(),a=x.leads49??={};
  if(a[k]?.end>=G.year)delete a[k];
  else {let h=leader(k);if(!h)return note('本峰暂无可执事修士');a[k]={...Y42.ref(h),end:G.year+9,left:6}}
  save(true);store42()
 }
 function leader(k){return Y42.here().filter(h=>peak17(h)===k).sort((a,b)=>step11(b)-step11(a)||a.i-b.i)[0]}
 function dispatch(h){
  let a=clan().leads49,k=peak17(h),v=a?.[k];if(!v||v.end<G.year||!v.left||h.life.locked||h.life.policy===1)return -1;
  let who=Y42.get(v.i,v.g);if(!who||who.world!==plane()||injured(who)||who.deep19)return -1;
  let j=k===0?(G.gate<85?4:G.ore<30?8:-1):k===1?(G.herb<60?0:G.core<8?11:-1):G.pills[3]<6?5:G.scroll<20?19:-1;
  if(j<0||!facilities(j)||needs[j].some(n=>!G.stock[n]))return -1;
  v.left--;v.last=names(h.i)+' 受派 '+trades[j];return j
 }
 function duties(){
  let q=clan();
  return fold42('峰主派工 · 十年六次',para('只安排自动工作且未锁定的弟子。缺料、停工或主事闭关时暂停，期满即停。')+
   peaks17.map((v,k)=>{let a=q.leads49?.[k],b=a?.end>=G.year;
    return card(v[2]+' · '+['修阵、补铁','备草、补核','备诱灵丸、典籍'][k]+para(b?a.n+' · 剩 '+a.left+' 次 · '+(a.last||'等待可用弟子'):'尚未委托')+btn(b?'撤销委托':'交给峰主','Hall49.commission('+k+')'))}).join('')+
   (q.repair49?.until>=G.year?para(q.repair49.n+' 本命优先备料至 '+q.repair49.until+' 年'):'')) 
 }
 function legacy(live){
  let book=s().authors||{},out=[];
  for(let id of Object.keys(book)){
   let owners=live.filter(h=>h.skills?.[id]>0);
   if(owners.length!==1||remaining(owners[0])>25)continue;
   let h=owners[0];out.push({...Y42.ref(h),j:+id,left:remaining(h)})
  }
  s().heirs49=out.slice(0,20)
 }
 function heirs(){
  let a=s().heirs49||[];
  if(!a.length)return '';
  return card('<b>孤本待传 · '+a.length+' 部</b>'+a.map(v=>{let h=Y42.get(v.i,v.g);return h?para(v.n+' 余寿 '+remaining(h)+' 年 · '+escape41(codex13[v.j]?.title||'功法'))+btn('选择传人','manual(0)'):''}).join(''))
 }
 function yearly(live){
  if([10,50,100].includes(G.year)){
   let r=s().quality49||{},total=[0,0];for(let [i,v]of Object.entries(r))if(+i>=0){total[0]+=v[0];total[1]+=v[1]}
   push(s().qualityYears49??=[],{y:G.year,own:[...(r[-1]||[0,0])].reverse(),others:total.reverse()},3)
  }
  if(G.year%3===0)legacy(live);
  if(G.year%10===0){
   let a=Y42.decade(plane());a.low49=(a.low49||0)+Number(G.pills[2]<1);a.high49=(a.high49||0)+Number(G.pills[2]>=12||G.bag.length>=65);a.samples49=(a.samples49||0)+1;a.end49=[G.pills[2],G.bag.length]
  }
 }
 function plan(j){
  const effects=['药圃补草','丹材补草','炼器回铁','制符','修复山门','炼诱灵丸','恢复饱腹','恢复心情','采玄铁','伐木取材','捕获妖核','狩猎妖核','经商增悟','全宗疗伤','营造增悟','织衣淬材','鉴宝增悟','寻宝淬材','卜算增悟','传授典籍','培育足迹','傀儡典籍'];
  return para(effects[j]+' · '+(s().work49?.[j]||0)+' 次 · '+(G.stock[j]?'可交付':'无库存，无法交付'))
 }
 function produced(j){let a=s().work49??=Array(22).fill(0);a[j]++}
 function arrival(t,p){
  if(!t||!p)return '';
  let d=Math.max(0,Math.hypot(p.x-t.x,p.y-t.y)-42),v=26+(captain16(t)?.lv||0)*8;
  return d<1?' · 已抵达':' · 约 '+(d/v).toFixed(1)+' 秒抵达'
 }
 function journey(p){
  let d=Math.hypot(p.x-180,p.y-350)+140;
  return para('山门往返约 '+(2*d/(59*6)).toFixed(1)+' 年 · 步行，未计交战')
 }
 function guide(j){
  let w=home40(j),z=j<30?petZone(j):G.zone,b=j<30?petBoss(j):j%10>=7;
  if(w!==plane())return world41(w);
  if(z!==G.zone)return regions(z);
  let m=G.herds.filter(x=>!b||x.type===2).sort((a,b)=>a.rank-b.rank)[0];
  if(!m)return note('当前没有合适的目标，可等刷新或前往秘境');
  let a=Y42.here(w).filter(h=>patrolEligible23(h,w)&&cap11(h)>=m.rank).sort((l,r)=>step11(r)-step11(l)).slice(0,3);
  if(!a.length)return note('没有空闲合阶弟子，未更改编队');
  panel('寻踪 · '+list40[j],card(level11(m.rank)+'期 · '+(m.type===2?'妖王':wild()[m.type])+journey(m)+para(a.map(h=>names(h.i)+' · '+stage(h)).join('　'))+para('确认后替换优先出战小队，原队可在出征页恢复。')+group(btn('前往追踪','Hall49.send('+[j,m.id,...a.map(h=>h.i)]+')',true)+btn('返回','detail40('+j+')'))))
 }
 function send(j,id,...ids){
  let p=G.herds.find(v=>v.id===id);if(!p||home40(j)!==plane()||!ids.length||ids.length>3||new Set(ids).size!==ids.length||ids.some(i=>!G.people[i]||!patrolEligible23(G.people[i],plane())||cap11(G.people[i])<p.rank))return note('目标或队伍发生变化');
  s().previous49=G.focus.map(i=>Y42.ref(G.people[i]));G.focus=ids;G.auto=true;G.mark=p.id;
  let a=s().collection??={seen:{}};if(a.target!==j){a.target=j;a.start=G.year}
  save(true);locate16(p.x,p.y)
 }
 function undo(){let a=s().previous49;if(!a)return;G.focus=a.filter(t=>Y42.get(t.i,t.g)).map(t=>t.i);delete s().previous49;save(true);warRoom()}
 function oath(d,n){
  let a=Y42.stock(0).agreement;if(!a||a.until<G.year||a.d!==d||n<=0)return;
  a.until=G.year-1;record41('盟约',sects14[d]+' 涉及敌对行为，协防约解除');let x=s().cases49??=[];push(x,{d,y:G.year,n},20)
 }
 function payout(f,a){
  let p=stat41(f),n=Math.max(0,p.allied49||0);if(!n)return;
  let total=n+(a.credit49||0),unit=Math.max(1,Math.floor(f.team.reduce((v,i)=>v+hpmax(G.people[i]),0)*.03));
  let g=Math.min(2,Math.floor(total/unit));a.credit49=Math.min(unit-1,total-g*unit);a.value49=(a.value49||0)+n;
  if(g)G.seals40[plane()]+=g;record41('盟约',sects14[a.d]+' 协防减伤 '+n+' · 灵印 +'+g)
 }
 function drop(e,h){let a=s().drops49??=[];push(a,{name:e.name,id:e.id,y:G.year,w:plane(),owner:h?.i!=null?names(h.i):'宗库',team:F.team.map(names).join('、')})}
 function ordinary(){
  return fold42('巡猎法器 · 最近 48 件',(s().drops49||[]).map(v=>{
   let who=G.people.find(h=>h.gear?.some(e=>e?.id===v.id)),at=who?names(who.i):G.bag.some(e=>e.id===v.id)?'宗库':'已移交或分解';
   return para(v.y+' 年 '+planes[v.w]+' · '+escape41(v.name)+' · '+escape41(v.team)+' → '+escape41(v.owner)+' · 现 '+escape41(at))
  }).join('')||para('尚无收获'))
 }
 return {drop,ordinary,purse,audit,rare,finds,recordRoute,support,task,assign,commission,dispatch,duties,heirs,yearly,plan,produced,arrival,journey,guide,send,undo,oath,payout}
})();
// Far zoom uses the same projected positions for drawing and touch selection.
const Watch49=(()=>{
 const active=f=>f.phase==='交战'&&f.mob?.some(m=>m.hp>0);
 function points(){
  let result=[],z=Math.max(zoom,.5),edge=58/z,top=Math.max(357,cam+18/z),bottom=cam+520/z;
  for(let f of G.fronts.filter(active)){
   let m=f.mob.find(v=>v.hp>0),x=f.type===2?m.x:f.cx,y=(f.type===2?m.y:f.cy)-54;
   let a={id:f.id,x:Math.max(left+edge,Math.min(left+360/z-edge,x)),y:Math.min(bottom,Math.max(top,y)),ox:x,oy:y};
   for(let i=0;i<16&&result.some(b=>Math.abs(b.y-a.y)<30/z&&Math.abs(b.x-a.x)<2*edge);i++)
    a.y=Math.max(top,Math.min(bottom,y+(i%2?-1:1)*Math.ceil((i+1)/2)*34/z));
   result.push(a)
  }
  return result
 }
 function tag(f){return points().find(p=>p.id===f.id)}
 function choose(x,y){
  let a=points().filter(p=>Math.abs(p.x-x)<57/zoom&&Math.abs(p.y-y)<17/zoom).sort((p,q)=>Math.hypot(x-p.x,y-p.y)-Math.hypot(x-q.x,y-q.y))[0];
  if(!a)return false;watch(a.id);return true
 }
 function id(h,x,y,a,k){
  if(!h||!h.bio||!pal[h.i]||far42())return;
  let n=mark41(h),p=pal[h.i],r=2.7*k;
  c.save();c.translate(x+(h.dir===1?-7:7)*k,y-26*k);c.rotate((n%4)*P/4);
  box(-r,-r,r*2,r*2,'#19202b');box(-r+.8,-r+.8,2*r-1.6,2*r-1.6,p[1]);
  box(-1,-r+1,2,2*r-2,p[0]);if(n>3)box(-r+1,-1,2*r-2,2,cream);c.restore()
 }
 function move(i,t,cast){
  let h=G.people[i],k=h?school(h):0,at=cast?.786:.458;
  t=fit(t,0,1);
  const wind=[.18,.24,.12,.19,.15,.21,.13,.22][k]??.16;
  let pre=(cast?.32:.15)+wind*.13;
  let e=x=>x*x*(3-2*x);
  if(t<=pre)return -wind*e(t/pre);
  if(t<at)return -wind+(1+wind)*e((t-pre)/(at-pre));
  if(t<at+.04)return 1;
  let p=(t-at-.04)/(1-at-.04);
  return (1-e(p))*(1-.028*(k%4)*sin(p*P*2))
 }
 const timer={frames:[],samples:[],hides:0,debt:0};
 function frame(ms){
  if(!G?.y42?.observe||!Number.isFinite(ms)||ms<=0||ms>1000||document.hidden||paused||modal)return;
  let a=timer.frames;a.push(Math.round(ms));if(a.length<180)return;
  let b=a.slice().sort((x,y)=>x-y);a.length=0;
  Y42.append(timer.samples,{year:G.year,ms:b[90],p95:b[170],fps:Math.round(180000/b.reduce((m,n)=>m+n,0)),teams:G.fronts.filter(active).length,speed:fast},24)
 }
 function clear(){timer.samples=[];timer.frames=[];timer.hides=0}
 function resume(){timer.frames=[];if(document.hidden&&G?.y42?.observe)timer.hides++}
 function view(){
  let q=G.y42||{},rows=q.touches||[],goal=['结契','合击','战败'];
  return card('<b>本机体验检查</b>'+para('记录仅在本机。开启后，每 180 帧采样一次。最近 24 组仅保留至关闭游戏，不记录身份或输入内容。')+
   group(btn(q.observe?'停止记录':'开启记录','toggle42(11)',!!q.observe)+btn('新手自测','Watch49.self()'))+
   para(goal.map(i=>i+(rows.some(v=>v.text===i)?' ✓':' 未观察到')).join('　'))+
   para('本次切后台 '+timer.hides+' 次')+timer.samples.map(t=>para(t.year+' 年 · '+t.teams+' 队 · '+t.speed+' 倍速 · '+t.fps+' FPS · 中位 '+t.ms+' ms · P95 '+t.p95+' ms')).join(''))
 }
 function self(){
  panel('新手自测 · 自愿、仅本机',card(para('尝试独立完成首次结契，在出征里找出哪一次协战产生了效果，再根据战报调整队伍。')+
   group(btn('去万灵榜','menu40()')+btn('查看战报','replay41()'))+
   ['找到契约入口','看出灵宠的作用','知道为什么战败','调整出战队伍'].map((v,i)=>'<p>'+v+'</p>'+group(['顺利','找了很久','没找到'].map((n,j)=>btn(n,'Watch49.respond('+i+','+j+')',G.y42?.survey49?.[i]===j)).join(''))).join('')+
   para('选项只供本机复盘，可在试玩记录页清除。')+btn('返回记录','observation42()')))
 }
 function respond(i,j){if(![0,1,2,3].includes(i)||![0,1,2].includes(j))return;(Y42.state().survey49??={})[i]=j;save(true);self()}
 function safe(){
  if(typeof window==='undefined'||!window.visualViewport)return;
  let v=window.visualViewport;document.documentElement?.style?.setProperty?.('--visible49',Math.max(160,v.height)+'px')
 }
 return {frame,clear,resume,view,respond,self,safe,tag,choose,move,id,points}
})();
document.addEventListener('visibilitychange',Watch49.resume);
if(typeof window!=='undefined'){window.visualViewport?.addEventListener?.('resize',Watch49.safe);Watch49.safe()}



const saveKeys14=[key,'yun_seek18','yun_peak17','yun_feud16','yun_contend15','yun_scroll14','yun_script13','yun_fate12','yun_heir11','yun_hills10','yun_chronicles9','yun_lives8','yun_sky7','yungen_crafts_6','yungen_empires_5','yungen_legends_4','yungen_ascend_3'];
function parseSave14(raw){try{
 let v=JSON.parse(raw);if(v&&Array.isArray(v.people)){
 if(v.people.length===6&&v.novices==null)v.novices=[];
 v.bag??=[];v.pets??={};
 // A v40 save could keep the former owner's index after death. Repair the isolated parsed data only.
 if(v.ready40)for(let p of [...Object.values(v.pets),...Object.values(v.insects40||{})]){
  if(p&&Number.isInteger(p.owner17)&&v.people[p.owner17]?.fallen)p.owner17=-1
 }
 for(let h of v.people){if(!h||typeof h!=='object')continue;h.path??=[];h.timer??=.2;h.anim??=0;h.delay??=0;h.dir??=0;h.mode??='闲逛';}
 }return v
 }catch{return null}}
// Check live battle data before rendering the first frame or rotating backups.
function validFront37(f,v){
 return !!f&&Array.isArray(f.team)&&new Set(f.team).size===f.team.length&&
  f.team.every(i=>Number.isInteger(i)&&v.people[i])&&Array.isArray(f.mob)&&
  f.mob.every(m=>m&&Number.isFinite(m.hp)&&Number.isFinite(m.max)&&m.max>0&&(!m.bolt||f.team.includes(m.bolt.id)));
}
function validSave14(v){
 return !!v&&typeof v==='object'&&Array.isArray(v.people)&&v.people.length>=6&&v.people.every((h,i)=>h&&typeof h==='object'&&h.i===i&&Number.isFinite(h.lv)&&Number.isFinite(h.hp)&&Number.isFinite(h.xp))&&Array.isArray(v.novices)&&Array.isArray(v.towns)&&v.towns.length>0&&v.towns.every(t=>t&&Array.isArray(t.lots))&&Array.isArray(v.bag)&&v.pets&&valid41(v)&&valid42(v)&&validChronicle45(v)&&Number.isFinite(v.cash)&&v.cash>=0&&Number.isFinite(v.time)&&v.time>=0&&(!v.fronts||Array.isArray(v.fronts)&&v.fronts.length>0&&v.fronts.every(f=>validFront37(f,v)))
}
function initializeLoaded14(){
 if(!G.fronts)upgrade();initialize();populate();migrateSky();awakenWorld();startStory();initRoam();syncTown();migrate13();F=G.fronts[0];syncHeroes();syncTown();init14();reconcileMates14();restorePatrol23();for(let h of G.people){if(h.pillJob22&&(!Number.isInteger(h.pillJob22.j)||h.pillJob22.j<0||h.pillJob22.j>=pills.length||!Number.isFinite(h.pillJob22.end))){delete h.pillJob22;if(h.mode==='炼丹备药')h.mode='闲逛'}if(h.pillJob22&&!h.fallen&&!h.rolling&&!injured(h)&&h.line==null){h.mode='炼丹备药';h.path=[];h.timer=Math.max(.05,h.pillJob22.end-G.time);G.queue=G.queue.filter(i=>i!==h.i)}}
 initOnboarding45();chronicleEnsure45();initAscentNotice46();if(noticeGame47!==G)initNotices47(false);
}
function readSave14(k){try{return localStorage.getItem(k)}catch{return null}}
function loadSave14(){
 saveBaseline14=readSave14(key);
 const base=[faces,pal,roles,moves,skillDesc].map(a=>a.slice(0,6));
 const restoreBase=()=>{[faces,pal,roles,moves,skillDesc].forEach((a,i)=>a.splice(0,a.length,...base[i]));focusId=0;F=null;particles=[]};
 for(const k of [key,key+'_backup1',key+'_backup2',...(slot41?[]:saveKeys14.slice(1))]){
  let raw=readSave14(k),v=parseSave14(raw);if(!validSave14(v))continue;
  try{restoreBase();G=v;initializeLoaded14();return k}catch{G=null;restoreBase()}
 }
 // 最早的六弟子格式由既有迁移逻辑扩容。
 try{G=null;if(!slot41)migrateOld();if(G&&validSave14(G)){initializeLoaded14();return 'yungen_realms_2'}}catch{G=null}
 G=null;restoreBase();fresh();initializeLoaded14();if(slot41===2)G.eggs40=3;return null
}
function saveManager14(){
 let raw=readSave14(key+'_backup1'),second=readSave14(key+'_backup2'),archive=readSave14(key+'_rejected');
 panel('存档管理',group(btn('另开山门 · '+slotNames41[slot41],'seasonsMenu41()'))+card('<b>'+(saveConflict14?'另一标签已更新 · 本页停止保存':saveWarn14?'保存失败 · 请立即导出':saveLast14?'最近保存 '+new Date(saveLast14).toLocaleTimeString():'本地存档')+'</b>'+para('存档随浏览器保存，不跨设备同步。导出可备份到手机文件。导入或恢复需再次确认。')+group(btn('立即保存','manualSave()')+btn('导出本页','exportSave14()',true)+btn('导入存档','importSaveMenu14()')))+card('<b>恢复备份</b>'+para('保留最近两份历史快照，不合并资源和弟子。')+group((validSave14(parseSave14(raw))?btn('上一份备份','restoreBackup14(1)'):'')+(validSave14(parseSave14(second))?btn('更早备份','restoreBackup14(2)'):'')+(archive?btn('下载损坏原档','exportSave14(true)'):'')))+group(btn('回到宗门','closePanel()')))
}
function exportSave14(bad=false){
 let raw=bad?readSave14(key+'_rejected'):JSON.stringify(G);if(!raw)return note('没有可导出的存档');
 try{let a=document.createElement('a'),url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.href=url;a.download=bad?'云根村-原始存档.json':'云根村-存档-'+G.year+'年.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch{note('此浏览器无法下载，可切换到系统浏览器')}
}
let pendingImport14=null;
function importSaveMenu14(){pendingImport14=null;panel('导入存档',card('选择本游戏导出的 JSON 存档，或粘贴原始存档文本。<input id="saveFile14" type="file" accept=".json,application/json" onchange="readImportFile14(this)"><textarea id="saveText14" rows="5" placeholder="粘贴原始存档 JSON"></textarea>')+group(btn('检查存档','previewImport14()',true)+btn('取消','saveManager14()')))}
async function readImportFile14(input){let f=input.files?.[0];if(!f)return;if(f.size>20000000)return note('存档超过20MB');try{$('saveText14').value=await f.text()}catch{note('无法读取此文件')}}
function previewImport14(raw=$('saveText14')?.value){pendingImport14=null;let v=parseSave14(raw);if(!validSave14(v))return note('存档校验未通过，检查灵印、星级、契主与战斗数据。当前进度未变');pendingImport14=raw;panel('确认替换存档',card(para('导入后将替换当前宗门，不会合并资源。')+para('年份 '+(Number(v.year)||0)+' · 在世弟子 '+v.people.filter(h=>!h.fallen).length+' · 灵石 '+v.cash))+group(btn('确认替换并重新加载','confirmImport14()',true)+btn('取消','saveManager14()')))}
function restoreBackup14(n){previewImport14(readSave14(key+'_backup'+n))}
function confirmImport14(){
 let raw=pendingImport14;pendingImport14=null;if(!validSave14(parseSave14(raw)))return;
 if(checkSaveConflict14())return note('请重新加载最新存档后再导入');
 try{backupSave14(readSave14(key),true);localStorage.setItem(key,raw);try{localStorage.setItem(key+'_importAt',String(Date.now()))}catch{}saveBaseline14=raw;saveBoot14=true;location.reload()}catch{note('导入写入失败，当前进度仍在本页')}
}
const loadedKey14=loadSave14();
// Keep the pre-import snapshot in the first slot during initialization and immediate autosaves.
if(loadedKey14===key){let at=Number(readSave14(key+'_importAt'));if(at>0&&at<=Date.now()&&Date.now()-at<60000)backupLast14=at}
if(saveBaseline14&&loadedKey14!==key){skipRecoveryBackup14=true;try{localStorage.setItem(key+'_rejected',saveBaseline14)}catch{}}
if(G.renderQuality44==null){G.renderQuality44='high';G.lowPower22=false;}else G.lowPower22=G.renderQuality44==='smooth';saveBoot14=false;flushSave14();document.body.classList.toggle('lowPower22',!!G.lowPower22);home();restoreRift17();if(!spar15)restoreRiftBattle14();
if(loadedKey14&&loadedKey14!==key)note('已从历史存档恢复；可在村志→存档管理查看备份');
if(!loadedKey14&&readSave14(key+'_rejected'))note('原存档异常，已保留原始文件；可在存档管理恢复');
document.documentElement?.style?.setProperty?.('--portraits42','url("'+heroes40.src+'")');css42();setInterval(save,4000);addEventListener('pagehide',()=>save(true));addEventListener('visibilitychange',()=>{if(document.hidden)save(true)});addEventListener('storage',e=>{if(e.key===key)checkSaveConflict14()});requestAnimationFrame(loop)

;(() => {
  "use strict";
  const el = (id) => document.getElementById(id), set = (id, val) => {
    const n = el(id);
    if (n.textContent !== String(val)) n.textContent = val;
  }, html = (id, val) => {
    const n = el(id);
    if (n._jade !== val) {
      n.innerHTML = val;
      n._jade = val;
    }
  }, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), U = Math.PI * 2, len = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), esc = (x) => escape41(String(x)), cleanInt = (x, cap) => Number.isSafeInteger(x) ? clamp(x, 0, cap) : 0, deep = () => {
    var _a, _b;
    return !!(G.lowPower22 || ((_a = G.y42) == null ? void 0 : _a.p0) || ((_b = G.y42) == null ? void 0 : _b.p1) || matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, gold = "#ffdb8c", jade = "#83ffe1", red = "#ff8865", white = "#fff8d5";
  const strokes = {
    blade: "M4 20l4-4m-3-3 6 6m-4-4L17 4l4-1-1 4L9 17M3 19l2 2",
    brace: "M12 2 4 5v6q1 7 8 11 7-4 8-11V5zM12 7l-3 5 3 4 3-4z",
    rush: "M2 7h8M1 12h6M3 17h5m3-13 9 8-9 8 3-8z",
    gate: "M2 10Q10 10 12 3q2 7 10 7l-4 3H6zM7 13v7m10-7v7m-7-4h4v4M4 21h16",
    tool: "M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6m5-2h6m-3-3v6",
    flower: "M12 19C3 19 2 13 2 10q9 0 10 9 1-9 10-9 0 9-10 9zM8 11q0-4 4-8 4 4 4 8M7 21h10",
    group: "M11 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M3 21a8 8 0 0 1 16 0m-2-17q6 4 1 7m0 3q4 2 4 6",
    log: "M6 4v17h14V4zM4 5h3M4 10h3M4 15h3m4-6h5m-5 4h4",
    box: "M3 8l9-5 9 5-9 5zM3 8v9l9 5 9-5V8m-9 5v9",
    tune: "M4 6h8m5 0h3M4 12h2m5 0h9M4 18h7m6 0h3M12 4h5v4h-5zM6 10h5v4H6zM11 16h6v4h-6z",
    star: "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z",
    thunder: "M14 2 4 14h7l-1 8 10-13h-7z",
    globe: "M12 2 22 12 12 22 2 12zM8 12l4-4 4 4-4 4z",
    eye: "M2 12q10-15 20 0-10 15-20 0zM12 9a3 3 0 1 0 .01 6A3 3 0 0 0 12 9",
    pause: "M7 4h3v16H7zM14 4h3v16h-3z",
    back: "M18 12H4l7-7M4 12l7 7"
  };
  const icon = (k) => '<svg aria-hidden="true" class="ico52" viewBox="0 0 24 24"><path d="' + (strokes[k] || strokes.star) + '"></path></svg>';
  const bosses = [
    ["鹿鸣渡", "赤角踏浪", "蹄印落下前走出红圈。金环合拢时格挡，能震退鹿王。", ["mark", "rush", "mark", "cross"], "溪边的水忽然倒流。第一道封印，藏在鹿角之间。"],
    ["落日窟", "焚天火雨", "龙息扫过时留在两侧，流火会追着你的脚步落下。", ["rush", "rain", "fan", "rush"], "岩壁上，师祖只刻了一个字。避。"],
    ["白露关", "冰河裂隙", "霜线交错成十字，斜着走。冰轮的缺口随风挪动。", ["cross", "ring", "fan", "rain"], "三峰的最后一缕春风，被困在了麟角里。"],
    ["狐灯夜", "九尾迷阵", "数道狐火封路，贴近灯阵的空隙，再向外突围。", ["fan", "trap", "rush", "bloom"], "夜色里有九条路，只有月亮没有倒影。"],
    ["悬水渊", "蚀月潮汐", "交替收放的潮汐会截断退路。闪身可穿过弹幕。", ["ring", "wave", "bloom", "mark"], "水底沉着上百柄旧剑。有一柄随你的呼吸颤动。"],
    ["碧鳞滩", "万鳞回旋", "连续的螺旋弹间有空档。别在同一处停太久。", ["spiral", "trap", "rain", "fan"], "一尾碧鳞拜过山门，飞上了九霄。"],
    ["云顶台", "麒麟镇岳", "封山阵只留一条生路。看清地面空隙再出手。", ["wall", "ring", "cross", "wave"], "守山的神兽问，这座山上，你最想护住谁？"],
    ["昼烬峰", "金乌巡天", "交叠的日轮会形成火墙。格挡后借无敌穿过。", ["rain", "bloom", "spiral", "wall"], "八日同升。草木尽枯，唯有一朵花还在等雨。"],
    ["天门隘", "混沌龙息", "龙息连续变向，横向闪身后留一次格挡。", ["rush", "wall", "spiral", "cross"], "天门将开。最后一条锁链，系在云根之下。"],
    ["无尽天", "裂穹吞霞", "裂穹会叠加先前的阵势，留好剑意打断最密的攻击。", ["trap", "spiral", "wall", "rain", "ring", "bloom"], "千年后的山门从云里浮起。最后那一剑，斩向自己的影子。"]
  ];
  const arts = [
    ["惊鸿", "每五剑追击两道剑气", "blade", "#a1fbeb"],
    ["不动", "伤害减免 22%，格挡反击更强", "brace", "#ffce83"],
    ["落星", "每第四击威力翻倍，剑意充能更快", "star", "#abcfff"],
    ["流火", "攻击附加一层灼烧，最多五层", "thunder", "#ffaf83"],
    ["奇门", "完美格挡窗口延长，闪身冷却更短", "globe", "#d9c5ff"],
    ["双生", "灵兽额外协攻，剑意充满时连续追击", "group", "#efc7ff"],
    ["青莲", "每五剑恢复 4% 气血，治疗增强", "flower", "#8ff1af"],
    ["铸锋", "每隔三剑蓄力，下一剑附带重击", "rush", "#efc991"]
  ];
  const boons = [
    ["斩风", "飞剑间隔缩短 12%", "blade", 0],
    ["千锋", "每四剑追加一次追击", "rush", 0],
    ["碎星", "反击和绝技伤害提高 28%", "thunder", 0],
    ["返春", "每拾取一枚灵光回复 5% 气血", "flower", 1],
    ["金钟", "开战获得一次免伤护盾", "brace", 1],
    ["凝露", "每次完美格挡回复 9% 气血", "star", 1],
    ["归海", "开局多 20 剑意，获取量提高 12%", "globe", 2],
    ["照影", "闪身穿行，留下两把追踪飞剑", "rush", 2],
    ["同心", "契灵额外追击，缩短协攻间隔", "group", 2]
  ];
  const colors = ["#ffcb8e", "#96e7ae", "#8bddea"], schools = ["剑", "生", "灵"], rarity = ["剑鸣 · 每六剑掀起剑潮", "长生 · 濒危时回春一次", "灵渊 · 绝技后剑意保留 35"];
  const face = (h) => {
    var _a;
    return h.i < 6 ? h.i : 6 + ((_a = h.model) != null ? _a : h.i) % 12;
  };
  const avatar52 = (h) => '<span class="por52" style="background-position:' + face(h) % 6 * 20 + "% " + Math.floor(face(h) / 6) * 100 / 23 + '%"></span>';
  const starText = (n) => "★".repeat(n) + "☆".repeat(3 - n);
  const posKing = (i) => i % 5 * 25 + "% " + Math.floor(i / 5) * 100 / 29 + "%", kingIcon = (i) => '<span class="beast52" style="background-position:' + posKing(i) + '"></span>';
  const button = (text, fn, cls = "") => '<button class="' + cls + '" onclick="' + fn + '">' + text + "</button>";
  const heading = (t) => '<div class="hd52">' + t + "</div>";
  const badge = (i) => ["壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖", "拾"][i];
  const actorClass = (h) => clamp(school(h) || 0, 0, 7), stageTitle = (n) => n >= 10 ? "天劫 " + (n - 9) + " 重" : "第" + badge(n) + "帖";
  let live = null, dirty = true, tickAt = -100, shown = null, rendered = null, lastUI = -1, lastPaint = 0;
  const cache = /* @__PURE__ */ new WeakMap();
  function progress() {
    let m = cache.get(G);
    if (m && G.jade52 === m) return m;
    const v = G.jade52 || {};
    const a = Array.from({ length: 10 }, (_, i) => {
      var _a;
      return cleanInt((_a = v.stars) == null ? void 0 : _a[i], 3);
    });
    let n = a.indexOf(0);
    if (n < 0) n = 10;
    for (let j = n; j < 10; j++) a[j] = 0;
    const earned = Array.from({ length: 9 }, (_, i) => {
      var _a;
      return cleanInt((_a = v.cards) == null ? void 0 : _a[i], 3);
    });
    let remain = n;
    for (let j = 0; j < 9; j++) {
      earned[j] = Math.min(remain, earned[j]);
      remain -= earned[j];
    }
    let d = v.draft;
    if (!d || !Number.isInteger(d.n) || d.n !== n - 1 || !Array.isArray(d.picks) || d.picks.length !== 3 || new Set(d.picks).size !== 3 || !d.picks.every((i) => Number.isInteger(i) && i >= 0 && i < 9 && earned[i] < 3) || remain < 1) d = null;
    else d = { n: d.n, picks: d.picks.slice(), first: !!d.first };
    const cleared = n === 10 ? cleanInt(v.hard, 999) : 0;
    m = {
      stars: a,
      next: n,
      hard: cleared,
      selected: clamp(Number.isInteger(v.selected) ? v.selected : n + cleared, 0, n + cleared),
      lead: cleanInt(v.lead, G.people.length - 1),
      gen: cleanInt(v.gen, 999999),
      cards: earned,
      draft: d,
      best: a.map((_, i) => {
        var _a;
        return Math.min(999, Math.max(0, Number((_a = v.best) == null ? void 0 : _a[i]) || 0));
      }),
      runs: cleanInt(v.runs, 1e7),
      sfx: v.sfx !== false,
      focus: cleanInt(v.focus, 2),
      guide: !!v.guide,
      lastYear: cleanInt(v.lastYear, G.year),
      nextThunder: clamp(+v.nextThunder || 0, 0, G.time + 26),
      winnings: cleanInt(v.winnings, 1e8)
    };
    G.jade52 = m;
    cache.set(G, m);
    return m;
  }
  function lead() {
    let p = progress(), h = G.people[p.lead];
    if (!h || h.fallen || lifeGen14(h) !== p.gen) {
      h = G.people.find((v) => !v.fallen && (v.world || 0) === plane()) || G.people.find((v) => !v.fallen);
      if (h) {
        p.lead = h.i;
        p.gen = lifeGen14(h);
      }
    }
    return h;
  }
  const total = () => progress().stars.reduce((v, k) => v + k, 0), leadStars = (h) => h.jadeGen52 === lifeGen14(h) ? Math.min(5, cleanInt(h == null ? void 0 : h.jadeWins52, 500)) : 0;
  function save52() {
    dirty = true;
    save(true);
  }
  function powerCounts(p = progress()) {
    return [0, 1, 2].map((k) => p.cards.slice(k * 3, k * 3 + 3).reduce((n, a) => n + a, 0));
  }
  function book() {
    let p = progress(), i = p.selected % 10, m = bosses[i], l = lead(), stars = total();
    const rows = bosses.map((x, j) => {
      let gate = j > p.next;
      return '<button class="path52 ' + (j === p.selected ? "on52" : "") + '" ' + (gate ? "disabled" : 'onclick="Jade52.pick(' + j + ')"') + ">" + kingIcon(j) + "<span>" + badge(j) + "　" + esc(names39[j]) + "<small>" + (gate ? "先击破" + names39[j - 1] : x[0] + (p.best[j] ? " · 最快 " + p.best[j].toFixed(1) + " 秒" : " · " + x[1])) + '</small></span><span class="sig52">' + (gate ? "未解锁" : p.stars[j] ? starText(p.stars[j]) : "可挑战") + "</span></button>";
    }).join("");
    const levels = powerCounts(), next = p.next + p.hard;
    panel("山河问剑", '<div class="folio52"><div class="theatre52">' + kingIcon(i) + "<div><small>" + stageTitle(p.selected) + " · " + m[0] + "　" + stars + " / 30 星</small><h3>" + names39[i] + "</h3>" + m[4] + '</div></div><span class="blurb52">' + m[2] + '</span><div class="flex52">' + button(l ? esc(names(l.i)) + " · 换人" : "弟子名册", "heart52()") + button(p.draft ? "选取传承" : p.selected < next ? "再战" : "迎战", "Jade52.go()", "sun52") + '</div><div class="blurb52">拖动走位，飞剑自动追敌。红圈命中前拍下「格挡」，剑意满后施放「万剑」。首胜、无伤、速胜各一星，取单场最佳。打过第三帖可免费调换心法。阵中对手是同境投影，胜负不伤本体，山外时光暂歇。</div>' + heading("剑谱传承　" + p.cards.reduce((n, k) => n + k, 0) + " / 10") + '<div class="build52">' + levels.map((v, j) => '<span style="color:' + colors[j] + '">' + schools[j] + "道 " + v + "/3　" + (v >= 3 ? "已悟 " : "") + rarity[j] + "</span>").join("") + "</div>" + (p.cards.some(Boolean) ? '<details class="fold41"><summary>已修心法 · 查看效果</summary>' + p.cards.map((v, k) => v ? "<p><b>" + boons[k][0] + " ×" + v + "</b>　" + boons[k][1] + "</p>" : "").join("") + "</details>" : "") + (p.next >= 3 && !p.draft ? '<div class="flex52">' + button("重演剑谱 · 免费换心法", "swap52()") + "</div>" : "") + blessing() + heading("十王图录　" + p.next + " / 10") + (p.next === 10 ? '<div class="flex52">' + button("挑战天劫 " + (p.hard + 1) + " 重", "Jade52.pick(" + next + ")", "sun52") + "</div>" : "") + rows + '<div class="blurb52">十王首通可选心法，单项最多三层。同道集齐三层可悟道。首通或刷新星级可获得宗门物资，重复挑战可刷新用时。天劫在第十帖后开启。</div></div>');
  }
  function pick(n) {
    const p = progress();
    if (p.draft) return go();
    if (!Number.isInteger(n) || n < 0 || n > p.next + p.hard || live) return;
    p.selected = n;
    dirty = true;
    save();
    book52();
    document.querySelector("#cover section").scrollTop = 0;
  }
  function heart() {
    const l = lead(), p = progress();
    if (!l) return peopleMenu();
    const k = actorClass(l), ability = arts[k], j = partner40(l), max = limit(l);
    const rows = G.people.filter((h) => !h.fallen).sort((a, b) => Number(b === l) - Number(a === l) || step11(b) - step11(a)).map((h) => {
      const n = actorClass(h);
      return '<button class="path52 ' + (h === l ? "on52" : "") + '" onclick="Jade52.select(' + h.i + ')">' + avatar52(h) + "<span><b>" + esc(names(h.i)) + "</b>　" + esc(schoolName[n]) + "<small>" + stage(h) + " · " + arts[n][0] + "　" + esc(dutyLabel22(h)) + '</small></span><span class="sig52">' + (h === l ? "执剑中" : "选用") + "</span></button>";
    }).join("");
    panel("执剑弟子", '<div class="folio52"><div class="theatre52">' + avatar52(l) + "<div><small>" + esc(schoolName[k]) + " · " + esc(stage(l)) + " · " + (["", "天骄", "极品天骄"][geniusTier14(l.bio)] || gradesR[l.bio.grade]) + "</small><h3>" + esc(names(l.i)) + '</h3><b style="color:' + ability[3] + '">' + ability[0] + "</b> · " + ability[1] + '</div></div><div class="flex52">' + button("人物详情", "profile(" + l.i + ")") + button("地图跟随", "trackHero42(" + l.i + ")") + button("出战", "Jade52.go()", "sun52") + "</div>" + heading("本世修行") + "修为　" + pretty13(l.xp) + " / " + pretty13(max) + "　" + Math.floor(100 * clamp(l.xp / max, 0, 1)) + "%" + track(l.xp, max) + '<div class="blurb52">' + (j >= 0 ? "契灵 " + esc(list40[j]) + " · 随行协攻" : "无契灵 · 以剑灵随行") + "　问剑 " + (l.jadeGen52 === lifeGen14(l) ? cleanInt(l.jadeWins52, 500) : 0) + " 胜<br>问剑每胜一次，执剑弟子在阵中伤害提升 2%，最多 10%。弟子本体继续按原有安排修行。</div>" + heading("点选弟子改变战法") + rows + "</div>");
  }
  function select(n) {
    let h = G.people[n];
    if (live || !h || h.fallen) return;
    let p = progress();
    p.lead = n;
    p.gen = lifeGen14(h);
    save52();
    heart52();
    document.querySelector("#cover section").scrollTop = 0;
  }
  const tier52 = () => Math.min(6, 1 + Math.floor(total() / 6));
  const peaks52 = ["丹峰 · 丰收", "剑峰 · 护阵", "栖灵峰 · 著书"];
  function peaktxt() {
    const p = progress(), k = tier52();
    return ["每年多收 " + k + " 株灵草", "本界遇妖王蓄力时，队伍蓄雷已满且境界足够，自动引雷破招。全宗共用 " + (26 - 2 * k) + " 秒冷却。", "每逢五年多得 " + k + " 卷典籍"][p.focus];
  }
  function blessing() {
    let p = progress(), stars = total();
    if (!p.next) return '<div class="blurb52">首胜解锁三峰传道，可选丰收、护阵或著书。</div>';
    return '<div class="peak52">' + heading("三峰传道　" + tier52() + " 阶　·　" + stars + " 星") + '<div class="flex52">' + peaks52.map((s, j) => button(s, "Jade52.peak(" + j + ")", j === p.focus ? "on52" : "")).join("") + "<div><b>" + peaktxt() + "</b><br><small>同时启用一峰，可随时改选。" + (stars < 30 ? "再得 " + (6 - stars % 6) + " 星可升阶。" : "已满阶。") + "</small></div></div>";
  }
  function peak(j) {
    const p = progress();
    if (!p.next || live || !Number.isInteger(j) || !peaks52[j] || checkSaveConflict14()) return;
    p.focus = j;
    save52();
    let dom = document.querySelector("#content .peak52");
    if (dom) dom.outerHTML = blessing();
  }
  function year() {
    if (!G.jade52 || live || patrolContext23 !== null) return;
    const p = progress();
    if (!p.next || p.lastYear >= G.year) return;
    p.lastYear = G.year;
    if (p.focus === 0) G.herb += tier52();
    if (p.focus === 2 && G.year % 5 === 0) G.scroll += tier52();
  }
  function guard(f) {
    var _a;
    if (f !== F || !G.jade52 || G.jade52.focus !== 1 || live || patrolContext23 !== null || f.phase !== "交战" || !((_a = f.mob[0]) == null ? void 0 : _a.hp) || f.mob[0].type !== 2 || f.warn <= 0 || f.warn > 1 || f.charge < 100) return;
    const p = progress();
    if (!p.next || G.time < p.nextThunder || !groupOK(f)) return;
    p.nextThunder = G.time + 26 - 2 * tier52();
    thunder();
  }
  function purse() {
    var _a;
    const fmt = (n) => n >= 1e8 ? (n / 1e8).toFixed(1) + "亿" : n >= 1e4 ? (n / 1e4).toFixed(1) + "万" : Math.floor(n);
    return '<b title="初品灵石">' + icon("globe") + fmt(((_a = G.stoneWallet14) == null ? void 0 : _a[0]) || 0) + '</b><span title="灵草">' + icon("flower") + fmt(G.herb) + "</span>";
  }
  function seek() {
    var _a, _b;
    const bal = ((_a = G.stoneWallet14) == null ? void 0 : _a[0]) || 0, slots = limitPeople() - occupiedNovices14();
    if (slots <= 0) return panel("山门寻访", '<div class="folio52">' + heading("山门名额已满") + '可轮回的弟子也会占用名额。提升宗门等级可再招新。<div class="flex52">' + button("弟子名册", "roster()") + button("宗门", "sect(0)", "sun52") + "</div></div>");
    if (!((_b = G.batch) == null ? void 0 : _b.length)) {
      G.batch = [birth(), birth(), birth()];
      save52();
    }
    const rows = G.batch.map(({ id, bio: b }, j) => {
      let k = actorClass({ i: 6, model: id }), a = arts[k];
      return '<div class="invite52"><div>' + avatar({ id, hue: b.color }, "mini") + "<span>" + badge11(b) + "<b>" + esc(b.name) + "</b>　" + schoolName[k] + "<br>" + esc(rootLine(b)) + "</span>" + button(bal >= 45 ? "纳徒 45" : "缺 " + (45 - bal), bal >= 45 ? "Jade52.hire(" + j + ")" : "veinMenu14()", bal >= 45 ? "sun52" : "") + "</div><div>潜力 " + (b.bone + b.mind) + "　根骨 " + b.bone + "　悟性 " + b.mind + "　" + esc(trades[b.trade]) + '</div><small style="color:' + a[3] + '">' + a[0] + " · " + a[1] + "</small><details><summary>天命与身世</summary>" + esc(b.age + " 岁 · " + b.origin + " · " + ways[b.type]) + chips(b) + "<p>" + b.luck.map((v) => esc(benefits[v])).join(" · ") + "</p></details></div>";
    }).join("");
    panel("山门寻访", '<div class="folio52"><div class="hd52">初品灵石 ' + bal + "　·　余 " + slots + " 席</div>" + (bal < 45 ? '<div class="blurb52">' + (!progress().next ? "首胜鹿王可得 45 初品灵石。" : "可从灵脉获取初品灵石。") + "</div>" : "") + rows + '<div class="flex52">' + button("换一批 · 10 灵石", "Jade52.refresh()") + button("天骄寻访与自动纳徒", "recruit()") + "</div><small>每次选一人入门，其他两位将离开。新弟子从人界起步，可立即执剑。</small></div>");
  }
  function invite(j) {
    var _a;
    if (live || !((_a = G.batch) == null ? void 0 : _a[j]) || occupiedNovices14() >= limitPeople() || saveConflict14 || checkSaveConflict14()) return;
    const count = G.people.length;
    hire(j);
    if (count !== G.people.length) save52();
  }
  function refresh() {
    if (live || checkSaveConflict14() || !pay(10, 0)) return;
    G.batch = null;
    seek52();
  }
  function exchange(from = -1) {
    const p = progress();
    if (live || p.next < 3 || p.draft) return;
    if (!Number.isInteger(from) || !p.cards[from]) from = -1;
    const counts = powerCounts(), first = from === -1;
    let grid = boons.map(([name, desc, iconName, path], j) => {
      if (first && !p.cards[j] || !first && (from === j || p.cards[j] === 3)) return "";
      const before = counts[path], after = before + 1 - Number(!first && path === boons[from][3]);
      const tip = first ? "已修 " + p.cards[j] + " 层" : p.cards[j] + " → " + (p.cards[j] + 1) + " 层" + (after === 3 && before < 3 ? " · 悟道" : "");
      return button(icon(iconName) + '<span><b style="color:' + colors[path] + '">' + name + "　" + tip + "</b><small>" + desc + "</small></span>", first ? "swap52(" + j + ")" : "Jade52.swap(" + from + "," + j + ")", "path52");
    }).join("");
    let lose = !first && counts[boons[from][3]] === 3;
    panel("重演剑谱", '<div class="folio52">' + heading(first ? "挑一式，移出一层" : "移出「" + boons[from][0] + "」一层") + '<div class="blurb52">' + (first ? "一层换一层，随时免费换回。每条道至少三层才能保留悟道效果。" : "点选下方心法即刻换入，最多三层。" + (lose ? "若换入其他道，将失去「" + rarity[boons[from][3]].split(" · ")[0] + "」。" : "")) + '</div><div class="flex52">' + button("回到剑谱", "book52()") + (first ? "" : button("换一式移出", "swap52()")) + "</div>" + grid + "</div>");
  }
  function swap(i, j) {
    const p = progress();
    if (live || p.next < 3 || p.draft || i === j || ![i, j].every((k) => Number.isInteger(k) && k >= 0 && k < 9) || !(p.cards[i] > 0 && p.cards[j] < 3) || checkSaveConflict14()) return;
    p.cards[i]--;
    p.cards[j]++;
    save52();
    book52();
    note(boons[i][0] + " → " + boons[j][0] + " · " + p.cards[j] + " 层");
  }
  function pending() {
    return tasks().map(([title, done], id) => ({ title, done: !!done, id })).filter((x) => !G.claims.includes(x.id));
  }
  function collect() {
    if (live || checkSaveConflict14()) return;
    const rewards = { fame: 0, scroll: 0, insight: 0, herb: 0 };
    let count = 0;
    for (const x of pending().filter((x2) => x2.done)) {
      const r = questReward27(x.id);
      G.claims.push(x.id);
      chronicleQuest45(x.id);
      for (const k of Object.keys(rewards)) {
        rewards[k] += r[k];
        G[k] += r[k];
      }
      count++;
    }
    if (!count) return;
    const msg = count + " 道宗门令 · 声望 +" + rewards.fame + "　典籍 +" + rewards.scroll + "　参悟 +" + rewards.insight + "　灵草 +" + rewards.herb;
    record41("宗门令", msg);
    save52();
    court52();
    const n = el("report52");
    if (n) {
      n.innerHTML = '<div class="receipt52" role="status">' + icon("star") + "<span>已入库　" + msg + "</span></div>" + n.innerHTML;
    }
  }
  function agenda() {
    const todo = pending(), ready2 = todo.filter((x) => x.done);
    const step2 = [2, 4, 0, 1, 3, 5, 12, 6, 7, 13, 14, 15, 16, 8, 9, 10, 17, 18, 19, 20, 11].map((id) => todo.find((q) => !q.done && q.id === id)).find(Boolean);
    let next = step2 ? ["summits17()", "summits17()", "seek52()", "store42(2)", "warRoom()", "manual(0)", "sect(0)", "warRoom()", "warRoom()", "warRoom()", "roster()", "sect(0)", "warRoom()", "menu40()", "peopleMenu()", "warRoom()", "ruinMenu()", "siegeMenu()", "tourney()", "manual(0)", "peopleMenu()"][step2.id] : "sect(3)";
    const urgent = urgent42().filter((x) => x.priority >= 80).length;
    let label = ready2.length ? "领取 " + ready2.length + " 项" : G.choice.length ? "选镇宗秘宝" : step2 ? "去完成" : "查看";
    let hint = ready2.length ? ready2[0].title + (ready2.length > 1 ? " 等" : "") : G.choice.length ? "待选秘宝 " + G.choice.length + " 件" : (step2 == null ? void 0 : step2.title) || "宗门令已全部完成";
    return '<div id="report52"><div class="receipt52"><span><small>宗门令 · ' + G.claims.length + " / " + tasks().length + "</small><br>" + esc(hint) + "</span>" + button(label, ready2.length ? "Jade52.collect()" : G.choice.length ? "sect(3)" : next, "sun52") + '</div></div><div class="flex52">' + button("掌门决策" + (urgent ? " " + urgent : ""), "inbox42()") + button("执剑弟子", "heart52()") + button("全部目标", "sect(3)") + "</div>";
  }
  function court() {
    var _a;
    const p = progress(), liveCount = G.people.filter((v) => !v.fallen).length, bal = ((_a = G.stoneWallet14) == null ? void 0 : _a[0]) || 0;
    let t = lead();
    let list = [["blade", "山河问剑", "十王 · " + total() + " 颗星", "book52()"], ["group", "山门寻访", "收徒需 45 灵石", "seek52()"], ["eye", "出征与编队", "组队 · 守山", "warRoom()"], ["log", "战报回顾", "胜 " + G.wins + " 场", "replay41()"], ["gate", "三峰议事", "峰主与产业", "summits17()"], ["globe", "江湖风云", "切磋 · 机缘", "wild16()"], ["flower", "万灵榜", "契灵与异虫", "menu40()"], ["star", "天鉴", "十大妖王与至宝", "gallery39()"], ["gate", "山门地图", "定位与游历", "atlasMenu()"], ["log", "宗门纪事", "成长与收获", "openPanel('log')"], ["box", "存档管理", "保存与迁移", "saveManager14()"], ["tune", "偏好设置", "画质与提示", "options42()"]];
    panel("掌门案头", '<div class="folio52"><div class="theatre52">' + (t ? avatar52(t) : "") + "<div><small>" + liveCount + " 名修士　" + bal + " 初品灵石</small><h3>" + esc(G.sect) + "</h3>" + (p.next === 0 ? "击退鹿王可得 45 初品灵石" : G.auto ? "弟子正在自主修炼与出征" : "新出征已暂停") + "</div></div>" + agenda() + (p.next ? blessing() : "") + '<div class="grid52">' + list.map((a) => button(icon(a[0]) + "<span>" + a[1] + "<small>" + a[2] + "</small></span>", a[3], "tile52")).join("") + "</div></div>");
  }
  function focused() {
    var _a;
    return follow >= 0 && ((_a = G.fronts[follow]) == null ? void 0 : _a.phase) === "交战" && !edit && !spar15 ? G.fronts[follow] : null;
  }
  function front() {
    const candidates = G.fronts.filter((f) => f.team.length && f.phase === "交战");
    return focused() || candidates.find((f) => f.warn > 0) || candidates.find((f) => f.type === 2) || candidates[0] || G.fronts.find((f) => f.team.length && f.phase === "出村");
  }
  function followPatrol() {
    if (live) return;
    const f = front();
    tools(false);
    if (!f) return warRoom();
    watch(f.id);
    dirty = true;
    homeUI();
  }
  function tools(on = !el("map").classList.contains("expanded52")) {
    el("map").classList.toggle("expanded52", on);
    el("tools52").setAttribute("aria-expanded", String(on));
    html("tools52", on ? "收" : icon("tool"));
  }
  function normalOrders(f) {
    const id = f.id;
    if (rendered !== id) {
      rendered = id;
      el("orders52").innerHTML = button("施符", "runeMenu(" + id + ")") + button("求援", "assist(" + id + ")") + '<button id="bolt52" onclick="zap(' + id + ')"></button>' + button("撤回", "retreat(" + id + ");home()");
    }
    let n = f.warn > 0, ok = f.charge >= 100;
    el("bolt52").classList.toggle("sun52", ok);
    el("bolt52").classList.toggle("urgent52", ok && n);
    set("bolt52", n && ok ? "破招 " + Math.max(0, f.warn).toFixed(1) + "s" : ok ? "引天雷" : "蓄雷 " + Math.floor(f.charge) + "%");
  }
  function aside(rank, art, title, caption, footer) {
    html("aside52", art + "<small>" + esc(rank) + "</small><h3>" + esc(title) + '</h3><div class="rumor52">' + esc(caption) + '</div><div class="hintrow52">' + esc(footer) + "</div>");
  }
  function homeUI() {
    var _a;
    if (live || !G || !((_a = G.people) == null ? void 0 : _a.length)) return;
    let h = lead(), p = progress(), f = front(), fo = focused(), x = p.selected, i = x % 10;
    const dock = el("dock52");
    el("map").classList.toggle("inbattle52", !!fo);
    dock.classList.toggle("play52", !!fo);
    el("orders52").hidden = !fo;
    if (fo) normalOrders(fo);
    else rendered = null;
    if (h) html("focus52", avatar52(h) + "<span><strong>" + esc(names(h.i)) + " ›</strong><small>" + esc(level11(step11(h))) + " · " + esc(arts[actorClass(h)][0]) + "</small></span>");
    else html("focus52", icon("group") + " 寻访弟子");
    let party = el("party52");
    party.hidden = !!fo;
    party.classList.toggle("danger52", !!(f == null ? void 0 : f.warn) && f.warn > 0);
    html("party52", icon((f == null ? void 0 : f.warn) > 0 ? "thunder" : f ? "eye" : "blade") + (f ? titles[f.id] + (f.warn > 0 ? " · 破招" : f.phase === "交战" ? " · 观战" : " · 追踪") : "出征") + " ›");
    let n = p.draft ? p.draft.n : i;
    if (shown !== n) {
      el("foe52").style.backgroundPosition = posKing(n);
      shown = n;
    }
    set("caption52", p.draft ? "十王剑谱 · 待选传承" : "山河问剑 · " + stageTitle(x));
    set("title52", p.draft ? "心法三选一" : names39[n]);
    set("line52", p.draft ? "已存档，可随时再选" : x === 0 && p.next === 0 ? "首胜得 45 初品灵石" : x < p.next ? "最佳 " + starText(p.stars[i]) + " · 重温" : bosses[i][0] + " · " + bosses[i][1]);
    set("enter52", p.draft ? "选心法" : !h ? "寻访" : x < p.next ? "再战" : "迎战");
    if (fo) {
      const a = G.people[fo.team[0]];
      aside(titles[fo.id] + "队 · " + level11(fo.enemyRank), a ? avatar52(a) : "", fo.warn > 0 ? "妖王蓄力" : "山野巡战", "队伍会自行战斗。蓄雷已满时，在妖王出招前引雷可打断蓄力。", "点击全图可返回三峰，队伍继续历练。");
    } else {
      aside("山河问剑　·　" + stageTitle(p.draft ? p.draft.n : x), kingIcon(n), bosses[n][0], bosses[n][4], p.draft ? "传承已存下，挑一式心法带入下一战。" : bosses[n][2]);
    }
    const tab = el("nav").querySelector('button[onclick="atlasMenu()"]');
    if (tab) {
      tab.setAttribute("onclick", "court52()");
      tab.innerHTML = icon("gate") + "掌门";
    }
    dirty = false;
  }
  function sfx(kind) {
    var _a, _b;
    if (!toneCtx || !((_a = G.opts) == null ? void 0 : _a.sound) || ((_b = G.y42) == null ? void 0 : _b.p6) === false || !progress().sfx || adPending42 || document.hidden) return;
    try {
      const cfg = { sword: [900, 310, 0.12, 0.023], dash: [230, 820, 0.16, 0.036], block: [1080, 530, 0.28, 0.055], hit: [110, 38, 0.25, 0.06], big: [166, 44, 0.49, 0.073], orb: [670, 1280, 0.15, 0.033] }[kind];
      if (!cfg) return;
      let [start, end2, dur, amount] = cfg, a = toneCtx, t = a.currentTime, o = a.createOscillator(), g = a.createGain();
      o.type = kind === "hit" || kind === "big" ? "triangle" : "sine";
      o.frequency.setValueAtTime(start, t);
      o.frequency.exponentialRampToValueAtTime(end2, t + dur);
      o.connect(g);
      g.connect(a.destination);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(amount, t + 8e-3);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      o.start(t);
      o.stop(t + dur + 0.01);
      o.onended = () => {
        o.disconnect();
        g.disconnect();
      };
    } catch {
    }
  }
  const hand = el("hand52"), veil = el("veil52"), keys = /* @__PURE__ */ new Set();
  let down = null;
  function setPlay(yes) {
    document.body.classList.toggle("sword52", yes);
    ["hand52", "bar52", "self52"].forEach((k) => el(k).hidden = !yes);
    el("dock52").classList.toggle("play52", yes);
    el("orders52").hidden = !yes;
    keys.clear();
    down = null;
    el("words52").hidden = true;
    if (yes) {
      tools(false);
      if (!el("lens51").hidden) el("exit51").click();
      el("orders52").innerHTML = ["rush", "brace", "blade"].map((k, j) => '<button id="spell52' + j + '" data-skill="' + j + '">' + icon(k) + "<span>" + ["闪身", "格挡", "万剑"][j] + '<small id="state52' + j + '"></small></span></button>').join("");
      for (let btn of el("orders52").querySelectorAll("button")) {
        btn.onpointerdown = (e) => {
          e.preventDefault();
          cast(+btn.dataset.skill);
        };
        btn.onclick = (e) => {
          if (e.detail === 0) cast(+btn.dataset.skill);
        };
      }
      el("mode52").textContent = "";
      el("app").scrollTop = 0;
      el("nav").hidden = true;
    } else {
      el("nav").hidden = false;
      rendered = null;
    }
  }
  function message(s, duration = 1.25, style = "") {
    if (!live) return;
    live.msgEnd = live.t + duration;
    el("words52").hidden = false;
    el("words52").className = style;
    set("words52", s);
  }
  function setOverlay(markup = "") {
    down = null;
    keys.clear();
    document.body.classList.toggle("sheet52", !!markup);
    veil.hidden = !markup;
    veil.innerHTML = markup;
    veil.scrollTop = 0;
    if (markup) el("words52").hidden = true;
  }
  function go() {
    var _a, _b;
    if (live || adPending42 || riftActive14 || spar15 || edit) return;
    if (saveConflict14 || checkSaveConflict14()) return note("存档已变化，请先重新载入");
    const p = progress(), h = lead();
    if (!h && !p.draft) return seek52();
    if (modal) closePanel();
    if (!h && p.draft) return draftPanel();
    const n = p.draft ? p.draft.n : p.selected, i = n % 10, k = actorClass(h), hard = Math.max(0, n - 9), pet = partner40(h);
    const origin = { zoom, cam, left, follow, followed42 };
    const strength = 0.94 + Math.min(0.1, Math.max(0, ((((_a = h.bio) == null ? void 0 : _a.bone) || 50) + (((_b = h.bio) == null ? void 0 : _b.mind) || 50) - 100) * 1e-3));
    const atk = strength * (1 + leadStars(h) * 0.02) * (1 + Math.min(0.085, 24e-4 * step11(h)));
    const a = powerCounts(), v = p.cards.slice(), life = Math.round(100 * (1 + 0.06 * (k === 1) + 0.02 * leadStars(h)));
    const bossHP = Math.round(hard ? (8750 + 130 * i) * (1 + Math.min(0.9, hard * 0.055)) : i === 0 ? 1430 : 1820 + 235 * i + 61 * i * i);
    live = {
      n,
      i,
      k,
      h,
      hard,
      origin,
      pet,
      atk,
      rank: step11(h),
      cards: v,
      awake: a.map((x) => x >= 3),
      max: life,
      hp: life,
      pl: { x: 180, y: 391 },
      aim: { x: 180, y: 391 },
      boss: { x: 180, y: 169 },
      bossHP,
      bossMax: bossHP,
      bossHurt: 0,
      t: 0,
      seq: 0,
      pause: false,
      prelude: 1.05,
      mode: "fight",
      acc: 0,
      fx: [],
      shots: [],
      orbs: [],
      threats: [],
      missiles: [],
      rage: Math.min(100, 20 + 20 * v[6]),
      knock: 0,
      guard: 0,
      guardCD: 0,
      dashCD: 0,
      dash: 0,
      dashes: 0,
      dashCap: 0,
      ult: 0,
      ultCD: 0,
      combo: 0,
      maxCombo: 0,
      streak: 0,
      hits: 0,
      num: 0,
      shields: v[4],
      healUsed: false,
      rot: 0,
      inv: 0,
      flash: 0,
      hitStop: 0,
      lastAttack: 0,
      lastStun: 0,
      stun: 0,
      burn: 0,
      fireTime: 0,
      parry: 0,
      nextAuto: 0.1,
      nextPet: 1.55,
      nextBoss: 0.32,
      pass: 0,
      hurt: 0,
      healClock: 0,
      stars: 0,
      tip: 0,
      particles: [],
      cleared: false,
      motes: 0,
      phase: 1,
      nextCombo: 0,
      special: 0,
      shiver: 0,
      maxTime: hard ? 75 : 60,
      target: hard ? 32 : i === 0 ? 14 : Math.ceil(16 + 1.55 * i),
      intro: !p.guide && !p.draft,
      seed: 1 + (p.runs * 733 + n * 607) % 1e4,
      trail: [],
      pauseAt: 0,
      castTime: 0,
      force: true,
      unspent: 0,
      quiet: deep()
    };
    let d = live;
    zoom = 1.05;
    left = 180 - 180 / zoom;
    cam = mapEnd - 540 / zoom;
    follow = -1;
    followed42 = null;
    bound();
    setPlay(true);
    setOverlay();
    drawHeader(d);
    if (p.draft) {
      d.mode = "draft";
      draftPanel();
    } else if (d.intro) intro();
    else message("第" + (i + 1) + "帖 · " + bosses[i][1], 1.12);
    clearSimClock45(true);
    draw();
  }
  function drawHeader(d) {
    aside(names(d.h.i) + " · " + arts[d.k][0], avatar52(d.h), bosses[d.i][1], bosses[d.i][2], "方向键走位　空格闪身　J 格挡　K 万剑");
    set("name52", names39[d.i]);
    set("mode52", level11(d.rank) + " · 影");
    html("face52", avatar52(d.h));
    set("hero52", names(d.h.i) + " · " + arts[d.k][0]);
    set("star52", "速胜 " + d.target + "s");
  }
  function intro() {
    const d = live;
    d.pause = true;
    setOverlay('<div class="glass52 intro52"><div class="kicker52">山 河 问 剑　·　初 入 阵</div><h2>鹿鸣惊山门</h2><p>由 ' + esc(names(d.h.i)) + ' 的剑影出阵。岁月暂歇，受伤不损真身。</p><div class="teach52">' + [["rush", "拖动走位", "避开红色落点，飞剑自动出手"], ["brace", "金环合拢时格挡", "完美格挡可反击，并积攒剑意"], ["blade", "剑意满时释放万剑", "击碎弹幕，打断妖王蓄力"]].map((r) => "<div>" + icon(r[0]) + "<span><b>" + r[1] + "</b><small>" + r[2] + "</small></span></div>").join("") + '</div><div class="actions52">' + button("返回", "Jade52.leave()") + button("拔剑迎战", "Jade52.ready()", "sun52") + "</div></div>");
  }
  function ready() {
    let d = live;
    if (!d || d.mode !== "fight") return;
    progress().guide = true;
    d.pause = false;
    d.intro = false;
    keys.clear();
    d.acc = 0;
    setOverlay();
    clearSimClock45(true);
    message("拖动走位 · 躲开红圈", 2.1);
  }
  function hold(only = false) {
    let d = live;
    if (!d || d.mode !== "fight" || d.intro) return;
    if (d.pause && !only) {
      d.pause = false;
      setOverlay();
      d.acc = 0;
      clearSimClock45(true);
      return;
    }
    d.pause = true;
    keys.clear();
    down = null;
    setOverlay('<div class="glass52"><div class="kicker52">暂 歇　·　' + stageTitle(d.n) + "</div><h2>" + names39[d.i] + "</h2><p>" + bosses[d.i][2] + '</p><p>拖动移动，飞剑自动攻击。闪身穿过险区，格挡反击。剑意满时施放万剑。<br>键盘可用方向键、空格闪身、J 格挡、K 万剑。</p><small>退出本场不消耗资源，已获心法保留。</small><div class="actions52">' + button("退出", "Jade52.leave()") + button(progress().sfx ? "音效开" : "音效关", "Jade52.sound()") + button("继续", "Jade52.hold()", "sun52") + "</div></div>");
  }
  function sound() {
    progress().sfx = !progress().sfx;
    hold(true);
  }
  function leave() {
    let d = live;
    if (!d) return;
    live = null;
    zoom = d.origin.zoom;
    cam = d.origin.cam;
    left = d.origin.left;
    follow = d.origin.follow;
    followed42 = d.origin.followed42;
    setOverlay();
    setPlay(false);
    clearSimClock45(true);
    dirty = true;
    lastMapUI43 = -1;
    hudClock22 = -100;
    if (!saveConflict14) save();
    homeUI();
    draw();
  }
  function retry() {
    if (live && ["summary", "failed"].includes(live.mode)) {
      leave();
      go();
    }
  }
  function restartVisit(n) {
    leave();
    if (n === 1) heart52();
    else if (n === 2) book52();
    else if (n === 3) seek52();
  }
  function setAim(x, y) {
    let d = live;
    d.aim.x = clamp(x, 22, 338);
    d.aim.y = clamp(y, 101, 450);
  }
  hand.onpointerdown = (e) => {
    if (!live || live.pause || live.mode !== "fight" || down !== null) return;
    e.preventDefault();
    hand.setPointerCapture(e.pointerId);
    let r = hand.getBoundingClientRect();
    let x = (e.clientX - r.left) * 360 / r.width, y = (e.clientY - r.top) * 540 / r.height;
    down = { id: e.pointerId, r, x, y, from: { ...live.pl } };
    setAim(x, y);
  };
  hand.onpointermove = (e) => {
    if (!down || e.pointerId !== down.id || !live || live.pause) return;
    let r = down.r, x = (e.clientX - r.left) * 360 / r.width, y = (e.clientY - r.top) * 540 / r.height;
    setAim(x, y);
  };
  hand.onpointerup = hand.onpointercancel = (e) => {
    if ((down == null ? void 0 : down.id) === e.pointerId) down = null;
  };
  window.addEventListener("keydown", (e) => {
    if (!live || e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key.toLowerCase();
    if (k === "escape") {
      e.preventDefault();
      if (!e.repeat) {
        if (live.intro) leave();
        else if (live.mode === "fight") hold();
        else leave();
      }
      return;
    }
    if (live.intro && k === "enter") {
      e.preventDefault();
      if (!e.repeat) ready();
      return;
    }
    if (live.mode !== "fight" || live.pause) return;
    if (["arrowleft", "arrowright", "arrowup", "arrowdown", "w", "a", "s", "d", " ", "j", "k"].includes(k)) {
      e.preventDefault();
      if (!e.repeat) {
        if (k === " ") cast(0);
        else if (k === "j") cast(1);
        else if (k === "k") cast(2);
        else keys.add(k);
      }
    }
  }, true);
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()), true);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && live) hold(true);
  });
  window.addEventListener("blur", () => {
    keys.clear();
    if (live) hold(true);
  });
  function rand(d) {
    d.seed = d.seed * 1664525 + 1013904223 >>> 0;
    return d.seed / 4294967296;
  }
  function fx(d, kind, x, y, color, t = 0.45, n = 0, text = "") {
    if (d.fx.length > 85) d.fx.shift();
    d.fx.push({ kind, x, y, color, life: t, max: t, n, text });
  }
  function sparks(d, x, y, col, num = 12) {
    for (let i = 0; i < (d.quiet ? Math.min(num, 4) : num) && d.particles.length < 140; i++) {
      let a = Math.random() * U, v = 36 + Math.random() * 130, t = 0.2 + Math.random() * 0.38;
      d.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: t, max: t, color: i % 3 ? col : white });
    }
  }
  function gainRage(d, v) {
    d.rage = Math.min(100, d.rage + v * (1 + d.cards[6] * 0.12 + (d.k === 2 ? 0.15 : 0)));
  }
  function heal(d, num) {
    let inc = Math.min(d.max - d.hp, Math.round(d.max * num / 100 * (d.k === 6 ? 1.18 : 1)));
    if (inc <= 0) return;
    d.hp += inc;
    fx(d, "word", d.pl.x, d.pl.y - 34, jade, 0.69, 13, "+" + inc);
  }
  function shot(d, x, y, damage, color = jade, lag = 0, offset = 0) {
    d.shots.push({ x, y, sx: x, sy: y, damage, color, lag, offset, t: 0, duration: 0.31 + Math.min(0.12, len({ x, y }, d.boss) / 1700) });
  }
  const counterWindow = (d) => d.k === 4 ? 0.55 : 0.4;
  const guardAvailable = (d) => d.guardCD <= 0 && d.dash <= 0;
  const tenths52 = (t) => (Math.max(1, Math.ceil(t * 10 - 1e-8)) / 10).toFixed(1);
  function cast(k) {
    let d = live;
    if (!d || d.mode !== "fight" || d.pause) return;
    if (d.prelude > 0.12) d.prelude = 0.12;
    let h = d.pl, b = d.boss, skill = arts[d.k][3];
    if (k === 0) {
      if (d.dashCD > 0 || d.dash > 0) return;
      let dx = d.aim.x - h.x, dy = d.aim.y - h.y;
      const vx = axis(1), vy = axis(0);
      if (vx || vy) {
        dx = vx;
        dy = vy;
      } else if (Math.hypot(dx, dy) < 15) {
        dx = h.x >= 180 ? -90 : 90;
        dy = h.y > 340 ? -32 : 12;
      }
      let a = Math.atan2(dy, dx);
      let tx = clamp(h.x + Math.cos(a) * 109, 20, 340), ty = clamp(h.y + Math.sin(a) * 109, 102, 449);
      if (Math.hypot(tx - h.x, ty - h.y) < 37) {
        tx = clamp(h.x - Math.cos(a) * 97, 20, 340);
        ty = clamp(h.y - Math.sin(a) * 97, 102, 449);
      }
      d.dashTo = { x: tx, y: ty };
      d.dashFrom = { ...h };
      d.dash = 0.19;
      d.dashCD = d.k === 4 ? 1.24 : 1.84;
      d.inv = Math.max(d.inv, 0.38);
      d.dashes++;
      d.guard = 0;
      setAim(tx, ty);
      sfx("dash");
      sparks(d, h.x, h.y, skill);
      for (let j = 0; j < d.cards[7] * 2; j++) shot(d, h.x, h.y, 17, skill, 0.1 + j * 0.06, (-1) ** j * 75);
    } else if (k === 1) {
      if (!guardAvailable(d)) return;
      d.guardCD = 2.6;
      d.guard = d.k === 4 ? 0.86 : 0.65;
      d.parryWindow = counterWindow(d);
      fx(d, "ring", h.x, h.y, gold, 0.32, 37);
      sfx("orb");
    } else if (k === 2) {
      if (d.rage < 99.999 || d.ultCD > 0) {
        if (d.ult <= 0) message(d.ultCD > 0 ? "万剑还需 " + tenths52(d.ultCD) + " 秒" : "剑意 " + Math.floor(d.rage) + " / 100 · 攻击或格挡蓄力", 1.1);
        return;
      }
      d.rage = d.awake[2] ? 35 : 0;
      d.ult = 1.28;
      d.ultCD = 5.6;
      d.inv = 1.3;
      d.guard = 0;
      d.shiver = 0.32;
      d.stun = 0.7;
      d.nextBoss = Math.max(0.8, d.nextBoss);
      for (let e of d.missiles) sparks(d, e.x, e.y, gold, 3);
      d.missiles = [];
      d.threats = [];
      sfx("big");
      fx(d, "ring", h.x, h.y, jade, 0.57, 230);
      for (let n = 0; n < 12; n++) {
        let a = n * U / 12;
        shot(d, b.x + Math.cos(a) * 222, b.y + Math.sin(a) * 222, 20 * (1 + 0.28 * d.cards[2]), n % 2 ? gold : skill, 0.034 * n, Math.sin(n * 2) * 54);
      }
      message("万剑归宗 · 破阵", 1.03, "burst52");
    }
  }
  function strike(d, dmg, kind = "sword", tint = jade) {
    if (d.bossHP <= 0 || d.mode !== "fight") return;
    let b = d.boss;
    let amount = Math.round(dmg * d.atk * (1 + Math.min(20, d.combo) * 8e-3) * (d.stun > 0 ? 1.15 : 1));
    d.bossHP = Math.max(0, d.bossHP - amount);
    d.bossHurt = 0.17;
    if (kind !== "burn") {
      d.combo++;
      d.maxCombo = Math.max(d.maxCombo, d.combo);
      d.streak = 2.3;
      gainRage(d, d.ult > 0 ? 0.2 : 3.75);
      if (d.combo % 6 === 0) dropOrb(d);
      if (d.k === 3 && kind === "sword") d.burn = clamp(d.burn + 1, 0, 5);
    }
    if (kind === "return" || amount > 85 || d.ult <= 0 || d.combo % 3 === 0) {
      fx(d, "word", b.x + Math.sin(d.combo * 2.41) * 34, b.y - 30 + Math.cos(d.combo) * 10, amount > 85 ? gold : tint, 0.54, amount > 85 ? 21 : 14, (kind === "return" ? "破 " : "") + amount);
    }
    if (kind !== "burn") {
      fx(d, "cut", b.x, b.y, tint, 0.22, d.combo * 2.41);
      sparks(d, b.x, b.y, tint, kind === "return" ? 19 : 6);
    }
  }
  function dropOrb(d) {
    let a = rand(d) * U, r = 67 + rand(d) * 52;
    let pos = { x: clamp(d.pl.x + Math.cos(a) * r, 32, 328), y: clamp(d.pl.y + Math.sin(a) * r, 116, 432), ttl: 5.5 };
    d.orbs.push(pos);
    if (d.orbs.length > 5) d.orbs.shift();
    if (!d.motes && d.i === 0 && d.msgEnd < d.t) message("拾取青色灵光 · 剑意 +16", 1.45);
  }
  function hurt(d, dmg, x, y) {
    if (d.inv > 0 || d.hp <= 0 || d.bossHP <= 0) return;
    let h = d.pl;
    if (d.guard > 0) {
      let perfect = d.parryWindow > 0;
      d.parry += perfect ? 1 : 0;
      d.inv = perfect ? 1.05 : 0.63;
      d.guard = 0;
      d.guardCD = perfect ? 0.53 : d.guardCD;
      fx(d, "ring", h.x, h.y, gold, 0.43, 89);
      sparks(d, h.x, h.y, white, 21);
      if (perfect) {
        d.stun = 0.83;
        d.hitStop = 0.078;
        d.shiver = 0.18;
        d.nextBoss = Math.max(0.76, d.nextBoss);
        d.missiles = d.missiles.filter((m) => len(m, h) > 95);
        strike(d, (d.k === 1 ? 151 : 110) * (1 + 0.28 * d.cards[2]), "return", gold);
        gainRage(d, 29);
        heal(d, d.cards[5] * 9);
        message("完美格挡 · 反击", 0.88, "burst52");
      } else {
        gainRage(d, 15);
        message("格挡 · 免伤", 0.7);
      }
      sfx("block");
      return;
    }
    if (d.shields > 0) {
      d.shields--;
      d.inv = 1.05;
      fx(d, "ring", h.x, h.y, jade, 0.55, 92);
      message("金钟护体", 0.7);
      sfx("block");
      return;
    }
    const v = Math.round(dmg * (d.k === 1 ? 0.78 : 1));
    d.hits++;
    d.hp = Math.max(0, d.hp - v);
    d.combo = 0;
    d.inv = 0.95;
    d.flash = 0.24;
    d.hurt = 0.22;
    d.shiver = 0.19;
    gainRage(d, 10);
    fx(d, "word", h.x, h.y - 35, "#ffb59c", 0.82, 17, "−" + v);
    sparks(d, h.x, h.y, red, 14);
    sfx("hit");
    if (!d.taught && d.i === 0) {
      d.taught = true;
      message("看准金环格挡，或闪身离开红圈", 1.8);
    }
    if (d.hp < d.max * 0.32 && d.awake[1] && !d.healUsed) {
      d.healUsed = true;
      heal(d, 38);
      message("长生 · 回春", 1.24);
    }
  }
  function threat(d, kind, x, y, r, time, delay = 0, angle = 0, amount = 1) {
    d.threats.push({ kind, x, y, r, life: time, max: time, delay, angle, amount, cue: false });
  }
  function schedule(d) {
    let m = bosses[d.i], b = d.boss, p = d.pl, j = d.seq++, arr = m[3], kind = arr[j % arr.length], a = Math.atan2(p.y - b.y, p.x - b.x);
    let step2 = Math.max(0.73, 1.56 - 0.056 * (d.hard ? 9 : d.i) - 0.042 * Math.min(5, d.hard) - (d.phase === 2 ? 0.13 : 0));
    let pace = Math.max(1.25, (d.i === 0 ? 3.59 : 3.23 - 0.095 * d.i) - (d.phase === 2 ? 0.37 : 0) - 0.054 * Math.min(6, d.hard));
    d.nextBoss = d.hard ? Math.max(1.45, 2.15 - 0.055 * d.hard - (d.phase === 2 ? 0.26 : 0)) : pace;
    if (kind === "mark") threat(d, kind, p.x, p.y, d.i ? 65 : 61, step2 + 0.21);
    if (kind === "rush" || kind === "cross") {
      threat(d, "line", p.x, p.y, kind === "rush" ? 36 : 26, step2, 0, a);
      if (kind === "cross") threat(d, "line", p.x, p.y, 26, step2, 0, a + Math.PI / 2);
    }
    if (kind === "rain" || kind === "trap") {
      for (let o = 0; o < (kind === "rain" ? 4 : 6); o++) {
        let z = o * 2.38 + j;
        let center = kind === "rain" || o === 0;
        threat(
          d,
          center && o > 0 ? "trail" : "mark",
          center ? p.x : clamp(p.x + Math.cos(z) * 105, 17, 343),
          center ? p.y : clamp(p.y + Math.sin(z) * 105, 95, 450),
          kind === "trap" ? 50 : 44,
          step2 * 0.86,
          kind === "rain" ? o * 0.34 : o * 0.07
        );
      }
    }
    if (kind === "wall") {
      let dy = 82, gap = clamp(Math.floor(p.x / 90) + (p.x > 180 ? -1 : 1), 0, 3);
      for (let n = 0; n < 4; n++) if (n !== gap) threat(d, "line", 45 + n * 90, 265, 41, step2 + 0.46, 0, U / 4);
    }
    if (["fan", "ring", "bloom", "spiral", "wave"].includes(kind)) {
      let waves = kind === "spiral" ? 6 : kind === "wave" ? 3 : kind === "bloom" ? 2 : 1;
      for (let o = 0; o < waves; o++) threat(d, kind, b.x, b.y, 38, step2 * 0.79, o * (kind === "spiral" ? 0.17 : 0.37), a + (kind === "spiral" ? o * 0.42 : o * 0.26), o);
    }
    if (d.hard) threat(d, j % 2 ? "mark" : "fan", j % 2 ? p.x : b.x, j % 2 ? p.y : b.y, j % 2 ? 56 : 28, step2, 0.59, a);
    if (d.phase === 2 && d.i === 9 && j % 2 === 0) threat(d, "fan", b.x, b.y, 28, 0.8, 0.63, a);
    d.castTime = step2 + 0.3;
    d.lastAttack = d.t;
  }
  function danger(e, x, y) {
    return e.kind === "line" ? Math.abs((x - e.x) * Math.sin(e.angle) - (y - e.y) * Math.cos(e.angle)) < e.r + 3 : e.kind === "mark" || e.kind === "trail" ? Math.hypot(x - e.x, y - e.y) < e.r + 3 : false;
  }
  function detonate(d, e) {
    const tint = tint39[d.i], p = d.pl;
    if (e.kind === "line" || e.kind === "mark" || e.kind === "trail") {
      if (danger(e, p.x, p.y)) hurt(d, 22 + Math.min(d.i, 6), e.x, e.y);
      if (e.kind === "line") fx(d, "line", e.x, e.y, tint, 0.33, e.angle, e.r);
      else {
        fx(d, "bomb", e.x, e.y, tint, 0.44, e.r);
        sparks(d, e.x, e.y, tint, 18);
      }
      sfx("big");
      return;
    }
    const count = { spiral: 4, fan: 7, ring: 13, bloom: 11, wave: 5 }[e.kind];
    for (let n = 0; n < count; n++) {
      const a = e.angle + (e.kind === "fan" || e.kind === "wave" ? (n - (count - 1) / 2) * 0.21 : n * U / count), v = (e.kind === "wave" ? 138 : 100) + d.i * 5 + Math.min(6, d.hard) * 4;
      d.missiles.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, ttl: 4, r: e.kind === "wave" ? 10 : 7 });
    }
    fx(d, "ring", e.x, e.y, red, 0.36, 62);
    sfx("dash");
  }
  function axis(x) {
    const a = x ? ["a", "arrowleft", "d", "arrowright"] : ["w", "arrowup", "s", "arrowdown"];
    return Number(keys.has(a[2]) || keys.has(a[3])) - Number(keys.has(a[0]) || keys.has(a[1]));
  }
  function tickBattle(d, dt) {
    d.t += dt;
    let p = d.pl, b = d.boss, v = d.cards;
    for (let k of ["stun", "ult", "ultCD", "dashCD", "inv", "guardCD", "guard", "parryWindow", "shiver", "hurt", "bossHurt", "flash", "castTime", "streak"]) d[k] = Math.max(0, (d[k] || 0) - dt);
    if (d.t > d.msgEnd) el("words52").hidden = true;
    if (d.streak <= 0) d.combo = 0;
    if (keys.size) {
      let x = axis(1), y = axis(0);
      setAim(p.x + x * 6, p.y + y * 6);
    }
    if (d.dash > 0) {
      d.dash = Math.max(0, d.dash - dt);
      let t = 1 - (d.dash / 0.19) ** 2;
      p.x = d.dashFrom.x + (d.dashTo.x - d.dashFrom.x) * t;
      p.y = d.dashFrom.y + (d.dashTo.y - d.dashFrom.y) * t;
    } else {
      let r = len(d.aim, p), ds = Math.min(1, dt * 216 / Math.max(1e-3, r));
      p.x += (d.aim.x - p.x) * ds;
      p.y += (d.aim.y - p.y) * ds;
    }
    d.trail.unshift({ x: p.x, y: p.y });
    if (d.trail.length > 12) d.trail.length = 12;
    if (!d.stun) {
      let speed = 1 + 0.06 * d.i;
      b.x = 180 + Math.sin(d.t * 0.62 * speed) * (53 + d.i * 3);
      b.y = 169 + Math.sin(d.t * 0.89) * 16 + Math.sin(d.t * 0.36) * 19;
    }
    if (d.bossHP < d.bossMax * 0.52 && d.phase === 1) {
      d.phase = 2;
      d.nextBoss = Math.min(1.05, d.nextBoss);
      fx(d, "ring", b.x, b.y, red, 0.64, 115);
      message("妖王狂暴 · 谨防连招", 1.1);
    }
    if ((d.nextAuto -= dt) <= 0) {
      d.num++;
      let n = d.num, mult = 1 + (d.k === 2 && n % 4 === 0 ? 1 : 0) + (d.k === 7 && n % 4 === 0 ? 1.65 : 0);
      d.nextAuto = 0.735 * Math.pow(0.88, v[0]);
      d.castAt = d.t;
      let col = arts[d.k][3];
      shot(d, p.x, p.y - 7, 38 * mult, col, 0, (n % 2 ? -1 : 1) * 38);
      if (d.k === 6 && n % 5 === 0) heal(d, 4);
      if (n % 4 === 0 || n % 5 === 0 || d.awake[0] && n % 6 === 0) {
        let extra = (n % 4 === 0 ? v[1] : 0) + (d.k === 0 && n % 5 === 0 ? 2 : 0) + (d.awake[0] && n % 6 === 0 ? 4 : 0);
        for (let j = 0; j < extra; j++) shot(d, p.x, p.y - 10, 23, j % 2 ? gold : col, 0.07 * (j + 1), (j % 2 ? -1 : 1) * (58 + j * 8));
      }
      if (n % 2 !== 0) sfx("sword");
    }
    if ((d.nextPet -= dt) <= 0) {
      let assist = d.k === 5 ? 2 : 1;
      if (d.rage >= 100 && d.k === 5) assist++;
      d.nextPet = (d.k === 5 ? 2.03 : 3.18) * Math.pow(0.87, v[8]);
      for (let i = 0; i < assist + v[8]; i++) shot(d, p.x + (p.x > 306 ? -31 : 31), p.y - 34, d.pet >= 0 ? 30 : 19, gold, i * 0.09, -54 - i * 8);
      fx(d, "ring", p.x + (p.x > 306 ? -31 : 31), p.y - 30, gold, 0.26, 21);
    }
    if (d.burn && (d.fireTime -= dt) <= 0) {
      d.fireTime = 0.69;
      strike(d, d.burn * 3, "burn", "#ffa462");
    }
    for (const s of d.shots) {
      if ((s.lag -= dt) > 0) continue;
      s.t += dt;
      let r = clamp(s.t / s.duration, 0, 1);
      s.x = s.sx + (b.x - s.sx) * r + Math.sin(r * Math.PI) * s.offset;
      s.y = s.sy + (b.y - s.sy) * r - Math.sin(r * Math.PI) * 22;
      if (r >= 1) strike(d, s.damage, "sword", s.color);
    }
    d.shots = d.shots.filter((s) => s.t < s.duration);
    if (d.bossHP <= 0) return end(d, true);
    if (!d.stun && (d.nextBoss -= dt) <= 0) schedule(d);
    for (let e of d.threats) {
      if (e.delay > 0) {
        e.delay -= dt;
        if (e.delay <= 0 && e.kind === "trail") {
          e.x = p.x;
          e.y = p.y;
        }
        continue;
      }
      e.life -= dt;
      if (e.life <= 0) detonate(d, e);
    }
    d.threats = d.threats.filter((e) => e.life > 0);
    for (let m of d.missiles) {
      m.x += dt * m.vx;
      m.y += dt * m.vy;
      m.ttl -= dt;
      if (len(p, m) < m.r + 8) {
        m.ttl = 0;
        hurt(d, 16 + Math.min(d.i, 7), m.x, m.y);
      }
    }
    d.missiles = d.missiles.filter((m) => m.ttl > 0 && m.x > -15 && m.x < 375 && m.y < 492 && m.y > 50);
    for (let o of d.orbs) {
      o.ttl -= dt;
      if (o.ttl <= 0) continue;
      if (len(p, o) < 34) {
        d.motes++;
        gainRage(d, 16);
        heal(d, 5 * v[3]);
        o.ttl = 0;
        sparks(d, o.x, o.y, jade, 13);
        sfx("orb");
        fx(d, "word", p.x, p.y - 19, jade, 0.7, 13, "剑意 +16");
      }
    }
    d.orbs = d.orbs.filter((o) => o.ttl > 0);
    if (d.bossHP <= 0) return end(d, true);
    if (d.hp <= 0 || d.t >= d.maxTime) return end(d, false);
  }
  function end(d, win) {
    if (d.mode !== "fight") return;
    d.mode = win ? "won" : "failed";
    d.pass = 0;
    d.threats = [];
    d.missiles = [];
    d.shots = [];
    d.guard = 0;
    d.ult = 0;
    down = null;
    keys.clear();
    el("words52").hidden = true;
    const p = progress(), i = d.i;
    p.runs++;
    if (!win) {
      sfx("hit");
      save52();
      failure(d);
      return;
    }
    let add = 0, herbs = 0, scrolls = 0, old = p.stars[i], first = !d.hard && !old && i === p.next;
    let stars = 1 + Number(!d.hits) + Number(d.t <= d.target);
    d.stars = stars;
    d.first = first;
    d.record = !d.hard && (!p.best[i] || p.best[i] > d.t);
    if (!d.hard) {
      if (d.record) p.best[i] = Math.max(0.01, Math.round(d.t * 100) / 100);
      p.stars[i] = Math.max(stars, old);
      d.improved = stars > old;
      if (first) {
        add = i === 0 ? 45 : 14 + 4 * i;
        herbs = i === 0 ? 6 : 5 + i;
        scrolls = i === 0 ? 0 : 2 + Math.floor(i * 0.5);
        p.next++;
        p.selected = p.next;
        const picks = [];
        for (let j = 0; j < 3; j++) {
          const pool = boons.map((b, k) => k).filter((k) => boons[k][3] === j && p.cards[k] < 3);
          if (pool.length) picks.push(pool[Math.floor(Math.random() * pool.length)]);
        }
        while (picks.length < 3) {
          let pool = boons.map((b, k) => k).filter((k) => p.cards[k] < 3 && !picks.includes(k));
          if (!pool.length) break;
          picks.push(pool[Math.floor(Math.random() * pool.length)]);
        }
        p.draft = { n: i, picks, first: true };
      }
      if (d.improved) {
        const extra = stars - Math.max(1, old);
        herbs += 4 * extra;
        scrolls += 2 * extra;
      }
    } else if (d.n === 10 + p.hard && p.hard < 999) {
      p.hard++;
      p.selected = p.hard + 10;
      herbs = 6;
      scrolls = 3;
      d.newHard = true;
    }
    if (first || d.improved || d.newHard) {
      syncStoneWallet14();
      if (add) personalSectCredit24(0, add);
      G.herb += herbs;
      G.scroll += scrolls;
      chapter(d.h, "问剑 · " + stageTitle(d.n) + "击破" + names39[i] + "之影，" + stars + " 星");
      record41("问剑", names(d.h.i) + " · " + bosses[i][0] + "共 " + d.maxCombo + " 连击，" + d.parry + " 次完美格挡", d.h);
    }
    d.h.jadeWins52 = Math.min(500, (d.h.jadeGen52 === lifeGen14(d.h) ? cleanInt(d.h.jadeWins52, 500) : 0) + 1);
    d.h.jadeGen52 = lifeGen14(d.h);
    d.reward = [add ? "初品灵石 +" + add : "", herbs ? "灵草 +" + herbs : "", scrolls ? "典籍 +" + scrolls : ""].filter(Boolean).join("　");
    p.winnings += add;
    d.cleared = true;
    d.shiver = 0.25;
    save52();
    sfx("big");
    if (p.sfx) chime(5);
    fx(d, "ring", d.boss.x, d.boss.y, gold, 0.85, 212);
    sparks(d, d.boss.x, d.boss.y, gold, 68);
  }
  function statline(d) {
    return '<div class="results52">' + [[d.t.toFixed(1) + "s", "历时"], [d.maxCombo, "最高连击"], [d.parry, "完美格挡"], [d.hits, "受击"]].map((a) => "<span><b>" + a[0] + "</b><small>" + a[1] + "</small></span>").join("") + "</div>";
  }
  function summary(d) {
    d.mode = "summary";
    let p = progress(), sig = d.hard ? "天劫第 " + d.hard + " 重" : d.first ? "首次斩破" : d.record ? "刷新纪录" : "问剑得胜";
    setOverlay('<div class="glass52 win52"><div class="kicker52">' + sig + "　·　" + esc(names(d.h.i)) + "</div><h2>" + names39[d.i] + '已破</h2><div class="stars52">' + [true, d.hits === 0, d.t <= d.target].map((v, j) => '<span class="' + (v ? "lit52" : "") + '" style="animation-delay:' + j * 0.17 + 's">' + icon("star") + "<small>" + ["击败", "无伤", d.target + "s 内"][j] + "</small></span>").join("") + "</div>" + statline(d) + '<div class="gift52">' + (d.reward ? "已入库　" + d.reward : "已记录本次成绩 · 重复通关不发物资") + "</div><p>" + (d.first && d.i === 0 ? "可招一位新弟子。已开启三峰传道，丹峰每年增收灵草，可在掌门案头改选。" : d.hard ? "天劫已至 " + (progress().hard + 1) + " 重。" : d.first && d.i === 9 ? "十王已破，天劫已开。" : d.hits ? bosses[d.i][2] : "剑至，身未沾尘。") + '</p><div class="actions52">' + button("回山", "Jade52.leave()") + (p.draft ? button("心法三选一", "Jade52.draft()", "sun52") : button(d.newHard ? "下一重" : "再战一次", "Jade52.retry()") + button("剑谱", "Jade52.visit(2)", "sun52")) + "</div></div>");
  }
  function draftPanel() {
    let p = progress(), g = p.draft;
    if (!g) return;
    if (live) live.mode = "draft";
    let levels = powerCounts();
    let deck = '<div class="kicker52">十 王 传 承　·　' + badge(g.n) + '</div><h2>留下一式心法</h2><p>永久用于问剑。集齐同道三层，额外悟道。</p><div class="choices52">' + g.picks.map((i) => {
      let a = boons[i], j = a[3], v = levels[j];
      return '<button class="choice52" style="--cc:' + colors[j] + '" onclick="Jade52.take(' + i + ')">' + icon(a[2]) + "<span><b>" + a[0] + "<small>" + schools[j] + "道 " + (v + 1) + (v < 3 ? "/3" : " · 已悟") + "</small></b><span>" + a[1] + "</span>" + (v === 2 ? "<em>即刻领悟 " + rarity[j] + "</em>" : "") + "</span><strong>›</strong></button>";
    }).join("") + "</div>" + button("稍后选择", live ? "Jade52.leave()" : "closePanel()", "later52");
    if (live) setOverlay('<div class="glass52 cardpick52">' + deck + "</div>");
    else panel("十王传承", deck);
  }
  function take(i) {
    const p = progress(), a = p.draft;
    if (!a || !a.picks.includes(i) || p.cards[i] >= 3 || saveConflict14 || checkSaveConflict14()) return;
    let j = boons[i][3];
    p.cards[i]++;
    p.draft = null;
    save52();
    sfx("block");
    if (!live) {
      closePanel();
      return;
    }
    const d = live;
    d.mode = "summary";
    const tier = powerCounts()[j];
    setOverlay('<div class="glass52"><div class="kicker52">心 法 入 谱　·　' + schools[j] + ' 道</div><div class="seal52" style="color:' + colors[j] + '">' + icon(boons[i][2]) + "</div><h2>" + boons[i][0] + " · " + p.cards[i] + " 层</h2><p>" + boons[i][1] + '</p><div class="gift52">' + (tier === 3 ? "悟道 · " + rarity[j] : tier < 3 ? "再选 " + (3 - tier) + " 层" + schools[j] + "道可悟「" + rarity[j].split(" · ")[0] + "」" : "已悟 · " + rarity[j]) + "</div><p>下一帖　" + names39[p.selected % 10] + " · " + bosses[p.selected % 10][0] + '</p><div class="actions52">' + button("回山", "Jade52.leave()") + (a.n === 0 ? button("去收徒", "Jade52.visit(3)") : button("换弟子", "Jade52.visit(1)")) + button("乘胜追击", "Jade52.retry()", "sun52") + "</div></div>");
  }
  function failure(d) {
    setOverlay('<div class="glass52"><div class="kicker52">' + bosses[d.i][0] + "　·　" + (d.hp <= 0 ? "剑影消散" : "时限已至") + "</div><h2>还差 " + Math.max(1, Math.ceil(d.bossHP / d.bossMax * 100)) + "% 气血</h2>" + statline(d) + "<p>" + bosses[d.i][2] + '</p><small>本体无伤，心法和灵石均保留。</small><div class="actions52">' + button("回山", "Jade52.leave()") + button("换弟子", "Jade52.visit(1)") + button("再战", "Jade52.retry()", "sun52") + "</div></div>");
  }
  function battleUI(d) {
    const fill = (id, u) => {
      el(id).style.transform = "scaleX(" + clamp(u, 0, 1).toFixed(3) + ")";
    };
    fill("life52", d.bossHP / d.bossMax);
    fill("vital52", d.hp / d.max);
    fill("rage52", d.rage / 100);
    set("blood52", d.hp + " / " + d.max);
    set("timer52", Math.max(0, Math.ceil(d.maxTime - d.t)) + "s");
    set("combo52", d.combo > 1 ? d.combo + " 连击" : Math.ceil(d.bossHP / d.bossMax * 100) + "%");
    let e = null, warning = false;
    for (const x of d.threats) {
      if (x.delay > 0 || x.life <= 0) continue;
      warning = true;
      if ((!e || x.life < e.life) && danger(x, d.pl.x, d.pl.y)) e = x;
    }
    const immediate = e !== null && e.life <= counterWindow(d);
    const canGuard = guardAvailable(d);
    const protectedNow = immediate && d.inv >= e.life;
    const counter = d.mode === "fight" && immediate && canGuard && !protectedNow && d.guard <= 0;
    const info = d.ult > 0 ? "万剑破阵" : protectedNow ? "已避开" : counter ? "现在格挡！" : immediate ? d.guard >= e.life ? "架势已成" : d.dashCD > 0 ? "走位避开！" : "闪身避开！" : e ? "危险 · " + tenths52(e.life) + " 秒" : d.stun > 0 ? "破防 · 伤害提高 15%" : warning ? "躲开红色预警" : d.phase === 2 ? "狂暴 · " + bosses[d.i][1] : bosses[d.i][1];
    set("hint52", info);
    el("hint52").classList.toggle("hot52", !!e && !protectedNow);
    for (let i = 0; i < 3; i++) {
      const cd = [d.dashCD, d.guardCD, d.ultCD][i];
      const on = d.mode === "fight" && (i === 1 ? canGuard : cd <= 0 && (i !== 2 || d.rage >= 99.999));
      const btn = el("spell52" + i);
      btn.classList.toggle("enabled52", on);
      btn.classList.toggle("ready52", i === 1 ? counter : i === 2 && on);
      if (d.mode !== "fight") continue;
      let caption = i === 1 && d.guard > 0 ? "格挡中" : cd > 0 ? tenths52(cd) + " 秒" : i === 2 ? on ? "释放" : "剑意 " + Math.floor(d.rage) : i === 1 ? counter ? "反击" : canGuard ? "化解伤害" : "闪身中" : "向前突进";
      set("state52" + i, caption);
    }
  }
  function circle52(x, y, r, color, w = 1, a = 0, b = U) {
    c.beginPath();
    c.arc(x, y, Math.max(0.01, r), a, b);
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke();
  }
  function poly52(x, y, r, n, a, col, w = 1) {
    c.beginPath();
    for (let j = 0; j < n; j++) {
      let px = x + r * Math.cos(a + j * U / n), py = y + r * Math.sin(a + j * U / n);
      if (!j) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.lineWidth = w;
    c.strokeStyle = col;
    c.stroke();
  }
  function blade52(x, y, a, k, col) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(k, k);
    ray39([[-12, 0], [-6, -3], [9, -2], [21, 0], [10, 2], [-6, 3]], col, 1, true);
    ray39([[-7, 0], [13, -1], [21, 0], [-7, 1]], "#fffde6", 1, true);
    ray39([[-7, 0], [-4, 5], [-10, 3], [-8, 0], [-10, -3], [-4, -5]], gold, 1.3, true);
    ray39([[-7, 0], [-15, 0]], "#ffe19b", 2.5);
    glint39(-8, 0, 1.6, col);
    c.restore();
  }
  function glyph52(x, y, r, t, col, light = false) {
    c.save();
    c.translate(x, y);
    c.rotate(t * 0.16);
    c.globalAlpha *= 0.68;
    circle52(0, 0, r, col + "99", 1.1);
    circle52(0, 0, r * 0.95, col + "66", 0.7);
    for (let i = 0; i < 8; i++) {
      let z = U * i / 8;
      c.save();
      c.rotate(z);
      circle52(0, 0, r * 0.84, col + "cc", 1, 0.085, 0.6);
      poly52(r * 0.937, 0, r * 0.079, 4, Math.PI * 0.5, col, 1);
      if (!light) for (let k = 0; k < 4; k++) ray39([[r * (0.8 + k * 0.031), r * 0.104], [r * (0.8 + k * 0.031), r * 0.14]], col, 0.8);
      c.restore();
    }
    poly52(0, 0, r * 0.826, 4, 0.36, col + "8c");
    poly52(0, 0, r * 0.826, 4, 1.145, col + "8c");
    c.rotate(-0.5 * t);
    circle52(0, 0, r * 0.52, col + "99", 0.8);
    if (!light) for (let i = 0; i < 12; i++) {
      let s = i * U / 12;
      glint39(Math.cos(s) * r * 0.52, Math.sin(s) * r * 0.52, i % 3 ? 1 : 3, col);
    }
    c.restore();
  }
  function warn52(d, e) {
    if (e.delay > 0) return;
    let u = clamp(1 - e.life / e.max, 0, 1), r = e.r, t = d.t, now = e.life <= counterWindow(d), hot = now ? "#fff18f" : "#ff8465", inZone = danger(e, d.pl.x, d.pl.y);
    c.save();
    c.translate(e.x, e.y);
    if (e.kind === "line") {
      c.rotate(e.angle);
      let g = c.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, "#ff663499");
      g.addColorStop(0.25, "#941b3477");
      g.addColorStop(0.75, "#a5193377");
      g.addColorStop(1, "#ff693899");
      box(-550, -r, 1100, 2 * r, g);
      for (let s of [-1, 1]) {
        box(-550, s * r - 1, 1100, 1.7, hot);
        box(-550, s * r * (1 - u) - 0.9, 1100, 1.8, "#ffe897");
        for (let j = -8; j < 8; j++) {
          let z = 40 * j + t * 37 % 40;
          ray39([[z, s * 0.35 * r], [z + 10, 0], [z, -s * 0.35 * r]], "#ffddae88", 1.35);
        }
      }
    } else if (e.kind === "mark" || e.kind === "trail") {
      orb(0, 0, r, "#b5163057");
      orb(0, 0, r * u, "#ff612444");
      circle52(0, 0, r, "#441319a8", 4);
      circle52(0, 0, r, hot, 2);
      circle52(0, 0, Math.max(0.5, r * (1 - u)), gold, 2.5);
      for (let j = 0; j < 8; j++) {
        c.rotate(U / 8);
        let x = r * 0.88;
        ray39([[x, -4], [x - 5, 0], [x, 4]], hot, 1.6);
      }
      glint39(0, 0, 8, hot);
    } else {
      glyph52(0, 0, r, -t * 3, hot, true);
      circle52(0, 0, r * (1 - u), gold, 2);
      for (let a = 0; a < 4; a++) {
        let y = e.angle + U / 4 * a;
        ray39([[Math.cos(y) * 27, Math.sin(y) * 27], [Math.cos(y) * 49, Math.sin(y) * 49]], "#ffcea295", 1.7);
      }
    }
    c.restore();
    if (inZone) {
      let h = d.pl;
      circle52(h.x, h.y, 27, "#4a212a", 5);
      circle52(h.x, h.y, 27, hot, 3, -U * 0.25, -U * 0.25 + U * u);
      if (now) circle52(h.x, h.y, 31 + Math.sin(t * 24) * 1.5, gold, 1.6);
    }
  }
  function paintFx(e) {
    let t = 1 - e.life / e.max, v = 1 - (1 - t) ** 3;
    c.save();
    c.translate(e.x, e.y);
    c.globalAlpha = Math.min(1, (1 - t) * 2.1);
    let col = e.color;
    if (e.kind === "ring") {
      circle52(0, 0, e.n * v, col, 2.7 * (1 - t) + 0.3);
      circle52(0, 0, e.n * v * 0.9, white, 1);
    } else if (e.kind === "line") {
      c.rotate(e.n);
      let r = e.text * (1 - 0.5 * t);
      let g = c.createLinearGradient(0, -r, 0, r);
      g.addColorStop(0, col + "11");
      g.addColorStop(0.5, "#ffffdd");
      g.addColorStop(1, col + "16");
      box(-540, -r, 1080, r * 2, g);
      for (let i = 0; i < 5; i++) box(-540, Math.cos(i * 4 + t) * r, 1080, 1.5, white);
    } else if (e.kind === "bomb") {
      mist39(0, 0, e.n * 1.42, col);
      circle52(0, 0, e.n * (0.55 + 0.45 * v), white, 2.6 * (1 - t));
      glint39(0, 0, 37 * (1 - t), white);
    } else if (e.kind === "cut") {
      c.rotate(e.n);
      let z = v * 41 + 6;
      ray39([[-z, 8], [-4, -3], [z, -13], [4, 2]], col, 1, true);
      ray39([[-z, 8], [z, -13]], white, 1.7);
      glint39(0, 0, 9 * (1 - t), white);
    } else if (e.kind === "word") {
      c.translate(0, -v * 31);
      c.scale(1 + Math.sin(t * Math.PI) * 0.17, 1 + Math.sin(t * Math.PI) * 0.17);
      c.font = "bold " + e.n + "px system-ui,sans-serif";
      c.textAlign = "center";
      c.lineJoin = "round";
      c.lineWidth = 3;
      c.strokeStyle = "#17212b";
      c.strokeText(e.text, 0, 0);
      c.fillStyle = col;
      c.fillText(e.text, 0, 0);
    }
    c.restore();
  }
  function paintFight(d) {
    const k = G.lowPower22 ? 1.5 : 2;
    if (scene.width !== 360 * k || scene.height !== 540 * k) {
      scene.width = 360 * k;
      scene.height = 540 * k;
      ground43.key = "";
    }
    c = ctx;
    c.setTransform(k, 0, 0, k, 0, 0);
    c.clearRect(0, 0, 360, 540);
    const t = d.t + d.pass, pl = d.pl, b = d.boss, tint = arts[d.k][3], tone = tint39[d.i];
    if (!d.readyMap || d.wasActive !== Pavilion51.active) {
      c.save();
      c.scale(zoom, zoom);
      c.translate(-left, -cam);
      d.wasActive = panorama51();
      d.readyMap = !!(fieldImage.naturalWidth && skies39.naturalWidth);
      c.restore();
    }
    if (!d.wasActive) {
      box(0, 0, 360, 540, "#284a48");
      if (fieldImage.naturalWidth) {
        let im = fieldImage, a = im.height / 3, zone = (G.zone + plane() + (plane() ? 0 : G.area14 || 0)) % 3;
        c.drawImage(im, im.width * 0.25, a * zone + 2, im.width * 0.5, a - 4, 0, 0, 360, 540);
      }
    }
    const wash = c.createRadialGradient(180, 258, 42, 180, 270, 296);
    wash.addColorStop(0, d.i > 5 ? "#13144162" : "#05383c55");
    wash.addColorStop(0.63, "#051d2c77");
    wash.addColorStop(1, "#071629eb");
    box(0, 0, 360, 540, wash);
    c.save();
    c.lineJoin = "round";
    c.lineCap = "round";
    if (!d.quiet && d.shiver > 0) c.translate(Math.sin(t * 161) * d.shiver * 8, Math.cos(t * 121) * d.shiver * 8);
    if (!d.quiet) {
      for (let j = 0; j < 36; j++) {
        let x = 180 + Math.sin(j * 23 + t * 0.26) * 178, y = 550 - (t * (7 + j % 11) + j * 43) % 565;
        c.globalAlpha = 0.26 + 0.16 * Math.sin(j + t * 4);
        glint39(x, y, 1 + j % 4 * 0.49, j % 3 ? jade : gold);
      }
      c.globalAlpha = 1;
    }
    c.save();
    c.globalAlpha = 0.46;
    glyph52(180, 270, 161, t * 0.24, tint, d.quiet);
    c.restore();
    if (d.ult > 0) {
      box(0, 0, 360, 540, "#07152c79");
      glyph52(b.x, b.y, 126 + Math.sin(d.ult * 8) * 14, t * 3, gold);
      for (let j = 0; j < 9; j++) {
        let a = U * j / 9 + t * 2;
        blade52(b.x + Math.cos(a) * 139, b.y + Math.sin(a) * 139, a + Math.PI, 1.55, j % 3 ? jade : gold);
      }
    }
    for (let e of d.threats) warn52(d, e);
    for (let o of d.orbs) {
      let r = 10 + Math.sin(t * 8) * 1.4;
      mist39(o.x, o.y, 27, "#10ffd697");
      orb(o.x, o.y, 6, "#125651");
      circle52(o.x, o.y, r, "#96ffe1", 1.2);
      glint39(o.x, o.y, 6, white);
    }
    if (!d.cleared) {
      let q = d.phase === 2 ? "#ff763c" : tone;
      c.save();
      c.translate(b.x, b.y + 30);
      c.scale(1, 0.4);
      glyph52(0, 0, 72, t * 2, q, true);
      c.restore();
      mist39(b.x, b.y, 78, q + "38");
      let hit = d.castTime > 0.18 && d.castTime < 0.77 ? 1 - (d.castTime - 0.18) / 0.59 : -1;
      king39(d.i, b.x, b.y + 47, 1.61 + Math.sin(t * 3) * 0.035, t, hit, d.bossHurt);
      if (d.stun > 0) for (let j = 0; j < 3; j++) glint39(b.x + Math.cos(t * 6 + j * 2.09) * 31, b.y - 48 + Math.sin(t * 6 + j * 2.09) * 5, 3, gold);
    }
    if (len(pl, d.aim) > 12 && !d.pause) {
      circle52(d.aim.x, d.aim.y, 13 + Math.cos(t * 6) * 2, jade + "b2", 1);
      glint39(d.aim.x, d.aim.y, 4, white);
    }
    if (d.trail.length > 5) {
      c.save();
      c.globalCompositeOperation = "lighter";
      for (let j = d.trail.length - 1; j >= 1; j--) {
        let v = d.trail[j];
        c.globalAlpha = (1 - j / 13) * 0.35;
        if (len(pl, v) > 4) ray39([[v.x, v.y - 6], [pl.x, pl.y - 4]], tint, d.dash > 0 ? 9 : 3);
      }
      c.restore();
    }
    const ps = pl.y + 9 + Math.sin(t * 4);
    if (d.guard > 0 || d.shields > 0) {
      mist39(pl.x, pl.y - 9, 44, "#fff2a874");
      circle52(pl.x, pl.y - 10, 36, d.guard ? gold : jade, d.guard ? 3 : 1.2);
      glyph52(pl.x, pl.y - 10, 34, t * 4, d.guard ? gold : jade, true);
    }
    halo39(pl.x, pl.y + 7, 27, t * 2, tint);
    if (d.pet >= 0) drawPet41(d.pet, pl.x + (pl.x > 306 ? -28 : 28), pl.y - 14, 1.24, t);
    else {
      let x = pl.x + (pl.x > 306 ? -32 : 32), y = pl.y - 29 + Math.cos(t * 5) * 3;
      mist39(x, y, 13, "#fede78a1");
      glint39(x, y, 5, gold);
      glint39(x, y, 3, white);
    }
    c.save();
    if (!d.quiet && d.inv > 0 && d.ult <= 0 && d.guard <= 0) c.globalAlpha = 0.8 + Math.sin(t * 32) * 0.19;
    let u = Math.max(0, 1 - (d.t - (d.castAt || -1)) / 0.26);
    c.translate(pl.x, ps);
    c.rotate((b.x - pl.x) * u * 65e-5);
    if (heroes40.naturalWidth) portrait40(d.h, 0, 0, 58 + 3 * u, t);
    else doll(d.h.i, 0, 0, 0, 0, t % 1, 2);
    c.restore();
    for (let j = 0; j < 3; j++) {
      let a = t * 3.6 + U * j / 3;
      blade52(pl.x + Math.cos(a) * 32, pl.y - 11 + Math.sin(a) * 14, a + Math.PI * 0.5, 0.61, j === 0 ? gold : tint);
    }
    orb(pl.x, pl.y, 5.2, "#083136");
    orb(pl.x, pl.y, 3.5, white);
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let s of d.shots) {
      if (s.lag > 0) continue;
      let r = s.t / s.duration, trail = [];
      for (let n = 0; n < 7; n++) {
        let z = Math.max(0, r - (6 - n) * 0.041);
        trail.push([s.sx + (b.x - s.sx) * z + Math.sin(z * Math.PI) * s.offset, s.sy + (b.y - s.sy) * z - Math.sin(z * Math.PI) * 22]);
      }
      ray39(trail, s.color + "40", 6);
      ray39(trail, s.color + "ae", 1.65);
      blade52(s.x, s.y, Math.atan2(s.y - trail[4][1], s.x - trail[4][0]), d.ult ? 1.26 : 0.86, s.color);
    }
    for (let v of d.particles) {
      c.globalAlpha = clamp(v.life / v.max, 0, 1);
      ray39([[v.x, v.y], [v.x + v.vx * 0.039, v.y + v.vy * 0.039]], v.color, 1.55);
    }
    c.restore();
    for (let m of d.missiles) {
      let x = m.x, y = m.y;
      ray39([[x - m.vx * 0.125, y - m.vy * 0.125], [x, y]], "#e9523480", m.r * 0.98);
      orb(x, y, m.r + 1.9, "#852629");
      orb(x, y, m.r, "#fe7032");
      orb(x, y, m.r * 0.54, "#fff5b7");
    }
    for (let e of d.fx) paintFx(e);
    if (d.flash > 0 && !d.quiet) {
      c.globalAlpha = d.flash * 0.56;
      box(0, 0, 360, 540, "#ff5625");
    }
    c.restore();
    battleUI(d);
  }
  function frameFx(d, dt) {
    for (let p of d.particles) {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += dt * 240;
    }
    d.particles = d.particles.filter((v) => v.life > 0);
    for (let e of d.fx) e.life -= dt;
    d.fx = d.fx.filter((e) => e.life > 0);
  }
  function step(raw, now) {
    let d = live;
    if (!d) {
      if (!modal && !riftActive14 && (dirty || now - tickAt > 135 || now < tickAt)) {
        tickAt = now;
        homeUI();
      }
      return false;
    }
    if (saveConflict14) {
      leave();
      return false;
    }
    if (d.pause || !["fight", "won"].includes(d.mode)) return true;
    if (raw > 0.85) {
      hold(true);
      return true;
    }
    let dt = Math.min(0.12, raw);
    if (d.mode === "won") {
      d.pass += dt;
      frameFx(d, dt);
      if (d.pass >= 0.76) summary(d);
    } else if (d.prelude > 0) d.prelude -= dt;
    else if (d.hitStop > 0) d.hitStop -= dt;
    else {
      d.acc += dt;
      let q = 1 / 60;
      while (d.acc >= q - 1e-6 && d.mode === "fight") {
        d.acc -= q;
        frameFx(d, q);
        tickBattle(d, q);
      }
    }
    if (now - lastPaint >= (G.lowPower22 ? 31 : 14) || d.mode !== "fight") {
      paintFight(d);
      lastPaint = now;
    }
    return true;
  }
  function paint() {
    if (!live) return false;
    paintFight(live);
    return true;
  }
  window.Jade52 = { exchange, swap, collect, peak, year, guard, purse, seek, hire: invite, refresh, paint, step, go, active: () => !!live, book, court, heart, select, pick, track: followPatrol, tools, cast, hold, sound, ready, leave, retry, draft: draftPanel, take, visit: restartVisit };
  el("app").querySelector("header").insertAdjacentHTML("beforeend", '<button id="back52" onclick="Jade52.hold()" aria-label="暂停问剑">' + icon("pause") + " 暂歇</button>");
  el("nav").insertAdjacentHTML("afterend", '<div id="help52"><span>拖动走位　·　飞剑自动攻击</span><button onclick="Jade52.hold()">招式说明</button></div>');
  el("map").addEventListener("pointerdown", (ev) => {
    if (!ev.target.closest("#zoomer,#tools52")) tools(false);
  }, { passive: true });
  document.body.style.setProperty("--mount52", 'url("' + skies39.src + '")');
  el("money").setAttribute("title", "初品灵石与灵草 · 灵脉采集");
  el("money").setAttribute("role", "button");
  el("money").tabIndex = 0;
  el("money").onclick = () => {
    if (!live) veinMenu14();
  };
  el("money").onkeydown = (e) => {
    if (!live && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      veinMenu14();
    }
  };
  el("spd").setAttribute("aria-label", "调整宗门时间速度");
  el("pause").setAttribute("aria-label", paused ? "继续" : "暂停");
  tools(false);
  homeUI();
})();
