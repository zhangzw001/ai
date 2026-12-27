'use strict';
let draft,foldBefore=null,testingEdit=false,autoId=null,origId=null,foldAnim=null,foldDrag=null,modeFree=false,redoPile=[],mirrorFold=false,foldScale,paperNow,measureNow,clipDrag=null;
const swatches=[0,2,1,3,4,0];
function workstation(title,back,subtitle=''){
 return `<header class="deskHead">${circle('left',back,'返回')}<div><h1>${title}</h1>${subtitle?`<small>${subtitle}</small>`:''}</div><i></i></header>`
}
function planeImage(item,marks=false){
 const red=item.teamWing&&!item.print&&item.k===0;
 const m=Origami.measure(item),tint=red?'#fff4ca':colors[item.k],w=Math.max(m.w,m.h),s=w*.025,id='cut'+(++planeImage.n);
 const print=PhotoPaper.svg(item,id);
 const galaxy=!print&&item.k===5;
 const night=galaxy?`<linearGradient id="${id}sky" x2="25%" y2="100%"><stop stop-color="#192d76"/><stop offset=".57" stop-color="#0e89a9"/><stop offset="1" stop-color="#8d6dcf"/></linearGradient>`:'';
 const stars=galaxy?Array.from({length:52},(_,i)=>`<circle cx="${m.left+m.w*((i*37)%53)/53}" cy="${m.top+m.h*((i*i+13*i)%59)/59}" r="${s*(i%6?.19:.49)}" fill="#fff6cb"/>`).join(''):'';
 const pts=m.polys.map(p=>p.map(q=>q.slice(0,2).join(',')).join(' '));
 const cut=pts.map(q=>`<polygon points="${q}"/>`).join('');
 const polys=m.polys.map((p,i)=>`<polygon points="${pts[i]}" fill="${galaxy?'url(#'+id+'sky)':p.face?(p.face.sn>0?'#a9deea':'#ecc79b'):red?['#ed4125','#fa6845','#df3821'][i%3]:['#fffcf0','#ecf2f6','#fffdf8'][i%3]}"/>${print?print.layer(p,i,pts[i]):''}<polygon points="${pts[i]}" fill="none" stroke="${item.outline?'#617f8c23':'#70839899'}" stroke-width="${s*.22}" stroke-linejoin="round"/>`).join('');
 const x=m.left+.28*m.w,y=m.top+.71*m.h;
 const pin=m.clipG?`<circle cx="${m.ax}" cy="${m.ay}" r="${s*1.48}" fill="#d7901e" stroke="#fffdf3" stroke-width="${s*.4}"/>`:'';
 const diag=marks?`<path d="M${m.X} ${m.Y} L${m.px} ${m.py}" stroke="#384d62" stroke-width="${s*.5}"/><circle cx="${m.px}" cy="${m.py}" r="${s*1.57}" fill="none" stroke="#168fb9" stroke-width="${s*.65}"/><circle cx="${m.X}" cy="${m.Y}" r="${s*.95}" fill="#d64332" stroke="white" stroke-width="${s*.31}"/>`:'';
 return `<svg class="miniature" viewBox="${m.cx-w*.62} ${m.cy-w*.62} ${w*1.24} ${w*1.24}"><defs>${night}${print?.defs||''}<clipPath id="${id}">${cut}</clipPath></defs><g transform="rotate(${marks?0:24} ${m.cx} ${m.cy})">${polys}<g clip-path="url(#${id})">${stars}<path d="M${m.cx} ${m.top} l${-s*2} ${m.h} h${s*4}Z" fill="#7c9fbd" opacity=".66"/><g opacity="${print?0:1}"><path stroke="${tint}" stroke-width="${s*1.12}" d="M${m.cx+.18*m.w} ${m.bottom-.16*m.h}l${m.w*.4} ${-m.h*.12} M${m.cx+.18*m.w} ${m.bottom-.23*m.h}l${m.w*.4} ${-m.h*.12}"/><polygon fill="${tint}" points="${starPoints(x,y,s*2.6)}"/></g></g>${pin}${diag}</g></svg>`
}
planeImage.n=0;
function paperShop(def=0){
 resetGestures();goto('templates');byLine=false;plan=null;testingEdit=false;foldBefore=null;origId=autoId=null;redoPile=[];mirrorFold=false;modeFree=def===5;
 draft={p:def,k:swatches[def],trim:0,tips:0,name:planes[def].name+' '+String(save.next).padStart(2,'0'),folds:[],wide:def===3,gsm:80,clipG:0,clipX:0,clipY:.1};
 const p=planes[def];
 ui.innerHTML=`<section class="work templates">${workstation('选择折法','home',whoNext())}
 <div class="designs">${planes.map((v,i)=>`<button data-do="template:${i}" class="blueprint ${i===def?'selected':''}">${i===5?`<span class="plainSheet">${icon('plus',34)}</span>`:planeImage({p:i,k:swatches[i]})}<strong>${v.name}</strong>${i===def?`<em>${icon('check',16)}</em>`:''}</button>`).join('')}</div>
 <div class="spec paper"><div><h2>${p.name}</h2><span>${p.info}</span></div><div class="recipeNote">${def===5?'先点纸角，再点落点。<br>也可从照片提取机型。':Origami.recipes[def].length+' 道折痕 · '+(def===3?'横向':'纵向')+' A4<br>随时可以改为自由折叠'}</div></div>
 <div class="actions">${save.hangar.length?btn('从机库选','hangar','small','box'):''}${btn('导入图片','photoOpen','small','image')}${btn(def===5?'开始自由折':'动手折','fold','gold','stack')}</div></section>`
}
function meter(text,value){return `<div class="meter"><span>${text}</span><i><b style="width:${value}%"></b></i><strong>${value}</strong></div>`}
function weightText(m){
 const mm=(x,labels)=>Math.abs(x)<.55?'居中':labels[x>0?1:0]+Math.abs(x).toFixed(1)+' mm';
 return `<div class="massGrid"><div>前 <b>${m.front.toFixed(2)}</b><i><em style="width:${m.front/m.mass*100}%"></em></i>后 <b>${m.rear.toFixed(2)}</b> g</div><div>左 <b>${m.leftG.toFixed(2)}</b><i><em style="width:${m.leftG/m.mass*100}%"></em></i>右 <b>${m.rightG.toFixed(2)}</b> g</div></div>
 <div class="cgRead"><span>${m.mass.toFixed(2)} g · ${Math.round(m.area/100)} cm²</span><span>重心${mm(m.Y-m.py,['前移 ','后移 '])} · ${mm(m.X-m.px,['左偏 ','右偏 '])}</span></div>`
}
function legend(){return '<div class="keyDots"><i></i>重心 <i></i>估算升力中心</div>'}
let plannedWind=null;
function forecastFlight(){
 if(state!=='tailor')return;
 const ref=testingEdit?flight:null;
 const course=courseChoice();
 if(!ref&&!session&&plannedWind==null)plannedWind=Math.floor(Math.random()*99991)+1;
 const seed=ref?ref.seed:session?roundSeed():save.mode===4?readCode(save.rivalCode).seed:save.mode===3?schedule().seed:plannedWind;
 const f=newThrow({item:draft,seed,c:course.i,a:videoRewards.selected(),...(ref?{tech:ref.opt.tech,boost:ref.opt.boost,weather:ref.weather,active:ref.opt.active}:{...loadout(),weather:weatherChoice()}),el:ref?.opt.el??10,yaw:ref?.opt.yaw??0,power:ref?.opt.power??1});
 const m=f.p.m,series=[[0,f.y,0]],startWind=windSummary(f,f.yaw);
 let i=0;
 while(!f.done){
   integrate(f,1/120);
   if(++i%6===0||f.done)series.push([f.t,f.y,f.drift])
 }
 function plot(side){
   const vals=series.map(p=>p[side?2:1]),hi=side?Math.max(.5,...vals.map(Math.abs)):Math.max(f.peak,1);
   const pts=series.map(([t,y,d])=>[(4+312*t/f.t).toFixed(2),((side?46:88)-(side?42*d:84*y)/hi).toFixed(2)]);
   const end=pts.at(-1),ink=side?'#b26826':'#0c829e';
   return `<div class="forecastChart"><div class="cgRead"><strong>${side?'横向偏移':'飞行高度'}</strong><b>${side?(Math.abs(f.drift)<.05?'落点居中':'落点'+(f.drift<0?'左偏 ':'右偏 ')+Math.abs(f.drift).toFixed(1)+' m'):'最高 '+f.peak.toFixed(1)+' m'}</b></div>
   <svg viewBox="0 0 320 92" aria-label="${side?'横向偏移':'高度'}随时间变化"><path d="M4 4V88H316M4 46H316M82 4V88M160 4V88M238 4V88M316 4V88" fill="none" stroke="#98b8ba78"/>
   <path d="M4 ${side?46:88}H316" stroke="#73959c"/><polygon points="4,${side?46:88} ${pts.join(' ')} 316,${side?46:88}" fill="${ink}" opacity=".1"/>
   <polyline points="${pts.join(' ')}" stroke="${ink}" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
   <circle fill="${ink}" cx="${end[0]}" cy="${end[1]}" r="3.6"/></svg>
   <div class="chartAxis"><span>0 s</span><span>${side?'上方右偏，下方左偏 · ±'+hi.toFixed(1)+' m':'预计飞行距离 '+f.dist.toFixed(2)+' m'}</span><span>${f.t.toFixed(1)} s</span></div></div>`
 }
 const dir=Math.abs(f.opt.yaw)<.5?'正前方':(f.opt.yaw>0?'向右':'向左')+Math.abs(f.opt.yaw).toFixed(1)+'°';
 show('prediction','航迹预估',`<p class="estimateNote">${course.name} · ${f.a.name} · ${dir} · 仰角 ${f.opt.el.toFixed(1)}° · 力度 ${Math.round(f.opt.power*100)}%<br>${startWind}</p>${weightText(m)}${plot(false)}${plot(true)}
 <p class="estimateNote">${balanceHint(f)}<br>${ref?.opt.active?"沿用主动技能和上次投法。":"按未开启主动技能估算。"}更换折痕、选手或投法会改变航迹。</p><div class="actions">${btn('返回配平','dismissForecast','gold','left')}</div>`,true,-1,'dismissForecast')
}

