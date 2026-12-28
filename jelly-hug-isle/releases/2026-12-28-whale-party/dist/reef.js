/* The board has a six-by-six, 600 unit playfield so touch and canvas always agree. */
function Reef(canvas){
  'use strict';
  const c=canvas.getContext('2d'),{palette,jelly,oval,rect,heart,stroke,line,gradient}=Paint.art;
  const half=Math.PI, tau=half*2, clamp=n=>Math.min(1,Math.max(0,n));
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const xy=i=>[50+Shoal.x(i)*100,50+Shoal.y(i)*100];
  let game=null,t0=0,frame=0,anim=null,prior=null,skin=-1,cache=[],floor;
  let path=[],ring=false,hint=null,forecast=null,tipPoint=null,cursor=-1,aim=false,guideStart=0;
  function texture(side){
    const b=document.createElement('canvas');b.width=b.height=side;return b;
  }
  function redraw(){
    const pixels=Math.round(canvas.getBoundingClientRect().width*Math.min(3,devicePixelRatio||1));
    if(!game||pixels<1)return;
    const n=Math.min(1584,Math.max(600,pixels));
    canvas.width=canvas.height=n;
    floor=texture(n);
    const f=floor.getContext('2d');f.scale(n/600,n/600);
    const sea=game.index<0?['#683bab','#372476','#291661']:['#206eac','#1b548e','#123a7d'];
    rect(f,0,0,600,600,25,gradient(f,0,600,...sea));
    for(let i=0;i<36;i++){
      const xx=Shoal.x(i)*100,yy=Shoal.y(i)*100;
      const alt=(Shoal.x(i)+Shoal.y(i))%2;
      rect(f,xx+1,yy+1,98,98,22,'#04134a55');
      rect(f,xx+2,yy+1,96,95,21,gradient(f,yy,yy+100,alt?'#9eeeff48':'#8be7ff38','#95edff17','#8fdfff07'));
      rect(f,xx+3.5,yy+2.5,93,91.5,20,'#83f3ff07');stroke(f,1.4,'#a8faff30');
      line(f,xx+24,yy+4.4,xx+65,yy+4.4,2,'#cffdff37');
    }
  }
  function costumes(n){
    if(skin===n)return;
    skin=n;
    cache=[];
    for(let i=0;i<6;i++){
      const expressions={};
      for(const face of ['smile','joy','blink']){
        const b=texture(224),g=b.getContext('2d');
        jelly(g,i,112,114,200,face,[0,0],skin);
        expressions[face]=b;
      }
      cache.push(expressions);
    }
  }
  function foam(index,amount,t){
    const [x,y]=xy(index),gold=amount>1;
    c.save();c.translate(x,y);
    const r=46.8+(reduced?0:1.2*Math.sin(t*.003+index));
    const fill=c.createRadialGradient(0,0,25,0,0,r);
    fill.addColorStop(0,'#dbfbff02');fill.addColorStop(.85,gold?'#ffde8050':'#9fffff48');
    fill.addColorStop(1,gold?'#ffc242cf':'#70eaffaf');
    oval(c,0,0,r,r,fill);stroke(c,4.5,gold?'#ffdf71':'#9ffcff');
    if(gold){oval(c,0,0,r-5,r-5,'transparent');stroke(c,2.2,'#fff4b5')}
    c.beginPath();c.arc(0,0,r-3,3.69,4.49);stroke(c,5,'#fff');
    c.beginPath();c.arc(0,0,r-2,.11,.91);stroke(c,3.2,'#fff7fcab');
    oval(c,-39,-12,3,5,'white',.21);
    c.restore();
  }
  function bolt(x,y,t){
    c.save();c.translate(x+30,y-30);
    c.rotate(.09+(reduced?0:Math.sin(t*.006+x)*.11));
    oval(c,0,0,17,17,'#93421a');oval(c,0,-1,16,16,'#ffdd5b');oval(c,0,-1,13,13,'#952886');
    c.beginPath();c.moveTo(-1,-13);c.lineTo(9,-13);c.lineTo(3,-4);c.lineTo(11,-4);c.lineTo(-5,12);c.lineTo(-2,1);c.lineTo(-10,1);c.closePath();c.fillStyle='#ffef40';c.fill();stroke(c,1.9,'#fff9d5');
    c.restore();
  }
  function doll(i,cell,t,dy=0,scale=1,pressed=false,blink=true,squash=0){
    if(scale<=0)return;
    const [x,y]=xy(i),phase=i*31.78+t*.0035;
    const breathe=reduced?0:Math.sin(phase)*.014;
    c.save();c.translate(x,y+dy);
    const em=pressed?'joy':blink&&!reduced&&(t+i*823)%5900<138?'blink':'smile';
    c.scale(scale,scale);
    if(pressed)c.rotate(Math.sin(phase*2)*.06);
    oval(c,0,33,37,10,'#07235564');
    c.save();
    c.scale(1-breathe+sq(squash),1+breathe-sq(squash));
    const size=pressed?106:99;
    c.drawImage(cache[cell.c][em],-size/2,-size/2,size,size);
    c.restore();
    if(cell.b)bolt(0,0,t);
    c.restore();
  }
  const sq=v=>v*.13;
  function pathLine(points,closed,t,demo=false){
    if(!points.length)return;
    const list=closed?[...points,points[0]]:points;
    const positions=list.map(xy);
    if(!demo&&!closed&&tipPoint){
      const [x,y]=positions.at(-1),dx=tipPoint[0]-x,dy=tipPoint[1]-y;
      const w=Math.min(1,90/Math.max(1,Math.hypot(dx,dy)));
      positions.push([x+dx*w,y+dy*w]);
    }
    c.save();
    c.beginPath();positions.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(closed){
      c.fillStyle=demo?'#fffcba20':'#ffdf6138';c.fill();
    }
    stroke(c,demo?12:15,'#02154c80');
    stroke(c,demo?8:11,demo?'#fff989':closed?'#fff181':'#fffeee');
    if(!demo)stroke(c,5.5,closed?'#ffb400':palette[game.cells[points[0]].c]);
    if(!reduced){
      c.setLineDash([3,18]);c.lineDashOffset=-t*.06;stroke(c,demo?5:4,demo?'#e88814':'#fff');
    }
    c.restore();
    const [xx,yy]=positions[0];
    oval(c,xx,yy,10,10,'#ffcb46');stroke(c,4,'white');
    if(demo&&!reduced){
      const seg=positions.length-1;
      const u=Math.max(0,t-guideStart)%2850/2850;
      const edge=Math.min(seg-.0001,u*seg*1.28);
      const i=Math.floor(edge),g=edge-i;
      const [x0,y0]=positions[i],[x1,y1]=positions[i+1];
      const x=x0+(x1-x0)*g,y=y0+(y1-y0)*g;
      oval(c,x,y,22,22,'#ffffff70');stroke(c,3,'#fff');
      oval(c,x,y,12,12,'#fff');
    }
  }
  function highlight(i,t,bright=false){
    const [x,y]=xy(i);
    const a=bright?'#ffdb6888':'#88ffff35';
    rect(c,x-47,y-47,94,94,23,a);stroke(c,bright?5:3.2,bright?'#fff591':'#8effff');
  }
  function drawPlay(t){
    const demo=hint&&!path.length&&forecast===null;
    const route=demo?hint.path:path;
    const hit=forecast?forecast.removed:demo&&hint.isWave?hint.removed:[];
    const group=new Set(route);
    if(path.length||aim&&hit.length){
      c.fillStyle='#08144530';c.fillRect(0,0,600,600);
    }
    for(let i=0;i<36;i++){
      if(group.has(i))highlight(i,t,true);
      else if(hit.includes(i))highlight(i,t);
      else if(i===cursor)highlight(i,t,true);
    }
    const on=demo?hint.ring:ring;
    for(let i=0;i<36;i++){
      if(path.length&&!group.has(i)&&!hit.includes(i)&&game.cells[path[0]].c!==game.cells[i].c)c.globalAlpha=.59;
      doll(i,game.cells[i],t,0,group.has(i)?1.055:1,group.has(i)&&!demo);
      c.globalAlpha=1;
      if(game.foam[i])foam(i,game.foam[i],t);
    }
    if(route.length)pathLine(route,on,t,!!demo);
    if(cursor>=0||demo&&hint.isWave){
      const [x,y]=xy(cursor>=0?cursor:hint.whale);
      rect(c,x-45,y-45,90,90,20,'transparent');stroke(c,5,'white');
    }
    if(path.length&&tipPoint&&!on){
      const [x,y]=tipPoint;oval(c,x,y,12,12,'#fffeeabd');stroke(c,2,'#ffbb34');
    }
  }
  function splash(x,y,p,i,color){
    if(p<0||p>=1)return;
    c.save();c.globalAlpha=1-p;
    const r=16+55*Math.sqrt(p);
    oval(c,x,y,r,r,'transparent');stroke(c,5*(1-p)+.5,'#fff6b8');
    for(let j=0;j<7;j++){
      const deg=i*3.7+j*tau/7,dist=(1-Math.pow(1-p,2))*(60+(i+j)%4*18);
      const px=x+Math.cos(deg)*dist,py=y+Math.sin(deg)*dist+p*p*64-45*p;
      if(j%3===0)heart(c,px,py,17*(1-p*.5),j===3?'#fff7aa':color);
      else{oval(c,px,py,6,6,j%2?'white':color);stroke(c,1.7,'#fff')}
    }
    c.restore();
  }
  function drawMotion(t){
    const a=anim,ms=t-a.time,w=a.effect;
    const gain=clamp(ms/a.duration);
    if(!reduced&&(w.ring||w.isWave||w.sparks.length)&&ms<230){
      c.translate(Math.sin(ms*.104)*(1-ms/230)*4.8,Math.cos(ms*.091)*(1-ms/230)*3);
    }
    if(w.isWave&&!reduced&&ms<410){
      const [x,y]=xy(w.whale);
      for(const r of [100,68,35]){
        const p=clamp(ms/410);
        c.save();c.globalAlpha=(1-p)*.9;
        line(c,0,y,600,y,r,'#a4edff');line(c,x,0,x,600,r,'#a4edff');
        if(game.perks.includes(4)){
          line(c,x-600,y-600,x+600,y+600,r,'#a4edff');line(c,x-600,y+600,x+600,y-600,r,'#a4edff');
        }
        c.restore();
      }
    }
    for(let i=0;i<36;i++){
      if(ms<a.drop){
        const k=a.order[i];
        let size=1;
        if(k!==undefined){
          const p=clamp((ms-k)/a.burst);
          size=reduced?1-p:1+.18*Math.sin(p*half)-p**3;
          if(p>=1)size=0;
          if(w.sparks.includes(i))highlight(i,t,true);
        }
        doll(i,prior.cells[i],t,0,size,k!==undefined,false);
        if(prior.foam[i]&&(k===undefined||ms-k<80))foam(i,prior.foam[i],t);
      }else{
        const distance=w.mixed?-6:w.from[i]-Shoal.y(i);
        const delay=reduced?0:Shoal.x(i)*11;
        const progress=clamp((ms-a.drop-delay)/(a.duration-a.drop-delay));
        const fall=clamp(progress*1.38);
        const bounce=fall===1&&!reduced&&distance?Math.sin(half*(progress-.725)/.275):0;
        const dy=reduced?0:distance*100*(1-fall*fall)-bounce*8;
        doll(i,game.cells[i],t,dy,1,false,true,bounce);
        if(game.foam[i])foam(i,game.foam[i],t);
      }
    }
    if(!reduced)for(const i of w.removed){
      const delta=ms-a.order[i];
      const [x,y]=xy(i);
      if(w.sparks.includes(i)&&delta>=0&&delta<300){
        const u=delta/300;
        c.save();c.globalAlpha=1-u;oval(c,x,y,138*u,138*u,'#ffce4d33');stroke(c,10*(1-u)+1,'#ffde53');c.restore();
      }
      splash(x,y,(delta-45)/410,i,palette[prior.cells[i].c]);
    }
    if(gain>=1){
      anim=null;prior=null;
      queueMicrotask(a.done);
    }
  }
  function draw(t){
    if(!floor||!game)return;
    c.setTransform(canvas.width/600,0,0,canvas.width/600,0,0);
    c.clearRect(0,0,600,600);c.drawImage(floor,0,0,600,600);
    c.save();
    if(anim)drawMotion(Math.max(t,anim.time));else drawPlay(t);
    c.restore();
  }
  function step(t){
    if(!game)return;
    frame=requestAnimationFrame(step);
    if(t-t0>=(anim||path.length?0:reduced?350:hint?19:42)){t0=t;draw(t)}
  }
  function clear(){
    path=[];hint=forecast=tipPoint=null;aim=ring=false;cursor=-1;
  }
  function start(s,outfit){
    game=s;anim=prior=null;clear();costumes(outfit);redraw();draw(performance.now());
    if(!frame)frame=requestAnimationFrame(step);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;anim=game=floor=prior=null;clear();
  }
  function show(p,loop,plan,point,whale,focus=-1){
    path=p;ring=loop;forecast=plan;tipPoint=point;aim=whale;cursor=focus;hint=null;
    draw(performance.now());
  }
  function animate(before,effect,done){
    clear();prior=before;
    const order={};let lag=0;
    effect.removed.forEach((v,i)=>{
      const spread=effect.isWave?Math.abs(Shoal.x(v)-Shoal.x(effect.whale))+Math.abs(Shoal.y(v)-Shoal.y(effect.whale)):i;
      order[v]=reduced?0:Math.min(145,spread*(effect.isWave?18:13));lag=Math.max(lag,order[v]);
    });
    const burst=reduced?60:138,drop=lag+burst;
    anim={effect,time:performance.now(),order,burst,drop,done,duration:drop+(reduced?52:365)};
  }
  function hintPath(a){clear();hint=a;guideStart=performance.now();draw(guideStart)}
  new ResizeObserver(redraw).observe(canvas);
  return {start,stop,show,animate,hintPath,clear,costumes};
}

