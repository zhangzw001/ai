'use strict';
// A4 sheet in millimetres. Negative y is the nose. Each sheet layer stays convex.
// A gesture moves point A to B by reflecting the moving half in the perpendicular bisector.
const Origami=(()=>{
 const EPS=1e-7;
 const angles=[15,30,45,60,75,120,150,180];
 const raisedStep=v=>v?.length===5&&Math.abs(v[4])!==180;
 // A drawn hinge is stored in the same source-to-destination convention as a drag.
 function drawn(a,b,box,angle=180){
   const x=b[0]-a[0],y=b[1]-a[1],len=Math.hypot(x,y);
   if(len<.01)return null;
   let u=y/len,v=-x/len;
   const d=u*(a[0]-box.cx)+v*(a[1]-box.cy);
   let X=box.cx+u*d,Y=box.cy+v*d;
   if(d>0){u=-u;v=-v}
   // Use the actual line segment on the sheet for very oblique cuts.
   if(Math.abs(X)>223||Math.abs(Y)>223){X=(b[0]+a[0])/2;Y=(b[1]+a[1])/2}
   if(Math.abs(X)>229||Math.abs(Y)>229)return null;
   return [X-u*8,Y-v*8,X+u*8,Y+v*8,angle]
 }
 const opposite=s=>[s[2],s[3],s[0],s[1],s[4]??180];
 const pair=(a,b,c,d)=>[[a,b,c,d],[-a,b,-c,d]];
 const guide=(name,arr)=>({name,step:arr});
 const both=(l,r,a,b,c,d)=>pair(a,b,c,d).map((ar,i)=>guide(i?r:l,ar));
 const recipes=[
  [...both('左角折到中线','右角折到中线',-105,-148.5,0,-43.5),...both('收紧左侧机头','收紧右侧机头',-105,-43.5,0,0),...both('收窄左翼','收窄右翼',-105,142,-56,142)],
  [guide('向下折出短鼻',[0,-148.5,0,-72.5]),...both('左角斜折','右角斜折',-105,-110.5,0,-5.5),...both('收起左侧猫耳','收起右侧猫耳',-105,148.5,-60,96.5)],
  [...both('压出左前缘','压出右前缘',-105,-148.5,0,-43.5),...both('左翼后掠','右翼后掠',-105,-43.5,-21,3),guide('锁住尖鼻',[0,-148.5,0,-110.5]),...both('左尾角折向翼根','右尾角折向翼根',-105,148.5,-68,67)],
  [guide('横纸折前缘',[0,-105,0,-31]),guide('加厚前缘',[0,-68,0,-10]),...both('收左翼前角','收右翼前角',-148.5,-39,-83.5,26),...both('折左翼尖','折右翼尖',-148.5,88,-122.5,88),guide('压平后缘',[0,105,0,78])],
  [guide('折下机鼻',[0,-148.5,0,-112.5]),...both('左翼向内斜折','右翼向内斜折',-105,-130.5,0,-25.5),guide('左翼做小折角',[-105,148.5,-37,72]),guide('右翼留大折角',[105,148.5,81,110]),guide('收窄左肩',[-105,-25.5,-65,0])],
  []
 ];
 function preset(p){return recipes[p].map(v=>v.step.slice())}
 const wide=item=>item.wide??(item.p===3);
 const blank=landscape=>{const w=landscape?148.5:105,h=landscape?105:148.5;return [[[-w,-h],[w,-h],[w,h],[-w,h]]]};
 // A traced planform is stored in millimetres as ordered horizontal stations.
 // The individual trapezoids stay convex for subsequent arbitrary folds.
 function blankFor(item){
   if(!item.outline)return blank(wide(item));
   const rows=item.outline,panels=[];
   for(let j=1;j<rows.length;j++){
     const [a,b,y]=rows[j-1],[c,d,z]=rows[j];
     const p=[[a,y],[b,y],[d,z],[c,z]].filter((v,i,vs)=>i===0||v[0]!==vs[i-1][0]||v[1]!==vs[i-1][1]);
     if(moments(p)[0]>EPS)panels.push(p)
   }
   return panels
 }
 // Affine map from unfolded paper millimetres to a visible layer.
 function compose([a,b,c,d,e,f],[x,y,z,w,h,k]){
   return [a*x+c*y,b*x+d*y,a*z+c*w,b*z+d*w,a*h+c*k+e,b*h+d*k+f]
 }
 function unmap(p,[x,y]){
   if(!p.ink)return [x,y];
   const [a,b,c,d,e,f]=p.ink,det=a*d-b*c;
   return [((x-e)*d-(y-f)*c)/det,((y-f)*a-(x-e)*b)/det]
 }
 function line([ax,ay,bx,by]){
   const L=Math.hypot(bx-ax,by-ay);if(L<1e-5)return null;
   const nx=(bx-ax)/L,ny=(by-ay)/L;return [nx,ny,(nx*(ax+bx)+ny*(ay+by))/2]
 }
 function clip(poly,l,side=1){
   const [u,v,d]=l,ret=[];let a=poly[poly.length-1],aa=(a[0]*u+a[1]*v-d)*side;
   for(let b of poly){
     let bb=(b[0]*u+b[1]*v-d)*side;
     if(aa*bb<0&&Math.abs(aa)>EPS&&Math.abs(bb)>EPS){const t=aa/(aa-bb);const q=[mix(a[0],b[0],t),mix(a[1],b[1],t)];if(a.length===3)q.push(mix(a[2],b[2],t));ret.push(q)}
     if(bb>=-EPS)ret.push(b);
     a=b;aa=bb
   }if(poly.ink)ret.ink=poly.ink;return ret
 }
 // Polygon area, first moments and raw second moments.
 function moments(poly){
   let A=0,x=0,y=0,xx=0,yy=0;
   for(let i=0;i<poly.length;i++){
     const [u,v]=poly[i],[r,s]=poly[(i+1)%poly.length],m=u*s-r*v;
     A+=m;x+=(u+r)*m;y+=(v+s)*m;xx+=(u*u+u*r+r*r)*m;yy+=(v*v+v*s+s*s)*m
   }
   const sign=Math.sign(A);
   return [Math.abs(A)/2,sign*x/6,sign*y/6,sign*xx/12,sign*yy/12]
 }
 // A final partial fold rotates the actual facets around the drawn hinge in 3D.
 // Negative angles fold under the sheet. Further creases require returning to a flat stack.
 function flip(poly,l,t=1){
   const [u,v,d]=l,c=Math.cos(t*PI),sn=Math.sin(t*PI);
   const result=poly.map(([x,y])=>{
     const e=x*u+y*v-d,point=[x+e*u*(c-1),y+e*v*(c-1)];
     if(Math.abs(sn)>EPS)point.push(-e*sn);
     return point
   });
   const k=c-1;
   result.ink=compose([1+k*u*u,k*u*v,k*u*v,1+k*v*v,-k*u*d,-k*v*d],poly.ink||[1,0,0,1,0,0]);
   if(Math.abs(sn)>EPS)result.face={u,v,d,c,sn};
   return result
 }
 function split(paper,step){
   if(!step||paper.some(p=>p.face))return null;
   let l=line(step);if(!l)return null;
   const angle=step[4]??180;
   if(!angles.includes(Math.abs(angle)))return null;
   let flat=[],flap=[],moving=0;
   for(const poly of paper){
     const a=clip(poly,l),b=clip(poly,l,-1);
     if(a.length>2&&moments(a)[0]>EPS)flat.push(a);
     if(b.length>2){let ar=moments(b)[0];if(ar>EPS){flap.push(b);moving+=ar}}
   }
   if(moving<2||!flat.length||flat.length+flap.length>320)return null;
   const folded=flap.slice().reverse().map(p=>flip(p,l,angle/180));
   const result=angle>0?flat.concat(folded):folded.concat(flat);
   const bounds=box(result);
   if(bounds.w<16||bounds.h<24||Math.max(-bounds.left,bounds.right,-bounds.top,bounds.bottom)>215)return null;
   return {flat,flap,l,result,angle,folded}
 }
 function from(item){
   let paper=blankFor(item);
   for(const v of item.folds||preset(item.p)){
     const next=split(paper,v);if(!next)throw new Error('折痕超出纸张');paper=next.result
   }return paper
 }
 function box(polys){
   let left=1e4,right=-1e4,top=1e4,bottom=-1e4;
   for(const p of polys)for(const [x,y] of p){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)}
   return {left,right,top,bottom,w:right-left,h:bottom-top,cx:(left+right)/2,cy:(top+bottom)/2}
 }
 // Integrate the union of exposed chord intervals. Overlapping layers add mass only once per layer and no extra planform.
 function planform(polys,b){
   let area=0,mx=0,mac=0,quarter=0,asym=0;
   const dx=b.w/128;
   for(let i=0;i<128;i++){
     const x=b.left+(i+.5)*dx,seg=[];
     for(const p of polys){
       let lo=Infinity,hi=-Infinity;
       for(let j=0;j<p.length;j++){
         const a=p[j],c=p[(j+1)%p.length];
         if((a[0]>x)===(c[0]>x))continue;
         const y=mix(a[1],c[1],(x-a[0])/(c[0]-a[0]));
         lo=Math.min(lo,y);hi=Math.max(hi,y)
       }if(hi>lo)seg.push([lo,hi])
     }
     seg.sort((a,b)=>a[0]-b[0]);
     let k=0;
     while(k<seg.length){
       let [a,d]=seg[k++];while(k<seg.length&&seg[k][0]<=d+EPS)d=Math.max(d,seg[k++][1]);
       let chord=d-a,da=chord*dx;
       area+=da;mx+=x*da;mac+=chord*da;quarter+=(a+chord*.25)*da;asym+=(x>b.cx?1:-1)*da
     }
   }
   return {area,px:mx/area,py:(quarter+.14*mac)/area,mac:mac/area,asym:asym/area}
 }
 function closest(polys,x,y){
   let pick=[x,y],dist=Infinity;
   for(const p of polys){
     let pos=false,neg=false;
     for(let j=0;j<p.length;j++){
       let [a,b]=p[j],[c,d]=p[(j+1)%p.length],u=c-a,v=d-b,L=u*u+v*v;
       if(L<EPS)continue;
       let m=u*(y-b)-v*(x-a);if(m>EPS)pos=true;if(m< -EPS)neg=true;
       const t=clamp(((x-a)*u+(y-b)*v)/L,0,1),ex=a+u*t,ey=b+v*t,s=(ex-x)**2+(ey-y)**2;
       if(s<dist){dist=s;pick=[ex,ey]}
     }
     if(!pos||!neg)return [x,y]
   }
   return pick
 }
 function heightAt(polys,x,y){
   for(let i=polys.length-1;i>=0;i--){
     const p=polys[i],q=closest([p],x,y);
     if(Math.hypot(q[0]-x,q[1]-y)>.0001)continue;
     if(!p.face)return 0;
     const {u,v,d,c,sn}=p.face;
     return -(x*u+y*v-d)*sn/c
   }
   return 0
 }
 function measure(item,polys=from(item)){
   const b=box(polys),pf=planform(polys,b);
   // A photo contains no information on hidden folds. Distribute one sheet
   // over its projected area, then integrate every subsequent physical fold.
   const densityFactor=item.outline?62370/blankFor(item).reduce((n,p)=>n+moments(p)[0],0):1;
   const g=(item.gsm||80)/1e6*densityFactor,clipG=item.clipG||0;
   let mass=0,X=0,Y=0,Z=0,front=0,left=0,ix=0,iy=0,iz=0,maxHeight=0;
   const tilted=polys.filter(p=>p.face);
   for(const p of polys){
     const [area,x,y,xx,yy]=moments(p);
     // Correct the projected polygon by the inverse cosine. Its paper mass is invariant.
     const density=p.face?g/Math.abs(p.face.c):g;
     mass+=area*density;X+=x*density;Y+=y*density;ix+=yy*density;iy+=xx*density;
     left+=moments(clip(p,[1,0,b.cx],-1))[0]*density;
     front+=moments(clip(p,[0,1,b.cy],-1))[0]*density;
     if(p.face){
       for(const q of p)maxHeight=Math.max(maxHeight,Math.abs(q[2]));
       // Integral of a linear height field and of its square on a triangle.
       for(let i=2;i<p.length;i++){
         const tri=[p[0],p[i-1],p[i]],dm=moments(tri)[0]*density,[a,b,c]=tri.map(q=>q[2]);
         Z+=dm*(a+b+c)/3;iz+=dm*(a*a+b*b+c*c+a*b+b*c+c*a)/6
       }
     }
   }
   const [ax,ay]=closest(polys,b.cx+(item.clipX||0)*b.w,b.top+(item.clipY??.09)*b.h);
   const az=heightAt(polys,ax,ay);
   const splitMass=d=>Math.abs(d)<.001?.5:d<0?1:0;
   front+=clipG*splitMass(ay-b.cy);left+=clipG*splitMass(ax-b.cx);
   mass+=clipG;X+=clipG*ax;Y+=clipG*ay;Z+=clipG*az;ix+=clipG*ay*ay;iy+=clipG*ax*ax;iz+=clipG*az*az;
   X/=mass;Y/=mass;Z/=mass;
   const lat=(X-pf.px)/b.w,lon=(Y-pf.py)/pf.mac,raised=tilted.length>0;
   let flap=null;
   if(raised){
     const {u,v,c,sn}=tilted[0].face;
     const panel=planform(tilted,box(tilted));
     flap={ratio:clamp(panel.area/Math.abs(c)/pf.area,0,1),rx:(panel.px-X)/b.w,ry:(panel.py-Y)/pf.mac,
       nx:-u*sn*Math.sign(c),ny:-v*sn*Math.sign(c)}
   }
   return {...b,...pf,polys,X,Y,Z,flap,raised,maxHeight,mass,front,rear:mass-front,leftG:left,rightG:mass-left,clipG,ax,ay,az,lat,lon,
     pitchI:Math.max(1.5e-7,(ix+iz-mass*(Y*Y+Z*Z))*1e-9),rollI:Math.max(1.5e-7,(iy+iz-mass*(X*X+Z*Z))*1e-9),
     span:b.w*.001,chord:pf.mac*.001,ar:b.w*b.w/pf.area,areaM:pf.area*1e-6}
 }
 function copy(a){
  let out={p:a.p,k:a.k,name:a.name,trim:a.trim,tips:a.tips||0,wide:wide(a),gsm:a.gsm||80,clipG:a.clipG||0,clipX:a.clipX||0,clipY:a.clipY??.09,folds:(a.folds||preset(a.p)).map(p=>p.slice())};
  if(a.teamWing===true)out.teamWing=true;
  out.print=a.print?{data:a.print.data,x:a.print.x,y:a.print.y,scale:a.print.scale,rotation:a.print.rotation,w:a.print.w,h:a.print.h}:null;
  out.outline=a.outline?a.outline.map(row=>row.slice()):null;
  return out
 }
 function validPrint(p){
   return !!p&&typeof p.data==='string'&&p.data.length<220000&&/^data:image\/(jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(p.data)&&
      [p.w,p.h].every(v=>Number.isInteger(v)&&v>0&&v<=1440)&&Number.isFinite(p.scale)&&p.scale>=.1&&p.scale<=6&&
      [p.x,p.y].every(v=>Number.isFinite(v)&&Math.abs(v)<=3)&&[0,90,180,270].includes(p.rotation)
 }
 function validate(a){
   if(a.print!=null&&!validPrint(a.print))throw new Error('纸张图案无效');
   if(a.outline!=null){
     const r=a.outline;
     if(!Array.isArray(r)||r.length<2||r.length>20||r.some((v,i)=>!Array.isArray(v)||v.length!==3||
        !v.every(t=>Number.isFinite(t)&&Math.abs(t)<=150)||v[0]>v[1]||i>0&&v[2]-r[i-1][2]<.01))throw new Error('飞机外形无效');
     const b=box(blankFor(a));
     if(b.h<30||b.w<22||b.w>298||b.h>298||blankFor(a).reduce((n,p)=>n+moments(p)[0],0)<1000)throw new Error('飞机轮廓过小')
   }
   if(a.folds!=null&&(!Array.isArray(a.folds)||a.folds.length>16||a.folds.some(f=>!Array.isArray(f)||![4,5].includes(f.length)||f.some(v=>!Number.isFinite(v)||Math.abs(v)>240))))throw new Error('折痕数据错误');
   const item=copy(a);
   if(typeof item.wide!=='boolean'||![60,70,80,100,120].includes(item.gsm)||![0,.25,.5,.8].includes(item.clipG)||!Number.isFinite(item.clipX)||!Number.isFinite(item.clipY)||Math.abs(item.clipX)>.51||item.clipY<0||item.clipY>1)throw new Error('配重数据错误');
   const m=measure(item);if(!isFinite(m.area)||m.area<400)throw new Error('翼面太小');return item
 }
 return {blankFor,compose,unmap,validPrint,angles,raisedStep,drawn,opposite,heightAt,recipes,preset,wide,blank,split,from,box,clip,measure,flip,copy,closest,validate,moments}
})();
