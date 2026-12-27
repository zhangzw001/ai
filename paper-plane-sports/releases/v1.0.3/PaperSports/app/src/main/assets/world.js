'use strict';
const World=(()=>{
 const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 let renderer,stage,cam,group,plane,sky,base,shadow,water,wake,clock=0,lastCourse=-1,follow,look,camMode=-1,loader=new T.TextureLoader();
 let tails=[],dots=[],rig,textureCache={},gpu=true,quality=1,slowFrames=0,fastFrames=0,trail=[],rand,readyCam=false;
 const tmp=V(),up=V(0,1,0),white=0xfffdf3;
 function tex(name){
   if(!textureCache[name]){
     const t=loader.load('art/'+name+'.webp');t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;textureCache[name]=t
   }
   return textureCache[name]
 }
 function painted(w,h,paint){
   let b=document.createElement('canvas');b.width=w;b.height=h;paint(b.getContext('2d'),w,h);
   let tx=new T.CanvasTexture(b);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return tx
 }
 const mat=(color,props)=>new T.MeshBasicMaterial({color,side:T.DoubleSide,...props});
 function place(parent,obj,x=0,y=0,z=0){obj.position.set(x,y,z);parent.add(obj);return obj}
 function mesh(parent,geo,m,x,y,z){return place(parent,new T.Mesh(geo,m),x,y,z)}
 function face(parent,w,h,m,x,y,z,ry=0){let o=mesh(parent,new T.PlaneGeometry(w,h),m,x,y,z);o.rotation.y=ry;return o}
 function floor(parent,w,d,m,x,y,z){let o=face(parent,w,d,m,x,y,z);o.rotation.x=-PI/2;return o}
 function roll(parent,rt,rb,h,clr,x,y,z,n=16){return mesh(parent,new T.CylinderGeometry(rt,rb,h,n),mat(clr),x,y,z)}
 function basketRim(parent,r,t,color,x,y,z){return mesh(parent,new T.TorusGeometry(r,t,6,60),mat(color),x,y,z)}
 function wipe(root){
   if(!root)return;
   root.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose();if(o.material){if(o.material.map?.isCanvasTexture)o.material.map.dispose();o.material.dispose()}});
   root.removeFromParent()
 }
 // Opaque surfaces are batched so handheld devices have few draw calls.
 class Shapes{
  constructor(parent=group){this.parent=parent;this.pos=[];this.col=[]}
  tri(a,b,c,hex,level=1){
    const rgb=new T.Color(hex).multiplyScalar(level);this.pos.push(...a,...b,...c);for(let j=0;j<3;j++)this.col.push(rgb.r,rgb.g,rgb.b)
  }
  rect(a,b,c,d,color,l=1){this.tri(a,b,c,color,l);this.tri(a,c,d,color,l)}
  block(x,y,z,w,h,d,color,slope=0){
    const r=w/2,t=h/2,g=d/2,c=Math.cos(slope),s=Math.sin(slope);
    const p=(u,v,q)=>[x+u*c-v*s,y+u*s+v*c,z+q],a=p(-r,-t,g),b=p(r,-t,g),e=p(r,t,g),f=p(-r,t,g),i=p(-r,-t,-g),j=p(r,-t,-g),k=p(r,t,-g),l=p(-r,t,-g);
    this.rect(a,b,e,f,color,.89);this.rect(i,j,k,l,color,.84);this.rect(a,i,l,f,color,.74);this.rect(b,j,k,e,color,.62);this.rect(f,e,k,l,color);this.rect(a,b,j,i,color,.59)
  }
  build(){
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));g.setAttribute('color',new T.Float32BufferAttribute(this.col,3));g.computeBoundingSphere();
    g.computeVertexNormals();return mesh(this.parent,g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),0,0,0)
  }
 }
 function init(){
  if(typeof compatibilityStart!=="undefined"&&compatibilityStart){gpu=false;return}
  if(renderer||!gpu)return;
  try{renderer=new T.WebGLRenderer({canvas:$('world'),antialias:false,powerPreference:'high-performance',alpha:false});renderer.setClearColor(0x80cfee);
  stage=new T.Scene();cam=new T.PerspectiveCamera(58,1,.025,490);stage.add(cam);resize()}
  catch{gpu=false;return}
 }
 let crop=1,fluffX=0,fluffZ=0,fluffY=0;
 function resize(){
   if(!renderer||!gpu)return;
   const gl=renderer.getContext(),vp=gl.getParameter(gl.MAX_VIEWPORT_DIMS);
   if(!vp||gl.isContextLost())return;
   const max=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),gl.getParameter(gl.MAX_TEXTURE_SIZE));
   const a=innerWidth/innerHeight,land=a>=1,res=save.quality===2?3840:1920;
   let w=land?res:res*9/16,h=land?res*9/16:res;
   if(save.quality===0){
     const d=Math.min(devicePixelRatio,2,Math.sqrt(2250000/(innerWidth*innerHeight)))*quality;
     w=innerWidth*d;h=innerHeight*d
   }
   const scale=Math.min(1,max/Math.max(w,h),vp[0]/w,vp[1]/h);
   w=Math.max(1,Math.round(w*scale));h=Math.max(1,Math.round(h*scale));
   const canvas=renderer.domElement;
   if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
   if(!gl.drawingBufferHeight||gl.drawingBufferWidth!==w||gl.drawingBufferHeight!==h){
     if(gl.drawingBufferWidth&&gl.drawingBufferHeight)renderer.setSize(gl.drawingBufferWidth,gl.drawingBufferHeight,false);
     else renderer.setSize(Math.ceil(w*.5),Math.ceil(h*.5),false)
   }
   cam.aspect=canvas.width/canvas.height;crop=Math.max(1,a/cam.aspect);cam.updateProjectionMatrix()
 }

 // Linear-light scene rendering. The photographic horizon is mapped by direction. The
 // remaining scenery uses metre coordinates, so walking the camera gives true parallax.
 let env,mirror,reflectCam,reflectVP,ground,mirrorQuality=-1,waveMap,lightKey,hemisphere,aircraftMat,castInk,planeSurface;
 let scenery,airframes=[];
 const tallAtlas=[['sky0','grass','t0','t1'],['sky1','rocks','t1'],['sky2','gold','t2'],['sky3','snow','t3'],['sky0','wood'],['sky0']];
 function preload(c){if(gpu)for(const name of tallAtlas[c.i])tex(name)}
 function tile(name){
   const tx=tex(name);
   if(tx.wrapS!==T.MirroredRepeatWrapping){tx.wrapT=tx.wrapS=T.MirroredRepeatWrapping;if(tx.image)tx.needsUpdate=true}
   return tx
 }
 function fxMat(vs,fs,uniforms={},params={}){
   const pre=`uniform float seconds;
   uniform vec2 breeze;
   uniform vec3 haze,lightDir,sunTint;
   uniform vec3 focusPos;
   uniform sampler2D vista;
   uniform float horizon,azimuth;
   uniform vec3 zenith;
   `;
   let us={...env};
   for(let key of Object.keys(uniforms))us[key]={value:uniforms[key]};
   return new T.ShaderMaterial({uniforms:us,side:T.DoubleSide,
     vertexShader:pre+vs,fragmentShader:pre+fs+`
       #include <colorspace_fragment>
     }`,...params})
 }
 const landscape=`
   vec3 skyPhoto(vec3 viewDir){
     // Overlap two different stretches of sky on the flanks. Keep a single sun,
     // and a continuous slope at 180 degrees for the orbit and reflection views.
     float longitude=atan(viewDir.x,-viewDir.z)-azimuth;
     float q=mod(1.+longitude*.31830989,2.)-1.;
     float h=asin(clamp(viewDir.y,-.99999,.99999))*.962 + horizon;
     float seam=smoothstep(.397,.519,abs(q));
     vec2 front=vec2(.5+.956*q,h);
     // Taper the rocky headland down to the coast before it meets the next bay.
     if(horizon>.15&&q>.362){
       float rim=smoothstep(.362,.5,q);
       front.y+=.168*rim*(1.-smoothstep(.23,.42,h))*smoothstep(.15,.192,h);
     }
     vec2 back=vec2(.607+.638*(q-sign(q)),horizon+(h-horizon)*1.12);
     vec3 photo=texture2D(vista,clamp(front,.001,.999)).rgb;
     if(seam>.0)photo=mix(photo,texture2D(vista,clamp(back,.001,.999)).rgb,seam);
     return mix(photo,zenith,smoothstep(.89,1.07,h));
   }
 `;
 function atmosphere(c){
   const i=c.i, dusk=i===2,winter=i===3,hall=c.inside;
   const fog=[0xc4dddf,0xc1e2f2,0xffca95,0xc6e0fa,0xf6d9a9,0xc3e0eb][i];
   const sun=V(...[[-.6,.94,-.57],[-.68,.55,-.83],[-.8,.29,-1],[-.87,.64,-.49],[-1,.85,-.35],[-1,1.2,-.25]][i]).normalize();
   env={sunTint:{value:new T.Color(dusk?0xffbc72:winter?0xfffaff:0xffedd8)},seconds:{value:0},breeze:{value:new T.Vector2()},haze:{value:new T.Color(fog)},lightDir:{value:sun},focusPos:{value:V()},
     vista:{value:tex('sky'+(hall?0:i))},horizon:{value:[.094,.157,.087,.064,.1,.1][i]},azimuth:{value:dusk?.58:0},
     zenith:{value:new T.Color([0x196dc7,0x157acc,0xdb8382,0x458bd1,0xa9cef6,0xb3e1ff][i])}};
   stage.background=new T.Color(fog);
   stage.fog=new T.FogExp2(fog,hall?.0025:i===1?.00355:.008);
   sky=mesh(group,new T.SphereGeometry(372,48,28),fxMat(
     `varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
     landscape+`varying vec3 ray;
      void main(){gl_FragColor=vec4(skyPhoto(normalize(ray)),1.);`,{},{side:T.BackSide,depthWrite:false}),0,0,0);
   sky.renderOrder=-9;sky.frustumCulled=false;
   hemisphere=new T.HemisphereLight(dusk?0xffdeb5:hall?0xedf6ff:0xe0efff,winter?0xc7ddf9:dusk?0xbe927b:i===1||i===5?0x7eb7cd:0xbaa88d,hall?2.05:1.76);
   group.add(hemisphere);
   lightKey=new T.DirectionalLight(dusk?0xffbd76:winter?0xfff6f0:0xffedd0,dusk?2.53:hall?1.77:2.05);
   lightKey.position.copy(sun).multiplyScalar(60);group.add(lightKey);
   const fill=new T.DirectionalLight(0xd4ecff,.46);fill.position.set(.5,.27,.92);group.add(fill)
 }
 const flatVS=`
    varying vec3 wp;
    varying vec2 vUv;
    void main(){wp=(modelMatrix*vec4(position,1.)).xyz;vUv=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
 `;
 function meadow(c){
   const season=c.i;
   const shader=fxMat(flatVS,landscape+Scenery.shadeCode+`
     varying vec3 wp;
     uniform sampler2D soil;
     uniform float type;
     void main(){
       vec2 p=wp.xz;
       vec3 ray=wp-cameraPosition;
       float d=length(ray);
       float cover=.5+.28*sin(.34*p.x+.15*p.y)+.22*cos(.63*p.x-.32*p.y);
       vec2 uvA=p*(type==0.? .37 : (type==2.?.32:.127));
       vec2 uvB=mat2(.783,.62,-.62,.783)*uvA*.66;
       vec3 tone=mix(texture2D(soil,uvA).rgb,texture2D(soil,uvB).rgb,.26+.48*cover);
       vec3 grain=texture2D(soil,uvB*.21).rgb;
       float mottling=.15*sin(.72*p.x-.48*p.y)+.28*sin(p.y*.32+.12*p.x)+.43*cos(p.x*.22+p.y*.085);
       float beams=.87+.13*sin(.08*p.x+.11*p.y-seconds*.08);
       if(type==0.) {
          tone=mix(tone,grain,.17)*vec3(.96,1.11,1.24)*(.86+mottling*.24)*beams;
          tone=mix(tone,vec3(.30,.475,.066),smoothstep(14.,90.,d)*.39);
       }else if(type==2.){
          tone=mix(tone,grain,.19)*vec3(1.13,.90,.71)*(.77+.19*mottling);
          tone+=vec3(.1,.025,.0)*pow(max(dot(normalize(ray),lightDir),.0),4.);
       }else{
          tone=mix(tone,grain,.25)*vec3(.91,.97,1.04)*(.983+.035*mottling);
          tone+=.28*pow(texture2D(soil,uvA*1.92).r,16.)*pow(max(dot(reflect(normalize(ray),vec3(0.,1.,0.)),lightDir),0.),7.);
       }
       vec3 normal=normalize(cross(dFdx(wp),dFdy(wp)));
       if(normal.y<0.)normal=-normal;
       tone*=clamp(.97+.67*(dot(lightDir,normal)-lightDir.y),.55,1.32);
       tone*=mix(vec3(1.),vec3(.33,.44,.58),underTrees(wp));
       vec3 skyTint=skyPhoto(normalize(ray));
       float a=smoothstep(60.,159.,d);
       tone=mix(tone,haze,clamp(.0032*d,0.,.29));
       gl_FragColor=vec4(mix(tone,skyTint,a),1.);`,{soil:tile(season===0?'grass':season===2?'gold':'snow'),type:season});
   const g=new T.PlaneGeometry(400,620,172,278);
   g.rotateX(-PI/2);g.translate(0,0,-185);
   let coords=g.attributes.position;
   for(let j=0;j<coords.count;j++)coords.setY(j,terrainHeight(season,coords.getX(j),coords.getZ(j)));
   g.computeVertexNormals();
   ground=mesh(group,g,shader);ground.renderOrder=-7
 }
 const kit=()=>({group,Shapes,mesh,place,env,renderer,fxMat,tex});
 function wildField(c){
   scenery=Scenery.forest(kit(),c);meadow(c)
 }
 // A second camera mirrors the live scene across y=0. Its texture is reprojected
 // in world space, so the reflection remains registered even on a banking shot.
 function createMirror(){
   const q=save.quality;
   if(mirror&&mirrorQuality===q)return;
   if(mirror)mirror.dispose();
   mirrorQuality=q;
   const w=[384,896,1440][q];
   mirror=new T.WebGLRenderTarget(w,Math.floor(w*.625),{depthBuffer:true,stencilBuffer:false,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});
   reflectCam=new T.PerspectiveCamera();reflectVP=new T.Matrix4()
 }
 const glossyVS=`
    uniform mat4 mirrorVP;
    varying vec3 wp;
    varying vec4 projected;
    varying vec2 st;
    void main(){
       st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;projected=mirrorVP*vec4(wp,1.);
       gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`;
 function mirrorPass(hand){
   if(!water)return;
   createMirror();
   const data=water.material.uniforms;
   data.mirrorVP.value=reflectVP;data.reflected.value=mirror.texture;
   cam.updateMatrixWorld();
   const eye=cam.position.clone(),fp=V(0,0,-1).applyMatrix4(cam.matrixWorld),up=V(0,1,0).applyQuaternion(cam.quaternion);
   eye.y=-eye.y;fp.y=-fp.y;up.y=-up.y;
   reflectCam.position.copy(eye);reflectCam.up.copy(up);reflectCam.lookAt(fp);
   reflectCam.projectionMatrix.copy(cam.projectionMatrix);
   reflectCam.updateMatrixWorld();reflectVP.multiplyMatrices(reflectCam.projectionMatrix,reflectCam.matrixWorldInverse);
   const showShadow=shadow.visible,showRig=rig.visible,showWake=wake?.visible,showInk=castInk.visible;
   water.visible=false;shadow.visible=castInk.visible=false;
   if(wake)wake.visible=false;
   if(hand)rig.visible=false;
   sky.position.copy(eye);
   renderer.setRenderTarget(mirror);renderer.render(stage,reflectCam);renderer.setRenderTarget(null);
   sky.position.copy(cam.position);
   water.visible=true;shadow.visible=showShadow;castInk.visible=showInk;
   if(wake)wake.visible=showWake;rig.visible=showRig
 }
 function ripples(){
   if(waveMap)return waveMap;
   const n=256,bytes=new Uint8Array(n*n*4),r=rng(831),waves=[];
   for(let k=0;k<23;k++){
     const phi=r()*PI*2,freq=k<6?3+r()*4:k<15?7+r()*9:17+r()*22;
     waves.push([Math.round(Math.sin(phi)*freq),Math.round(Math.cos(phi)*freq),r()*6.28,k<6?1:k<15?.61:.42])
   }
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
     let gx=0,gy=0,h=0;
     for(let [a,b,off,amp] of waves){
       const t=(a*x+b*y)*PI*2/n+off;
       gx+=a*Math.sin(t)*amp;gy+=b*Math.sin(t)*amp;h+=Math.cos(t)*amp;
     }
     const j=(y*n+x)*4;
     bytes[j]=clamp(128+gx*2,0,255);bytes[j+1]=clamp(128+gy*2,0,255);
     bytes[j+2]=clamp(128+h*14,0,255);bytes[j+3]=255
   }
   waveMap=new T.DataTexture(bytes,n,n);waveMap.wrapS=waveMap.wrapT=T.RepeatWrapping;
   waveMap.magFilter=T.LinearFilter;waveMap.minFilter=T.LinearMipmapLinearFilter;waveMap.generateMipmaps=true;waveMap.needsUpdate=true;
   return waveMap
 }
 const glossyFS=`
    uniform sampler2D reflected;
    varying vec3 wp;
    varying vec4 projected;
    varying vec2 st;
    uniform float depth;
    vec3 mirrorAt(vec2 uv,float blur){return texture2D(reflected,clamp(uv,.002,.998),blur).rgb;}
    float thinGrid(vec2 p,float thick){
       vec2 q=abs(fract(p-.5)-.5),aa=max(fwidth(p),vec2(.0001));
       vec2 bars=(vec2(1.)-smoothstep(vec2(thick),vec2(thick)+aa,q))*(vec2(1.)-smoothstep(vec2(.12),vec2(.5),aa));
       return max(bars.x,bars.y);
    }
    float sunWindows(vec2 p){
       vec2 sheet=vec2(p.x*.57,p.y+.6*p.x);
       float pan=smoothstep(-8.,-7.3,sheet.x)*(1.-smoothstep(3.8,4.15,sheet.x));
       return pan*(1.-smoothstep(1.99,2.32,abs(mod(sheet.y+2.4,4.8)-2.4)))*(1.-.77*thinGrid(sheet*vec2(.4,.8333),.024));
    }
 `;
 function lake(c){
   createMirror();
   const pool=c.inside;
   const waveVS=glossyVS.replace('projected=mirrorVP',`
       float steep=.48+.16*length(breeze);
       float windWave=.066*sin(.73*wp.x+.58*wp.z-1.66*seconds)+.078*cos(.26*wp.x-.62*wp.z+1.23*seconds);
       wp.y+=windWave*steep*smoothstep(1.,5.,distance(wp.xz,focusPos.xz));
       projected=mirrorVP`);
   const m=fxMat(pool?glossyVS:waveVS,glossyFS+landscape+`
     uniform sampler2D waves;
     uniform bool swimming;
     void main(){
       vec3 eye=cameraPosition-wp;float dist=length(eye);eye/=dist;
       vec2 px=wp.xz;
       float t=seconds;
       vec2 drift=breeze*.031;
       float zoom=swimming?.31:.123;
       vec2 uv=px*zoom;
       if(!swimming)uv+=vec2(sin(.57*px.y+.19*px.x-.3*t),cos(.37*px.x-.31*px.y+.14*t))*.069;
       vec3 n1=texture2D(waves,uv-t*(vec2(.016,.057)+drift*.4)).rgb-.5;
       vec3 n2=texture2D(waves,mat2(.818,.575,-.575,.818)*uv.yx*1.85-t*(vec2(.042,-.046)+drift.yx*.3)).rgb-.5;
       vec3 n3=texture2D(waves,mat2(.617,-.787,.787,.617)*uv*4.8+t*vec2(.106,.04)).rgb-.5;
       vec2 slope=(n1.rg+.63*n2.gr+n3.rg*.38)*(swimming?.285:.38+.058*length(breeze));
       if(!swimming){
         slope+=vec2(-.033,-.026)*cos(.73*px.x+.58*px.y-1.66*t)+vec2(.016,-.036)*sin(.26*px.x-.62*px.y+1.23*t);
       }
       vec3 N=normalize(vec3(slope.x,1.,slope.y));
       float normalView=clamp(dot(eye,N),0.,1.);
       float fresnel=.031+.89*pow(1.-normalView,4.75);
       vec2 p=.5+.5*projected.xy/projected.w;
       vec2 shift=slope*mix(.19,.044,smoothstep(4.,76.,dist));
       vec3 reflection=mirrorAt(p+shift,swimming?.08:.38);
       vec3 body;
       if(swimming){
         vec2 refractPt=px+.97*refract(-eye,N,.752).xz+slope*.29;
         float lane=abs(mod(refractPt.x,2.6)-1.3);
         float finish=min(-refractPt.y-1.5,depth-1.5+refractPt.y);
         float mark=step(lane,.114)*step(1.8,finish)+step(lane,.52)*step(abs(finish-1.88),.09);
         float tile=thinGrid(refractPt*3.8,.011);
         float ribs=1.-.18*smoothstep(0.,.16,abs(lane-1.3));
         float flame=pow(1.-min(1.,abs(.98*n1.b+1.12*n2.b+n3.b*.24)*3.7),4.);
         body=mix(vec3(.013,.39,.615),vec3(.022,.72,.77),ribs*.7+.18*n1.x);
         body*=mix(1.,.73,tile)*mix(1.,.24,clamp(mark,0.,1.));
         body*=.76+.39*sunWindows(refractPt)+.13*cos(.5*px.x+.25*px.y);
         body+=vec3(.072,.48,.44)*flame*(1.-smoothstep(6.,23.,dist));
         body=mix(body,vec3(.004,.158,.305),smoothstep(3.,42.,dist)*.95);
         fresnel=clamp(fresnel*1.21+.079,.1,.89);
       }else{
         float band=.55+.25*sin(.18*px.x+.095*px.y)+.23*cos(.14*px.y);
         body=mix(vec3(.003,.102,.226),vec3(.009,.48,.505),band);
         body=mix(body,vec3(.008,.127,.272),smoothstep(6.,53.,dist));
         body+=vec3(.021,.059,.083)*(n1.b*.66+.55*n2.b+.37*n3.b);
       }
       vec3 shine=reflect(-eye,N);
       float spec=max(dot(shine,lightDir),0.);
       float spark=pow(spec,330.)*2.8+pow(spec,51.)*.19;
       vec3 col=mix(body,reflection,fresnel)+vec3(1.,.979,.82)*spark;
       if(!swimming){
         vec2 k=px-vec2(23.,-42.);
         float edge=length(k*vec2(.96,1.16))-10.6+n1.b*3.+n2.b;
         float foam=(1.-smoothstep(.3,2.75,abs(edge)))*smoothstep(-.23,.3,n1.b+n2.b+n3.b);
         col=mix(col,vec3(.85,1.,.98),foam*.85);
         col=mix(col,skyPhoto(-eye),smoothstep(78.,185.,dist));
       }
       gl_FragColor=vec4(col,1.);`,
     {mirrorVP:reflectVP,reflected:mirror.texture,waves:ripples(),depth:c.depth,swimming:pool});
   if(pool)water=floor(group,26,c.depth-3,m,0,.005,-c.depth/2);
   else {
     const surface=new T.PlaneGeometry(780,920,222,264);
     const amp=surface.attributes.position;
     for(let i=0;i<amp.count;i++){
       const x=amp.getX(i)/390,y=amp.getY(i)/460;
       amp.setX(i,x*(82+308*x*x));amp.setY(i,y*(240+220*y*y))
     }
     surface.rotateX(-PI/2);water=mesh(group,surface,m,0,.004,-182)
   }
   wake=mesh(group,new T.RingGeometry(.96,1,84),mat(white,{transparent:true,opacity:.66}),0,.048,0);wake.rotation.x=-PI/2;wake.visible=false
 }
 function seascape(c){
    lake(c);
    scenery=Scenery.harbor(kit());
 }
 function gymFloor(c,w){
   createMirror();
   const m=fxMat(glossyVS,glossyFS+`
     uniform sampler2D parquet;
     float band(float x,float size){
       return 1.-smoothstep(size,size+max(fwidth(x),.002),abs(x));
     }
     void main(){
       vec2 p=wp.xz,puv=p*vec2(.5,.355);
       vec3 eye=cameraPosition-wp;float d=length(eye);eye/=d;
       vec3 boards=texture2D(parquet,puv).rgb;
       float x=abs(p.x),z=abs(p.y+depth*.5-2.);
       vec2 endPt=vec2(x,z-30.);
       float edge=max(x-11.5,z-32.);
       float box=max(x-3.68,24.-z);
       float line=max(band(edge,.05),band(box,.047)*step(edge,.0));
       float arc=length(endPt);
       line=max(line,band(arc-9.,.051)*step(arc,10.)*step(edge,0.));
       line=max(line,band(length(vec2(x,z-24.))-3.68,.045));
       line=max(line,max(band(z,.047),band(length(vec2(x,z))-3.2,.05))*step(edge,0.));
       vec3 color=boards*vec3(.89,.70,.54);
       float lacquer=clamp(step(edge,0.)*step(box,0.)+step(.06,edge),0.,1.);
       color=mix(color,vec3(.009,.084,.173)*(.64+.41*boards.r),lacquer);
       color=mix(color,vec3(.94,.94,.87),line);
       float sun=sunWindows(p);
       float rim=smoothstep(.0,2.8,16.-x)*smoothstep(.0,1.95,36.-z);
       color*=mix(vec3(.32,.37,.46),vec3(.74,.78,.89),rim);
       color+=sun*vec3(1.,.782,.44)*(color*1.55+vec3(.23,.124,.069));
       vec2 projectedUV=.5+.5*projected.xy/projected.w;
       vec3 r=mirrorAt(projectedUV+(boards.rg-.4)*.008,1.4);
       float f=.086+.39*pow(1.-abs(eye.y),3.);
       color=mix(color,r,f);
       color+=.095*pow(max(0.,dot(reflect(-eye,vec3(0.,1.,0.)),lightDir)),20.)*sun;
       gl_FragColor=vec4(color,1.);`,{parquet:tile('wood'),depth:c.depth,mirrorVP:reflectVP,reflected:mirror.texture});
   water=floor(group,w*2,c.depth+4.8,m,0,0,-c.depth/2+2)
 }


 function poolGear(c,b){
   const d=c.depth;
   // One draw call for the ribbed, rounded lane separators.
   let profile=[[0,-.178],[.059,-.163],[.075,-.151]];
   for(let j=0;j<5;j++)profile.push([.065,-.13+j*.058],[.077,-.113+j*.058],[.078,-.094+j*.058]);
   profile.push([.063,.153],[0,.176]);
   const geo=new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),10);
   geo.rotateX(PI/2);
   const count=Math.floor((d-3)/.355);
   let ropes=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.37}),count*11);
   const matrix=new T.Matrix4();
   for(let i=0;i<=10;i++){
     const x=-13+i*2.6;
     for(let n=0;n<count;n++){
       let j=i*count+n,edge=Math.min(count-1-n,n);
       matrix.makeTranslation(x,.038,-1.69-.355*n);
       ropes.setMatrixAt(j,matrix);
       ropes.setColorAt(j,new T.Color(edge<14?0xeb2a20:(n>>1)%2?0xf4f6ed:i===0||i===10?0xffb52d:0x1458bc))
     }
     if(i===10)continue;
     for(let z of [-d+1.0,-1]){
       b.block(x+1.3,.46,z,.55,.86,.57,0xe6eeef);
       b.block(x+1.3,.86,z,.89,.12,1,0x344e68);
       b.block(x+1.3,.938,z,.84,.066,.96,0x2c99d5);
       b.block(x+1.3,1.02,z+(z<-10?-.34:.34),.71,.162,.094,0xaad4e2)
     }
   }
   group.add(ropes);
   for(let z of [-8,-d+8])for(let n=0;n<32;n++){
     const x=n-16,y=6.78+x*x*.004;
     b.tri([x,y,z],[x+.987,y+.008*x,z],[x+.5,y-.76,z],[0x036998,0xf1f4ee,0xce4943,0xf1f4ee][n%4])
   }
 }
 function hoop(c,b){
   const z=-c.depth+1.18;
   b.block(0,1.83,z,.59,3.64,.86,0x183355);
   b.block(0,3.22,z+1.02,.36,.37,1.73,0x37495c);
   const g=painted(448,300,(g,w,h)=>{
     g.fillStyle='#c2e2e433';g.fillRect(0,0,w,h);
     g.lineWidth=15;g.strokeStyle='#f6f5ee';g.strokeRect(7,7,w-14,h-14);
     g.lineWidth=11;g.strokeRect(149,154,150,106)
   });
   face(group,2.04,1.37,mat(white,{map:g,transparent:true,depthWrite:false}),0,3.62,z+1.84);
   b.block(0,2.91,z+1.85,2.16,.08,.14,0x0a4484);
   basketRim(group,.293,.024,0xd1411b,0,3.15,z+2.21).rotation.x=PI/2;
   mesh(group,new T.CylinderGeometry(.286,.183,.48,16,5,true),new T.MeshBasicMaterial({color:0xecebdc,wireframe:true}),0,2.91,z+2.21)
 }
 function hall(c){
   const pool=c.i===5,r=c.roof,d=c.depth,w=c.width+3,z0=-d/2+2,b=new Shapes(),span=d+4;
   const wood=tile('wood');
   Scenery.windows(b,pool,w,d,r);
   if(pool){
      lake(c);poolGear(c,b);
      const deck=painted(384,384,(g,w,h)=>{
         g.fillStyle='#9caaa9';g.fillRect(0,0,w,h);
         for(let x=0;x<8;x++)for(let y=0;y<8;y++){g.fillStyle=(x+y)%2?'#e4edef':'#e4e9ea';g.fillRect(x*48,y*48,47,47)}
      });
      deck.wrapS=deck.wrapT=T.RepeatWrapping;deck.repeat.set(2,28);
      // Only the deck surrounds the water; leave the reflection camera unobstructed.
      for(let k of [-1,1]){
        b.block(k*(13+(w-13)/2),.063,z0,w-13,.125,span,0xbbcece);
        b.block(k*13,.17,z0,.16,.125,span,0xe3eded);
        for(let t=-d+1.7;t<=3;t+=.36)b.block(k*13.4,.14,t,.36,.025,.032,0x819fa4)
      }
      for(let k of [-1,1])floor(group,w-13,span,mat(white,{map:deck}),k*(w+13)/2,.129,z0);
      b.block(0,.064,-d+.71,26,.13,1.56,0xc8d4d8);
      b.block(0,.065,1.3,26,.13,5.6,0xc8d4d8)
   }else{gymFloor(c,w);hoop(c,b)}
   for(let k of [-1,1]){
     const backZ=k===1?-d-.16:4.32;
     b.block(0,r+1.98,backZ,2*w,4.19,.31,pool?0xc9dada:0x98714a);
     if(!pool){
       const sc=painted(864,264,(g,w,h)=>{
          g.fillStyle='#111923';g.fillRect(0,0,w,h);g.strokeStyle='#354956';g.lineWidth=17;g.strokeRect(0,0,w,h);
          g.textAlign='center';g.fillStyle='#ffe8b6';g.font='bold 66px sans-serif';g.fillText('纸 飞 机 运 动 会',w/2,103);
          g.font='bold 93px monospace';g.fillStyle='#f79c32';g.fillText('00   10:00   00',w/2,218)
       });
       b.block(0,r*.68,backZ+.36*k,w*.494,r*.178,.58,0x1a2b3c);
       face(group,w*.468,r*.15,mat(white,{map:sc}),0,r*.68,backZ+.675*k,k===1?0:PI)
     }
     const steps=pool?4:6,baseHeight=pool?2.2:3.75,seatDepth=pool?.47:.49;
     b.block(k*(w-.26),baseHeight*.48,z0,.52,baseHeight,span,0x7d8b8e);
     for(let j=0;j<steps;j++){
       const hh=(steps-j)*.43,xx=(w-.76-j*seatDepth)*k;
       b.block(xx,(hh-.1)/2,z0,.51,hh-.1,d-4,pool?0xbed2cf:0x56606b);
       b.block(xx,hh-.042,z0,.55,.135,d-4,0x16374e);
       for(let bank=0;bank<5;bank++){
         const z=z0+(2-bank)*((d-4)/5);
         b.block(xx,hh+.022,z,.44,.092,(d-4)/5-1,j%2?0x174b7b:0x265a81);
         b.block(xx+k*.195,hh+.147,z,.069,.27,(d-4)/5-1,j%2?0x214974:0x275782);
       }
     }
     b.block(k*(w-.58),baseHeight+.14,z0,.048,.092,span,0x5c6668);
     for(let n=0;n<=span;n+=1.4)b.block(k*(w-.58),baseHeight-.4,3.8-n,.061,1.13,.053,0x5a6566);
   }
   const roofAt=x=>pool?r+3.87-4.37*(x/w)**2:r+3.68-Math.abs(x)*3.63/w;
   const beam=pool?0xa26a38:0x485360;
   // Continuous vaulted timber or steel roof, with actual arched ribs and glazing.
   for(let n=-12;n<12;n++){
     const x1=w*n/12,x2=w*(n+1)/12,xm=(x1+x2)/2;
     const h1=roofAt(x1),h2=roofAt(x2),hm=(h1+h2)*.5;
     const ang=Math.atan2(h2-h1,x2-x1),width=Math.hypot(x2-x1,h2-h1);
     const glass=Math.abs(xm)<w*.165||(!pool&&Math.abs(Math.abs(xm)-w*.5)<w*.075);
     let roof=mesh(group,new T.PlaneGeometry(width+.025,span+.42),
        glass?mat(0xd8f4ff):new T.MeshLambertMaterial({color:pool?0xe6bb80:0xcda676,map:wood,side:T.DoubleSide}),xm,hm+.13,z0);
     roof.geometry.rotateX(-PI*.5);roof.rotation.z=ang;
     const uv=roof.geometry.attributes.uv;
     for(let j=0;j<uv.count;j++)uv.setY(j,uv.getY(j)*span/4);
     b.block(x1,h1+.043,z0,.105,.155,span,glass?0x8fa3aa:pool?0x6e4529:0x353f49);
     for(let k=0;k<=10;k++){
       const zz=3.9-k*span/10;
       b.block(xm,hm-.175,zz,width+.02,pool?.64:.28,pool?.46:.22,beam,ang);
       if(!pool){
          b.block(xm,hm-1.16,zz,width+.03,.133,.142,0x24313c,ang);
          b.block(xm,hm-.65,zz,Math.hypot(width,.96),.083,.126,0x273542,ang+(n%2===0?1:-1)*.558)
       }
     }
   }
   for(let k=0;k<=10;k++){
     const z=3.9-k*span/10;
     for(let side of [-1,1]){
        b.block(side*(w-.36),r*.5,z,.64,r+.17,.6,pool?0xa8987e:0x677076);
        b.block(side*(w-.78),r-.07,z,.36,1.1,.51,beam,-.52*side);
        b.block(side*7,r+.42,z,.035,2.65,.035,0x253640);
        b.block(side*7,r-.83,z,1.96,.16,.57,0x4c5661);
        b.block(side*7,r-.94,z,1.8,.085,.49,0xfffce3)
     }
   }
   b.build()
 }
 function course(c){
   scenery?.dispose?.();scenery=null;wipe(group);group=new T.Group();stage.add(group);rand=rng(424+c.i);
   water=wake=ground=null;dots=[];
   if(mirror){mirror.dispose();mirror=null}
   // Keep GPU textures bounded even when playing the four-season tour.
   const needed=new Set([...tallAtlas[c.i],c.inside?'sky0':'sky'+c.i]);
   for(const key of Object.keys(textureCache))if(!needed.has(key)){textureCache[key].dispose();delete textureCache[key]}
   atmosphere(c);
   if(c.inside)hall(c);else if(c.i===1)seascape(c);else wildField(c);
   if(!c.inside&&c.i!==1){
     const a=new Shapes();
     const top=c.h-1.65;
     for(let j=0;j<18;j++){
       a.block(0,top,j*.252+.1,3.5,.081,.246,0xab7954);
       for(let k of [-1,1])a.block(1.49*k,top+.043,j*.252+.098,.043,.018,.043,0x575c5d)
     }
     for(let side of [-1,1])for(let j=0;j<3;j++){
       a.block(side*1.49,top/2,j*2.05+.14,.19,top,.2,0x744833);
       a.block(side*1.49,top-.14,2.27,.176,.24,4.5,0x805538)
     }
     a.build()
   }
   if(!c.inside&&c.i!==1){
    const n=c.i===3?530:c.i===0?245:138;
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));
    const fleck=painted(64,64,g=>{
      g.fillStyle='#fff';g.beginPath();
      if(c.i===3)g.arc(32,32,18,0,PI*2);
      else {g.moveTo(6,49);g.bezierCurveTo(5,15,30,6,59,13);g.bezierCurveTo(51,37,32,54,6,49)}
      g.fill()
    });
    const particles=new T.Points(g,new T.PointsMaterial({color:[0xffdbe2,0xedffff,0xffbb58,0xffffff][c.i],map:fleck,size:c.i===3?.074:.12,transparent:true,opacity:.79,depthWrite:false}));
    place(group,particles);dots=Array.from({length:n},()=>[rand()*56-28,rand()*22,rand()*46,rand()*4]);dots.mesh=particles
   }
   shadow=floor(group,1,1.28,mat(white,{transparent:true,opacity:.42,depthWrite:false,map:painted(128,128,g=>{let grad=g.createRadialGradient(64,64,0,64,64,62);grad.addColorStop(0,'#122739');grad.addColorStop(1,'#152a4800');g.fillStyle=grad;g.fillRect(0,0,128,128)})}),0,.042,0);
   lastCourse=c.i
 }

 function airframe(item,ace){
   const plane=place(rig,new T.Group());
   const scarlet=ace||!!(item.teamWing&&item.k===0&&!item.print);
   const m=Origami.measure(item),clr=colors[item.k],scale=1.56/Math.max(m.w,m.h,m.maxHeight);
   const printed=!!item.print,basePaper=printed?Origami.box(Origami.blankFor(item)):m;
   // Apply the original texture to each folded triangle, including its underside.
   function paintPhoto(g,w,h,pic){
     g.save();g.fillStyle='#fffdf3';g.fillRect(0,0,w,h);
     g.scale(w/basePaper.w,h/basePaper.h);g.translate(-basePaper.left,-basePaper.top);
     g.transform(...PhotoPaper.matrix(item.print,basePaper));
     g.drawImage(pic,0,0,item.print.w,item.print.h);g.restore();
     const random=rng(85);
     for(let i=0;i<29000;i++){g.fillStyle=i%2?'#214e750f':'#fffdf617';g.fillRect(w*random(),h*random(),random()*3+.6,1.5)}
   }
   const surface=painted(1536,1536,(g,w,h)=>{
     if(printed){
       g.fillStyle='#fffcf5';g.fillRect(0,0,w,h);
       const pic=PhotoPaper.get(item.print,()=>{
         const loaded=PhotoPaper.get(item.print);
         if(loaded&&aircraftMat?.map===surface){paintPhoto(g,w,h,loaded);surface.needsUpdate=true}
       });
       if(pic)paintPhoto(g,w,h,pic);
       return
     }
     const point=([x,y])=>[(x-m.left)/m.w*w,(y-m.top)/m.h*h];
     g.fillStyle=scarlet?'#ed3e21':'#fffdf4';g.fillRect(0,0,w,h);
     g.strokeStyle='#637d99b8';g.lineJoin='round';g.lineWidth=2.25;
     m.polys.forEach((poly,i)=>{
       g.beginPath();poly.forEach((v,j)=>j?g.lineTo(...point(v)):g.moveTo(...point(v)));g.closePath();
       g.fillStyle=scarlet?['#df3821','#fb6133','#ed4921'][i%3]:['#fffcf0','#ecf2f6','#fffdf8'][i%3];g.fill();g.stroke()
     });
     if(item.k===5&&!scarlet){
       const sky=g.createLinearGradient(0,0,w*.25,h);
       sky.addColorStop(0,'#182966');sky.addColorStop(.56,'#098ba4');sky.addColorStop(1,'#8f6aca');
       g.fillStyle=sky;g.fillRect(0,0,w,h);
       const stars=rng(682);
       for(let n=0;n<450;n++){
         const x=stars()*w,y=stars()*h,r=n%13?stars()*3+1:stars()*6+5;
         g.fillStyle=n%4?'#fff7d4':'#91eeff';g.beginPath();g.arc(x,y,r,0,PI*2);g.fill();
         if(n%13===0){g.fillRect(x-1.2,y-r*2.5,2.4,5*r);g.fillRect(x-2*r,y-1.2,4*r,2.4)}
       }
       g.strokeStyle='#fff5c99e';g.lineWidth=5;
       for(let i=0;i<3;i++){g.beginPath();g.moveTo(-50,h*(.58+.031*i));g.quadraticCurveTo(w*.65,h*.85,w+60,h*(.23+.03*i));g.stroke()}
     }
     let rnd=rng(12);
     for(let i=0;i<63000;i++){g.fillStyle=i%2?'#5886a420':'#fff8ed9c';g.fillRect(w*rnd(),h*rnd(),rnd()*4+.6,rnd()*1.9+.3)}
     g.strokeStyle=scarlet?'#fff7d9':clr;g.lineWidth=scarlet?87:42;g.beginPath();
     for(let u of [.84,.77]){g.moveTo(.68*w,u*h);g.lineTo(1.08*w,(u-.12)*h)}g.stroke();
     g.fillStyle=scarlet?'#ffe8a8':clr;g.save();g.translate(.28*w,.71*h);g.scale(1.5*Math.min(1,m.h/m.w),1.5*Math.min(1,m.w/m.h));
     g.beginPath();
     if(item.p===1){
       g.moveTo(-98,-88);g.lineTo(-39,-57);g.lineTo(37,-57);g.lineTo(102,-88);g.lineTo(90,22);g.quadraticCurveTo(0,133,-90,22);g.closePath();g.fill();
       g.lineWidth=10;g.strokeStyle='white';g.lineCap='round';
       for(let q of [-41,41]){g.beginPath();g.arc(q,3,17,PI,2*PI);g.stroke()}
       g.fillStyle='#ffc441';g.beginPath();g.arc(0,87,24,0,7)
     }else for(let j=0;j<10;j++){const theta=j*PI/5,r=j%2?46:103;g.lineTo(Math.sin(theta)*r,-Math.cos(theta)*r)}
     g.fill();g.restore();
     const mid=(m.cx-m.left)/m.w*w;
     const crease=g.createLinearGradient(mid-.28*w,0,mid+.28*w,0);
     for(let [x,tint] of [[0,'#5a688400'],[.32,'#a68a6313'],[.376,'#fffef4bb'],[.383,'#5862872f'],[.49,'#2734519c'],[.501,'#122744b9'],[.61,'#6a718d42'],[.619,'#fffbf0c7'],[.68,'#65779e2a'],[1,'#6686a400']])crease.addColorStop(x,tint);
     g.fillStyle=crease;g.fillRect(0,0,w,h);
     if(m.clipG){
       let [x,y]=point([m.ax,m.ay]);g.fillStyle='#fbc142';g.beginPath();g.arc(x,y,49,0,7);g.fill();
       g.lineWidth=7;g.strokeStyle='#815834';g.stroke();g.fillStyle='#fffff0';g.beginPath();g.arc(x-8,y-10,9,0,7);g.fill()
     }
   });
   // Piecewise-linear dihedral and a narrow folded keel. Clip every layer against the exact same ridges.
   const v=[],uv=[],col=[],edges=[-.501,-.37,-.067,0,.067,.37,.501];
   const pos=([x,y,h=0],j)=>{
     const u=(x-m.cx)/m.w,a=Math.abs(u),z=(y-m.top)/m.h;
     const lift=(a*.166+Math.max(0,a-.37)*(item.tips||0)*.86-Math.max(0,.067-a)*1.53*(.78+.22*z))*m.w;
     return [(x-m.X)*scale,(lift+h-m.Z+(item.trim||0)*(z-.55)*m.h*.011)*scale+j*.009/Math.max(3,m.polys.length),(y-m.Y)*scale]
   };
   for(let i=0;i<edges.length-1;i++){
     const L=m.cx+edges[i]*m.w,R=m.cx+edges[i+1]*m.w,light=[.93,1,.48,.63,.91,.79][i];
     m.polys.forEach((poly,j)=>{
       const left=Origami.clip(poly,[1,0,L]);if(left.length<3)return;
       const strip=Origami.clip(left,[1,0,R],-1);
       for(let q=2;q<strip.length;q++)for(const point of [strip[0],strip[q-1],strip[q]]){
         const shade=light*(poly.face ? .66+.24*Math.abs(poly.face.c) : 1);
         const [tx,ty]=printed?Origami.unmap(poly,point):point;
         v.push(...pos(point,j));uv.push((tx-basePaper.left)/basePaper.w,1-(ty-basePaper.top)/basePaper.h);col.push(shade,shade,Math.min(1,shade+.07))
       }
     })
   }
   const geo=new T.BufferGeometry();
   for(const [key,data,len] of [['position',v,3],['uv',uv,2],['color',col,3]])geo.setAttribute(key,new T.Float32BufferAttribute(data,len));
   geo.computeVertexNormals();
   const paperMat=new T.MeshStandardMaterial({map:surface,vertexColors:true,side:T.DoubleSide,roughness:.83,metalness:0,emissive:0x1d2634});
   if(!ace)aircraftMat=paperMat;
   if(env.groveDepth){
     paperMat.onBeforeCompile=shader=>{
       shader.uniforms.groveDepth=env.groveDepth;
       shader.uniforms.lightDir=env.lightDir;
       shader.vertexShader='varying vec3 localPaper;\n'+shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nlocalPaper=(modelMatrix*vec4(transformed,1.)).xyz;');
       shader.fragmentShader='varying vec3 localPaper;uniform vec3 lightDir;\n'+Scenery.shadeCode+shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight*=mix(vec3(1.),vec3(.44,.55,.68),underTrees(localPaper));\n#include <opaque_fragment>');
     }
   }
   plane.userData.surface=mesh(plane,geo,paperMat,0,0,0);
   if(m.clipG){
     const stud=mesh(plane,new T.CylinderGeometry(.036,.036,.008,20),new T.MeshStandardMaterial({color:0xf2af2e,metalness:.35,roughness:.38}),...pos([m.ax,m.ay,m.az],m.polys.length));
     stud.position.y+=.006
   }
   plane.userData.tips=[-1,1].map(side=>{
     const a=Origami.closest(m.polys,m.cx+side*m.w*.48,m.top+m.h*.82);
     return V(...pos([...a,Origami.heightAt(m.polys,...a)],0)).multiplyScalar(.94)
   });
   return plane
 }
 function paper(item,racer){
   wipe(rig);rig=place(stage,new T.Group());
   airframes=[airframe(racer&&item.teamWing&&item.k===0?{...item,k:1}:item,false),racer?airframe(racer,true):null];plane=airframes[0];
   if(airframes[1])airframes[1].visible=false;
   const geo=plane.userData.surface.geometry;
   // Flatten the actual folded mesh along the solar vector for a moving contact shadow.
   castInk=mesh(rig,geo,fxMat(`
     uniform float groundY;
     void main(){
       vec3 p=(modelMatrix*vec4(position,1.)).xyz;
       p.xz-=lightDir.xz*max(p.y-groundY,0.)/max(.32,lightDir.y);
       p.y=groundY+.044; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
     }`,`uniform float density;void main(){gl_FragColor=vec4(.006,.022,.048,density);`,
     {density:0,groundY:0},{transparent:true,depthWrite:false,forceSinglePass:true}),0,0,0);
   castInk.frustumCulled=false;
   const airflow=new T.BufferGeometry();
   airflow.setAttribute('position',new T.BufferAttribute(new Float32Array(56*6),3));
   windLines=new T.LineSegments(airflow,new T.LineBasicMaterial({color:0xfff9d9,transparent:true,opacity:.4,depthWrite:false}));
   windLines.frustumCulled=false;rig.add(windLines);
   tails=[-1,1].map(k=>{
     let g=new T.BufferGeometry(),v=new Float32Array(49*6);g.setAttribute('position',new T.BufferAttribute(v,3));let ind=[];
     for(let i=0;i<48;i++){let n=2*i;ind.push(n,n+1,n+2,n+1,n+2,n+3)}g.setIndex(ind);
     let tail=mesh(rig,g,mat(0xfffffc,{transparent:true,opacity:.57,depthWrite:false}),0,0,0);tail.frustumCulled=false;return tail
   })
 }
 let fallbackItem=null;
 function setup(c,item,racer=null){
   fallbackItem=item;
   init();clock=0;fluffX=fluffZ=fluffY=0;trail=[];readyCam=false;
   if(!gpu)return;
   if(c.i!==lastCourse)course(c);
   paper(item,racer);resize();camMode=-1;follow=look=null;
 }
 // Orbit the aircraft, interpolating the short arc instead of cutting through the fuselage.
 let shot=null,windLines;
 function framing(f,mode,d,pitch){
   const t=f.t,sign=f.seed%2?1:-1;
   const chase=[0,.35-.40*Math.sin(pitch),3.15*d,1.08,.28+.65*Math.sin(pitch),-.11];
   if(mode===4){
     const cycle=t%7.9;
     if(t>1.26&&f.y<1.21&&f.vy<0)return [sign*1.22,.086,2.86*d,.29,.08,-.055];
     if(cycle<.66)return [sign*(.04+.32*cycle),.23+.28*cycle,2.34*d+1.28*cycle,.65,.21,-.13];
     if(cycle<1.87)return [sign*(1.04+.32*cycle),.12+.13*Math.sin(cycle*2),2.76*d,.25,.05,-.055];
     if(cycle<3.15)return [sign*(1.69+.36*(cycle-1.87)),1.08,4.05*d,.26,.02,0];
     if(cycle<4.52)return [sign*(2.73+.46*(cycle-3.15)),.28,3.22*d,-.16,.14,-.06];
     if(cycle<6.45)return [sign*(3.65+.72*(cycle-4.52)),.08+.21*Math.sin(cycle*1.5),2.71*d,.18,0,-.04];
     return chase
   }
   if(mode===2)return [-1.39+.14*Math.cos(t*1.18),.23,3.12*d,.3,.06,-.075];
   if(mode===3)return [0,1.37,5.4*d,.62,0,0];
   if(mode===5)return [PI+.26*Math.sin(.87*t),.18,2.94*d,-.32,.06,-.045];
   if(mode===6)return [t*1.17,.31+.24*Math.cos(t*1.44),3.11*d,.12,.06,-.05];
   if(mode===7)return [.78,-.23,2.65*d,.26,.06,-.055];
   if(mode===8)return [orbitYaw,orbitPitch,2.86*d,0,0,0];
   if(mode===1)return [0,.45,.25,6.4,Math.sin(pitch)*3.8-.12,-.32];
   return chase
 }
 function draw(f,mode,dt,hold,aimEl,aimYaw,progress,rest,other=null,watchAce=false){
   if(!gpu){fallback(f,mode,hold);return}
   if(save.quality===0){
   if(dt>.052){slowFrames++;fastFrames=0}else{slowFrames=Math.max(slowFrames-1,0);fastFrames=dt<.024?fastFrames+1:0}
   if(slowFrames>=4&&quality>.625){quality=Math.max(.62,quality*.8);resize();slowFrames=0}
   else if(fastFrames>155&&quality<1){quality=Math.min(quality*1.11,1);resize();fastFrames=0}
   }
   const asp=innerWidth/innerHeight,hand=hold===1||hold===2;
   plane=airframes[watchAce?1:0]||airframes[0];
   const peer=airframes[watchAce?0:1];
   castInk.geometry=plane.userData.surface.geometry;
   if(peer)peer.visible=false;
   clock+=dt;
   const at=V(f.x,f.y,-f.z),angle=hand?aimYaw*RAD:f.yaw,forward=V(Math.sin(angle),0,-Math.cos(angle)),right=V(-forward.z,0,forward.x);
   let desired=V(),target=V(),d=asp<1?clamp(.68/asp,1.15,1.68):1;
   const pitch=hand?(hold===1?.043:(aimEl-6)*RAD):clamp(f.pitch,-.52,.52);
   let fov=asp<1?68:53,camRoll=0;
   if(hand){
     desired.copy(at);target.copy(at).add(forward);target.y+=Math.tan(pitch);
     if(hold===1)target.y-=.09;
   }else{
     fov+=clamp((f.speed-9)*1.1,0,12);
     const goal=framing(f,mode,d,pitch);
     if(!follow||!shot||!readyCam)shot=goal.slice();
     const rate=mode===8?10:mode===4?4.1:5.6;
     shot[0]+=wrap(goal[0]-shot[0])*(1-Math.exp(-rate*dt));
     for(let i=1;i<goal.length;i++)shot[i]=damp(shot[i],goal[i],rate,dt);
     const [bearing,slope,radius,lead,lift,bank]=shot,flat=radius*Math.cos(slope);
     desired.copy(at).addScaledVector(forward,-flat*Math.cos(bearing)).addScaledVector(right,flat*Math.sin(bearing));
     desired.y+=radius*Math.sin(slope);
     target.copy(at).addScaledVector(forward,mode===1?lead:lead*Math.min(1,asp*1.58));target.y+=lift;
     camRoll=clamp(Math.sin(f.bank)*bank,-.28,.28);
     if(mode!==8){orbitYaw=bearing;orbitPitch=slope}
     if(f.c.inside){desired.x=clamp(desired.x,-f.c.width+.7,f.c.width-.7);desired.y=Math.min(desired.y,f.c.roof-.62);desired.z=clamp(desired.z,-f.c.depth+1,4)}
     desired.y=Math.max(.28+terrainHeight(f.c.i,desired.x,desired.z),desired.y)
   }
   fov=2*Math.atan(Math.tan(fov*RAD/2)*crop)/RAD;
   if(!follow||!look||!readyCam){follow=desired.clone();look=target.clone();cam.fov=fov;readyCam=true;camMode=mode}
   if(mode!==camMode){camMode=mode;across=.56}
   const blend=hand?1-Math.exp(-dt*13):1;
   follow.lerp(desired,blend);look.lerp(target,blend);
   cam.position.copy(follow);cam.up.copy(up);cam.lookAt(look);cam.rotateZ(camRoll);cam.fov=damp(cam.fov,fov,8,dt);cam.updateProjectionMatrix();
   if(hand){
     const scale=(asp<1?Math.max(.42,asp*1.23):.87)*(hold===1?.89:.84)*Math.min(1,.66/f.p.span);
     let off=V((hold===1?0:asp<1?.14:.49)*scale,-(hold===1?.115:asp<1?.405:.39)+.019*Math.sin(clock*2.4),-1.63+progress*.14);
     plane.position.copy(off.applyQuaternion(cam.quaternion)).add(cam.position);
     plane.quaternion.copy(cam.quaternion);
     plane.rotateY(hold===1?-.59:.24);plane.rotateX(hold===1?.48:.17);plane.rotateZ(hold===1?.18:-.135);
     plane.scale.setScalar(scale);
   }else{
     plane.position.copy(at);plane.scale.setScalar(.94);
     plane.rotation.set(f.pitch*(1-rest),-angle,-f.bank*(1-rest),'YXZ')
   }
   plane.visible=hand||shot[2]>.88;
   if(peer&&other&&!hand&&Math.hypot(other.x-f.x,other.y-f.y,other.z-f.z)>.76){
      peer.position.set(other.x,other.y,-other.z);
      peer.rotation.set(other.pitch,-other.yaw,-other.bank,'YXZ');
      peer.visible=peer.position.distanceTo(cam.position)>1.2;peer.scale.setScalar(.94)
   }
   env.seconds.value=hand?clock:f.t+rest*.67;
   env.breeze.value.set(f.wx,-f.wz);
   env.focusPos.value.copy(at);
   sky.position.copy(cam.position);
   const groundY=floorLevel(f);
   const sun=env.lightDir.value,distance=Math.max(0,at.y-groundY),fall=distance/Math.max(.32,sun.y);
   castInk.material.uniforms.groundY.value=groundY;
   castInk.visible=!hand&&plane.visible&&distance<4.6;
   castInk.position.copy(at);castInk.quaternion.copy(plane.quaternion);castInk.scale.copy(plane.scale);
   castInk.material.uniforms.density.value=.17*Math.exp(-distance*.86);
   shadow.visible=!hand;shadow.position.set(at.x-fall*sun.x,groundY+.038,at.z-fall*sun.z);
   shadow.material.opacity=.43/(1+distance*.39);shadow.scale.setScalar(1.21+distance*.12);
   if(wake){wake.visible=rest>0&&f.reason==='落水';wake.position.set(f.x,.06,-f.z);wake.scale.setScalar(.22+rest*1.72);wake.material.opacity=.6*(1-rest)}
   const windDt=hand?dt:Math.max(0,f.t-(windLines.userData.time||0));
   windLines.userData.time=hand?0:f.t;
   fluffX+=windDt*f.wx;fluffZ-=windDt*f.wz;fluffY+=windDt*f.wy;
   if(dots.mesh){
     const ar=dots.mesh.geometry.attributes.position;
     dots.forEach(([x,y,z,q],i)=>ar.setXYZ(i,at.x+((x-at.x+fluffX+84+.27*Math.sin(clock*1.3+q*8))%56+56)%56-28,((y+55+fluffY-clock*(.42+q*.19))%22+22)%22,at.z+((z-at.z+fluffZ)%56+56)%56-28));
     ar.needsUpdate=true;dots.mesh.frustumCulled=false
   }
   const strength=clamp(Math.max(f.gust-.49,f.wy-.74)*.29,0,.50);
   windLines.visible=!hand&&strength>.018&&!rest;
   if(windLines.visible){
     const a=windLines.geometry.attributes.position;
     windLines.material.opacity=strength*.69;
     const bound=(v,span)=>((v%span+span)%span)-span*.5;
     for(let i=0;i<56;i++){
       let x=at.x+bound(i*7.321-at.x+fluffX,11),y=at.y+bound(i*11.677-at.y+fluffY,5.6),z=at.z+bound(i*4.77-at.z+fluffZ,11);
       const k=.086+.035*(i%4);a.setXYZ(2*i,x,y,z);a.setXYZ(2*i+1,x+f.wx*k,y+f.wy*k,z-f.wz*k)
     }
     a.needsUpdate=true
   }
   if(!hand){
     const pair=plane.userData.tips.map(p=>p.clone().applyQuaternion(plane.quaternion).add(at));
     if(!trail.length||trail[0][0].distanceTo(pair[0])>.095)trail.unshift(pair);
     if(trail.length>49)trail.pop();
     tails.forEach((m,j)=>{
       m.visible=mode!==1&&trail.length>2;
       m.material.opacity=clamp((f.speed-4)*.029,.04,.42)*(1-rest);
       const arr=m.geometry.attributes.position;
       for(let i=0;i<49;i++){let v=(trail[i]||trail[trail.length-1])[j],width=(1-i/49)*(.006+f.speed*.00094);
         arr.setXYZ(i*2,v.x-right.x*width,v.y-width*.34,v.z-right.z*width);arr.setXYZ(i*2+1,v.x+right.x*width,v.y+width*.34,v.z+right.z*width)}
       arr.needsUpdate=true
     })
   }else tails.forEach(m=>m.visible=false);
   scenery?.update(cam);mirrorPass(hand);renderer.render(stage,cam)
 }
 const cards={};
 function fallback(f,mode,hand){
   const cvs=$('world');let g=cvs.getContext('2d');if(!g)return;
   const w=cvs.width=innerWidth,h=cvs.height=innerHeight;
   if(!cards[f.c.i]){let img=new Image();img.src='art/s'+f.c.i+'.webp';cards[f.c.i]=img}
   let pic=cards[f.c.i];if(pic.naturalWidth){let m=Math.max(w/pic.width,h/pic.height);g.drawImage(pic,(w-pic.width*m)*.5,(h-pic.height*m)*.5,pic.width*m,pic.height*m)}
   const focus=Math.min(h,w)*.85;
   if(mode===1&&!hand)return;
   g.translate(w*.5,h*.58);g.rotate(-f.angle);let s=focus*(hand?.44:mode===3?.11:.21);g.scale(s,s);
   if(mode===2)g.rotate(PI*.41);
   const m=f.p.m,sc=1.6/Math.max(m.w,m.h);
   g.scale(sc,sc*(mode===3?1:.66));g.translate(-m.cx,-m.cy);
   const printed=fallbackItem?.print&&PhotoPaper.ink(fallbackItem,PhotoPaper.get(fallbackItem.print));
   m.polys.forEach((poly,j)=>{g.beginPath();for(const q of poly)g.lineTo(...q);g.closePath();g.fillStyle=fallbackItem?.k===5&&!printed?(j%2?'#233c94':'#198dac'):j%2?'#fffefa':'#e4edf5';g.fill();if(printed)printed(g,poly);g.strokeStyle='#496384';g.lineWidth=.008/sc;g.stroke()});
 }
 // Orbit fixed world-space landmarks, independent of the throwing camera.
 function explore(c,angle,elevation,seconds,zoom){
   if(!gpu)return;
   const i=c.i,portrait=innerWidth<innerHeight;
   const [x,y,z,r,base]=[[-7.1,4.72,-13,18,.36],[20,7.2,-42,34,-.51],[-8.3,4.87,-13,18,.43],[-7.5,5.52,-13,19,.55],[0,4.7,-37,23,.52],[0,3.7,-39,24,.49]][i];
   const a=base+angle,b=elevation,range=r*zoom*(portrait&&!c.inside?1.31:1),flat=range*Math.cos(b);
   const origin=V(x,y,z),d=V(Math.sin(a)*flat,range*Math.sin(b),Math.cos(a)*flat);
   let proportion=1;
   if(c.inside){
     proportion=Math.min(1,(c.width-.55)/Math.max(.01,Math.abs(d.x)),(c.roof-y-.4)/Math.max(.01,d.y))
   }
   cam.position.copy(origin).addScaledVector(d,proportion);
   cam.position.y=Math.max(terrainHeight(c.i,cam.position.x,cam.position.z)+.64,cam.position.y);
   cam.up.copy(up);cam.lookAt(origin);
   cam.fov=2*Math.atan(Math.tan((portrait?63:49)*RAD*.5)*crop)/RAD;
   cam.updateProjectionMatrix();sky.position.copy(cam.position);
   env.seconds.value=seconds;
   env.breeze.value.set(c.wx,-c.wz);env.focusPos.value.set(0,c.h,0);
   if(dots.mesh){
     const ar=dots.mesh.geometry.attributes.position;
     dots.forEach(([x,y,z,q],k)=>ar.setXYZ(k,x+((q*11+seconds*.53)%16)-8,(y+22-(seconds*(.4+q*.13))%22)%22,5-z));
     ar.needsUpdate=true;dots.mesh.frustumCulled=false
   }
   rig.visible=false;scenery?.update(cam);mirrorPass(false);
   renderer.render(stage,cam);rig.visible=true
 }
 return {setup,explore,preload,draw,resize,reset(){follow=null;trail=[];fluffX=fluffY=fluffZ=0;if(windLines)windLines.userData.time=0},supported:()=>gpu}
})();
