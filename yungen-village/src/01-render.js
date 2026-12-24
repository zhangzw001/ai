
const $=id=>document.getElementById(id),scene=$('scene'),ctx=scene.getContext('2d'),roles=[
["沈照川","剑修","一剑穿林，优先击破后排妖弓手。","在剑坪连胜两场后留下，开晨课让新人多得修为。","他一直在找一个能接住第三剑的徒弟。"],
["石敢","体修","架起拳罡，替血量最低的同伴挡下重击。","修好山门后留下。驻守时可在兽潮中保住一座建筑。","他要守住当年没能守住的渡口。"],
["苏青禾","丹修","以回春散救起首位倒下的队友，每次出行限一次。","药圃收成两次后留下，解锁筑基丹方。","她只采成熟的草药，还会给山里留一株。"],
["陆小篆","符修","贴定身符，打断首领第一次蓄力。","修好旧阵眼后留下，能提前一天预告雷劫。","她认得封山符上祖父的笔迹。"],
["闻百炼","器修","挥锤破甲，令剑修下一击穿透护盾。","交给他三块赤铁后留下，能把废旧法器熔回材料。","他把断剑一柄柄收好，记得每把剑的主人。"],
["白栖","御灵师","笛声安抚濒危妖兽，可放弃战利品换取契约。","在灵兽苑救治幼狐后留下，能派灵兽替村民运货。","她想证明山中的妖兽也在逃难。"]
]
,faces=["@@ASSET:image-03.webp@@","@@ASSET:image-04.webp@@","@@ASSET:image-05.webp@@","@@ASSET:image-06.webp@@","@@ASSET:image-07.webp@@","@@ASSET:image-08.webp@@"],build=['云来客栈','问道堂','丹香阁','百炼坊','聚灵台','青禾圃'],bx=[62,180,293,62,180,293],by=[165,165,165,278,278,278],moves=['穿云剑','金钟罡','回春诀','镇妖符','碎甲锤','灵狐引'],realm=['练气','筑基','金丹','元婴','化神','炼虚','合体','大乘','渡劫','真仙','金仙','道祖'],enemyNames=['竹林小妖','赤焰山魈','赤角鹿王']
let c=ctx

const ink='#291e32',cream='#fff6d8',gold='#ffc858',skin='#ffcd98',pal=[
['#f5ffff','#298bad','#28233a','#585374','#62ffff'],['#ef9c2d','#aa3330','#472737','#864734','#ffab38'],['#8ade88','#217b59','#432037','#844053','#85ff9b'],['#ffca38','#843932','#322245','#624186','#ffe65e'],['#596080','#303656','#e7dcde','#fffdee','#ff7650'],['#c58af2','#77459a','#e2cbff','#fffaff','#ec94ff']]
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
function tile(x,y,w,h,f){box(x-1,y-1,w+2,h+2,ink);box(x,y,w,h,f)}
function orb(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function stroke(x,y,r,a,b,f,l=1){c.strokeStyle=f;c.lineWidth=l;c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
const sin=Math.sin,cos=Math.cos,P=Math.PI
function doll(i,x,y,d,a,t,k=1,working=false){
let j=G.people[i]?.model;let [coat,trim,hair,hi,fx]=pal[i],side=d==1||d==3,back=d==2,walk=a==1,step=walk?sin(t*2*P):0,hit=a==4?sin(t*P):0,cast=a==3?sin(t*P):0,swing=a==2?sin(t*P):0,bob=walk?Math.abs(step)*2:sin(t*P*2)*.6,lean=swing*3-hit*3
let eq=G.people[i]?.gear||[];if(eq[1]){trim=colors[eq[1].set];coat=['#96ecd9','#ec7755','#8dc7ff','#90d4bb','#c5a3ed','#ffd389'][eq[1].set]}if(eq[0])fx=qcolor[eq[0].q]
c.save();c.translate(x,y);c.scale(d==3?-k:k,k);c.fillStyle='#21163865';c.beginPath();c.ellipse(0,0,8,2.4,0,0,7);c.fill()
if(cast){stroke(0,-5,12+cast*4,0,7,fx);for(let j=0;j<8;j++)box(14*cos(t*6+j*P/4),-5+5*sin(t*6+j*P/4)-cast*(j%3)*6,2,2,fx)}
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
c.save();c.translate(s*(side?2:5),-12);c.rotate(s*(cast*2.3+hit*1.3+(side?step*.65:.18*step)+(s==1?swing*1.6:0)))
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
if(i==2||i==5){box(6,-24,2,2,gold);box(6,-22,1,5,cream)}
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