function forecast(m){
 const t=(draft.trim||0),r=(m.lon+.015*t);
 return [Math.abs(m.lat)<.009?'横向平衡':(m.lat<0?'倾向左转':'倾向右转'),r<-.04?'机头偏沉，容易俯冲':r>.044?'容易抬头或失速':'适合平稳滑翔'].join(' · ')
}
let byLine=false,plan=null,firstPin=null,snapping=true,batches=[],quickChoice=null;
function resetGestures(){
 firstPin=null;quickChoice=null;batches=[];foldDrag=null;foldAnim=null;plan=null
}
function openEditor(){
 draft.name=$('airname').value.trim()||planes[draft.p].name;foldBefore=Origami.copy(draft);
 resetGestures();redoPile=[];mirrorFold=false;byLine=false;
 const last=draft.folds[draft.folds.length-1];
 if(Origami.raisedStep(last)){byLine=true;draft.folds.pop();foldPage(true,last)}
 else foldPage(true)
}
function setPlan(op,v){
 if(foldAnim||foldDrag)return;
 if(op==='pickFold'){byLine=!!v;if(byLine)mirrorFold=false;quickChoice=null;foldPage(true);return}
 if(!plan)return;
 const s=plan.step.slice();
 if(op==='applyLine'){if(plan.parts)crease(s,plan.rest);return}
 if(op==='cancelLine'){quickChoice=null;foldPage(true);return}
 if(op==='otherSide'){mirrorFold=false;quickChoice=null;foldPage(true,Origami.opposite(s));return}
 if(op==='bend')s[4]=Math.sign(s[4]||1)*v;
 if(op==='foldDown')s[4]=-(s[4]||180);
 if(Origami.raisedStep(s)){mirrorFold=false;quickChoice=null}
 foldPage(true,s)
}
function creaseInfo(step,paired=mirrorFold&&!byLine,middle=measureNow.cx){
 if(!step||step.some(q=>!Number.isFinite(q)||Math.abs(q)>240))return null;
 const parts=Origami.split(paperNow,step);
 if(!parts)return null;
 const rest=[];let other=null;
 if(paired&&draft.folds.length<15&&!Origami.raisedStep(step)&&Math.abs(step[0]-middle)>1){
   const second=step.map((x,i)=>i===0||i===2?2*middle-x:x);
   if(second.every(v=>Math.abs(v)<=240)){
     const res=Origami.split(parts.result,second),single=Origami.split(paperNow,second);
     if(res&&single&&Origami.measure(draft,res.result).area>=400){
       rest.push(second);other=res
     }
   }
 }
 const m=Origami.measure(draft,other?.result||parts.result);
 if(m.area<400)return null;
 return {step,parts,m,rest,other}
}
function corners(polys){
 // Deduplicate coincident layers and keep extremal points. Middle points remain free to grab.
 const pts=polys.flat().map(([x,y])=>[x,y]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const half=points=>{
   const h=[];
   for(const q of points){
     while(h.length>1){
       const a=h.at(-2),b=h.at(-1);
       if((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0])>.001)break;
       h.pop()
     }
     h.push(q)
   }
   return h.slice(0,-1)
 };
 return half(pts).concat(half(pts.reverse()))
}
let anchors=[],shortcuts=[];
function handyFolds(){
 const m=measureNow,mid=m.cx;
 const left=(selector)=>anchors.filter(p=>p[0]<mid-2).sort((p,q)=>selector(p)-selector(q))[0];
 const front=left(([x,y])=>x+y*.73),rear=left(([x,y])=>x-y*.86);
 const options=[];
 function offer(name,step,two){
    if(!step)return;
    const d=creaseInfo(step,two);
    if(!d||two&&!d.other)return;
    options.push({name,step,pair:two})
 }
 // Only offer geometric shortcuts that can actually be folded on this outline.
 if(front&&draft.folds.length<15){
   const [x,y]=front,len=mid-x;
   const dy=Math.min(len,m.h*.43,Math.max(0,y-m.top<m.h*.20?len:len*.415));
   offer(y-m.top<m.h*.20?'折尖机头':'收紧机头',[x,y,mid,Math.min(m.bottom-.12*m.h,y+dy)],true)
 }
 if(rear&&draft.folds.length<15){
   const [x,y]=rear;
   offer('收窄双翼',[x,y,x+(mid-x)*.46,y],true);
   offer('折双尾角',[x,y,x+(mid-x)*.49,y-Math.min(m.h*.25,(mid-x)*.61)],true)
 }
 if(options.length<3)offer('加厚机鼻',[mid,m.top,mid,m.top+m.h*.21],false);
 return options.slice(0,3)
}
function shortcutIcon(i){
 const svg=['M3 12 12 2l9 10v9H3ZM3 12h18M12 3v9','M4 4h16v16H4ZM8 4v16M16 4v16','M3 3h18v10l-6 8H9l-6-8ZM3 13h6v8m6 0v-8h6','M3 4h18v16H3zM3 10h18'][i];
 return `<svg width="22" height="22" viewBox="0 0 24 24" fill="#fffaf0" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="${svg}"/></svg>`
}
function suggest(k){
 if(foldAnim||foldDrag||!shortcuts[k])return;
 const o=shortcuts[k];byLine=false;mirrorFold=o.pair;quickChoice=o.name;
 foldPage(true,o.step)
}
function foldMenu(){
 if(foldAnim||foldDrag)return;
 const n=draft.folds.length;
 show('foldMenu','折纸工具',`<div class="foldMenu"><button data-do="snap">${icon('align',22)}<span>自动吸附<small>靠近纸角、中心线和推荐落点时对齐</small></span><b>${snapping?'已开':'已关'}</b></button>
 ${modeFree&&!n&&!draft.outline?`<button data-do="wide">${icon('rotate',22)}改用${draft.wide?'竖':'横'}向纸</button>`:''}
 ${n?`<button data-do="resetSheet">${icon('refresh',22)}从头重折<small>可点重做恢复</small></button>`:''}
 <p>选中黄点后再点纸面，蓝圈会标出建议落点。也可以直接拖动纸角。预览中拖动蓝点能修正落点。</p>
 <p>选择画线折，在纸上点两端或划线，沿虚线折起。180° 会压平，立体折角会进入配平。</p></div>`,true,-1,'foldResume')
}
function pinHint(){
 if(!firstPin||byLine)return null;
 const m=measureNow,[x,y]=firstPin,dx=Math.abs(m.cx-x);
 if(dx<m.w*.17)return [x,y<m.cy?Math.min(m.cy,y+m.h*.24):Math.max(m.cy,y-m.h*.24)];
 return [m.cx,y<m.top+m.h*.2?y+Math.min(dx,m.h*.42):y<m.cy?y+Math.min(dx*.41,m.h*.25):y]
}
function foldPage(free=modeFree,cut=null){
 goto('folding');modeFree=free;foldAnim=null;foldDrag=null;firstPin=null;foldScale=null;
 const n=draft.folds.length,recipe=Origami.recipes[draft.p];
 if(n>=recipe.length)modeFree=true;
 paperNow=Origami.from(draft);measureNow=Origami.measure(draft,paperNow);anchors=corners(paperNow);
 const lineMode=modeFree&&byLine;
 plan=creaseInfo(cut);
 if(cut&&!plan)plan={step:cut,parts:null,m:null,rest:[]};
 if(!cut)quickChoice=null;
 const signed=cut?.[4]??180,degree=Math.abs(signed),done3d=degree<180,canPair=modeFree&&!lineMode&&!done3d&&n<15;
 const info=plan?(plan.other?'左右两侧同时折 · 算 2 折':done3d?'立体折角 · 确认后进入配平':'橙色翻折 · 蓝色落点'):modeFree?'已折 '+n+' / 16 · 机头朝上':'第 '+(n+1)+' / '+recipe.length+' 折';
 const tool=(name,key,on=false,off=false,label='')=>`<button class="${on?'on':''}" data-do="${key}" ${off?'disabled':''} ${label?'aria-label="'+label+'" title="'+label+'"':''}>${name}</button>`;
 const undo=tool(icon('undo',20),'undo',false,!n,'撤销')+tool(icon('redo',20),'redo',false,!redoPile.length,'重做');
 const tools=tool(icon('menu',20),'foldMenu',false,false,'折纸工具');
 const mirror=canPair?tool(icon('reflect',17)+'镜像','mirror',mirrorFold,false,'镜像折'):'';
 const ops=plan?
   tool('取消','cancelLine')+tool('换边','otherSide')+tool(signed>0?'向下折':'向上折','foldDown',signed<0)+mirror:
   undo+(modeFree?mirror:tool('自由折','freeFold'))+tools;
 const heading=plan?!plan.parts?'折线越过纸边':quickChoice&&!done3d?quickChoice:done3d?(signed<0?'下折 ':'上折 ')+degree+'°':plan.other?'双侧预览':'折叠预览':!modeFree?recipe[n].name:lineMode?'点两端，或划一条线':'先点纸角，再点落点';
 const hint=plan?!plan.parts?'请换边或重新选点':done3d?'翼高 '+Math.round(plan.m.maxHeight)+' mm':lineMode?'拖动蓝点微调折线':mirrorFold&&!plan.other?'这一步只能折单侧':'拖动蓝点可微调':!modeFree?'拖黄点到蓝圈，或点跟折':lineMode?'可以换边、调角度':'也可以拖动黄点';
 const acts=plan?btn(done3d?'折好配平':'确认折叠','applyLine','gold','check',plan.parts?'':'disabled'):!modeFree?btn('跟折','crease','gold','stack'):btn('完成折纸','finishFold','gold','check',n||draft.outline?'':'disabled');
 shortcuts=modeFree&&!plan&&n<16?handyFolds():[];
 const photoItem=!n&&!origId&&!autoId&&!draft.outline&&!draft.print?'photoOpen':'photoInk';
 const title=plan?'调整折痕':modeFree?'自由折纸':planes[draft.p].name;
 const head=workstation(title,'backFold',info).replace('<i></i>',plan?' <i></i>':`<button class="foldPhoto" data-do="${photoItem}">${icon('image',19)}${draft.print?'改图案':photoItem==='photoOpen'?'导入图片':'印图案'}</button>`);
 ui.innerHTML=`<section class="work lab easyFold ${plan?'bending':''}">
 ${head}
 <div class="foldTools">
 ${modeFree&&!plan?`<div class="toolrack method">${tool('点按折','pickFold:0',!lineMode)}${tool('画线折','pickFold:1',lineMode)}</div>`:''}
 <div class="toolrack foldOps">${ops}</div></div>
 <div class="matWrap"><canvas id="foldmat" aria-label="${lineMode?'点两端或划线画出折痕':'先点纸角再点落点，也可以拖动纸角'}"></canvas>${legend()}</div>
 <div class="board paper">
 ${plan?`<div class="degrees">${Origami.angles.map(d=>tool(d+'°','bend:'+d,d===degree)).join('')}</div>`:shortcuts.length?`<div class="shortcuts">${shortcuts.map((o,i)=>`<button data-do="suggest:${i}">${shortcutIcon(o.name==='加厚机鼻'?3:i)}${o.name}</button>`).join('')}</div>`:''}
 <div class="flexline"><div aria-live="polite"><h2 id="foldTitle">${heading}</h2><small id="foldHint">${hint}</small></div><div class="labActs">${acts}</div></div>
 <div id="weightText">${weightText(plan?.m||measureNow)}</div></div></section>`;
 bindMat($('foldmat'),n,recipe[n]?.step);renderFold(performance.now())
}
function foldXY(e){
 const r=$('foldmat').getBoundingClientRect(),{ox,oy,s}=foldScale;
 return [(e.clientX-r.left-ox)/s,(e.clientY-r.top-oy)/s]
}
const gapXY=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function snapPoint(pt,start=false,a=null){
 const m=measureNow,s=foldScale.s,[x,y]=pt;
 let q=[clamp(x,-224,224),clamp(y,-224,224)];
 if(snapping){
   let best=(start?25:15)/s,found=null;
   const candidates=anchors.concat([[m.cx,m.top],[m.cx,m.bottom],[m.left,m.cy],[m.right,m.cy],[m.cx,m.cy]]);
   if(!start&&!byLine&&pinHint())candidates.unshift(pinHint());
   for(const v of candidates){
     const dist=gapXY(v,pt);
     if(dist<best){found=v;best=dist}
   }
   if(found)q=found.slice(0,2);
   else if(!start){
     if(Math.abs(x-m.cx)*s<12)q[0]=m.cx;
     if(Math.abs(y-m.cy)*s<10)q[1]=m.cy;
     if(a){
       if(Math.abs(y-a[1])*s<8)q[1]=a[1];
       if(Math.abs(x-a[0])*s<8)q[0]=a[0];
       if(byLine&&Math.abs(Math.abs(q[0]-a[0])-Math.abs(q[1]-a[1]))*s<9)q[1]=a[1]+Math.sign(y-a[1])*Math.abs(q[0]-a[0])
     }
   }
 }
 return start&&!byLine?Origami.closest(paperNow,...q):q
}
function lineHandles(l){
 const [u,v,k]=l,pts=[];
 for(const p of paperNow){
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length],da=a[0]*u+a[1]*v-k,db=b[0]*u+b[1]*v-k;
     if(Math.abs(da)<1e-5)pts.push(a);
     if(da*db<0){const t=da/(da-db);pts.push([mix(a[0],b[0],t),mix(a[1],b[1],t)])}
   }
 }
 pts.sort((a,b)=>(a[1]-b[1])*u-(a[0]-b[0])*v);
 return pts.length>=2?[pts[0],pts.at(-1)]:null
}
function bindMat(canvas,n,guide){
 const dist=(a,b)=>gapXY(a,b)*foldScale.s;
 function updateDrag(e){
   const d=foldDrag;if(!d||d.id!==e.pointerId)return;
   const pt=foldXY(e);d.moved=d.moved||dist(pt,d.down)>6;
   if(!d.moved&&!d.second)return;
   d.b=snapPoint(pt,false,d.a);
   if(!modeFree&&dist(d.a,guide)<22&&dist(d.b,guide.slice(2))<30)d.b=guide.slice(2);
   const signed=plan?.step[4]||180;
   let step=byLine?Origami.drawn(d.a,d.b,measureNow,signed):[...d.a,...d.b,...(plan?.step.length===5?[signed]:[])];
   if(byLine&&step&&plan?.parts){
     const [u,v]=plan.parts.l;
     if((step[2]-step[0])*u+(step[3]-step[1])*v<0)step=Origami.opposite(step)
   }
   d.step=step;
   const info=creaseInfo(step);
   d.parts=info?.parts;d.other=info?.other;d.m=info?.m;
   if(!d.parts&&byLine&&step){const alt=creaseInfo(Origami.opposite(step));if(alt)Object.assign(d,alt)}
   $('weightText').innerHTML=weightText(d.m||measureNow)
 }
 canvas.onpointerdown=e=>{
   if(foldAnim||foldDrag||e.button!==0)return;
   if(n>=16)return toast('已达 16 折，可以撤销或完成折纸');
   if(!foldScale)renderFold(performance.now());
   const pt=foldXY(e);let a=firstPin||snapPoint(pt,true),second=!!firstPin;
   if(plan){
     if(byLine){
       const handles=plan.parts&&lineHandles(plan.parts.l);
       if(!handles)return toast('请先取消这条折线');
       const d0=dist(pt,handles[0]),d1=dist(pt,handles[1]);
       if(Math.min(d0,d1)>36)return toast('拖动折线两端的蓝点微调');
       a=handles[d0<d1?1:0].slice(0,2)
     }else{a=plan.step.slice(0,2);second=true}
   }
   if(!modeFree&&dist(pt,guide)<34)a=guide.slice(0,2);
   if(!byLine&&!second&&dist(pt,a)>35)return toast('点一下纸角的黄点，或从纸面开始');
   canvas.setPointerCapture(e.pointerId);
   foldDrag={id:e.pointerId,a,b:a,down:pt,parts:null,drawn:byLine,moved:false,second};
   if(second)updateDrag(e)
 };
 canvas.onpointermove=updateDrag;
 canvas.onpointerup=e=>{
   const d=foldDrag;if(!d||e.pointerId!==d.id)return;
   updateDrag(e);foldDrag=null;$('weightText').innerHTML=weightText(plan?.m||measureNow);
   if(!d.moved&&!d.second){
     if(plan)return;
     if(!modeFree){if(dist(d.a,guide)<26)crease();else toast('点黄点跟折，或点自由折');return}
     firstPin=d.a;
     const undoPin=ui.querySelector('[data-do=undo]');if(undoPin)undoPin.disabled=false;
     $('foldTitle').textContent=byLine?'再点折线的另一端':'现在点一个落点';
     $('foldHint').textContent=byLine?'折线要穿过纸面':'蓝圈是建议位置，可自由选';
     return
   }
   if(dist(d.a,d.b)<7){
      if(firstPin)foldPage(true);else if(!plan)toast('请把起点和落点分开');return
   }
   if(!d.parts){toast(byLine?'折线需要穿过纸面，请重新选点':'这个位置折不进去，试试靠近纸中央');return}
   if(!modeFree&&d.step.every((q,i)=>Math.abs(q-guide[i])<.15))return crease();
   quickChoice=null;foldPage(true,d.step)
 };
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{
   if(foldDrag?.id!==e.pointerId)return;
   foldDrag=null;$('weightText').innerHTML=weightText(plan?.m||measureNow)
 }
}
function crease(step,rest=[],followup=false){
 if(foldAnim||state!=='folding'||draft.folds.length>=16)return;
 const n=draft.folds.length,custom=!!step;
 step=step||Origami.recipes[draft.p][n]?.step;
 if(!step)return;
 const parts=Origami.split(paperNow,step);
 if(!parts||Origami.measure(draft,parts.result).area<400){toast('折线没有穿过纸面，或剩余翼面太小');return}
 if(custom&&!modeFree)modeFree=true;
 if(!followup){batches.length=n+1;batches[n]=rest.length+1}
 hiss(3300,.33,.29);foldAnim={time:performance.now(),parts,step,rest,followup}
}

