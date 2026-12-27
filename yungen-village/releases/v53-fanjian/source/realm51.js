// 凡间有仙门 · V51. The scene is read-only. G, the world clock and picking
// are owned by the host game. Everything below uses its own visual seed.
import { WebGLRenderer, Scene, OrthographicCamera, BufferGeometry, Float32BufferAttribute,
  DoubleSide, MeshBasicMaterial, Mesh, Group, Vector3, Color, AdditiveBlending, NormalBlending, InstancedMesh,
  Object3D, DynamicDrawUsage } from 'three';
const tau=2*Math.PI,{sin,cos,sqrt,abs}=Math;
const sine=.49,cosine=sqrt(1-sine*sine),dz=1/sine, saturated=x=>Math.min(1,Math.max(0,x));
const at=(x,y,h=0)=>[x,h,(y+h*cosine)*dz];
const $=id=>document.getElementById(id);
function rng(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
const colorLut=new Map();
function rgb(col){
 if(!colorLut.has(col)){let t=new Color(col);colorLut.set(col,[t.r,t.g,t.b])}
 return colorLut.get(col)
}
// A small triangle builder with baked lighting and vertex colors. A complete
// pavilion, its trees and cliff share one draw call, no lights or shadow maps.
class Sculpt{
 constructor(){this.p=[];this.c=[]}
 tri(a,b,c,col,light=1){
  this.p.push(...a,...b,...c);
  const [r,g,h]=rgb(col);for(let i=0;i<3;i++)this.c.push(r*light,g*light,h*light)
 }
 quad(a,b,c,d,col,k=1){this.tri(a,b,c,col,k);this.tri(a,c,d,col,k)}
 box(x,y,z,w,h,d,col){
  let v=[];for(let a of [-1,1])for(let b of [-1,1])for(let c of [-1,1])v.push([x+a*w/2,y+b*h/2,z+c*d/2]);
  for(const [a,b,c,d,k] of [[0,1,3,2,.82],[0,2,6,4,.7],[6,7,5,4,.54],[1,5,7,3,.96],[2,3,7,6,1.25],[0,4,5,1,.39]])this.quad(v[a],v[b],v[c],v[d],col,k)
 }
 drum(x,y,z,r,R,h,col,n=10,ratio=1,shade=1){
  const p=(a,r,b)=>[x+cos(a)*r,b,z+sin(a)*r*ratio];
  for(let i=0;i<n;i++){
   let a=i*tau/n,b=a+tau/n,u=p(a,R,y+h),v=p(b,R,y+h);
   this.quad(p(a,r,y),u,v,p(b,r,y),col,(.74-.24*cos(a+.5)+.09*sin(a))*shade);
   if(R>0)this.tri([x,y+h,z],u,v,col,1.16*shade)
  }
 }
 ball(x,y,z,w,h,d,col,n=7,m=4){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const pt=(u,v)=>[x+w*cos(u)*sin(v),y+h*cos(v),z+d*sin(u)*sin(v)];
   let u=i*tau/n,U=u+tau/n,v=j*Math.PI/m,V=v+Math.PI/m;
   this.quad(pt(u,v),pt(U,v),pt(U,V),pt(u,V),col,.74+.5*cos((v+V)/2)-.2*cos(u)*sin(v))
  }
 }
 beam(a,b,r,R,col,n=6){
  let d=new Vector3(...b).sub(new Vector3(...a)).normalize(),s=new Vector3(...(abs(d.y)<.96?[0,1,0]:[1,0,0])).cross(d).normalize(),t=d.clone().cross(s);
  const pt=(p,r,i)=>new Vector3(...p).addScaledVector(s,r*cos(i*tau/n)).addScaledVector(t,r*sin(i*tau/n)).toArray();
  for(let i=0;i<n;i++)this.quad(pt(a,r,i),pt(a,r,i+1),pt(b,R,i+1),pt(b,R,i),col,.84+.32*sin((i+.5)*tau/n))
 }
 ring(x,y,z,r,w,col,from=0,to=tau,n=52){
  const pt=(a,r)=>[x+r*cos(a),y,z+r*sin(a)];
  for(let i=0;i<n;i++){let a=from+(to-from)*i/n,b=a+(to-from)/n;this.quad(pt(a,r),pt(a,r+w),pt(b,r+w),pt(b,r),col)}
 }
 geometry(){let g=new BufferGeometry;g.setAttribute('position',new Float32BufferAttribute(this.p,3));g.setAttribute('color',new Float32BufferAttribute(this.c,3));g.computeBoundingSphere();return g}
 mesh(parent,opacity=1,glow=false){
  const m=new Mesh(this.geometry(),mat(opacity,glow));parent.add(m);return m
 }
}
function mat(alpha=1,glow=false){return new MeshBasicMaterial({side:DoubleSide,vertexColors:true,transparent:alpha<1||glow,opacity:alpha,depthWrite:alpha===1&&!glow,blending:glow?AdditiveBlending:NormalBlending,forceSinglePass:true})}
function group(parent,x=0,y=0,z=0){let g=new Group();g.position.set(x,y,z);parent.add(g);return g}
const gold='#ffcb68',light='#fff2c5',wood='#642832',dark='#253044',ivory='#ffefce',river='#42dcd9';
const worlds=[
 {fog:'#acd3d5',deep:'#164342',stone:'#415967',stone2:'#637885',sod:'#799752',pine:['#143f41','#1a6760','#4b9964','#a2c869'],water:'#70eee1',petal:'#ffd9bd',ring:'#aaffee',hill:'#2f6d65',gem:'#40e1cc',dragon:['#0d656a','#59dfcb','#f9df9a']},
 {fog:'#afa2ed',deep:'#2e295b',stone:'#464579',stone2:'#635993',sod:'#496493',pine:['#342a6d','#3563ad','#3aafbb','#88efed'],water:'#92afff',petal:'#a9f6ff',ring:'#9ffaff',hill:'#4a4d89',gem:'#c4a3ff',dragon:['#502fa0','#a6abff','#9ffdfa']},
 {fog:'#ffeac1',deep:'#785379',stone:'#856d88',stone2:'#947d97',sod:'#e6bf7b',pine:['#963c50','#cb4e44','#ff9546','#ffda87'],water:'#ffedab',petal:'#ffe3b4',ring:'#fff1a1',hill:'#b27a89',gem:'#ffc251',dragon:['#c55d30','#ffcb5a','#fff3d6']}
];
const roofs=[['#143b46','#27767b','#49aca1'],['#6b2033','#b93a32','#e76b35'],['#293262','#465db1','#7bace1']];
// Four ruled, flared Chinese roof faces. Ridge caps, gilded tile ends and
// alternating seam strips give silhouette detail even at 50% map scale.
function roof(o,x,y,z,w,h,dye){
 let [low,mid,hi]=dye;
 for(let side=0;side<4;side++){
  const a=side*tau/4;
  function pt(u,v,dy=0){
   let r=w*(.12+.88*v),X=u*r,Z=r;
   return [x+X*cos(a)+Z*sin(a),y+h*((1-v)**1.95+.31*Math.pow(abs(u),3)*v*v+.09*v**5)+dy,z+Z*cos(a)-X*sin(a)]
  }
  for(let n=0;n<14;n++){
   let u=(n-7)/7,U=u+1/7;
   for(let j=0;j<4;j++){
    let v=j/4,V=(j+1)/4;
    o.quad(pt(u,v),pt(U,v),pt(U,V),pt(u,V),n%2?mid:hi,[.88,.53,.62,1.1][side]*(j===3?.84:1))
   }
   for(let [b,t,col] of [[-3.1,-1.4,low],[-1.4,.15,gold]])o.quad(pt(u,1,b),pt(U,1,b),pt(U,1,t),pt(u,1,t),col)
  }
  for(let j=0;j<5;j++)o.beam(pt(-1,j/5,1),pt(-1,(j+1)/5,1),.92,.9,gold,4);
  let A=pt(-1,1),B=pt(-1,1,5);o.beam(A,B,1.5,.04,gold);
  o.ball(A[0],A[1]-4,A[2],1.7,2.1,1.7,'#ff6043',6,3)
 }
 o.box(x,y+h,z,w*.28,1.5,w*.28,gold)
}
function temple(o,x,y,z,w,stories,j){
 let h=y,stone='#bdc0ad';
 o.box(x,y+1,z,w*1.7,3,w*1.65,dark);o.box(x,y+3,z,w*1.65,2,w*1.62,stone);h+=4;
 for(let i=0;i<stories;i++){
  let r=w*(1-i*.16),s=r*.6,H=i?13:21;
  o.box(x,h+H*.5,z,s*2,H,s*2,wood);
  for(let side=0;side<4;side++){
   let a=side*tau/4;
   function part(u,Y,v,width,height,depth,col){
    o.box(x+u*cos(a)+v*sin(a),h+Y,z+v*cos(a)-u*sin(a),side%2?depth:width,height,side%2?width:depth,col)
   }
   part(0,H*.5,s+.3,2*s,H-3,1,'#edbc87');
   part(0,H*.48,s+.8,2*s-2,H*.68,1,'#4a2530');
   for(let k=-2;k<=2;k++){
    part(k*s*.35,H*.5,s+1.7,s*.26,H*.47,.9,k===0&&!i?dark:'#ffbb4c');
    part(k*s*.35,H*.5,s+2.3,.62,H*.49,.6,wood)
   }
   for(let n of [-1,1,-.36,.36]){
    part(n*(s+2),H*.5,s+2.5,2.8,H+1,2.8,'#a43429');
    part(n*(s+2),H-2,s+2.8,3.5,2,3.6,gold)
   }
   part(0,H,s+2,2*s+11,3,4,wood);
   part(0,H-1.4,s+3,2*s+12,.8,5,gold)
  }
  h+=H;roof(o,x,h,z,r,r*.52,roofs[j]);h+=r*.34;
 }
 h+=w*.11;o.drum(x,h,z,2.4,.22,w*.42,gold,7);o.ball(x,h+w*.15,z,2.7,2.9,2.7,light)
}
function tree(o,x,y,z,k,p,r,flower=false){
 o.drum(x+1.4*k,y+.12,z,k*6.7,k*6.7,.13,'#475849',7,.75);
 let lean=(r()-.5)*10;let c=flower?['#8a3659','#d85678','#ff99b0','#ffd4c9']:p.pine;
 let top=[x+lean*k,y+23*k,z];o.beam([x,y,z],top,2.6*k,1.05*k,'#573039');
 for(let i=0;i<5;i++){
  let a=i*2.38+r(),b=(13-i*1.8)*k,X=top[0]+cos(a)*b,Z=z+sin(a)*b,Y=y+(12+i*4)*k;
  o.beam([x+lean*k*.4,Y-9*k,z],[X,Y,Z],1.3*k,.5*k,wood,4);
  let w=(10+r()*4)*k;
  if(flower){
   o.ball(X,Y,Z,w,w*.75,w*.87,c[i%2+1],6,3);o.ball(X+2*k,Y+5*k,Z,w*.77,w*.49,w*.69,c[2+i%2],6,3)
  }else{
   o.drum(X,Y-3*k,Z,w,w*.4,k*7,c[i%2+1],7,.81);o.drum(X,Y+1*k,Z,w*.71,.2,6*k,c[2+i%2],7,.85)
  }
 }
}
function lantern(o,x,y,z,k=1){
 o.drum(x,y,z,2.8*k,2*k,3*k,dark,6);o.drum(x,y+2*k,z,1.1*k,.9*k,8*k,wood,6);
 o.box(x,y+11*k,z,4*k,5.5*k,4*k,'#ff9b38');o.box(x,y+11*k,z,2.5*k,4.8*k,4.4*k,light);
 o.drum(x,y+14*k,z,4.5*k,0,3*k,dark,6)
}
function sword(o,x,y,z,s,col){
 let p=(a,b,c)=>[x+s*a,y+b*s,z+c*s];
 for(let i of [-1,1]){o.tri(p(0,0,0),p(i*2.5,19,0),p(0,27,i*1.3),i>0?col:'#f8fffb');o.tri(p(i*2.5,19,0),p(i*2,27,0),p(0,27,i*1.3),col)}
 o.box(x,y+28*s,z,11*s,1.8*s,2.4*s,gold);o.box(x,y+32*s,z,2.1*s,8*s,2.1*s,wood);o.ball(x,y+36*s,z,1.5*s,1.7*s,1.5*s,gold)
}
function seal(o,r,col,count=8){
 o.ring(0,0,0,r,.8,col);o.ring(0,0,0,r*.8,1,col);
 for(let i=0;i<count;i++){
  let a=i*tau/count,b=a+tau/count;
  o.ring(0,0,0,r*.92,1.45,col,a+.04,b-.18,6);
  const P=(u,v)=>[r*v*cos(u),0,r*v*sin(u)];
  o.quad(P(a,.77),P(a+.065,.95),P(a,1.15),P(a-.065,.95),col);
  o.beam(P(a,.79),P(a+tau*3/count,.79),.38,.38,col,3)
 }
}
function island(parent,j,p,level,realm){
 const r=rng(311+j*173+realm*200),o=new Sculpt(),R=j===1?94:87;
 // tiered stone columns, grass lip, moss and undercuts
 o.drum(0,-86,0,13,R-6,78,p.stone,14,.89);o.drum(0,-12,0,R-6,R,12,p.sod,18,.89);
 for(let i=0;i<35;i++){
  let a=i*tau/35,q=R-11+r()*7,x=q*cos(a),z=q*.87*sin(a),l=18+r()*34+sin(3*a)*9,H=10+r()*8;
  o.drum(x,-l,z,H*.31,H,l-4,i%3?p.stone:p.stone2,6,.94,.74+r()*.44);
  o.drum(x,-8,z,H*1.05,H*.88,7,p.sod,6);
  if(i%5===0)o.drum(x,-l-7,z,.1,3,9,p.gem,5)
 }
 o.drum(0,-1,0,R*.75,R*.72,1.7,'#a7a780',14,.83);
 o.drum(0,.8,0,R*.62,R*.6,1,'#d8c9a6',14,.87);
 o.drum(j===1?6:-7,1.82,-10,j===1?44:37,j===1?44:37,.09,'#958a72',11,.85);
 o.drum(j===1?5:-9,1.92,-10,j===1?38:32,j===1?38:32,.04,'#776e58',12,.88);
 for(let n=0;n<7;n++)o.box(0,1.6-n*.25,32+n*6,27+n*.68,1.6,5.8,n%2?'#b3aa92':'#f1e3bf');
 for(let i=0;i<12;i++){
  let a=i*2.4;let q=R*(.67+r()*.24);
  if(sin(a)>.32&&abs(cos(a))<.66)continue;
  tree(o,cos(a)*q,0,sin(a)*q*.8,.69+r()*.7,p,r,(i+j)%3===1||j===2&&i%2===0)
 }
 for(let n of [-1,1]){lantern(o,n*18,2,45,1.15);lantern(o,n*35,2,30)}
 temple(o,j===1?0:-13,2,-12,j===1?36:31,j===1?2:1,j);
 if(j===0){
  o.drum(37,1,15,17,18,3,dark);o.drum(37,4,15,15,15,1,river);sword(o,37,6,15,1.35,'#5ef0e2')
 }else if(j===1){
  for(let i of [-1,1]){o.drum(41*i,1,28,7,11,9,'#51414a',8);o.drum(41*i,10,28,12,10,2,gold);o.ball(41*i,14,28,6.3,6,6.3,'#ff8639')}
 }else{
  o.drum(37,1,13,19,15,6,'#435978');o.drum(37,7,13,14,11,2,gold);o.drum(37,11,13,0,8,12,'#5475cc',6);o.drum(37,23,13,8,.2,12,'#aaf6ff',6)
 }
 for(let i=0;i<Math.min(5,Math.max(0,level-1));i++)lantern(o,25+i*8,0,-51,1.4);
 o.mesh(parent);
 const flow=new Sculpt,stream=new Sculpt;let xx=j===2?-30:27;
 for(let i=0;i<9;i++){
  let x=xx+i*1.75,t=51+r()*36,z=R*.84-i*.56;
  flow.quad([x,0,z-9],[x+1.9,0,z-9],[x+1.9,-6,z+9],[x,-6,z+9],p.water);
  flow.quad([x,-6,z+9],[x+1.9,-6,z+9],[x+1.9,-t,z+12],[x,-t,z+12],i%2?p.water:'#d8ffff');
  for(let n=0;n<3;n++)stream.box(x,-16-n*15-r()*6,z+11+n,1.18,5+r()*5,1,'#efffff')
 }
 flow.mesh(parent,.65);let fall=stream.mesh(parent,.82,true);
 const halo=new Sculpt;seal(halo,j===1?45:42,[river,gold,'#7fcbff'][j]);let aura=halo.mesh(parent,.74,true);aura.position.y=3;
 const runes=new Sculpt();
 for(let i=0;i<5;i++){
  let a=tau*i/5;if(j===0)sword(runes,38*cos(a),0,38*sin(a),.55,p.water);
  else{runes.ball(36*cos(a),0,36*sin(a),1.9,3.8,1.9,j===1?gold:'#aeebff',5,2)}
 }
 let spin=runes.mesh(parent);
 return {parent,fall,aura,spin}
}
// The V50 hand-painted vistas remain on the far plane. Composite once, not
// every frame, and keep the interaction plane free of perspective distortion.
function scenery(scene,env,p){
 const tile=backing,W=env.low?864:1296,H=W*1.5;
 tile.width=W;tile.height=H;const q=tile.getContext('2d',{alpha:false});
 const top=env.top,off=-top,d=W/720,k=env.p;
 q.setTransform(d,0,0,d,180*d,off*d);
 function fill(y,h,stops){
  let g=q.createLinearGradient(0,y,0,y+h);
  stops.forEach(([i,c])=>g.addColorStop(i,c));q.fillStyle=g;q.fillRect(-180,y,720,h);
 }
 q.fillStyle=p.fog;q.fillRect(-180,top,720,1080);
 q.drawImage(env.sky,k*512+2,0,508,485,-180,top,720,690);
 fill(top,593,[[0,p.fog+'0a'],[.16,p.fog+'47'],[.44,p.fog+'a0'],[.72,p.deep+'a5'],[1,p.deep]]);
 const a=env.field.height/3;
 if(k===2)q.drawImage(env.sky,1026,516,508,506,-180,337,720,529);
 else q.drawImage(env.field,0,env.zone*a+3,env.field.width,a-6,-180,337,720,529);
 fill(337,531,[[0,p.deep],[.16,p.deep+'55'],[.56,p.deep+(k?'64':'2c')],[1,p.deep+'86']]);
 // Natural vignette and a light break in the clouds above the pill pavilion.
 const sun=q.createRadialGradient(134,top+82,8,134,top+82,210);
 sun.addColorStop(0,k===1?'#fff0ff9d':'#ffeeb2ad');sun.addColorStop(1,'#ffeac000');
 q.fillStyle=sun;q.fillRect(-180,top,720,350);
 let mist=rng(181);
 for(let j=0;j<50;j++){
  let xx=-180+mist()*720,yy=105+mist()*180,w=40+mist()*92;
  q.save();q.translate(xx,yy);q.scale(1,.23);
  let tone=q.createRadialGradient(0,0,0,0,0,w);tone.addColorStop(0,p.fog+'70');tone.addColorStop(1,p.fog+'00');
  q.fillStyle=tone;q.fillRect(-w,-w,2*w,2*w);q.restore()
 }
 // The 2D canvas can safely display local images even in sandboxes that prevent
 // WebGL from sampling those images. Only our own procedural geometry enters GL.
 q.resetTransform();
 camera.left=-360;camera.right=360;camera.top=325-env.top;camera.bottom=camera.top-1080;camera.updateProjectionMatrix();
 renderer.setSize(W,H,false);
 renderer.render(scene,camera);
 q.drawImage(canvas,0,0,W,H);
 scene.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose()});
 scene.clear()
}
function offsetFar(e){
 let a=2*e.z;
 backing.style.transform='translate('+(-(e.left+180)*e.z/360*100)+'%,'+(-(e.cam-e.top)*e.z/540*100)+'%) scale('+a+')';
}
function approach(o,x,y){
 let last=null;
 const n=56;
 for(let i=0;i<=n;i++){
  let t=i/n,X=x+(180-x)*t+sin(t*6.28)*sin(t*3.14)*17,Y=y+(265-y)*t;
  if(i<5||i>54)continue;
  let len=(265-y)/n*dz+.5,angle=Math.atan2(180-x+cos(t*tau)*74,(265-y)*dz);
  let v=(a,b,h)=>[X+a*cos(angle)+b*sin(angle),h,Y*dz+b*cos(angle)-a*sin(angle)];
  let L=len*.51,q=11+2*sin(t*3.14);
  o.quad(v(-q,-L,0),v(q,-L,0),v(q,L,0),v(-q,L,0),i%2?'#b68f69':'#d8b485');
  o.quad(v(-q,L,0),v(q,L,0),v(q,L,-3),v(-q,L,-3),'#67413b');
  if(i%4===0){
   let now=[-1,1].map(s=>v(s*q,0,8));
   now.forEach((p,j)=>{
    o.beam(v(j?q:-q,0,-2),p,1.3,1.3,wood,5);
    o.ball(...p,1.5,1.5,1.5,gold,4,2);
    if(last)o.beam(last[j],p,.78,.78,'#daaa62',4)
   });last=now
  }
 }
}
function gate(parent,p,k){
 const o=new Sculpt;
 // Hanging terrace and the lower ceremonial arch.
 o.drum(0,-32,-59,49,92,29,p.stone,10,1.12);
 o.drum(0,-4,-59,91,93,5,'#899684',10,1.12);
 o.drum(0,1,-59,87,87,1.4,'#c4bfa5',10,1.12);
 o.ring(0,3,-74,40,2,wood);
 for(let i=0;i<7;i++)o.box(0,3-i*2.15,20+5.5*i,96+i*4,2.6,6,i%2?'#b9b4a0':'#7d8b88');
 for(let side of [-1,1]){
  for(let z of [-18,12]){
   let x=side*40;
   o.box(x,5,z,13,9,13,dark);o.box(x,10,z,14,2,14,ivory);
   o.drum(x,10,z,4.8,4.1,45,'#af2929');
   for(let y of [13,44,52])o.drum(x,y,z,5.2,5.2,2,gold);
  }
  lantern(o,side*56,-1,38,1.5);
  o.beam([side*53,56,6],[side*53,43,6],.45,.45,wood);
  o.ball(side*53,37,6,5,7,5,'#ff5233');o.ball(side*53,37,8,3.6,5,4,light);
  o.beam([side*53,30,6],[side*53,21,6],1.4,.6,gold)
 }
 o.box(0,56,0,116,7,36,wood);o.box(0,50,0,106,2,34,gold);o.box(0,54,19,31,14,3,gold);o.box(0,54,21,29,12,2,dark);
 // shallow canopy over the portal
 let cap=new Sculpt();roof(cap,0,0,0,62,23,roofs[k===2?1:k===1?2:0]);
 const mesh=cap.mesh(parent);mesh.position.y=59;mesh.scale.z=.43;
 o.mesh(parent)
}
function grove(scene,p,k){
 let o=new Sculpt,r=rng(71+k);
 for(let side of [-1,1])for(let i=0;i<30;i++){
  let y=-214+65+i*35+r()*25,x=180+side*(332+r()*46-32*cos(y*.02)),z=y*dz;
  if(y<350){
   let w=27+r()*30;
   o.drum(x,-84,z,w*.76,w,96+r()*38,p.stone,7,.9);
   o.drum(x,17,z,w,w*.93,7,p.hill,7);tree(o,x,24,z,1.35+r(),p,r,i%6===1)
  }else{
   o.ball(x,-8,z,18+r()*14,25,27,p.stone2,5,3);tree(o,x,4,z,1+r()*.94,p,r,i%5===1)
  }
 }
 for(let side of [-1,1]){
  for(let j=0;j<4;j++){
   let x=180+side*(85+61*j),z=(312+cos(j*2)*17)*dz;
   o.drum(x,-56,z,34,59,62,p.stone2,9,1.34);o.drum(x,5,z,60,55,3,p.hill,9,1.4);
   for(let a=0;a<3;a++)tree(o,x+r()*42-21,8,z-a*18,.8+r()*1.25,p,r,j%3===1);
   lantern(o,x,7,z+48,1.5);
   if(k===1)o.drum(x+26,8,z+21,7,.1,48+r()*39,p.gem,5);
   if(k===2&&j===2)temple(o,x,10,z-25,26,2,1);
  }
 }
 o.mesh(scene)
}
function flock(parent,p){
 const root=group(parent),body=new Sculpt();
 body.ball(0,0,0,7,2.8,3,ivory);body.beam([4,0,0],[14,2,0],1.6,1,ivory);body.ball(14,2,0,2.3,1.6,1.6,'#fa5141');body.beam([15,2,0],[21,2,0],1,.05,dark);
 body.beam([-4,1,0],[-13,0,0],2,.3,dark);body.mesh(root);
 const wings=[];
 for(let i of [-1,1]){
  let o=new Sculpt;o.tri([-6,1,0],[5,1,0],[2,2,i*15],ivory);o.tri([-6,1,0],[2,2,i*15],[-6,2,i*13],ivory);
  for(let a=0;a<5;a++)o.tri([3-a*2,1,i*10],[-1-a*2,1,i*11],[-4-a*2,3,i*(21-a*1.1)],a>1?dark:ivory);
  wings.push(o.mesh(root))
 }
 return {root,wings}
}
// Instancing keeps fireflies and spell geometry independent of troop count.
function copies(root,o,limit,alpha=1,glow=false){
 const m=new InstancedMesh(o.geometry(),mat(alpha,glow),limit),tmp=new Object3D;
 m.instanceMatrix.setUsage(DynamicDrawUsage);m.frustumCulled=false;root.add(m);
 let i=0;
 return {mesh:m,start(){i=0},put(x,y,z,a,b,c,k,l=k,d=k){
  if(i>=limit)return;
  tmp.position.set(x,y,z);tmp.rotation.set(a,b,c);tmp.scale.set(k,l,d);tmp.updateMatrix();m.setMatrixAt(i++,tmp.matrix)
 },end(){m.visible=i>0;m.count=i;m.instanceMatrix.needsUpdate=true}}
}
function dragon(scene,p){
 const head=new Sculpt,body=new Sculpt,fin=new Sculpt;
 let [jade,scale,accent]=p.dragon;
 head.ball(-4,0,0,14,12,11,jade,10,6);head.ball(7,-2,0,12,7,8,scale,9,5);
 head.ball(9,-6.6,0,10,2.5,7,accent);head.ball(14,0,0,5,4,7,jade);
 for(let i of [-1,1]){
  head.ball(4,4,8*i,4,3,2,ivory);head.ball(6,4,9*i,1.8,2,1.5,dark);
  head.beam([-7,6,6*i],[-19,18,13*i],3,1.5,accent);head.beam([-19,18,13*i],[-29,22,14*i],1.5,.03,gold);
  head.beam([-16,15,10*i],[-18,23,10*i],1.25,.05,accent);
  for(let j=0;j<3;j++)head.beam([-4,1-j*3,i*8],[-25+j*4,7-j*6,i*(18-j)],5-j,.05,j===1?accent:scale,5);
  let last=[15,-2,5*i];for(let n=1;n<=12;n++){let to=[16-3*n,2+4*sin(n*.65),i*(5+n*2)];head.beam(last,to,1-n*.05,.93-n*.05,light,4);last=to}
 }
 head.beam([0,7,0],[-18,16,0],5,.1,scale);
 body.ball(0,0,0,1.36,1,1,jade,7,4);body.ball(0,-.38,0,1.3,.71,.87,accent,7,3);
 body.beam([0,.64,0],[-1.13,1.9,0],.46,.04,scale,5);
 for(let i of [-1,1])body.beam([0,.19,i*.72],[-1.1,.28,i*1.18],.42,.05,scale,4);
 fin.beam([0,0,0],[-17,6,0],3,.1,gold,6);for(let i of [-1,1])fin.beam([0,0,0],[-14,1,7*i],2,.1,scale);
 const root=group(scene),face=head.mesh(root),back=copies(root,body,28),tip=fin.mesh(root);
 return (t,quiet)=>{
  root.visible=!quiet;if(quiet)return;
  const x0=((t*25+364)%1160)-400;
  const pos=i=>{let x=x0-i*7;return at(x,163+31*sin(.024*x-t*.82)+18*cos(x*.01)+11*sin(t*.81+i*.4),68+6*cos(t+i*.3))};
  let a=pos(0);face.position.set(...a);face.rotation.y=-.38*cos(t*.54);face.rotation.z=.19*sin(t);
  back.start();for(let i=1;i<=28;i++){let b=pos(i),r=7.8*(1-(i/32)**2);back.put(...b,0,-Math.atan2(a[2]-b[2],7),Math.atan2(a[1]-b[1],7),Math.hypot(a[2]-b[2],7)*.66,r,r);a=b}
  back.end();tip.position.set(...a)
 }
}
function effects(scene,p){
 const marks=new Sculpt();marks.ring(0,0,0,1,.045,'#ff4e4b');marks.ring(0,0,0,.84,.08,'#ffaf4e',0,2.4,14);marks.ring(0,0,0,.84,.08,'#ffaf4e',3.14,5.54,14);
 const s=new Sculpt;sword(s,0,0,0,1,'#79ebff');
 const a=new Sculpt;a.ring(0,0,0,1,.045,p.ring);a.ring(0,0,0,.91,.027,ivory);for(let i=0;i<8;i++)a.ring(0,0,0,.82,.05,p.ring,tau*i/8,tau*i/8+.5,7);
 const seed=new Sculpt;seed.ball(0,0,0,1,1.7,1,p.petal,4,2);
 const fire=copies(scene,seed,126,.81,true),blades=copies(scene,s,72),circles=copies(scene,a,36,.8,true),danger=copies(scene,marks,16,.87);
 const dots=Array.from({length:98},(_,i)=>[(i*233)%720-180,(i*71)%1080-214,1+(i%5)*.29]);
 return (e,t)=>{
  let visible=(x,y,l)=>x>e.left-l&&x<e.left+360/e.z+l&&y>e.cam-l&&y<e.cam+540/e.z+l;
  fire.start();blades.start();circles.start();danger.start();
  for(let g of e.groups)if(g.type===2||g.id===e.mark){
   let x=g.x,y=g.y;if(!visible(x,y,95))continue;
   let q=g.id===e.mark?circles:danger;q.put(x,1,y*dz,0,t*.52,0,42+sin(t*2+g.id)*2);
  }
  if(!e.quiet){
   if(!e.low)for(let [x,y,s] of dots){
    y=e.top+((y-e.top+2200-t*6*s)%1080);if(!visible(x,y,30))continue;
    fire.put(x+8*cos(t+y),1,y*dz,0,t+x,t*.8+x,s*(.68+sin(y+t*2)*.32))
   }
   for(let f of e.fronts)if(f.phase==='交战'){
    for(let m of f.mob)if(m.hp>0&&visible(m.x,m.y,132)){
     if(m.type===2)danger.put(m.x,0,m.y*dz,0,2*t,0,55+8*sin(4*t));
     if(m.attack>0){
      let h=e.people[m.target];if(h)danger.put(h.x,1,h.y*dz,0,-5*t,0,18+19*saturated(m.attack/.48))
     }
    }
    for(let id of f.team){
     let h=e.people[id];if(!h||h.hp<=0||!visible(h.x,h.y,75))continue;
     let m=f.mob[h.targetId]||f.mob.find(v=>v.hp);
     if(!m)continue;
     let u=h.anim>0&&h.duration?saturated(1-h.anim/h.duration):0;
     circles.put(h.x,0,h.y*dz,0,-t*2,0,13+sin(u*Math.PI)*7);
     if(h.action===3&&u>0){
      let r=sin(Math.PI*u)*38+8;
      circles.put(m.x,1,m.y*dz,0,5*t,0,r);
      for(let j=0;j<5;j++){
       let a=j*tau/5+u*3;fire.put(m.x+cos(a)*r,7+sin(u*Math.PI)*28,m.y*dz+sin(a)*r,0,a,.35,2,18,2)
      }
     }
     if(u>0&&h.action===2||h.lv>=1){
      let thrust=h.action===2?saturated((u-.08)*2.7)*saturated((.95-u)*4):0;
      for(let j=0;j<3;j++){
       let b=t*2+tau/3*j,r=19*(1-thrust)+9*thrust;
       let x=h.x+(m.x-h.x)*thrust+r*cos(b),z=(h.y+(m.y-h.y)*thrust)*dz+sin(b)*r;
       blades.put(x,9+sin(b)*6+sin(Math.PI*thrust)*28,z,0,-b,.18+.7*thrust,.56)
      }
     }
    }
   }
   for(let a of e.hits){
    let u=(e.clock-a.t)/.29;if(u<0||u>1||a.w!==e.p||a.z!==e.region)continue;
    let r=9+36*u;circles.put(a.x,0,(a.y+16)*dz,.25*sin(a.a),u*3,0,r);
    for(let j=0;j<5;j++){
     let b=j*tau/5+a.a;fire.put(a.x+cos(b)*r,4+22*sin(Math.PI*u)+j*3,(a.y+17)*dz+sin(b)*r,0,b,u*4,2,7*(1-u),2)
    }
   }
  }
  for(let a of [fire,blades,circles,danger])a.end()
 }
}
function build(scene,e){
 let p=worlds[e.p],still=new Scene();grove(still,p,e.p);
 let way=new Sculpt();
 const towers=e.peaks.map(([x,y],j)=>{
  let X=180+(x-180)*.72,Y=340+(y-340)*.72;
  approach(way,X,Y);
  const g=group(scene,X,0,Y*dz);
  return island(g,j,p,e.levels[j]||1,e.p)
 });
 way.mesh(still);
 gate(group(still,180,0,331*dz),p,e.p);scenery(still,e,p);
 const g=new Sculpt;seal(g,81,p.ring);const aura=g.mesh(scene,.27,true);aura.position.set(180,0,601*dz);
 const birds=Array.from({length:3},()=>flock(scene,p)),long=dragon(scene,p),fx=effects(scene,p);
 return env=>{
  const t=env.quiet?0:env.clock;
  let offset=env.left+180/env.z-180;
  towers.forEach(({parent,fall,aura,spin},i)=>{
   parent.rotation.y=[.25,0,-.22][i]+env.angle+.07*sin(t*.46+2*i)+offset*.001;
   parent.position.y=env.quiet?0:2.1*sin(1.05*t+i*2);
   spin.rotation.y=t*(i===1?.66:1.4);spin.position.y=14+sin(1.9*t+i)*3;
   fall.position.y=-((t*35)%15);aura.rotation.y=-t*.29
  });
  aura.rotation.y=.12*t;long(t,env.quiet||env.low);
  birds.forEach(({root,wings},i)=>{
   root.visible=!env.low;
   root.position.set(...at(((t*34+485-i*26)%850)-260,(-39+20*sin(t*.84))+17*i,62));
   root.rotation.y=.27;wings.forEach((w,j)=>w.rotation.x=(j?1:-1)*sin(t*4-i*.8)*.82)
  });
  fx(env,t)
 }
}
let renderer,scene3,camera,animate,canvas,backing,stamp='',lastPaint=-1e5,broken=false,active=false,angle=0,mode='auto',force=true,loss=false;
try{mode=localStorage.getItem('fjxm_visual_51')==='classic'?'classic':'auto'}catch{}
function disposeWorld(){
 if(!scene3)return;
 scene3.traverse(a=>{if(a.geometry)a.geometry.dispose();if(a.material){if(a.material.map)a.material.map.dispose();a.material.dispose()}if(a.isInstancedMesh)a.dispose()});
 scene3.clear();animate=null;stamp=''
}
function init(){
 canvas=document.createElement('canvas');canvas.id='landscape51';canvas.setAttribute('aria-hidden','true');
 const attrs={antialias:false,alpha:true,depth:true,powerPreference:'high-performance',stencil:false,preserveDrawingBuffer:false};
 let gl=canvas.getContext('webgl2',attrs);if(!gl){broken=true;return false}
 renderer=new WebGLRenderer({canvas,context:gl,...attrs});
 renderer.setPixelRatio(1);renderer.setClearColor(0x000000,0);
 scene3=new Scene();camera=new OrthographicCamera(-360,360,540,-540,1,5800);
 camera.position.set(180,2650*sine,325*dz+2650*cosine);camera.lookAt(180,0,325*dz);
 canvas.addEventListener('webglcontextlost',ev=>{ev.preventDefault();loss=true;hide();if(window.relay51)window.relay51.redraw()});
 canvas.addEventListener('webglcontextrestored',()=>{loss=false;force=true;if(window.relay51)window.relay51.redraw()});
 backing=document.createElement('canvas');backing.id='far51';backing.setAttribute('aria-hidden','true');$('scene').before(backing,canvas);return true
}
function buttonState(){
 const btn=$('view51'),toggle=$('change51');
 if(!btn)return;
 const v=broken||loss||mode==='classic'?'2D':'3D';
 if(btn.textContent!==v)btn.textContent=v;
 if(btn.dataset.mode===v&&toggle.dataset.on===String(active)&&toggle.disabled===(broken||loss))return;toggle.dataset.on=String(active);btn.dataset.mode=v;toggle.textContent=broken||loss?'当前设备仅支持经典画面':mode==='classic'?'启用三维':'经典画面';
 toggle.disabled=broken||loss;$('yaw51').disabled=!active;$('yawbox51').hidden=!active
}
function hide(){
 if(canvas&&!canvas.hidden)canvas.hidden=true;if(backing&&!backing.hidden)backing.hidden=true;
 if(active||broken||loss){active=false;buttonState()}
 return false
}
function layout(e){
 // Some WebViews send image dimensions before any pixels are available.
 if(e.blocked||!e.sky.complete||!e.field.complete||!e.sky.naturalWidth||!e.field.naturalWidth||mode==='classic'||broken||loss)return hide();
 try{
  if(!renderer&&!init())return hide();
  const key=[e.p,e.zone,+!!e.low,...e.levels].join(':'),view=[e.z,e.cam,e.left,e.low,e.quiet,e.slow>80,angle].join(':');
  const ms=performance.now();
  if(active&&stamp===key&&view===layout.view&&!force&&ms-lastPaint<1000/(e.low?15:e.quiet?12:e.slow>80?20:30)-1)return true;
  if(stamp!==key){disposeWorld();animate=build(scene3,e);stamp=key}
  offsetFar(e);let w=e.low?540:e.slow>80?648:864;
  if(canvas.width!==w)renderer.setSize(w,w*1.5,false);
  camera.left=e.left-180;camera.right=camera.left+360/e.z;
  camera.top=325-e.cam;camera.bottom=camera.top-540/e.z;camera.updateProjectionMatrix();
  e.angle=angle;animate(e);renderer.render(scene3,camera);
  if(!active){backing.hidden=false;canvas.hidden=false;active=true;buttonState()}
  lastPaint=ms;force=false;layout.view=view;
  return true
 }catch(err){
  broken=true;console.warn('三维场景已切换为经典画面',err);return hide()
 }
}
function install(){
 const panel=$('lens51'),view=$('view51');
 const apply=()=>{force=true;window.relay51.redraw();buttonState()};
 function open(on){
  panel.hidden=!on;view.setAttribute('aria-expanded',String(on));
  $('map').classList.toggle('viewing51',on);
  if(on)buttonState()
 }
 view.onclick=()=>open(panel.hidden);$('exit51').onclick=()=>open(false);
 $('yaw51').oninput=ev=>{angle=Number(ev.target.value)*Math.PI/180;apply()};
 $('change51').onclick=()=>{
  mode=mode==='classic'?'auto':'classic';
  try{localStorage.setItem('fjxm_visual_51',mode)}catch{}
  if(mode==='classic'&&renderer){disposeWorld();renderer.renderLists.dispose();backing.width=1;backing.height=1;renderer.setSize(1,1,false)}
  apply()
 };
 panel.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{
  let j=Number(b.dataset.look);
  if(j===-1){angle=0;$('yaw51').value='0';open(false)}
  if(j===3)open(false);
  window.relay51.visit(j)
 });
 $('scene').addEventListener('pointerdown',()=>open(false),{passive:true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)open(false)});
 buttonState()
}
window.Pavilion51={layout,install,get active(){return active},get state(){return {active,mode,broken,loss,angle,rev:51,objects:renderer?.info.render.calls,triangles:renderer?.info.render.triangles,geometries:renderer?.info.memory.geometries}}};
