// 山水小景。远景和房屋只在灯火或场次变化时重新绘制，近景用同一时钟。
// These hand-built canvas primitives are in logical game coordinates.
const skies55=[
 ['#091736','#154a67','#4b9a9f','#fcbb83','#163752','#0c2c40','#164652','#08192d','#ffbc78'],
 ['#241631','#602947','#ad5051','#ffc071','#512039','#301831','#582d32','#1f1027','#ff9956'],
 ['#132347','#275884','#71bacc','#cff7ff','#304868','#172b4e','#225673','#0b1e3b','#bff8ff'],
 ['#291537','#563864','#b26489','#ffbb88','#472952','#211c3b','#543453','#17152f','#ff96ad'],
 ['#081329','#1b4264','#4e729a','#bcc8f0','#203052','#111d3c','#1f4266','#0b1328','#98e8ff'],
 ['#0a2038','#195b61','#309780','#ffee9d','#12424c','#0a2a39','#12544d','#071e30','#94ffdc'],
 ['#202035','#505570','#999582','#ffdb8c','#414050','#1e283c','#434444','#132133','#ffde97'],
 ['#35162d','#7d2f38','#d66532','#ffe494','#612331','#35172c','#6e332b','#201326','#ff9743'],
 ['#0f133b','#353775','#6a7ec2','#debeee','#292454','#161a3d','#393968','#0e1128','#ccb8ff'],
 ['#161634','#313266','#985567','#ffc87e','#332747','#181f37','#383155','#10132a','#ffd392']
];
// The 10 buildings, their art and the accessible hotspots share coordinates.
const sites55=[[44,157,1.04,1],[268,120,.83,2],[112,143,.93,1],[68,109,.72,1],[322,154,1.18,1],[219,147,.88,1],[21,115,.79,2],[309,100,.72,1],[160,121,.8,2],[209,101,.8,3]];
function vista55(i,flags,stage=false){
 const img=document.createElement('canvas'),k=2,W=360,H=stage?540:204;
 img.width=W*k;img.height=H*k;
 const a=img.getContext('2d'),p=skies55[i%10],lit=flags.filter(Boolean).length;
 let seed=83245+i*691;
 const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const rect=(x,y,w,h,C)=>{a.fillStyle=C;a.fillRect(x,y,w,h)};
 const poly=(m,C,s=0)=>{a.beginPath();a.moveTo(m[0],m[1]);for(let k=2;k<m.length;k+=2)a.lineTo(m[k],m[k+1]);if(s){a.strokeStyle=C;a.lineWidth=s;a.stroke()}else{a.fillStyle=C;a.fill()}};
 const oval=(x,y,w,h,C)=>{a.beginPath();a.ellipse(x,y,w,h,0,0,U);a.fillStyle=C;a.fill()};
 const aura=(x,y,r,col)=>{let g=a.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)};
 const grad=(y,h,...cs)=>{let g=a.createLinearGradient(0,y,0,y+h);cs.forEach((v,k)=>g.addColorStop(k/(cs.length-1),v));return g};
 function pine(x,y,h,C,dx=0){
  poly([x-h*.04,y,x+dx,y-h,x+h*.04,y],C);
  for(let j=0;j<6;j++){
   let v=.9-.117*j,X=x+dx*v,Y=y-v*h,w=h*(.1+j*.028);
   poly([X,Y-h*.14,X+w,Y+.045*h,X+w*.54,Y+.04*h,X+w*1.17,Y+h*.105,X,Y+.074*h,X-w,Y+.1*h,X-w*.7,Y+.03*h,X-w*1.07,Y+.03*h],C)
  }
 }
 function light(x,y,k){
  aura(x,y,k*8,'#ff762560');rect(x-k*.48,y-k*1.87,k,3.62*k,'#ffc05b');
  oval(x,y,k*1.19,k*1.47,'#f4512d');oval(x,y,k*.86,k*1.37,'#ff9f32');oval(x,y,k*.4,k*1.28,'#fff1a3')
 }
 function roof(x,y,w,h,C){
  const shape=[x-w*1.14,y-4,x-w*.92,y-2,x-w*.51,y-h*.5,x-w*.24,y-h,x-w*.27,y-h-1,x+w*.25,y-h-1,x+w*.22,y-h,x+w*.54,y-h*.47,x+w*.92,y-2,x+w*1.14,y-4,x+w*.94,y+1,x+w*.69,y+2.3,x-w*.69,y+2.3,x-w*.99,y+.3];
  poly(shape,grad(y-h,h,C,p[7]));poly(shape.slice(0,22),p[3]+'b0',.85);
  for(let j=-4;j<=4;j++)poly([x+j*w*.052,y-h+1,x+j*w*.187,y-.3],p[2]+'5c',.65);
  poly([x-w*1.1,y-3,x-w*.7,y+.32,x+w*.72,y+.32,x+w*1.09,y-3],p[2],.84);
  rect(x-w*.74,y+1.6,w*1.48,1.4,p[7])
 }
 function hall(j){
  let [x,y,s,n]=sites55[j],w=[23,17,18,16,18,17,16,19,16,14][j],on=!!flags[j];
  a.save();a.translate(x,y);a.scale(s,s);
  rect(-w-2,-4,2*w+4,4,p[7]);rect(-w-1,-4,w*2+2,1,p[2]);
  if(on)aura(0,-16,34,'#ffbd5447');
  if(j===1||j===2||j===7)rect(w*.57,-31,4,21,p[5]);
  for(let z=0;z<n;z++){
   let Y=-4-z*15,t=w-z*2;
   rect(-t*.82,Y-14,t*1.64,14,on?'#6a3030':p[4]);
   for(let q=-2;q<=2;q++){
    let X=q*t*.305;
    rect(X-t*.125,Y-11,t*.25,10,on?(q===0?'#fff2a1':'#ffad4f'):p[5]);
    if(on)rect(X-t*.12,Y-10,t*.24,3,'#ffdf86');
    rect(X-.4,Y-11,.8,10,p[7]+'d9')
   }
   rect(-t*.84,Y-5,t*1.68,.9,p[7]);
   for(let q of [-1,1])rect(q*t*.8-1,Y-13,2,14,p[7]);
   roof(0,Y-15,t+3,n>1?8:11,p[4]);
   if(on){
    aura(0,Y-6,t*1.3,'#ff922e48');for(let q of [-1,1]){rect(q*t-.3,Y-15,.6,5,'#ffbb56');light(q*t,Y-8,1.9)}
   }
  }
  if(j===9||j===6){
   let y=-15*n-13;poly([0,y+6,0,y-12],p[7],1.5);oval(0,y-5,2,2,p[7]);
   if(on)light(0,y-10,1.4)
  }
  if(j===4||j===0){
   let x=j===4?-19:18;rect(x,-26,1.6,26,p[7]);rect(x-5,-25,11,2,p[5]);rect(x-4,-23,9,14,on?'#b83d2c':p[4]);
   if(on){a.font='bold 8px serif';a.fillStyle='#ffe299';a.fillText(j===4?'茶':'渡',x-3.5,-13)}
  }
  if(j===3||j===5){
   let x=j===3?14:-13;rect(x,-18,1,17,p[7]);
   for(let h=-2;h<=2;h++)oval(x+h*3,-15+Math.sin(h*2)*3,5,4,on?(j===3?'#ee8a77':'#67b999'):p[5])
  }
  a.restore()
 }
 a.scale(k,k);
 if(stage){rect(0,0,360,540,p[0]);a.translate(0,52)}
 const mx=stage?(i%2?279:76):118,my=stage?59:44,rad=stage?30:25;
 rect(0,0,360,132,grad(0,112,p[0],p[1],p[2],p[3]));
 aura(mx,my,98,p[3]+'8b');aura(mx,my,42,'#ffefb2a5');
 for(let t=0;t<115;t++)rect(R()*360,R()*73,R()+.32,R()+.4,'#fff5d6a6');
 oval(mx,my,rad,rad,grad(my-rad,rad*2,'#fffad6',p[3]));
 for(let j=0;j<24;j++){
  const x=R()*380-20,y=18+R()*65;
  for(let z=0;z<4;z++)oval(x+R()*50,y+R()*4,R()*25,R()*1.24,'#ffefcd28')
 }
 // Jagged ridgelines, layers of haze and individual pine trees.
 for(let r=0;r<4;r++){
  let band=[-9,152],base=59+r*17;
  let mountains=Array.from({length:12},(_,t)=>base+(R()-.55)*40+(t===4?10:0)-(t<2||t>9?26:0));
  for(let x=-4;x<=366;x+=2){
   let t=(x+5)/35,u=t%1,v=u*u*(3-2*u),n=t|0;
   let y=mountains[n]*(1-v)+mountains[n+1]*v+Math.sin(x*.42)*1.5+Math.sin(x*.19)*2+R()*3;
   band.push(x,y);
   if(r>1&&R()>.26)pine(x,y+3,4+R()*11,p[r===2?4:5])
  }
  band.push(368,152);
  poly(band,grad(base-25,72,[p[1]+'94',p[4]+'cf',p[4],p[5]][r],r===3?p[5]:p[2]));
  if(r===2)for(let t=0;t<35;t++)oval(R()*360,92+R()*23,9+R()*36,2,'#bde7d11a')
 }
 for(let j=0;j<7;j++){
  let x=mx+38+j*7,y=my-6+Math.sin(j*.86)*6;
  poly([x-2.5,y-1.7,x,y,x+3,y-1.2],p[5],.9)
 }
 rect(0,118,360,368,grad(117,stage?319:91,p[2],p[6],p[7]));
 for(let j=0;j<(stage?740:380);j++){
  let x=R()*360,y=118+R()*(stage?355:91),lit=Math.abs(x-mx-25*(y-118)/100)<R()*34;
  rect(x,y,2+R()*12,.4+R()*.65,(lit?p[3]:p[2])+(y<208?'67':'26'))
 }
 const banks=[[0,72,35,89,107,111,137,133,102,150,62,156,0,171],[360,67,284,101,254,124,204,141,252,153,360,161]];
 banks.forEach(v=>poly(v,p[5]));
 for(let m=0;m<90;m++){
  let x=R()*360,y=119+R()*37;
  if(x<115-(y-132)*1.1||x>238+(y-132)*.35)oval(x,y,7+R()*15,R()*3+1,p[7])
 }
 for(let m=0;m<25;m++){
  let x=R()*360,y=85+R()*20;
  if(x<72||x>275)pine(x,y,10+R()*31,p[5])
 }
 for(let j of [7,9,3,6,8,1,2,5,4,0])hall(j);
 // Moon bridge with a clear span.
 a.beginPath();a.moveTo(119,150);a.quadraticCurveTo(172,110,228,150);a.lineTo(228,161);a.lineTo(203,161);a.bezierCurveTo(198,127,143,127,142,161);a.lineTo(119,161);a.fillStyle=p[7];a.fill();
 const arc=[];
 for(let j=-6;j<=6;j++){
  let x=173+9*j,y=130+j*j*.55;
  rect(x-1,y-6,2,8,p[7]);arc.push(x,y-5);
  if(lit&&j%3===0)light(x,y-5,1.1)
 }
 poly(arc,p[7],1.5);poly(arc.map((n,j)=>j%2?n+5:n),p[3]+'b8',.87);
 for(let j=0;j<10;j++){
  if(!flags[j])continue;
  let [x,y]=sites55[j];
  for(let t=0;t<31;t++)rect(x-10+R()*15,Math.max(y+5,155)+R()*33,1+R()*9,R()+.46,'#ffb95e72')
 }
 for(let side of [0,1]){
  a.save();if(side){a.translate(360,0);a.scale(-1,1)}
  poly([0,160,31,178,57,182,98,216,0,220],p[7]);
  for(let m=0;m<9;m++)pine(6+R()*52,184+R()*24,24+R()*34,p[7],4);
  // Blossoms framing the sky, kept at the edge of play.
  poly([0,12,23,31,54,23],p[7],4);poly([0,15,9,37,26,47],p[7],2);
  for(let m=0;m<94;m++){
   let x=R()*66,y=21+Math.sin(x*.08)*8+R()*16;
   oval(x,y-12,1+R()*5,1+R()*3,[p[7],p[5],p[4],'#97424f','#df6960'][m%5])
  }
  if(!stage){for(let [x,y] of [[17,55],[40,40]]){rect(x,19,1,y-19,'#331e31');light(x,y,x===17?4.1:2.6)}}
  a.restore()
 }
 if(stage){
  rect(0,100,360,273,grad(100,274,p[0]+'00',p[7]+'65',p[6]+'8b',p[7]+'00'));
  let g=a.createRadialGradient(180,222,64,180,222,255);
  g.addColorStop(0,p[6]+'30');g.addColorStop(1,p[7]+'e3');rect(0,82,360,406,g);
  for(let j=0;j<2;j++){
   a.save();if(j){a.translate(360,0);a.scale(-1,1)}
   for(let n=0;n<10;n++){let y=185+n*38;pine(R()*12-6,y,20+R()*60,p[7],6);if(n%3===0)light(R()*15,y,1.9)}
   a.restore()
  }
 }
 return img
}
function skyLamp55(a,x,y,k){
 a.save();a.translate(x,y);a.scale(k,k);
 a.fillStyle='#ff9e3a25';a.beginPath();a.arc(0,0,10,0,U);a.fill();
 a.fillStyle='#fb7541';a.beginPath();a.moveTo(-4,-5);a.lineTo(4,-5);a.lineTo(2.6,4);a.lineTo(-2.6,4);a.fill();
 a.fillStyle='#ffed8c';a.fillRect(-1.7,-1.8,3.4,5.8);a.fillStyle='#fffad6';a.fillRect(-1,2,2,2);a.restore()
}
function river55(a,t,n,x0=0){
 for(let j=0;j<8+n*2;j++){
  let y=(j*33.4+t*(3+(j%4)*1.4))%88;
  skyLamp55(a,(j*89.9+Math.sin(j+t*.6)*3+x0+17)%360,87-y,(.2+(j%7)*.064)*Math.min(1,y/9,(88-y)/12))
 }
 if(!n)return;
 // Tiny commuters on the bridge. Each family adds one until the path is busy.
 for(let j=0;j<Math.min(n,6);j++){
  let u=(j*29+7*t)%106;
  if(j%2)u=106-u;
  let x=120+u,y=129+Math.pow((x-173)/9,2)*.55;
  a.save();a.translate(x,y);
  a.fillStyle='#071628';a.fillRect(-1.8,-8,3.6,4.6);a.fillRect(-2,-10,2,2);
  a.fillStyle='#ffd195';a.fillRect(-1,-6,2,1.6);
  a.fillStyle=['#ee7350','#6cb7c2','#f9d274'][j%3];a.fillRect(-2,-4.5,4,3.8);
  a.fillStyle='#0d1934';a.fillRect(-1.6,-1,1,1.8+Math.cos(9*t));a.fillRect(.5,-1,1,1.8-Math.cos(9*t));
  a.restore()
 }
 a.save();let x=((t*6+141)%256)+53;a.translate(x,174+Math.sin(t*2)*.65);
 a.fillStyle='#07182a';a.beginPath();a.moveTo(-23,-4);a.lineTo(24,-3);a.lineTo(17,2);a.lineTo(-16,2);a.fill();
 a.beginPath();a.arc(4,-4,9,Math.PI,U);a.fill();a.fillStyle='#d99852';a.fillRect(-6,-5,22,1);
 a.fillRect(-13,-16,1,13);a.fillRect(-13,-16,6,1);skyLamp55(a,-8,-12,.63);
 for(let k=0;k<7;k++){a.fillStyle='#ffb454a7';a.fillRect(-10+Math.sin(t*3+k)*2,5+k*1.7,4,1)}
 a.restore()
}
function dusk55(d,t){
 if(!d.horizon55)d.horizon55=vista55(d.i,village55().lights,true);
 c.drawImage(d.horizon55,0,0,360,540);
 if(!d.quiet){c.save();c.translate(0,52);river55(c,t,d.homes55,d.i*21);c.restore()}
}
let townRaf55=0;
function stream55(canvas,n,select,animate=true){
 cancelAnimationFrame(townRaf55);
 const art=vista55(n===10?9:0,village55().lights);
 const a=canvas.getContext('2d');
 let last=-Infinity,quiet=deep()||!animate;
 function draw(now){
  if(!canvas.isConnected||el('cover').hidden)return;
  if(now-last>=65&&!document.hidden){
   last=now;
   a.drawImage(art,0,0);a.save();a.scale(2,2);river55(a,quiet?0:now/1000,n);
   if(select>=0){
    const [x,y]=sites55[select];a.beginPath();a.ellipse(x,y-9,22,16,0,0,U);
    a.lineWidth=1.5;a.strokeStyle='#ffdf94';a.stroke();skyLamp55(a,x,y-32+(quiet?0:Math.sin(now*.003)*2),1)
   }
   a.restore()
  }
  if(!quiet)townRaf55=requestAnimationFrame(draw)
 }
 draw(performance.now())
}