function renderFold(now){
 const canvas=$('foldmat');if(!canvas)return;
 const width=canvas.clientWidth,height=canvas.clientHeight;
 const dpr=save.quality===2?Math.min(3,Math.max(2,devicePixelRatio||1),Math.sqrt(6800000/Math.max(1,width*height))):Math.min(devicePixelRatio||1,2);
 if(!width||!height)return;
 if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(height*dpr)){canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr)}
 const img=draft.print&&PhotoPaper.get(draft.print);
 // A still fold needs no further work until a pointer, image decode or layout change.
 const renderKey=modeFree&&!foldDrag&&!foldAnim?[width,height,dpr,!!img,firstPin?.join(',')].join('/'):'';
 if(renderKey&&canvas.still===renderKey)return;
 canvas.still=renderKey;
 const c=canvas.getContext('2d'),m=measureNow,brush=img&&PhotoPaper.ink(draft,img);
 const bb=plan?.parts?Origami.box(paperNow.concat(plan.m.polys)):m;
 const s=Math.max(.14,Math.min((width-47)/Math.max(bb.w,74),(height-75)/Math.max(bb.h,88))),ox=width/2-bb.cx*s,oy=(height-26)/2-bb.cy*s;
 foldScale={s,ox,oy};
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,width,height);c.translate(ox,oy);c.scale(s,s);
 function poly(points,color,shadow=0,stroke='#31587678',print=false,veil=null){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;
  if(shadow){c.shadowBlur=shadow*dpr;c.shadowColor='#502a2066';c.shadowOffsetY=shadow*.56*dpr}
  c.fill();c.shadowBlur=c.shadowOffsetY=0;
  if(brush&&print)brush(c,points);
  if(veil){c.fillStyle=veil;c.fill()}
  c.strokeStyle=stroke;c.lineWidth=.94/s;c.stroke()
 }
 function line(a,b,color,dash=true,w=1.6){
   c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=w/s;c.setLineDash(dash?[6/s,5/s]:[]);c.stroke();c.setLineDash([])
 }
 function dot(q,r,color,outline='#fff',w=2){
   c.beginPath();c.arc(q[0],q[1],r/s,0,PI*2);c.fillStyle=color;c.fill();c.lineWidth=w/s;c.strokeStyle=outline;c.stroke()
 }
 function knob(q,blue=false,active=false){
   dot(q,active?17:13,blue?'#0b698440':'#b6631b2e',blue?'#b0f4ff':'#fffbe0',1.4);
   dot(q,active?10:8.7,blue?'#0b92b3':'#ffbd32',blue?'#fff':'#83460e',1.7);
   dot(q,2.9,blue?'#d4fcff':'#975021','#ffffff88',.4)
 }
 const moving=foldDrag?.step?foldDrag:plan;
 const t=foldAnim?clamp((now-foldAnim.time)/(foldAnim.rest.length||foldAnim.followup?270:340),0,1):0,parts=foldAnim?.parts||moving?.parts;
 if(t>=1){
   const a=foldAnim;draft.folds.push(a.step.slice());redoPile=[];foldAnim=null;note(470+draft.folds.length*37);
   if(Origami.raisedStep(a.step)||(!modeFree&&draft.folds.length===Origami.recipes[draft.p].length)){chime([523,659,784]);tailor(!!origId);return}
   foldPage();if(a.rest.length)crease(a.rest[0],a.rest.slice(1),true);return
 }
 const layers=foldAnim?parts.flat:paperNow;
 layers.forEach((p,i)=>poly(p,['#fffdf4','#e4edf5','#f5f8fa','#fffefb'][i%4],i?0:7,draft.outline?'#68858428':'#31587665',true));
 line([m.cx,m.top],[m.cx,m.bottom],brush?'#ffffffc0':'#20779987');line([m.left,m.cy],[m.right,m.cy],'#49788145');
 if(parts){
   const folds=foldAnim?[parts]:[parts,...(moving.other?[moving.other]:[])];
   for(const part of folds){
     const [u,z,k]=part.l,x=u*k,y=z*k;
     const under=part.angle<0;
     const alpha=part.angle/180*(foldAnim?.parts?(.5-.5*Math.cos(t*PI)):1),side=Math.sin(PI*alpha);
     const shade=c.createLinearGradient(x,y,x-u*92,y-z*92);
     shade.addColorStop(0,under?'#c7b7a2':'#adbfce');shade.addColorStop(.21,'#f1f3f2');shade.addColorStop(1,'#fff8df');
     if(!foldAnim)part.flap.forEach(p=>poly(p,'#ffb64898',0,'#a36326b0'));
     part.flap.slice().reverse().forEach(p=>{
       let points=Origami.flip(p,part.l,alpha);
       if(foldAnim){
         const h=points.face?.sn||0;
         points=points.map(([u,v,w])=>[u+(w||0)*.11,v-(w||0)*.29]);
         if(brush){
           const A=Math.cos(PI*alpha)-1,X=u*A-.11*h,Y=z*A+.29*h;
           points.ink=Origami.compose([1+X*u,Y*u,X*z,1+Y*z,-X*k,-Y*k],p.ink||[1,0,0,1,0,0])
         }
       }
       poly(points,shade,foldAnim?4+8*Math.abs(side):1,under?'#8b6338':'#2d788f',true,foldAnim?'#3c50611f':under?'#bb90855c':'#27b2cf55')
     });
     const ends=lineHandles(part.l);
     if(ends){
       line(ends[0],ends[1],'#fff6d5',false,3.4);line(ends[0],ends[1],'#ab541f',true,2);
       if(!foldAnim&&byLine&&plan&&!foldDrag)ends.forEach(v=>knob(v,true))
     }

   }
 }
 if(parts&&!foldAnim&&!byLine){
    const a=moving.step;
    line(a.slice(0,2),a.slice(2,4),'#1e6e95');knob(a.slice(0,2));knob(a.slice(2,4),true,true)
 }
 if(foldDrag?.drawn&&foldDrag.moved){
   line(foldDrag.a,foldDrag.b,'#1b6982',false,2.3);knob(foldDrag.a,true);knob(foldDrag.b,true)
 }
 if(!foldAnim){
   const bm=moving?.m||m;
   if(!firstPin&&!foldDrag){
     dot([bm.px,bm.py],8,'#e5fcff88','#007fa9',2.4);dot([bm.X,bm.Y],4.4,'#da4136','#fff',1.4);
     if(bm.clipG)dot([bm.ax,bm.ay],6,'#eeb347')
   }
   if(!modeFree&&!foldDrag){
    const a=Origami.recipes[draft.p][draft.folds.length].step,src=a.slice(0,2),dest=a.slice(2);
    line(src,dest,'#147da5',true,2.5);knob(src,false,true);knob(dest,true,true);
    const q=(now/1420)%1;dot([mix(src[0],dest[0],q),mix(src[1],dest[1],q)],4,'#1177a3')
   }else if(!parts&&!plan&&!foldDrag&&draft.folds.length<16){
     if(firstPin){
       const hint=pinHint();
       if(hint){
         line(firstPin,hint,'#137fa4',true,2);knob(hint,true,true);
         const hx=hint[0]+(hint[0]<=m.cx?49:-49)/s;
         c.save();c.translate(hx,hint[1]);c.scale(1/s,1/s);
         c.fillStyle='#086889';c.beginPath();if(c.roundRect)c.roundRect(-27,-13,54,26,13);else c.rect(-27,-13,54,26);c.fill();
         c.fillStyle='#fff';c.font='bold 14px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('落点',0,0);c.restore()
       }
       knob(firstPin,byLine,true)
     }else if(!byLine){
       const shown=[];
       for(const p of anchors)if(!shown.some(q=>gapXY(p,q)*s<35)){knob(p);shown.push(p)}
     }
   }
 }
}
function editFold(op){
 if(foldAnim||foldDrag)return;
 if(op==='finishFold'){if(draft.folds.length||draft.outline)tailor(!!origId);return}
 if(op==='backFold'){
   if(plan||firstPin){foldPage(modeFree);return}
   if(!origId&&!autoId&&draft.p===5&&!draft.folds.length){if(session)prepare();else home();return}
   if(origId||autoId){if(foldBefore)draft=foldBefore;foldBefore=null;tailor(!!origId)}
   else paperShop(draft.p);return
 }
 if(op==='mirror'){mirrorFold=!mirrorFold;quickChoice=null;foldPage(true,plan?.step);return}
 if(op==='snap'){snapping=!snapping;hide();toast(snapping?'已开启自动吸附':'已关闭吸附，可自由选点');return}
 if(op==='undo'&&firstPin){foldPage(true);return}
 if(op==='undo'&&draft.folds.length){
   const n=draft.folds.length,amount=n>=2&&batches[n-2]===2?2:1;
   redoPile.push(draft.folds.splice(n-amount,amount));batches.length=n-amount
 }
 if(op==='redo'&&redoPile.length){
   const steps=redoPile.pop();
   if(Origami.raisedStep(steps[0])){byLine=true;foldPage(true,steps[0]);return}
   batches[draft.folds.length]=steps.length;draft.folds.push(...steps)
 }
 if(op==='wide'&&!draft.folds.length&&!draft.outline){draft.wide=!draft.wide;redoPile=[];batches=[]}
 if(op==='resetSheet'){
    redoPile=[];for(let i=0;i<draft.folds.length;){const k=batches[i]||1;redoPile.unshift(draft.folds.slice(i,i+k));i+=k}
    draft.folds=[];batches=[];if(!modeFree)redoPile=[]
 }
 foldPage(modeFree||op==='freeFold')
}

