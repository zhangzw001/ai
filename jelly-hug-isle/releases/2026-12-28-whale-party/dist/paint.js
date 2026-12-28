const Paint = (() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const paths = {
    ring:'<ellipse cx="24" cy="24" rx="18" ry="17" stroke="#cc5122" stroke-width="10" fill="none"/><ellipse cx="24" cy="23" rx="18" ry="17" stroke="url(#gold)" stroke-width="7" fill="none"/><path d="M8 14Q12 6 21 6" stroke="white" stroke-width="3" fill="none"/><circle cx="38" cy="13" r="7" fill="#ff637c" stroke="#a22646" stroke-width="2"/><circle cx="36" cy="11" r="2.4" fill="#fff"/>',
    waves:'<path d="M3 27Q15 8 25 8C36 8 43 13 45 24Q32 14 27 23Q20 36 40 34Q32 45 17 41Q4 39 3 27Z" fill="url(#blue)" stroke="#125887" stroke-width="3"/><path d="M13 22Q22 9 33 15M31 27Q33 24 37 25" fill="none" stroke="#fff" stroke-width="4"/>',
    moon:'<path d="M34 4C23 7 20 20 27 28Q33 36 44 33A21 21 0 1 1 34 4Z" fill="url(#gold)" stroke="#965b24" stroke-width="2.4"/><path d="M36 9L39 14L45 15L41 19L42 25L36 22L31 25L32 19L28 15L34 14Z" fill="#ffeb72" stroke="#c67934" stroke-width="1.8"/>',
    sun:'<circle cx="24" cy="24" r="17" stroke="#cd6816" stroke-width="3" fill="url(#gold)"/><path d="M13 21 Q14 14 21 13" stroke="#fff9ce" stroke-width="4" fill="none"/>',
    grid: '<g fill="url(#blue)" stroke="#11618e" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><rect x="27" y="3" width="18" height="18" rx="5"/><rect x="3" y="27" width="18" height="18" rx="5"/><rect x="27" y="27" width="18" height="18" rx="5"/></g>',
    cup: '<path d="M12 12H4Q3 27 17 26M36 12H44Q45 27 31 26" fill="none" stroke="#b65b07" stroke-width="7"/><path d="M12 12H4Q3 26 17 25M36 12H44Q45 26 31 25" fill="none" stroke="#ffca27" stroke-width="3.5"/><path d="M10 5H38Q38 27 27 30V36Q36 36 36 42H12Q12 36 21 36V30Q10 27 10 5Z" fill="url(#gold)" stroke="#ad520e" stroke-width="2.6"/><path d="M10 7H38 M15 11L16 17" stroke="#fff9b4" stroke-width="3"/><path d="M24 20C34 14 26 10 24 14C21 10 14 14 24 20" fill="#ff7055" stroke="#d94e16" stroke-width="1.8"/>',
    gear:'<path fill="url(#blue)" stroke="#155984" stroke-width="2.8" fill-rule="evenodd" d="M20 3H28L30 9L34 11L40 9L44 16L40 21V27L44 32L40 39L34 37L30 39L28 45H20L18 39L14 37L8 39L4 32L8 27V21L4 16L8 9L14 11L18 9ZM24 16A8 8 0 1 0 24 32A8 8 0 1 0 24 16Z"/><path d="M21 6H26M11 13L14 14" fill="none" stroke="white" stroke-width="2.6"/>',
    undo:'<path d="M19 5L3 20L19 34V25H25Q37 25 39 40Q46 35 44 25Q42 14 29 14H19Z" fill="url(#blue)" stroke="#0b6397" stroke-width="3.4"/><path d="M8 20L16 13" stroke="#b6f7ff" stroke-width="2.6"/>',
    restart:'<path d="M39 26A16 16 0 1 1 31.5 10" stroke="#126396" stroke-width="11" fill="none"/><path d="M39 26A16 16 0 1 1 31.5 10" stroke="url(#blue)" stroke-width="6" fill="none"/><path d="M41 3L43 19L26 18Z" fill="#44c9f8" stroke="#126396" stroke-width="3.4"/>',
    idea:'<path d="M16 33C16 28 8 27 8 17C8 -3 40 -3 40 17C40 26 32 28 32 33Z" fill="#fffdba" stroke="#ad5a0b" stroke-width="3.3"/><path d="M15 20L20 19L24 24L29 19L31 20M24 24V31" fill="none" stroke="#ff9809" stroke-width="3"/><path d="M15 13Q18 7 24 8" fill="none" stroke="#fff" stroke-width="4"/><path d="M16 33H32V39L28 44H20L16 39Z" fill="url(#blue)" stroke="#894918" stroke-width="3"/><path d="M18 38H30" stroke="white" stroke-width="2.5"/>',
    hand:'<path fill="#fff8dc" stroke="#1e6fa3" stroke-width="3.1" d="M16 25L16 10C16 4 23 4 23 10V20Q28 17 30 23Q36 20 37 26Q44 25 43 33L39 44H18L7 31C4 26 9 23 12 26L16 29Z"/><path d="M4 15H11M2 8L5 5M33 12H43M38 7L43 12L38 17" fill="none" stroke="#1d9bc3" stroke-width="3.5"/>',
    heart:'<path d="M24 43C12 33 3 26 3 15C3 4 17 1 24 12C31 1 45 4 45 15C45 26 36 33 24 43Z" stroke="#b64737" stroke-width="2.7" fill="#ff6984"/><path d="M9 17Q9 11 15 11" stroke="white" stroke-width="4" fill="none"/>',
    bolt:'<path d="M24 3H40L30 19H43L13 46L19 27H6Z" fill="url(#gold)" stroke="#af5917" stroke-width="3.2"/>',
    calendar:'<rect x="4" y="7" width="40" height="37" rx="7" fill="#fff" stroke="#0f7299" stroke-width="2.6"/><path d="M4 19V13Q4 7 10 7H38Q44 7 44 13V19" fill="#ff7262" stroke="#c3413c" stroke-width="2.6"/><path d="M15 4V12M33 4V12" stroke="#145580" stroke-width="5"/><path d="M16 30L22 36L33 25" fill="none" stroke="#12b889" stroke-width="5"/>',
    lock:'<path d="M13 23V15A11 11 0 0 1 35 15V23" stroke="currentColor" stroke-width="5" fill="none"/><rect x="6" y="20" width="36" height="25" rx="6" fill="currentColor"/><path d="M24 30V36" stroke="#ebf6f5" stroke-width="5"/>',
    close:'<path d="M8 8L40 40M40 8L8 40" stroke="#98572b" stroke-width="9"/>',
    next:'<path d="M16 8L32 24L16 40" fill="none" stroke="currentColor" stroke-width="8"/>',
    prev:'<path d="M32 8L16 24L32 40" fill="none" stroke="currentColor" stroke-width="8"/>',
    speaker:'<path d="M4 17H12L25 6V42L12 31H4Z" fill="#32bcf3" stroke="#14638e" stroke-width="3"/><path d="M31 17Q37 24 31 31M36 11Q47 24 36 37" fill="none" stroke="#14638e" stroke-width="4"/>',
    music:'<path d="M16 34V12L39 6V29" fill="none" stroke="currentColor" stroke-width="6"/><ellipse cx="10" cy="35" rx="9" ry="7" fill="currentColor"/><ellipse cx="33" cy="30" rx="9" ry="7" fill="currentColor"/>',
    phone:'<rect x="12" y="4" width="24" height="40" rx="5" stroke="currentColor" stroke-width="4" fill="#7fe4ff"/><path d="M21 37H27M4 18V30M44 18V30" stroke="currentColor" stroke-width="4"/>',
    pause:'<path d="M15 9V39M33 9V39" stroke="#125684" stroke-width="11"/>'
  };
  let nextIcon=0;
  function icons(parent=document) {
    for(const span of parent.querySelectorAll('[data-icon]')) {
      if(span.getAttribute('data-rendered')===span.dataset.icon)continue;
      const key=span.dataset.icon, id='t'+nextIcon++;
      const body=paths[key]||'';
      span.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><defs><linearGradient id="blue'+id+'" x2="0" y2="1"><stop stop-color="#6ee7ff"/><stop offset="1" stop-color="#16a5dd"/></linearGradient><linearGradient id="gold'+id+'" x2="0" y2="1"><stop stop-color="#fff58c"/><stop offset=".55" stop-color="#ffce26"/><stop offset="1" stop-color="#ff9414"/></linearGradient></defs>'+body.replaceAll('#blue)','#blue'+id+')').replaceAll('#gold)','#gold'+id+')')+'</svg>';
      span.dataset.rendered=key;
    }
  }
  const sheet = new Image();
  sheet.src='art/jelly.webp';
  const ready=sheet.decode().catch(()=>new Promise(resolve=>{if(sheet.naturalWidth)resolve();else sheet.onload=resolve}));
  const boxes=[
    [12,12,402,398],[426,10,399,399],[839,13,407,398],
    [10,420,401,411],[426,420,399,413],[839,420,405,416],
    [14,845,398,388],[429,848,390,385],[836,843,407,390]
  ];
  const palette=['#ff4c5f','#ffc01b','#248cff','#c847ff','#95dc1a','#ff74b2'];
  const names=['原味','蝴蝶结','圆框眼镜','小白花','猫咪胡须','沙滩墨镜','小海盗','花样爱心','小皇冠','鲸尾发夹','小船长','海神之冠'];
  const prices=[0,6,18,36,60,96,135,190,250];
  const partyPrices=[3,36,72];
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const directions=[[0,-1],[1,0],[0,1],[-1,0]];
  const board=$('board'), tiles=$('tiles'), actors=$('actors');
  const ctx=actors.getContext('2d'), field=tiles.getContext('2d');
  let state='', n=5, unit=100, margin=10, costume=0;
  let active=null, tap=null, wiggle=null, catchUp=null, particles=[];
  let moonlight=false, starCells=[], collected=0, forecast=null, starListener=null;
  function scenery(dark,places,mask,listener){
    document.body.classList.toggle('night',dark);
    if(moonlight!==dark){
      moonlight=dark;
      backdrop();
    }
    collected=mask;
    starCells=places;
    starListener=listener;
  }
  let frameTime=0, lastT=0, animationId=0;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function oval(c,x,y,rx,ry,color,angle=0) {
    c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  function rect(c,x,y,w,h,r,color) {
    c.beginPath();
    const radius=Math.min(r,w/2,h/2);
    c.moveTo(x+radius,y);
    c.arcTo(x+w,y,x+w,y+h,radius);c.arcTo(x+w,y+h,x,y+h,radius);
    c.arcTo(x,y+h,x,y,radius);c.arcTo(x,y,x+w,y,radius);
    c.closePath();c.fillStyle=color;c.fill();
  }
  function stroke(c,width,color) {c.lineCap='round';c.lineJoin='round';c.lineWidth=width;c.strokeStyle=color;c.stroke()}
  function line(c,x,y,x2,y2,width,color) {
    c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);stroke(c,width,color);
  }
  function gradient(c,y0,y1,...colors) {
    const g=c.createLinearGradient(0,y0,0,y1);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  function heart(c,x,y,s,color){
    c.save();c.translate(x,y);c.scale(s/20,s/20);
    c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-20,-5,-6,-15,0,-6);
    c.bezierCurveTo(6,-15,20,-5,0,9);c.fillStyle=color;c.fill();c.restore();
  }
  function sprite(c,index,x,y,w,h=w){
    if(!sheet.naturalWidth)return;
    c.drawImage(sheet,...boxes[index],x-w/2,y-h/2,w,h);
  }
  function outfit(c,id) {
    const brown='#472639';
    if(id===1) {
      c.save();c.translate(23,-23);c.rotate(.34);
      for(const side of [-1,1]) {
        oval(c,side*10,1,10,11,'#ac274f',side*.35);
        oval(c,side*10,0,9,10,'#ff4c7e',side*.35);
        line(c,side*11,-2,side*5,0,2.4,'#d11351');
        oval(c,side*12,-5,3,1.7,'#ffc5ce');
      }
      oval(c,0,0,6,6,'#ffaf23');oval(c,-1,-2,2,1.4,'#fffad7');
      c.restore();
    } else if(id===2||id===5||id===7) {
      line(c,-36,6,36,6,3,brown);
      for(const x of [-18,18]) {
        if(id===2){oval(c,x,8,13,13,'#ebffff4a');stroke(c,2.8,brown)}
        if(id===5){rect(c,x-15,-1,30,20,8,'#15304e');stroke(c,2.5,brown)}
        if(id===7){heart(c,x,9,33,'#b71b4a');heart(c,x,8,28,'#ff4a79')}
        line(c,x-7,6,x-3,2,2.6,'#ffffffe8');
      }
    } else if(id===3) {
      for(let i=0;i<5;i++){
        const a=i*Math.PI*2/5;
        oval(c,26+10*Math.cos(a),-23+10*Math.sin(a),8,5.6,'#fffceb',a);
      }
      oval(c,26,-23,6,6,'#ffb621');
    } else if(id===4) {
      for(const s of [-1,1])for(let j=-1;j<=1;j++)line(c,s*26,19+j*3.2,s*39,20+j*6,1.7,brown);
      oval(c,0,13,3.5,2.5,'#6c2441');
    } else if(id===6) {
      line(c,-34,-6,36,14,4,brown);
      oval(c,17,8,12,11,brown);line(c,14,5,20,11,2,'white');line(c,20,5,14,11,2,'white');
    } else if(id===8) {
      c.save();c.translate(0,-23);c.rotate(-.14);
      c.beginPath();c.moveTo(-16,1);c.lineTo(-20,-20);c.lineTo(-8,-13);c.lineTo(0,-25);c.lineTo(8,-13);c.lineTo(20,-20);c.lineTo(16,1);c.closePath();
      c.fillStyle=gradient(c,-24,0,'#fff87a','#ffc12a');c.fill();stroke(c,2.5,'#bc6312');
      oval(c,0,-7,4,5,'#fb365c');line(c,-15,1,15,1,3,'#ffe889');
      c.restore();
    } else if(id===9) {
      c.save();c.translate(-22,-19);c.rotate(-.36);
      c.beginPath();c.moveTo(0,-10);
      c.bezierCurveTo(-6,-23,-22,-14,-22,-18);
      c.bezierCurveTo(-20,-4,-10,-6,-5,-3);
      c.lineTo(-4,4);c.lineTo(4,4);c.lineTo(5,-3);
      c.bezierCurveTo(10,-6,20,-4,22,-18);
      c.bezierCurveTo(13,-14,6,-22,0,-10);c.closePath();
      c.fillStyle=gradient(c,-18,4,'#9bfff8','#14d4f6','#2475e8');c.fill();stroke(c,2.5,'#1059a3');
      line(c,-14,-14,-10,-14,2.7,'white');oval(c,12,-13,2.2,1.8,'white');
      oval(c,0,2,6,6,'#ffd447');stroke(c,2,'#c8781e');oval(c,-1,0,2.5,2.1,'white');
      c.restore();
    } else if(id===10) {
      c.save();c.translate(-5,-18);c.rotate(-.2);
      oval(c,0,2,27,8,'#132a58');oval(c,0,0,26,6,'#174e90');
      c.beginPath();c.moveTo(-23,-4);c.bezierCurveTo(-42,-14,-25,-29,-3,-29);
      c.bezierCurveTo(27,-29,39,-13,23,-4);c.closePath();
      c.fillStyle=gradient(c,-29,-4,'white','#e8ffff','#7bd7ed');c.fill();stroke(c,2.4,'#155284');
      rect(c,-25,-9,50,9,3,'#173975');line(c,-20,-5,20,-5,2,'#ffe058');
      oval(c,0,-13,10,10,'#153677');stroke(c,2,'#ffba21');
      oval(c,0,-17,1.8,1.8,'#fffd9c');line(c,0,-16,0,-8,2.2,'#ffec63');
      c.beginPath();c.moveTo(-5,-12);c.quadraticCurveTo(0,-4,5,-12);stroke(c,2.4,'#ffe436');
      c.restore();
    } else if(id===11) {
      c.save();c.translate(0,-17);
      c.beginPath();c.moveTo(-24,-1);c.lineTo(-33,-21);c.lineTo(-18,-13);
      c.lineTo(-15,-28);c.lineTo(-8,-15);c.lineTo(0,-34);c.lineTo(8,-15);
      c.lineTo(15,-28);c.lineTo(18,-13);c.lineTo(33,-21);c.lineTo(24,-1);c.closePath();
      c.fillStyle=gradient(c,-29,2,'#fff8b3','#ffcf44','#ef7a28');c.fill();stroke(c,2.5,'#a35528');
      rect(c,-25,-8,50,10,4,'#7333b7');stroke(c,2.7,'#ffea65');
      for(const x of [-18,-12,12,18])oval(c,x,-3,2.1,2.1,'#fffbd8');
      c.beginPath();c.moveTo(0,-22);c.lineTo(9,-8);c.lineTo(0,4);c.lineTo(-9,-8);c.closePath();
      c.fillStyle=gradient(c,-22,4,'white','#08eeeb','#125aff');c.fill();stroke(c,2.7,'#fff79e');
      line(c,-1,-15,-4,-9,2.5,'white');c.restore();
    }
  }
  function jelly(c,index,x,y,size,face='smile',look=[0,0],skin=costume,stretchX=1,stretchY=1,tilt=0) {
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(size*stretchX/100,size*stretchY/100);
    sprite(c,index,0,0,100,100);
    c.translate(look[0]*3,look[1]*2+(index===5?3:0));
    const ink=['#4d1720','#632b17','#09204c','#32103c','#31451c','#571836'][index];
    for(const side of [-1,1]) {
      const xx=side*18.7;
      oval(c,side*28,17.5,8,4.4,index===0?'#ff9e96cd':'#ff7f87cf',side*-.1);
      oval(c,side*28-2.3,16.6,2.2,1,'#ffe3d199');
      if (face==='joy'||face==='wink'&&side>0) {
        c.beginPath();c.moveTo(xx-5.3,10);c.quadraticCurveTo(xx,1,xx+5.3,10);stroke(c,3.9,ink);
      } else if(face==='blink'||face==='sleep') {
        c.beginPath();c.moveTo(xx-5.5,8);c.quadraticCurveTo(xx,13,xx+5.5,8);stroke(c,3,ink);
      } else {
        oval(c,xx,8,5.6,7.45,ink);
        oval(c,xx-1.35,5.1,2.1,2.25,'white');
        oval(c,xx+1.45,11,1.2,1.2,'#ffffffa6');
      }
    }
    if (face==='whoa'||face==='sleep'){
      oval(c,0,16,3.8,4.8,ink);
    } else if(face==='joy'||face==='wink'||(index===0||index===4)&&face==='smile') {
      c.beginPath();c.moveTo(-7,14);c.quadraticCurveTo(0,15.7,7,14);
      c.bezierCurveTo(7,27,-7,27,-7,14);c.fillStyle=ink;c.fill();stroke(c,1.9,ink);
      oval(c,0,20.6,4.3,2.15,'#ff8892');
    } else if(index===3||index===5||skin===4) {
      c.beginPath();c.moveTo(-8,14);c.quadraticCurveTo(-4,21,0,15);c.quadraticCurveTo(4,21,8,14);stroke(c,2.7,ink);
    } else {
      c.beginPath();c.moveTo(-5.7,14.2);c.quadraticCurveTo(0,21.5,5.7,14.2);stroke(c,3.1,ink);
    }
    if(skin)outfit(c,skin);
    c.restore();
  }
  function ice(c,x,y,s) {
    c.save();c.translate(x,y);c.scale(s/100,s/100);
    rect(c,-47,-46,94,92,18,gradient(c,-47,47,'#ddffff82','#86dbff4a','#65c3ff94'));
    stroke(c,5,'#c7fbff');
    rect(c,-44,-43,88,86,15,'#68ceec30');stroke(c,1.6,'#449fdb');
    line(c,-40,-22,-23,-39,5,'white');line(c,-36,-12,-26,-22,3,'#ffffffcc');
    line(c,28,37,40,25,4,'white');
    oval(c,31,-29,15,15,'#228cce');
    for(let j=0;j<3;j++) {
      c.save();c.translate(31,-29);c.rotate(j*Math.PI/3);line(c,-10,0,10,0,2.7,'white');
      for(const dir of [-1,1]){line(c,dir*6,0,dir*8,3,1.7,'white');line(c,dir*6,0,dir*8,-3,1.7,'white')}
      c.restore();
    }
    c.restore();
  }
  function sample(canvas,type,skin=costume) {
    const c=canvas.getContext('2d');canvas.width=canvas.height=240;
    if(type==='#'||type==='*')sprite(c,type==='#'?6:7,120,120,213);
    else {
      jelly(c,type.toLowerCase().charCodeAt(0)-97,120,124,211,Tide.frozen(type)?'sleep':'smile',[0,0],skin);
      if(Tide.frozen(type)) ice(c,120,120,217);
    }
  }
  function winners(canvas,a=0,b=1) {
    const c=canvas.getContext('2d');canvas.width=440;canvas.height=263;
    oval(c,219,235,186,15,'#e5b56255');heart(c,220,38,62,'#ff5272');
    jelly(c,a,126,139,203,'joy',[.5,0],costume,1,1,.12);
    jelly(c,b,314,139,203,'wink',[-.5,0],costume,1,1,-.12);
  }
  const xy = index => [margin+(index%n+.5)*unit,margin+(Math.floor(index/n)+.5)*unit];
  function backdrop(){
    field.clearRect(0,0,tiles.width,tiles.height);
    field.save();field.scale(unit/100,unit/100);
    const inset=100*margin/unit;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const light=(x+y)%2===0;
      field.save();field.translate(inset+100*x,inset+100*y);
      const day=light?['#acfbfc','#88e2f4','#86dbf1']:['#95edfb','#74dbf1','#73d1ec'];
      const night=light?['#386cd2','#2356ae','#214996']:['#3564c4','#204fa7','#1c418d'];
      rect(field,1,2,98,98,16,moonlight?'#0d1b54':'#2276a6');
      const rim=moonlight?['#7ca9fa','#427ed7','#142775']:['#beffff','#79dbf3','#49aecf'];
      rect(field,1,1,98,96,16,gradient(field,1,98,...rim));
      rect(field,2.5,3,95,90,15,gradient(field,0,95,...(moonlight?night:day)));
      field.beginPath();field.moveTo(12,7);field.quadraticCurveTo(14,5.2,21,5.2);field.lineTo(47,5.2);stroke(field,1.9,'#ffffff78');
      field.restore();
    }
    field.restore();
  }
  function starfish(cell,t){
    const [x,y]=xy(cell),wave=reduce?0:Math.sin(t*.003+cell*2);
    ctx.save();ctx.translate(x,y+wave*.025*unit);
    ctx.scale(unit/100,unit/100);
    const halo=ctx.createRadialGradient(0,0,6,0,0,47);
    halo.addColorStop(0,'#ffc844be');halo.addColorStop(.57,'#ffbc3a59');halo.addColorStop(1,'#ffd46c00');
    oval(ctx,0,0,48,48,halo);
    ctx.rotate(wave*.14);
    sprite(ctx,8,0,0,63,61);
    for(const sign of [-1,1]){
      oval(ctx,sign*8,0,2.55,3.8,'#5e2b0a');
      oval(ctx,sign*8-.65,-1.4,.9,1,'white');
      oval(ctx,sign*12,5,4,2,'#ff8259');
    }
    ctx.beginPath();ctx.moveTo(-3,4);ctx.quadraticCurveTo(0,9,3,4);stroke(ctx,2,'#642c0d');
    for(let j=0;j<3;j++){
      const theta=(reduce?0:t*.001)+j*2.09;
      oval(ctx,35*Math.cos(theta),33*Math.sin(theta),1.8,1.8,'#fff5ab');
    }
    ctx.restore();
  }
  function preview(steps,dir,strength=1){
    forecast=steps?{steps,dir,strength}:null;
  }
  function drawRoutes(t){
    const {steps,dir,strength}=forecast;
    const [dx,dy]=directions[dir];
    const popTargets=new Set(steps.flatMap(step=>step.popped));
    const targets=new Set();
    ctx.save();
    ctx.globalAlpha=.35+.56*strength;
    for(const step of steps)for(const m of step.motion){
      if(m.from===m.to)continue;
      targets.add(m.to);
      const [x,y]=xy(m.from),[toX,toY]=xy(m.to);
      const ax=x+dx*unit*.35,ay=y+dy*unit*.35;
      line(ctx,ax,ay,toX,toY,unit*.092,'#12428380');
      ctx.setLineDash([unit*.072,unit*.125]);
      ctx.lineDashOffset=reduce?0:-t*.0011*unit;
      line(ctx,ax,ay,toX,toY,unit*.048,'#fffce9');ctx.setLineDash([]);
    }
    for(const target of targets){
      const [x,y]=xy(target);
      const r=unit*(.32+strength*.06);
      oval(ctx,x,y,r,r,'#e9fbff24');stroke(ctx,unit*.032,'white');
      if(popTargets.has(target)){
        heart(ctx,x,y,unit*.46,'white');heart(ctx,x,y,unit*.37,'#ff4f77');
      }else{
        for(const sign of [-1,1])line(ctx,x+dx*.09*unit,y+dy*.09*unit,x-(dx*.07+dy*sign*.13)*unit,y-(dy*.07+dx*sign*.13)*unit,.06*unit,'#fff');
      }
    }
    ctx.restore();
  }
  function resize(){
    if(!board.getBoundingClientRect().width)return;
    const pixels=Math.max(2,Math.round(board.getBoundingClientRect().width*Math.min(3,devicePixelRatio||1)));
    tiles.width=tiles.height=actors.width=actors.height=pixels;
    margin=pixels*.017;
    unit=(pixels-2*margin)/n;
    backdrop();render(performance.now());
  }
  function shadow(x,y,u){
    oval(ctx,x,y+u*.34,u*.432,u*.125,'#175a8852');
    oval(ctx,x,y+u*.34,u*.345,u*.1,'#0e507840');
  }
  function piece(type,idx,x,y,t,travel=0,dir=0,impact=0,pop=0){
    const f=type.toLowerCase().charCodeAt(0)-97;
    const frozen=Tide.frozen(type);
    const [dx,dy]=directions[dir];
    const breathing=reduce?0:.016*Math.sin(t/362+idx*2.6);
    const watched=tap&&tap.type===type.toLowerCase()&&t<tap.until;
    const bounce=watched?Math.sin(Math.PI*(tap.until-t)/500):0;
    const squash=impact*.16;
    const sx=1-breathing*.5+.1*travel*(dx?1:-1)+squash*(dx?-1:1)-bounce*.045;
    const sy=1+breathing+.1*travel*(dy?1:-1)+squash*(dy?-1:1)+bounce*.05;
    let face='smile';
    if((t+idx*1051)%(2950+idx*37)<126)face='blink';
    if(travel>.25)face='whoa';
    if(watched)face=tap.idx===idx?'wink':'joy';
    if(pop>0||impact>.18)face='joy';
    if(frozen)face='sleep';
    const scale=1+.21*Math.sin(Math.PI*pop)-.94*pop**4;
    const tilt=(watched?.105*bounce:0)+travel*dx*.07;
    jelly(ctx,f,x,y-unit*(bounce*.1+breathing*.36),unit*.925*scale,face,[dx*travel,dy*travel],costume,sx,sy,tilt);
    if(frozen)ice(ctx,x,y,unit*.945);
  }
  function fx(x,y,index,kind='pop'){
    if(reduce)return;
    const count=kind==='pop'?17:kind==='heart'?5:10;
    for(let i=0;i<count;i++){
      const a=(i+.1)*Math.PI*2/count;
      const v=rnd(.6,2.45), h=kind==='heart';
      particles.push({x:x/unit,y:y/unit,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(h?2.4:1.05),
        life:rnd(.36,.66),age:0,s:rnd(.045,.125),shape:h?'heart':kind==='pop'?['ball','heart','ring'][i%3]:'tiny',
        color:kind==='ice'?['#d9ffff','#87f0ff'][i%2]:kind==='cookie'?['#e88636','#ffda77'][i%2]:i%5===0?'#fff9ce':palette[index]});
    }
  }
  function drawFx(dt) {
    for(const p of particles){
      if(p.shape!=='wave')p.vy+=dt*4.2;
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.age+=dt;
      const k=clamp(p.age/p.life),s=p.s*unit*(1-.4*k);
      ctx.save();ctx.globalAlpha=clamp(2-2*k);
      const x=p.x*unit,y=p.y*unit;
      if(p.shape==='wave'){
        const r=unit*(.28+.74*Math.sqrt(k));
        ctx.globalAlpha=1-k;
        oval(ctx,x,y,r,r,'transparent');stroke(ctx,unit*.07*(1-k)+1,p.color);
        oval(ctx,x,y,r*.93,r*.93,'transparent');stroke(ctx,unit*.024,'#ffffee');
      }
      else if(p.shape==='heart')heart(ctx,x,y,s*2.55,p.color);
      else if(p.shape==='ring'){oval(ctx,x,y,s,s,'#ffffff44');stroke(ctx,.024*unit,'#ffffff')}
      else if(p.shape==='tiny'){ctx.translate(x,y);ctx.rotate(k*7);rect(ctx,-s*.6,-s*.5,s*1.2,s,.015*unit,p.color)}
      else{oval(ctx,x,y,s,s,p.color);oval(ctx,x-.24*s,y-.3*s,.29*s,.24*s,'#fff7')}
      ctx.restore();
    }
    if(particles.length)particles=particles.filter(p=>p.age<p.life);
  }
  function prop(type,i,t,impact=0){
    const [x,y]=xy(i);
    if(type==='#'||type==='*'){
      shadow(x,y,unit);
      sprite(ctx,type==='#'?6:7,x,y,unit*(.921-impact*.065),unit*.9);
    }else if(Tide.frozen(type)){shadow(x,y,unit);piece(type,i,x,y,t)}
  }
  function render(t) {
    if(!state||!sheet.naturalWidth)return;
    const dt=Math.min(.045,(t-lastT)/1000);lastT=t;
    ctx.clearRect(0,0,actors.width,actors.height);
    ctx.save();
    if(wiggle&&t<wiggle.until){
      const v=Math.sin((wiggle.until-t)/160*Math.PI)*.07*unit;
      const [dx,dy]=directions[wiggle.dir];ctx.translate(v*dx,v*dy);
    }
    const step=active?.steps[active.index];
    const progress=step?clamp((t-active.start)/step.time):0;
    const eased=1-(1-progress)**1.65;
    if(step?.stars){
      for(const star of step.stars){
        if((collected&star.flag)||eased<star.first)continue;
        collected|=star.flag;
        starListener?.(star.cell,collected,xy(star.cell).map(v=>v/actors.width));
      }
    }
    starCells.forEach((cell,i)=>{if(!(collected&(1<<i)))starfish(cell,t)});
    if(!step) {
      for(let i=0;i<state.length;i++){
        if(Tide.fruit(state[i])){
          const [x,y]=xy(i);shadow(x,y,unit);
          const bounce=catchUp&&t<catchUp.until?Math.sin((catchUp.until-t)*.02)*.65:0;
          const lean=forecast?forecast.strength*.16:0;
          piece(state[i],i,x,y,t,lean,forecast?.dir??catchUp?.dir??0,bounce);
        }else if(state[i]!=='.')prop(state[i],i,t);
      }
      if(forecast)drawRoutes(t);
    }else{
      const passed=t-active.start;
      const p=progress;
      const pop=step.popped.length?clamp((passed-step.time)/active.popTime):0;
      const hit=clamp((passed-step.time)/80);
      for(let i=0;i<state.length;i++) {
        const type=state[i];
        if(!Tide.fruit(type)&&type!=='.')prop(type,i,t,step.broken.includes(i)?hit:0);
      }
      const centers=new Set();
      for(const m of step.motion) {
        const [x0,y0]=xy(m.from),[x1,y1]=xy(m.to);
        const x=x0+(x1-x0)*eased, y=y0+(y1-y0)*eased;
        if(p>=1&&centers.has(m.to))continue;
        centers.add(m.to);
        shadow(x,y,unit);
        if(m.from!==m.to&&p>.06&&p<.9){
          ctx.save();ctx.globalAlpha=.34*Math.sin(Math.PI*p);
          line(ctx,x0,y0,x,y,unit*.44,palette[m.type.charCodeAt(0)-97]);ctx.restore();
        }
      }
      centers.clear();
      for(const m of step.motion) {
        const [x0,y0]=xy(m.from),[x1,y1]=xy(m.to);
        const x=x0+(x1-x0)*eased,y=y0+(y1-y0)*eased;
        if(p>=1&&centers.has(m.to))continue;
        centers.add(m.to);
        piece(m.type,m.from,x,y,t,m.from===m.to?0:Math.sin(p*Math.PI),active.dir,Math.sin(Math.PI*hit),step.popped.includes(m.to)?pop:0);
      }
      if(p>=1&&!step.fired){
        step.fired=true;
        for(const i of step.broken)fx(...xy(i),0,'cookie');
        for(const i of step.popped) {
          const type=step.motion.find(m=>m.to===i).type;
          fx(...xy(i),type.charCodeAt(0)-97);
          if(!reduce)particles.push({x:xy(i)[0]/unit,y:xy(i)[1]/unit,vx:0,vy:0,life:.29,age:0,s:.35,shape:'wave',color:palette[type.charCodeAt(0)-97]});
        }
        if(step.popped.length){
          for(let i=0;i<state.length;i++)if(Tide.frozen(state[i]))fx(...xy(i),0,'ice');
        }
        active.onHit(step);
      }
      if(passed>=step.time+(step.popped.length?active.popTime:step.broken.length?55:0)){
        state=step.after;
        active.index++;
        active.start=t;
        if(active.index>=active.steps.length){
          const {done,dir}=active;active=null;
          catchUp={until:t+157,dir};queueMicrotask(done);
        }
      }
    }
    ctx.restore();
    drawFx(dt);
  }
  function tick(t){
    animationId=requestAnimationFrame(tick);
    const interval=active||forecast||particles.length||wiggle?.until>t||tap?.until>t||catchUp?.until>t?0:reduce?500:40;
    if(t-frameTime<interval)return;
    frameTime=t;render(t);
  }
  function set(newState,skin=costume) {
    active=null;tap=null;wiggle=null;catchUp=null;forecast=null;particles=[];
    costume=skin;state=newState;
    const size=Math.sqrt(state.length);
    if(size!==n||!animationId){n=size;resize()}else render(performance.now());
    if(!animationId)animationId=requestAnimationFrame(tick);
  }
  function run(steps,dir,fast,onHit,done){
    tap=null;wiggle=null;forecast=null;
    for(const step of steps){
      const distance=Math.max(...step.motion.map(m=>Math.abs(m.from-m.to)/(dir%2?1:n)),0);
      step.time=reduce?35:distance?(fast?72:110)+distance*(fast?19:28):65;
    }
    active={start:performance.now(),dir,index:0,steps,popTime:reduce?50:fast?94:142,onHit,done};
  }
  function poke(x,y) {
    const box=board.getBoundingClientRect();
    const col=Math.floor(((x-box.left)*actors.width/box.width-margin)/unit);
    const row=Math.floor(((y-box.top)*actors.height/box.height-margin)/unit);
    if(col<0||row<0||col>=n||row>=n)return;
    const idx=col+n*row;
    const symbol=state[idx];
    if(Tide.fruit(symbol)){
      tap={idx,type:symbol,until:performance.now()+500};
      const [cx,cy]=xy(idx);fx(cx,cy-unit*.25,symbol.charCodeAt(0)-97,'heart');
    }
    return symbol;
  }
  function burst(){
    if(reduce)return;
    const canvas=$('celebrate'),c=canvas.getContext('2d');
    const w=canvas.width=innerWidth,h=canvas.height=innerHeight;
    const items=Array.from({length:92},(_,i)=>({x:rnd(.18,.82)*w,y:h*.53,vx:rnd(-.72,.72)*Math.min(w,940),vy:rnd(-1.15,-.58)*h,r:rnd(3.5,9),angle:rnd(0,25),color:palette[i%palette.length]}));
    const start=performance.now();
    function frame(t){
      c.clearRect(0,0,w,h);
      const time=(t-start)/1000;
      if(time>1.5||$('shade').hidden)return;
      c.globalAlpha=clamp((1.5-time)*3);
      for(const p of items){
        c.save();c.translate(p.x+p.vx*time,p.y+p.vy*time+.92*h*time*time);c.rotate(p.angle+time*6);
        rect(c,-p.r/2,-p.r,p.r,p.r*1.75,2,p.color);c.restore();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  new ResizeObserver(resize).observe(board);
  function sleep(){
    cancelAnimationFrame(animationId);animationId=0;state='';active=null;forecast=null;particles=[];
  }
  return {ready, icons,set,run,poke,burst,sample,winners,names,prices,partyPrices,scenery,preview,sleep,
    art:{palette,jelly,heart,oval,rect,stroke,line,gradient},
    bump:dir=>{wiggle={dir,until:performance.now()+160}}};
})();
