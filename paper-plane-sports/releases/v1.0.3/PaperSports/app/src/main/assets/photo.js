'use strict';
// Photos stay inside this browser. Never store original filenames, EXIF or external URLs.
const PhotoPaper=(()=>{
 const sample='art/sample.webp',cache=new Map();
 function canvas(w,h){
   const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c
 }
 function get(p,ready){
   if(!p)return null;
   let im=cache.get(p.data);
   if(!im&&Origami.validPrint(p)){
     im=new Image();im.src=p.data;cache.set(p.data,im);
     if(cache.size>6)cache.delete(cache.keys().next().value)
   }
   if(!im)return null;
   if(im.complete&&im.naturalWidth)return im;
   if(ready)im.addEventListener('load',ready,{once:true});
   return null
 }
 function matrix(p,b){
   const swap=p.rotation%180!==0,a=p.rotation*RAD;
   const s=p.scale*Math.max(b.w/(swap?p.h:p.w),b.h/(swap?p.w:p.h));
   const c=Math.cos(a)*s,t=Math.sin(a)*s;
   return [c,t,-t,c,b.cx+b.w*p.x-(c*p.w-t*p.h)/2,b.cy+b.h*p.y-(t*p.w+c*p.h)/2]
 }
 function ink(item,im,base=Origami.box(Origami.blankFor(item))){
   if(!im)return null;
   const p=item.print,transform=matrix(p,base);
   return (g,poly)=>{
     g.save();g.clip();if(poly.ink)g.transform(...poly.ink);g.transform(...transform);
     g.drawImage(im,0,0,p.w,p.h);g.restore()
   }
 }
 function svg(item,id){
   const p=item.print;
   if(!p||!Origami.validPrint(p))return null;
   get(p);
   const transform=matrix(p,Origami.box(Origami.blankFor(item)));
   return {
     defs:`<image id="${id}art" width="${p.w}" height="${p.h}" href="${p.data}" preserveAspectRatio="none"/>`,
     layer:(poly,i,pts)=>`<clipPath id="${id}p${i}"><polygon points="${pts}"/></clipPath><g clip-path="url(#${id}p${i})"><use href="#${id}art" transform="matrix(${(poly.ink?Origami.compose(poly.ink,transform):transform).join(' ')})"/></g>`
   }
 }
 // Use robust edge colours, reject the desk, then keep one connected foreground.
 // A small adaptive set of stations preserves real changes in leading-edge slope.
 function detect(data,w,h,threshold=48,background=null){
   const edge=[[],[],[],[]];
   for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(y<3||y>=h-3||x<3||x>=w-3){
     for(let i=0;i<4;i++)edge[i].push(data[(y*w+x)*4+i])
   }
   const median=v=>v.sort((a,b)=>a-b)[v.length>>1],bg=background||edge.map(median);
   const a=new Uint8Array(w*h),labels=new Int32Array(w*h),queue=new Int32Array(w*h);
   for(let i=0,j=0;i<w*h;i++,j+=4){
      const dist=Math.hypot(data[j]-bg[0],data[j+1]-bg[1],data[j+2]-bg[2]);
      a[i]=data[j+3]>70&&(bg[3]<70||dist>threshold*1.4)?1:0
   }
   let best=0,size=0,id=0;
   for(let i=0;i<w*h;i++){
     if(!a[i]||labels[i])continue;
     let read=0,count=1;queue[0]=i;labels[i]=++id;
     while(read<count){
       const j=queue[read++];
       for(let k of [j-1,j+1,j-w,j+w]){
         if(!a[k]||labels[k]||Math.abs(j%w-k%w)>1)continue;
         labels[k]=id;queue[count++]=k
       }
     }
     if(count>size){size=count;best=id}
   }
   if(size<w*h*.016||size>w*h*.90)return null;
   const rows=[];let edgeHits=0;
   for(let y=0;y<h;y++){
     let l=w,r=-1;
     for(let x=0;x<w;x++)if(labels[y*w+x]===best){l=Math.min(l,x);r=x;if(!x||!y||x===w-1||y===h-1)edgeHits++}
     if(r-l>=1)rows.push([l,r+1,y+.5])
   }
   if(rows.length<h*.16||edgeHits>(w+h)*.38)return null;
   const smooth=rows.map((r,i)=>[0,1].map(k=>median(rows.slice(Math.max(0,i-1),i+2).map(row=>row[k]))).concat(r[2]));
   const selected=[0,smooth.length-1],space=Math.max(4,Math.ceil(smooth.length*.115));
   while(selected.length<6){
     let at=-1,weight=-1;
     for(let i=1;i<selected.length;i++){
       const l=selected[i-1],r=selected[i];
       for(let j=l+space;j<=r-space;j++){
         const t=(j-l)/(r-l);
         const err=[0,1].reduce((m,k)=>Math.max(m,Math.abs(smooth[j][k]-mix(smooth[l][k],smooth[r][k],t))),0);
         const v=(err>2?err:0)+.022*Math.min(j-l,r-j);
         if(v>weight){at=j;weight=v}
       }
     }
     if(at===-1)break;
     selected.push(at);selected.sort((x,y)=>x-y)
   }
   const out=selected.map(i=>[smooth[i][0]/w,smooth[i][1]/w,smooth[i][2]/h]);
   if(out.length<3||out.some(r=>r[0]>=r[1]))return null;
   return out
 }
 const defaultRows=()=>[[.49,.51,.10],[.417,.583,.27],[.345,.655,.47],[.19,.81,.67],[.1,.9,.79],[.14,.86,.9]];
 const ranges=rows=>({l:Math.min(...rows.map(r=>r[0])),r:Math.max(...rows.map(r=>r[1])),t:rows[0][2],b:rows.at(-1)[2]});
 function outline(rows,w,h){
   const {l,r,t,b}=ranges(rows),W=w*(r-l),H=h*(b-t);
   const scale=Math.min(210/Math.min(W,H),297/Math.max(W,H));
   const mm=rows.map(([x,z,y])=>[(x-(l+r)*.5)*w*scale,(z-(l+r)*.5)*w*scale,(y-(b+t)*.5)*h*scale]);
   return mm.map(row=>row.map(x=>Math.round(x*1000)/1000))
 }
 function raster(im,rot=0,max=1380){
   const s=Math.min(1,max/Math.max(im.width,im.height)),a=rot*RAD;
   const c=canvas(s*(Math.abs(Math.cos(a))*im.width+Math.abs(Math.sin(a))*im.height),
     s*(Math.abs(Math.sin(a))*im.width+Math.abs(Math.cos(a))*im.height));
   const g=c.getContext('2d');g.translate(c.width/2,c.height/2);g.rotate(a);
   g.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);
   return c
 }
 function encode(src){
   for(const [width,q] of [[1200,.89],[1024,.77],[864,.68],[648,.57],[450,.52]]){
     const s=Math.min(1,width/Math.max(src.width,src.height)),c=canvas(src.width*s,src.height*s),g=c.getContext('2d');
     g.fillStyle='#fffdf5';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(src,0,0,c.width,c.height);
     let data=c.toDataURL('image/webp',q);
     if(!data.startsWith('data:image/webp;'))data=c.toDataURL('image/jpeg',q);
     if(data.length<121000)return {data,w:c.width,h:c.height,x:0,y:0,rotation:0,scale:1}
   }
   throw new Error('图片细节太多，请先缩小')
 }
 function cropShape(src,rows){
   const {l,r,t,b}=ranges(rows),w=(r-l)*src.width,h=(b-t)*src.height;
   const c=canvas(w,h),g=c.getContext('2d');g.beginPath();
   rows.forEach(([x,,y])=>g.lineTo((x-l)*src.width,(y-t)*src.height));
   rows.slice().reverse().forEach(([,x,y])=>g.lineTo((x-l)*src.width,(y-t)*src.height));
   g.closePath();g.clip();g.drawImage(src,-l*src.width,-t*src.height);
   return encode(c)
 }
 let editor=null;
 const toggle=(title,action,on)=>`<button type="button" class="${on?'on':''}" aria-pressed="${!!on}" data-do="${action}">${title}</button>`;
 function open(mode='shape'){
   if(foldAnim||foldDrag)return;
   const live=dialog!=='hangar'&&(state==='folding'||state==='tailor'||state==='templates');
   const blank=!live||state==='templates'||state==='folding'&&!origId&&!autoId&&!draft.folds.length&&!draft.outline&&!draft.print;
   const current=live?draft:{p:5,folds:[],wide:false};
   const src=current.print;
   editor={mode:blank?mode:'print',canShape:blank,back:dialog,live,current,base:Origami.box(Origami.blankFor(current)),
      src:null,angle:0,tilt:0,threshold:48,keep:true,raw:null,rows:null,imprint:src?{...src}:null};
   if(src){
     editor.src=get(src,()=>{if(editor?.current===current){editor.src=get(src);panel()}});
   }
   panel()
 }
 function reshape(){
   if(!draft?.outline||state!=='tailor')return;
   const b=Origami.box(Origami.blankFor(draft)),wide=b.w>=b.h;
   const raw=canvas(wide?920:920*b.w/b.h,wide?920*b.h/b.w:920);
   const rows=draft.outline.map(([a,z,y])=>[.1+.8*(a-b.left)/b.w,.1+.8*(z-b.left)/b.w,.1+.8*(y-b.top)/b.h]);
   const e=editor={edit:true,mode:'shape',live:true,raw,src:raw,base:b,current:draft,imprint:draft.print,rows,old:rows.map(r=>r.slice()),keep:true};
   const paint=()=>{
     if(editor!==e)return;
     const g=raw.getContext('2d'),im=get(draft.print),print=ink(draft,im,b);
     g.save();g.fillStyle='#144456';g.fillRect(0,0,raw.width,raw.height);
     g.translate(.1*raw.width,.1*raw.height);g.scale(.8*raw.width/b.w,.8*raw.height/b.h);g.translate(-b.left,-b.top);
     for(const poly of Origami.blankFor(draft)){
       g.beginPath();poly.forEach(q=>g.lineTo(...q));g.closePath();g.fillStyle='#fffdf6';g.fill();
       if(print)print(g,poly)
     }
     g.restore();redraw()
   };
   get(draft.print,paint);paint();panel()
 }
 function close(){
   const old=editor;editor=null;hide();
   if(old?.back==='hangar')pop('hangar');
   else if(state==='folding')renderFold(performance.now())
 }
 function panel(){
   const e=editor;if(!e)return;
   const shape=e.mode==='shape';
   const top=e.canShape?`<div class="imgTabs">${toggle(icon('plane',19)+'照片做机型','photoShape',shape)}${toggle(icon('image',19)+'印图案','photoPrint',!shape)}</div>`:'';
   const slogan=shape?'用纯色背景俯拍整架飞机，机头朝上。':'选择照片或画作，折起纸角时图案也会翻转。';
   const open=`<input type="file" hidden accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif" id="pictureInput">`;
   let body=`${top}${open}`;
   if(!e.src){
     body+=`<div class="photoEmpty"><button data-do="photoPick" class="photoDrop">${icon('image',42)}<strong>从相册选择图片</strong><span>${slogan}</span></button>
       <button class="exampleShot" data-do="photoSample"><img src="${sample}" alt=""><span><b>试试示例飞机</b><small>用这张俯拍图体验${shape?'轮廓识别':'印图案'}</small></span>${icon('play',18)}</button>
       <p>图片只在本机处理，不上传。支持 JPG、PNG 和 WebP。</p></div>`
   }else{
     if(shape&&!e.rows)trace();
     const help=e.edit?'拖动圆点调整机翼和机头':shape?'机头朝上 · 拖动圆点修轮廓':'拖动图片调整位置，滑动下方缩放';
     body+=`<div class="studioGrid">
       <div class="photoStage"><canvas id="pictureCanvas" aria-label="${help}"></canvas></div>
       <div class="photoOptions"><strong class="photoHint">${help}</strong>
       ${e.edit?`<div class="photoOps">${toggle(icon('reflect',16)+'左右对称','photoMirror',false)}${toggle('恢复原样','photoReset',false)}</div><small id="traceMsg"></small><small>调整后会按新轮廓重新计算重心，保留原有折痕和图案。</small>`:`<div class="photoOps">${toggle(icon('rotate',17)+'旋转','photoTurn',false)}${toggle('重置','photoReset',false)}${toggle('换图','photoPick',false)}</div>
       ${shape?`<label class="imgSlide">识别强度<input type="range" id="sensitivity" min="14" max="160" value="${e.threshold}"></label>
         <label class="imgSlide">校正方向<input type="range" id="straighten" min="-45" max="45" step="1" value="${e.tilt}"></label>
         <div class="photoOps">${toggle(icon('reflect',17)+'左右对称','photoMirror',false)}${toggle((e.keep?icon('check',16):'')+'保留原图','photoKeep',e.keep)}</div>
         <small id="traceMsg"></small>`:`<label class="imgSlide">缩放<input type="range" id="photoSize" min="10" max="480" value="${Math.round(e.imprint.scale*100)}"><b id="photoZoom"></b></label>
         <div class="photoOps">${toggle('铺满纸张','photoFill',false)}${toggle('完整显示','photoFit',false)}${e.current.print?toggle('移除图案','photoRemove',false):''}</div>
         <small>双面印图，仅保存压缩副本。导出机库也会包含图案。</small>`}`}
       <div class="imgActions">${btn('取消','photoBack','small') }${btn(e.edit?'应用轮廓':shape?'生成飞机':'应用图案','photoApply','gold','check')}</div>
       </div></div>`
   }
   show('photo',e.edit?'改轮廓':e.canShape?'图片造机':'纸张图案',body,false,-1,'photoBack');
   const area=$('pictureInput');area.onchange=()=>{if(area.files?.[0])load(area.files[0])};
   const dlg=overlay.querySelector('.modal');dlg.classList.add('photoModal');
   if(!e.src)return;
   dlg.classList.add('loadedPhoto');
   if(shape&&!e.edit){
     $('sensitivity').oninput=ev=>{e.threshold=+ev.target.value;trace();redraw()};
     $('straighten').oninput=ev=>{e.tilt=+ev.target.value;trace();redraw()}
   }else if(!shape)$('photoSize').oninput=ev=>{e.imprint.scale=+ev.target.value/100;redraw()};
   bind();redraw();requestAnimationFrame(redraw)
 }

 async function load(file){
   const e=editor;if(!e)return;
   if(file&&(file.size>28*1024*1024||(!/^image\/(jpeg|png|webp|heic|heif|avif)$/i.test(file.type)&&!(!file.type&&/\.(jpe?g|png|webp|avif|heic|heif)$/i.test(file.name)))))return toast('请选择 28 MB 以内的 JPG、PNG 或 WebP 图片');
   const im=new Image(),url=file?URL.createObjectURL(file):sample;
   const seq=e.seq=(e.seq||0)+1;
   try{
     im.src=url;await im.decode();if(e!==editor||e.seq!==seq)return;
     if(Math.min(im.naturalWidth,im.naturalHeight)<12||im.naturalWidth*im.naturalHeight>80000000)throw 1;
     const src=raster(im),imprint=encode(src);
     Object.assign(e,{src,imprint,angle:0,tilt:0,threshold:48,rows:null,keep:true});
     panel()
   }catch{if(editor===e)toast('图片无法读取，请换一张 JPG 或 PNG 试试')}
   finally{if(file)URL.revokeObjectURL(url)}
 }
 function trace(){
   const e=editor;
   e.raw=raster(e.src,e.angle+e.tilt,1380);
   const small=raster(e.raw,0,248),w=small.width,h=small.height;
   let bg=null;
   if(e.tilt){
     const test=raster(e.src,0,112),a=test.width,b=test.height,v=test.getContext('2d').getImageData(0,0,a,b).data;
     const edges=[[],[],[],[]];
     for(let y=0;y<b;y++)for(let x=0;x<a;x++)if(!x||!y||x===a-1||y===b-1){
       for(let k=0;k<4;k++)edges[k].push(v[(y*a+x)*4+k])
     }
     bg=edges.map(values=>values.sort((l,r)=>l-r)[values.length>>1])
   }
   const rows=detect(small.getContext('2d').getImageData(0,0,w,h).data,w,h,e.threshold,bg);
   e.rows=rows||defaultRows();e.manual=!rows
 }
 function redraw(){
   const e=editor,cv=$('pictureCanvas');if(!e||!cv||!e.src)return;
   const W=cv.clientWidth,H=cv.clientHeight,D=Math.min(3,Math.max(2,devicePixelRatio));if(!W||!H)return;
   cv.width=Math.round(W*D);cv.height=Math.round(H*D);
   const g=cv.getContext('2d');g.scale(D,D);
   const shape=e.mode==='shape',b=e.base;
   const {width:w,height:h}=shape?e.raw:{width:b.w,height:b.h},s=Math.min((W-32)/w,(H-32)/h);
   const l=(W-s*w)/2,t=(H-s*h)/2,A=s*w,B=s*h;e.box={l,t,A,B};
   g.translate(l,t);g.shadowColor='#041c2f44';g.shadowBlur=12;g.shadowOffsetY=5;
   if(shape){
     g.drawImage(e.raw,0,0,A,B);g.shadowBlur=g.shadowOffsetY=0;
     const rows=e.rows,pt=([a,b,y],j)=>[(j?b:a)*A,y*B];
     g.beginPath();g.rect(0,0,A,B);g.moveTo(...pt(rows[0],0));rows.forEach(r=>g.lineTo(...pt(r,0)));rows.slice().reverse().forEach(r=>g.lineTo(...pt(r,1)));g.closePath();
     g.fillStyle='#061e3780';g.fill('evenodd');
     g.beginPath();g.moveTo(...pt(rows[0],0));rows.forEach(r=>g.lineTo(...pt(r,0)));rows.slice().reverse().forEach(r=>g.lineTo(...pt(r,1)));g.closePath();
     g.strokeStyle='#083755a8';g.lineWidth=4.6;g.stroke();g.strokeStyle='#48f4dd';g.lineWidth=2.5;g.stroke();
     for(let i=0;i<rows.length;i++)for(let j of [0,1]){
       const [x,y]=pt(rows[i],j);
       g.beginPath();g.arc(x,y,(e.drag?.i===i&&e.drag.j===j)?9:6.6,0,PI*2);
       g.fillStyle=i&&i!==rows.length-1?'#fff':'#ffd451';g.strokeStyle='#0b6883';g.fill();g.lineWidth=2.2;g.stroke()
     }
     const out=outline(rows,w,h),d=Origami.box(Origami.blankFor({outline:out}));
     $('traceMsg').textContent=(e.manual?'未分清背景，已给出可调轮廓。':'翼展 '+Math.round(d.w)+' mm · 机长 '+Math.round(d.h)+' mm。')+'按一张 A4 纸估算重量。'
   }else{
     g.scale(s,s);g.translate(-b.left,-b.top);
     const p=e.imprint,paint=ink({print:p},e.src,b);
     for(const poly of Origami.blankFor(e.current)){
       g.beginPath();poly.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fillStyle='#fffdf5';g.fill();
       g.shadowBlur=g.shadowOffsetY=0;paint(g,poly)
     }
     g.beginPath();g.moveTo(b.cx,b.top);g.lineTo(b.cx,b.bottom);g.setLineDash([5/s,5/s]);g.lineWidth=1.4/s;g.strokeStyle='#129ab5a0';g.stroke();
     $('photoZoom').textContent=Math.round(p.scale*100)+'%'
   }
 }
 function bind(){
   const e=editor,cv=$('pictureCanvas');
   function xy(ev){const r=cv.getBoundingClientRect(),b=e.box;return [(ev.clientX-r.left-b.l)/b.A,(ev.clientY-r.top-b.t)/b.B]}
   cv.onpointerdown=ev=>{
     if(!e.box||e.drag||ev.button!==0)return;
     const [x,y]=xy(ev),p=e.imprint;
     let d={id:ev.pointerId,x,y,ox:p.x,oy:p.y};
     if(e.mode==='shape'){
       let best=34;
       e.rows.forEach((r,i)=>[0,1].forEach(j=>{
         const dist=Math.hypot((r[j]-x)*e.box.A,(r[2]-y)*e.box.B);
         if(dist<best){best=dist;Object.assign(d,{i,j,row:r.slice(),tip:(r[1]-r[0])*e.box.A<13})}
       }));
       if(!d.row)return toast('拖动轮廓上的圆点来调整翼形')
     }
     e.drag=d;cv.setPointerCapture(ev.pointerId);redraw()
   };
   cv.onpointermove=ev=>{
     const d=e.drag;if(!d||d.id!==ev.pointerId)return;
     const [x,y]=xy(ev),dx=x-d.x,dy=y-d.y;
     if(d.row){
       const r=e.rows[d.i],gap=.006;
       if(d.tip){
         const shift=clamp(dx,-d.row[0],1-d.row[1]);r[0]=d.row[0]+shift;r[1]=d.row[1]+shift
       }else r[d.j]=clamp(d.row[d.j]+dx,d.j?r[0]+gap:0,d.j?1:r[1]-gap);
       r[2]=clamp(d.row[2]+dy,d.i?e.rows[d.i-1][2]+.033:0,d.i<e.rows.length-1?e.rows[d.i+1][2]-.033:1);
       e.manual=false
     }else{
       e.imprint.x=clamp(d.ox+dx,-2.9,2.9);e.imprint.y=clamp(d.oy+dy,-2.9,2.9)
     }
     redraw()
   };
   cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=ev=>{if(e.drag?.id===ev.pointerId){e.drag=null;redraw()}}
 }
 function apply(remove=false){
   const e=editor;
   if(e.mode==='shape'){
     const raw=e.raw,rows=e.rows;
     if(e.edit){
       try{
         const item=Origami.validate({...draft,outline:outline(rows,raw.width,raw.height)});
         draft.outline=item.outline;editor=null;hide();updateBalance();
         toast('轮廓已更新，重心已重算')
       }catch{toast('新轮廓太小或与已有折痕冲突，请调整圆点')}
       return
     }
     let candidate;
     try{
       const profile=outline(rows,raw.width,raw.height);
       candidate=Origami.validate({p:5,folds:[],k:0,name:'照片飞机 '+String(save.next).padStart(2,'0'),trim:0,tips:0,gsm:80,wide:(rows.at(-1)[2]-rows[0][2])*raw.height<(ranges(rows).r-ranges(rows).l)*raw.width,
         outline:profile,print:e.keep?cropShape(raw,rows):null})
     }catch{return toast('翼展或机身太窄，请展开轮廓或换图')}
     editor=null;paperShop(5);draft=candidate;tailor(false);
     return
   }
   const p=remove?null:{...e.imprint};
   if(p){
     const b=e.base,m=matrix(p,b),x=(Math.abs(m[0])*p.w+Math.abs(m[2])*p.h)/2,y=(Math.abs(m[1])*p.w+Math.abs(m[3])*p.h)/2;
     if(Math.abs(p.x)>.49+x/b.w||Math.abs(p.y)>.49+y/b.h)return toast('图案已经移到纸外，请移回或点铺满纸张');
     get(p)
   }
   editor=null;hide();
   if(!e.live)paperShop(5);
   draft.print=p;
   if(state==='tailor'){
     draft.name=$('airname').value.trim()||planes[draft.p].name;tailor(!!origId)
   }else foldPage(modeFree,plan?.step||null)
 }
 function command(op){
   if(op==='photoEdge')return reshape();
   if(op==='photoOpen'||op==='photoInk'){open(op==='photoOpen'?'shape':'print');return}
   if(!editor)return;
   const e=editor,p=e.imprint;
   if(op==='photoBack')return close();
   if(op==='photoPick'){const a=$('pictureInput');a.value='';a.click();return}
   if(op==='photoSample')return load(null);
   if(op==='photoApply'||op==='photoRemove')return apply(op==='photoRemove');
   if(op==='photoShape'||op==='photoPrint')e.mode=op==='photoShape'?'shape':'print';
   else if(op==='photoKeep')e.keep=!e.keep;
   else if(op==='photoMirror'){
     const b=ranges(e.rows),x=(b.l+b.r)*.5;
     for(let r of e.rows){const w=(r[1]-r[0])*.5;r[0]=x-w;r[1]=x+w}
   }else if(e.edit){e.rows=e.old.map(r=>r.slice())}
   else if(e.mode==='shape'){
     if(op==='photoTurn')e.angle=(e.angle+90)%360;
     else {e.angle=e.tilt=0;e.threshold=48}
     trace()
   }else{
     if(op==='photoTurn')p.rotation=(p.rotation+90)%360;
     if(op==='photoReset')p.rotation=0;
     p.x=p.y=0;p.scale=1;
     if(op==='photoFit'){
       const swap=p.rotation%180,a=e.base.w/(swap?p.h:p.w),b=e.base.h/(swap?p.w:p.h);
       p.scale=Math.max(.1,Math.min(a,b)/Math.max(a,b))
     }
   }
   panel()
 }
 window.addEventListener('resize',()=>{if(editor)requestAnimationFrame(redraw)});
 return {get,ink,svg,command,detect,outline,matrix}
})();