function autoStow(){
 if(!autoId||origId)return;
 const a=save.hangar.find(x=>x.id===autoId);
 if(a){draft.name=$('airname').value.trim()||planes[draft.p].name;Object.assign(a,Origami.copy(draft));persist()}
}
function updateBalance(){
 const m=Origami.measure(draft);
 $('finished').innerHTML=planeImage(draft,true);
 $('massStats').innerHTML=weightText(m);
 $('advice').textContent=forecast(m);
 $('addClip').textContent=m.clipG?'点按或拖动纸面，移动金色配重':'选择配重后，可在纸面上点按放置';
 autoStow()
}
function tailor(edit=true){
 if(!edit&&!autoId){
   autoId=save.next++;
   save.hangar.unshift({...Origami.copy(draft),id:autoId,version:1,best:0,flights:0});
   save.active=autoId;persist()
 }
 goto('tailor');const p=planes[draft.p];
 const title=testingEdit?'同风改造':edit?'改造纸飞机':'试飞前配平';
 const back=testingEdit?'cancelTrial':edit?'hangar':'adjustFolds';
 const subtitle=testingEdit?'原机保留 · 同风场、同角度、同力度':edit?(draft.outline?'照片机型':p.name)+' · '+draft.folds.length+' 折':storageOkay?'已自动存入机库':p.name;
 function options(label,key,pairs){return `<div class="dihedral ${key}"><span>${label}</span>${pairs.map(([v,n])=>`<button data-do="${key}:${v}" class="${draft[key]===v?'active':''}">${n}</button>`).join('')}</div>`}
 ui.innerHTML=`<section class="work tunelab">${workstation(title,back,subtitle)}
 <div class="tailorPanel">
 <div class="trimPreview">${draft.outline?`<button class="edgeAction" data-do="photoEdge">${icon('edit',15)}改轮廓</button>`:''}<button class="estimate" data-do="forecast">${icon('wind',16)}航迹预估</button><button class="refold" data-do="adjustFolds">${icon('stack',16)}${Origami.raisedStep(draft.folds.at(-1))?'改折角':'改折痕'}</button><div id="finished" aria-label="在纸面调整配重位置"></div>${Origami.raisedStep(draft.folds.at(-1))?`<span class="flapInfo">${draft.folds.at(-1)[4]<0?'下折':'上折'} ${Math.abs(draft.folds.at(-1)[4])}°</span>`:''}
 <div class="trimSummary">${legend()}<div id="massStats"></div><div id="advice"></div></div></div>
 <div class="paper editor"><label>机名<input maxlength="14" id="airname" value="${safe(draft.name)}" autocomplete="off"></label>
 <div class="paintBox"><button class="inkAction" data-do="photoInk">${icon('image',18)}${draft.print?'改图案':'印图案'}</button>${draft.print?' <span class="printedNote">双面印图 · 随纸折叠</span>':`<div class="palette">${colors.slice(0,5).map((col,i)=>`<button data-do="paint:${i}" style="background:${col}" aria-label="${['朱红','天蓝','松绿','橙黄','紫藤'][i]}" class="${draft.k===i?'pick':''}">${icon('check',19)}</button>`).join('')}</div>`}</div>
 <div id="skinChoice">${videoRewards.skin()}</div>
 ${options('纸张 g/m²','gsm',[[60,'60'],[70,'70'],[80,'80'],[100,'100'],[120,'120']])}
 ${options('配重','clipG',[[0,'无'],[.25,'0.25 g'],[.5,'0.5 g'],[.8,'0.8 g']])}
 <small id="addClip"></small>
 ${options('翼尖','tips',[[-1,'下反'],[0,'平翼'],[1,'上反']])}
 <label class="trimSlider">尾缘<input type="range" id="trim" min="-3" max="3" step="1" value="${draft.trim}"><b id="deg"></b></label>
 </div></div>
 <div class="actions">${testingEdit?btn('取消','cancelTrial')+btn('另存并试飞','store:test','gold','plane'):btn(edit?'另存新机':'查看机库','store:copy','','box')+btn(edit?'保存改造':'出发试飞',edit?'store:edit':'store:fly','gold',edit?'save':'plane')}</div></section>`;
 $('airname').oninput=autoStow;
 $('trim').oninput=()=>{draft.trim=+$('trim').value;$('deg').textContent=(draft.trim>0?'+':'')+draft.trim+'°';updateBalance()};$('trim').oninput();
 const el=$('finished');
 function drop(e){
  if(clipDrag!==e.pointerId)return;
  const m=Origami.measure(draft),r=el.querySelector('svg').getBoundingClientRect(),l=Math.max(m.w,m.h)*1.24;
  const [x,y]=Origami.closest(m.polys,m.cx+l*((e.clientX-r.left)/r.width-.5),m.cy+l*((e.clientY-r.top)/r.height-.5));
  draft.clipX=clamp((x-m.cx)/m.w,-.5,.5);draft.clipY=clamp((y-m.top)/m.h,0,1);updateBalance()
 }
 el.onpointerdown=e=>{if(!draft.clipG)return toast('先选配重克数，再点纸面放置');clipDrag=e.pointerId;el.setPointerCapture(clipDrag);drop(e)};
 el.onpointermove=drop;el.onpointerup=el.onpointercancel=()=>clipDrag=null
}
function changeDraft(op,v){
 if(op==='paint'&&(!Number.isInteger(v)||!colors[v]||v===5&&!save.galaxy))return;
 const key=op==='paint'?'k':op;draft[key]=v;
 if(op==='paint'&&$('skinChoice'))$('skinChoice').innerHTML=videoRewards.skin();
 if(op==='paint')ui.querySelectorAll('.palette button').forEach((b,i)=>b.classList.toggle('pick',i===v));
 else ui.querySelectorAll('.'+op+' button').forEach(b=>b.classList.toggle('active',b.dataset.do===op+':'+v));
 updateBalance()
}
function storePlane(action){
 draft.name=$('airname').value.trim()||planes[draft.p].name;
 let item=save.hangar.find(g=>g.id===origId);
 if(!origId&&autoId){autoStow();item=save.hangar.find(g=>g.id===autoId)}
 else if(action==='edit'&&item){Object.assign(item,Origami.copy(draft));item.version=(item.version||1)+1}
 else{
   if(item&&item.name===draft.name)draft.name=draft.name.slice(0,10)+' · 改';
   item={...Origami.copy(draft),id:save.next++,version:1,best:0,flights:0};save.hangar.unshift(item)
 }
 save.active=item.id;persist();origId=null;
 if(action==='test'){startTrial();return}
 if(action==='fly'||session&&action==='edit')prepare();else{if(!session)home();pop('hangar')}
 if(storageOkay)toast(action==='edit'?'改造完成，已保留飞行纪录':'已入库 · '+item.name)
}
