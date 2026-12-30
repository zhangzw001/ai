// Tiny canvas atlas local to one visit. Smooth radius changes use a single template.
// An old WebView that drops its 2D context can still use the vector path.
function stamp54(id,edge,draw){
 const d=live;
 if(!d||d.rawCanvas54)return null;
 d.stamps??=new Map();
 let a=d.stamps.get(id);
 if(a)return a;
 if(d.stamps.size>=26)return null;
 const previous=c;
 try{
  a=document.createElement('canvas');
  const scale=G.lowPower22?1.5:2;
  a.width=a.height=Math.ceil(edge*scale);
  c=a.getContext('2d');
  if(!c){d.rawCanvas54=true;return null}
  c.setTransform(scale,0,0,scale,a.width/2,a.height/2);
  c.lineJoin='round';c.lineCap='round';
  draw();
  a.addEventListener('contextlost',()=>{d.rawCanvas54=true;d.stamps.clear()},{once:true});
  d.stamps.set(id,a);
  return a
 }finally{c=previous}
}
function blade52(x,y,a,k,col){
 const s=stamp54('blade'+col,56,()=>swordPath54(0,0,0,1.2,col));
 if(!s)return swordPath54(x,y,a,k,col);
 const r=28*k/1.2;
 c.save();c.translate(x,y);c.rotate(a);c.drawImage(s,-r,-r,r*2,r*2);c.restore()
}
function glyph52(x,y,r,t,col,light=false){
 const nominal=r>100&&r<150?140:r,edge=2*(nominal+6);
 const rim=stamp54('rim'+col+nominal+light,edge,()=>rim54(nominal,col,light));
 c.save();c.translate(x,y);c.rotate(t*.16);c.globalAlpha*=.68;
 if(rim){const side=edge*r/nominal;c.drawImage(rim,-side/2,-side/2,side,side)}
 else rim54(r,col,light);
 c.rotate(-.5*t);
 circle52(0,0,r*.52,col+'99',.8);
 if(!light)for(let i=0;i<12;i++){let s=i*U/12;glint39(Math.cos(s)*r*.52,Math.sin(s)*r*.52,i%3?1:3,col)}
 c.restore()
}
// Keep bright details away from the actual hit marker. Silhouettes communicate
// the eight different skills without adding floating text over a hostile shot.
function signature54(d,t,x,y,col){
 if(d.quiet||t>.85)return;
 const r=14+28*Math.min(1,t*3),k=d.style54;
 c.save();c.translate(x,y-18);c.globalAlpha*=Math.min(.82,(.85-t)*2.4);
 if(k===0){
  for(let i=0;i<4;i++){let a=t*3+i*U/4;blade52(r*Math.cos(a),r*Math.sin(a),a+1.57,.66,col)}
 }else if(k===1){
  poly52(0,0,r,6,U/12,col,2);poly52(0,0,r*.81,6,U/12,white,.8)
 }else if(k===2){
  for(let i=-1;i<=1;i++)ray39([[i*22,-71],[i*23-7,-46],[i*25+2,-48],[i*21,-21]],col,2)
 }else if(k===3){
  for(let i=0;i<5;i++){let a=t*5+i*U/5;poly52(r*Math.cos(a),r*Math.sin(a),6,4,a,col,1.65)}
 }else if(k===4){
  poly52(0,0,r,3,t,col,1.6);poly52(0,0,r,3,t+Math.PI,col,1.6)
 }else if(k===5){
  for(let i=0;i<8;i++){let a=t*3+i*U/8;glint39(r*Math.cos(a),r*Math.sin(a),4,col)}
 }else if(k===6){
  for(let i=0;i<6;i++){c.rotate(U/6);c.beginPath();c.moveTo(0,-21);c.quadraticCurveTo(15,-27,0,-r);c.quadraticCurveTo(-15,-27,0,-21);c.strokeStyle=col;c.lineWidth=1.45;c.stroke()}
 }else{
  circle52(0,0,r,col,4,t*5,t*5+3.14);circle52(0,0,r*.82,white,2,t*5,t*5+2.42)
 }
 c.restore()
}
function glow54(d){
 if(!d.coat)return;
 let p=d.pl;c.save();c.globalAlpha=.89;c.translate(p.x,p.y-8);
 poly52(0,0,32,6,Math.PI/6,'#ffdfa5',1.45);
 circle52(0,0,35,'#ffe3a5',2,-U/4,-U/4+U*d.coat/2.6);c.restore()
}

// Batch the drifting motes by colour and brightness instead of issuing
// a separate fill and changing globalAlpha for each tiny glint.
function fireflies54(t){
 for(let j=0;j<6;j++){
  c.beginPath();
  for(let i=j;i<36;i+=6){
   let x=180+Math.sin(i*23+t*.26)*178,y=550-((t*(7+i%11)+i*43)%565),r=1+i%4*.49;
   c.moveTo(x-r,y);c.lineTo(x-r*.19,y-r*.2);c.lineTo(x,y-1.45*r);c.lineTo(x+r*.19,y-r*.2);
   c.lineTo(x+r,y);c.lineTo(x+r*.15,y+r*.2);c.lineTo(x,y+1.45*r);c.lineTo(x-r*.15,y+r*.2);c.closePath()
  }
  c.globalAlpha=.26+.16*Math.sin(j+t*4);c.fillStyle=j%3?jade:gold;c.fill()
 }
}
