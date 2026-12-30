'use strict';
function Restaurant(canvas) {
  const ctx = canvas.getContext('2d');
  const atlas = new Image();
  atlas.src = 'art/icons.webp';
  const treats=new Image();
  treats.src='art/treats.webp';
  const bowls=new Image();
  bowls.src='art/meals.webp';
  let selectedPlate=-1;
  const avatar = [0,6,7,8,12,13,14];
  const wood = document.createElement('canvas');
  const palettes = [
    ['#8c3c14','#ed8524','#ffb83e','#d06418','#ffdc7d'],
    ['#773e23','#e8af73','#ffefc5','#bf6730','#ffffda'],
    ['#241621','#37283b','#5b4751','#231b2a','#8f6d72'],
    ['#47404a','#8e929e','#c2c5d2','#6e6976','#fff6ec'],
    ['#5a3122','#af7558','#e2b796','#9b5e46','#ffefd1'],
    ['#985e51','#f4beaf','#fff5ed','#f1a399','#ffffff'],
    ['#87421f','#f18d35','#ffbc5b','#ba5722','#ffe398']
  ];
  let slideCount=0, board, time=0, size, unit, lastStep=0, bounce=0, warp=0, block=null, sparkles=[];
  const origin = i=>[(i % board.size+.5)*100,(Math.floor(i/board.size)+.5)*100];
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const TAU=Math.PI*2;
  function oval(c,x,y,a,b,col,rotation=0){
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,rotation,0,TAU);c.fill();
  }
  function rect(c,x,y,w,h,r,col){
    c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
  }
  function gradient(c,top,bottom,stops){
    const g=c.createLinearGradient(0,top,0,bottom);
    for(const [pos,color] of stops)g.addColorStop(pos,color);
    return g;
  }
  function pad(c,x,y,scale,color){
    c.save(); c.translate(x,y);c.scale(scale,scale);
    oval(c,-8,-2,2.4,3.1,color,-.52);oval(c,8,-2,2.4,3.1,color,.52);
    oval(c,-3,-6.3,2.5,3.4,color,-.25);oval(c,3,-6.3,2.5,3.4,color,.25);
    oval(c,0,4.2,6.7,4.8,color);oval(c,0,2,4.5,3.6,color);
    c.restore();
  }
  function layout() {
    const width=canvas.clientWidth;
    const pixels=Math.max(10,Math.min(1660,Math.round(width*Math.min(3,Math.max(1.5,window.devicePixelRatio || 1)))));
    canvas.height=canvas.width=wood.height=wood.width=pixels;
    if(!board)return;
    size=board.size*100; unit=pixels/size;
    const c=wood.getContext('2d');
    c.scale(unit,unit);
    const amber=gradient(c,0,size,[[0,'#793916'],[.08,'#b96828'],[.87,'#c27335'],[1,'#86461f']]);
    rect(c,0,0,size,size,0,amber);
    let seed=13;
    const random=()=>((seed=(seed*16807)%2147483647)/2147483647);
    for(let i=0;i<board.size**2;i++){
      const [x,y]=origin(i);
      c.save(); c.translate(x,y);
      rect(c,-48.9,-48.8,97.8,97.7,12.8,'#8e4b20');
      rect(c,-48.1,-48.3,96.2,95.8,12,'#e09b4f');
      const odd=(i%board.size+Math.floor(i/board.size))%2;
      const tile=gradient(c,-48,45,[[0,'#fffbe0'],[.06,odd?'#ffecbc':'#fff3ce'],[.68,odd?'#ffe5b0':'#ffebc0'],[1,odd?'#ffdc9a':'#ffe1a8']]);
      rect(c,-48,-48,96,92.7,11.5,tile);
      c.strokeStyle='#fffef498';c.lineWidth=1.4;c.stroke();
      c.clip();
      for(let k=0;k<16;k++){
        const ox=random()*123-98,oy=random()*99-49;
        c.lineWidth=random()*1.1+.3;
        c.strokeStyle=random()>.58?'#ffe7c02b':'#dc9a4e13';
        c.beginPath();c.moveTo(ox,oy);c.bezierCurveTo(ox+10,oy-1,ox+21,oy+2,ox+random()*82+23,oy-.4);c.stroke();
      }
      for(let k=0;k<145;k++)oval(c,random()*100-50,random()*100-50,.4,.35,'#b8642014');
      if(!board.fish.includes(i)&&i!==board.end&&i!==board.start&&board.spaces.has(i)){
        c.rotate(odd?-.21:.21);pad(c,0,-1,1.04,'#cc843e35');
      }
      c.restore();
    }
  }
  function piece(index,x,y,w,rotation=0,sy=1) {
    if(index===2 && selectedPlate>=0 && bowls.naturalWidth){
      const sw=bowls.naturalWidth/4,sh=bowls.naturalHeight/3;
      ctx.drawImage(bowls,(selectedPlate%4)*sw,Math.floor(selectedPlate/4)*sh,sw,sh,x-w*.445,y-w*.44,w*.89,w*.89);
      return;
    }
    const image=index>=9?treats:atlas;
    if(!image.naturalWidth)return;
    index%=9;
    const tile=image.naturalWidth/3;
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.scale(1,sy);
    ctx.drawImage(image,(index%3)*tile,Math.floor(index/3)*tile,tile,tile,-w/2,-w/2,w,w);
    ctx.restore();
  }
  function ring(x,y,r,col,width,dashes=[]){
    ctx.save();ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dashes);ctx.lineDashOffset=-time*.023;
    ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();ctx.restore();
  }
  function badge(x,y,text,fill,r=13) {
    oval(ctx,x,y+1.5,r+1.8,r+1.8,'#622818');oval(ctx,x,y,r,r,fill);
    ctx.font='900 '+(r*1.5)+'px Arial, sans-serif';
    ctx.fillStyle='#fff9de';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y+1);
  }
  function steam(x,y,phi){
    ctx.lineWidth=3;ctx.lineCap='round';
    for(let j=0;j<3;j++){
      const a=phi*1.6+j*2.1,px=x-12+11*j,py=y-23+Math.sin(a)*2;
      ctx.strokeStyle='#fffef5dd';ctx.beginPath();ctx.moveTo(px,py);
      ctx.bezierCurveTo(px+10,py-10,px-8,py-9,px+Math.sin(a)*5,py-20-Math.cos(a)*3);ctx.stroke();
    }
  }
  function autoTile(x,y,delta,a){
    const ice=delta===0;
    ctx.save();
    ctx.translate(x,y-2);
    const light=ice?'#d0fbff':'#d5ffdf';
    const dark=ice?'#53b5e1':'#3e9b81';
    const mid=ice?'#8ae2ff':'#7ad8a6';
    rect(ctx,-46,-45,92,90,11,dark);
    rect(ctx,-45,-45,90,86,10,gradient(ctx,-45,42,[[0,light],[1,mid]]));
    rect(ctx,-39,-39,78,74,8,'#ffffff32');
    ctx.strokeStyle='#ffffffbb';ctx.lineWidth=2;ctx.stroke();
    if (ice) {
      piece(16,0,-1,77,Math.sin(a)*.03);
      ctx.strokeStyle='#ffffff';ctx.lineCap='round';ctx.lineWidth=3.3;
      ctx.beginPath();ctx.moveTo(-38,-18);ctx.lineTo(-21,-35);ctx.moveTo(26,32);ctx.lineTo(37,21);ctx.stroke();
    } else {
      ctx.rotate(delta===1 ? 0 : delta===-1 ? Math.PI : Math.sign(delta)*Math.PI/2);
      ctx.lineJoin=ctx.lineCap='round';
      for(let k=0;k<2;k++){
        const u=-18+24*k+Math.sin(time*.007)*3;
        ctx.beginPath();ctx.moveTo(u-7,-19);ctx.lineTo(u+11,0);ctx.lineTo(u-7,19);
        ctx.lineWidth=16;ctx.strokeStyle='#207361';ctx.stroke();
        ctx.lineWidth=9;ctx.strokeStyle='#fff9d3';ctx.stroke();
      }
    }
    ctx.restore();
  }
  function objects(path,finish){
    const collected=Kitchen.countFish(board,path);
    for(let i=0;i<board.size**2;i++){
      const [x,y]=origin(i), a=time*.003+i;
      ctx.save();
      if(block&&block.index===i&&time-block.at<320)ctx.translate(Math.sin((time-block.at)*.06)*4,0);
      if(board.force.has(i)){
        autoTile(x,y,board.force.get(i),a);
      }else if(i===board.bell && !Kitchen.unlocked(board,path)){
        oval(ctx,x,y+29,29,7,'#ce812d54');
        piece(9,x,y-7+2*Math.sin(a),86,Math.sin(a*1.6)*.11);
      }else if(i===board.door && !Kitchen.unlocked(board,path)){
        oval(ctx,x,y+32,39,9,'#9a491d50');piece(10,x,y-5,94);
      }else if(i===board.door && !Kitchen.covered(board,path,i)){
        ring(x,y,35,'#64a566',4,[9,5]);badge(x,y,'✓','#299771',22);
      }else if(i===board.shrimp && !path.includes(i)){
        oval(ctx,x,y+28,28,7,'#97612b44');
        piece(15,x,y-4+4*Math.sin(a*2),83,.09*Math.cos(a*2));
      }else if(!board.spaces.has(i)){
        oval(ctx,x,y+31,43,12,'#8e451e45');piece(3,x,y+3,96,0,1+.017*Math.sin(a));
        ctx.save();ctx.translate(x+26,y-29+3*Math.sin(a));ctx.rotate(.21);
        ctx.font='bold 18px Arial';ctx.fillStyle='#795044';ctx.fillText('z',0,0);
        ctx.font='bold 13px Arial';ctx.fillText('z',10,-9);ctx.restore();
      }else if(board.gates.includes(i)){
        oval(ctx,x,y+22,32,13,'#7e323938');piece(4,x,y-2,90,.23*Math.sin(a)+time*.00055);
        if(!path.includes(i))ring(x,y-2,41,'#8b4097',2,[1,11]);
      }else if(Kitchen.atBowl(board,i)){
        const ready=collected===board.fish.length && Kitchen.unlocked(board,path);
        const scale=finish ? 1+.1*Math.cos(finish*Math.PI*8) : 1;
        if(ready)ring(x,y,43,'#ed8b1c',3,[8,6]);
        oval(ctx,x,y+34,37,10,'#9f471b42');
        piece(2,x,y-2+(ready?Math.sin(a*1.7)*2:0),97*scale);
        steam(x-8,y,a);
      }else if(board.fish.includes(i)&& !Kitchen.covered(board,path,i)){
        const f=board.fish.indexOf(i);
        const dy=Math.sin(a*1.55);
        const available=!board.order||collected===f;
        if(!available)ctx.globalAlpha=.69;
        oval(ctx,x,y+23,23+dy*2,5.6,'#ae5e2244');
        piece(1,x,y-6+dy*3,76,-.11+Math.cos(a)*.089);
        ctx.globalAlpha=1;
        if(board.order)badge(x+28,y+22,String(f+1),available?'#dc4930':'#606e7d');
      }
      ctx.restore();
    }
  }
  function smooth(points) {
    const curve=new Path2D();
    curve.moveTo(...points[0]);
    if(points.length===1)curve.lineTo(points[0][0]+.1,points[0][1]);
    for(let i=1;i<points.length-1;i++){
      const [a,b]=points[i-1], [x,y]=points[i], [c,d]=points[i+1];
      const radius=Math.min(33,Math.hypot(x-a,y-b)*.47,Math.hypot(c-x,d-y)*.47);
      curve.lineTo(x+Math.sign(a-x)*radius,y+Math.sign(b-y)*radius);
      curve.quadraticCurveTo(x,y,x+Math.sign(c-x)*radius,y+Math.sign(d-y)*radius);
    }
    curve.lineTo(...points.at(-1));return curve;
  }
  function stroke(curve,width,col,dy=0) {
    ctx.save();ctx.translate(0,dy);ctx.strokeStyle=col;ctx.lineWidth=width;
    ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(curve);ctx.restore();
  }
  function body(points,colors,skin,isTail){
    const curve=smooth(points);
    stroke(curve,60,'#71331037',6);
    stroke(curve,60,colors[0]);stroke(curve,53,colors[1]);
    stroke(curve,46,colors[2],-3);
    stroke(curve,35,colors[4],-7);
    stroke(curve,33,colors[2],-4);
    for(let k=0;k+1<points.length;k++){
      const [ax,ay]=points[k], [bx,by]=points[k+1];
      if(Math.hypot(ax-bx,ay-by)<63)continue;
      ctx.save();ctx.translate((ax+bx)/2,(ay+by)/2);ctx.rotate(Math.atan2(by-ay,bx-ax));
      ctx.fillStyle=(skin===1&&k%3===1)?'#3d2723':colors[3];
      for(let u=0;u<2;u++){
        const v=u?9:-7;
        ctx.beginPath();ctx.moveTo(v-5,-25);ctx.quadraticCurveTo(v,-28,v+6,-25);
        ctx.quadraticCurveTo(v-1,u?12:23,v-5,-25);ctx.fill();
      }
      ctx.fillStyle=colors[1];ctx.beginPath();ctx.moveTo(-9,25);ctx.quadraticCurveTo(-4,6,3,25);ctx.fill();
      ctx.restore();
    }
    if(isTail){
      const [x,y]=points[0], [u,v]=points[1]||[x+1,y];
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(v-y,u-x));
      const end=new Path2D();end.moveTo(4,2);
      end.bezierCurveTo(-29,6,-37,-20,-24+Math.sin(time*.006)*4,-26);
      stroke(end,24,colors[0]);stroke(end,17,colors[2]);stroke(end,10,'#fff2d6',-2);ctx.restore();
    }
  }
  function noodle(path,skin,finish){
    if(!path.length)return;
    const shades=palettes[skin];
    const t=(time-lastStep)/100;
    let startAt=0, pos=path.map(origin);
    if(!finish && slideCount && t>=0 && t < slideCount*.82 && path.length>slideCount && !reduced){
      const fraction = t / .82;
      const index = path.length-1-slideCount+Math.floor(fraction);
      const p=pos[index], q=pos[index+1];
      pos[index+1]=p.map((v,j)=>v+(q[j]-v)*(fraction%1));
      pos.length=index+2;
      path=path.slice(0,pos.length);
    }else if(finish>0){
      const offset=Math.min(path.length-1,Math.max(0,finish*1.07-.045)*(path.length-1));
      startAt=Math.floor(offset);
      if(startAt>=path.length-1)return;
      if(board.destination[path[startAt]]!==path[startAt+1]){
        const old=pos[startAt], next=pos[startAt+1];
        pos[startAt]=old.map((v,j)=>v+(next[j]-v)*(offset-startAt));
      }
    }else if(t<1&&t>=0&&path.length>1&&!reduced){
      const front=pos.at(-1), old=pos.at(-2);
      if(board.destination[path.at(-1)]!==path.at(-2))
        pos[pos.length-1]=front.map((v,j)=>v+(old[j]-v)*(1-t)**3);
    }
    const [hx,hy]=pos.at(-1);
    if(path.length>1){
      let section=[];
      for(let j=startAt;j<path.length;j++){
        section.push(pos[j]);
        if(j===path.length-1||board.destination[path[j]]===path[j+1]){
          body(section,shades,skin,j===section.length-1+startAt&&!finish);
          section=[];
        }
      }
      if(board.dual&&!finish){
        const [x,y]=pos[0];
        badge(x+18,y+17,'⇄','#187e82',16);
      }
    }
    if(finish){piece(2,hx,hy-2,99*(1+.1*Math.sin(finish*20)));return}
    const bob=Math.sin(time*.004), happy=Math.max(0,1-(time-bounce)/290);
    const squish=Math.sin(happy*Math.PI);
    const appearing=Math.max(0,1-(time-warp)/190);
    const width=(99+9*squish)*(1-.55*appearing);
    if(path.length===1)oval(ctx,hx,hy+35,34,9,'#83310f4d');
    piece(avatar[skin],hx,hy-4+bob*2-5*squish,width,.03*Math.sin(time*.003),1-.025*bob);
  }
  function spawn(index,type,amount=10){
    if(reduced || !board)return;
    const [x,y]=origin(index);
    for(let i=0;i<amount;i++){
      const velocity=40+Math.random()*75, angle=Math.random()*TAU;
      sparkles.push({x,y,dx:Math.cos(angle)*velocity,dy:Math.sin(angle)*velocity-62,start:performance.now(),type,i});
    }
  }
  function particles(now){
    sparkles=sparkles.filter(p=>now-p.start<650);
    for(const p of sparkles){
      const t=Math.max(0,(now-p.start)/650),x=p.x+t*p.dx,y=p.y+t*p.dy+84*t*t;
      ctx.save();ctx.globalAlpha=Math.min(1,2-2*t);
      if(p.i===0&&p.type==='eat')piece(1,p.x,p.y-(t*85),40*(1-t),-.4);
      else if(p.type==='warp')ring(x,y,5,'#b651c5',2.5);
      else if(p.i%4===0)piece(5,x,y,(19-8*t),t*4);
      else oval(ctx,x,y,3,6,['#f97c33','#fffadc','#ffd33c','#7bc8bc'][p.i%4],p.i+t*5);
      ctx.restore();
    }
  }
  function guidance(path,tip,guide){
    const head=path.at(-1);
    const [x,y]=origin(head);
    if(tip?.kind==='rewind'){
      const to=path.indexOf(tip.path.at(-1));
      for (const id of path.slice(to+1)) ring(...origin(id),37,'#d73e20',3.5,[6,6]);
    }else if(tip?.kind==='move'||guide){
      const dest=tip?.target??board.route[1];
      const [a,b]=origin(dest);
      ctx.save();
      if(!guide)ring(a,b,42,'#2e9379',4.2,[10,6]);
      ctx.translate(x,y);ctx.rotate(Math.atan2(b-y,a-x));
      const wave=Math.sin(time*.005);
      ctx.globalAlpha=guide ? .8+.18*wave : 1;
      const end=guide?84:66;
      for(let i=0;i<3;i++)oval(ctx,47+i*(end-46)/3+wave*2,0,2.7,2.7,'#a65b20');
      ctx.strokeStyle=guide?'#ab5b1e':'#187463';ctx.lineWidth=4.9;ctx.lineJoin='round';ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(end-7+3*wave,-8);ctx.lineTo(end+2+3*wave,0);ctx.lineTo(end-7+3*wave,8);ctx.stroke();
      ctx.restore();
    }else if(tip?.kind==='flip')ring(...origin(path[0]),44,'#168b7e',4.2,[8,6]);
  }
  function render(state,now) {
    if(!board||!size)return;
    const {path,skin,tip,guide,finish}=state;
    time=now;selectedPlate=state.plate??-1;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.drawImage(wood,0,0);ctx.setTransform(unit,0,0,unit,0,0);
    objects(path,finish);
    if(path.length){
      if(!finish&&state.dragging&&!tip&&!guide){
        const from=path.at(-1);
        for(const v of board.neighbors[from]){
          if(Kitchen.covered(board,path,v)||board.fish.includes(v)||board.force.has(v)||board.gates.includes(v)||v===board.bell||v===board.door||v===board.shrimp||Kitchen.atBowl(board,v))continue;
          const [x,y]=origin(v);pad(ctx,x,y,1.75,'#bf752348');
        }
      }
      if(!finish)guidance(path,tip,guide);
      if(board.twin){
        const twinPath=path.map(board.opposite);
        noodle(twinPath,skin===2?0:2,finish);
        if(tip?.kind==='move')ring(...origin(board.opposite(tip.target)),42,'#2e9379',3,[10,6]);
      }
      noodle(path,skin,finish);
    }
    particles(now);
  }
  return {
    load(b){board=b;slideCount=0;block=null;lastStep=warp=bounce=-1000;sparkles=[];layout()},
    layout,render,spawn,
    step(kind,i,slide=0){
      const now=performance.now();
      slideCount=slide?slide+1:0;
      lastStep=slideCount||['step','eat','bell','shrimp'].includes(kind)?now:-1000;
      if(['eat','flip','touch','warp','bell','shrimp'].includes(kind))bounce=now;
      if(kind==='warp')warp=now;
      if(['eat','warp','flip','bell','shrimp'].includes(kind))spawn(i,kind);
    },
    bump(index){block={index,at:performance.now()}}
  };
}
