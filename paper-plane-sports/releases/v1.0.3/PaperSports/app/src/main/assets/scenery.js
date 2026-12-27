'use strict';
// Parametric scenery. All geometry is in world coordinates or fixed, rotated tree-local axes.
// Each tree species uses one deterministic branching skeleton at three levels of detail.
const Scenery=(()=>{
 const T=THREE, tau=Math.PI*2, sin=Math.sin,cos=Math.cos,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const color=(hex,q=1)=>new T.Color(hex).multiplyScalar(q);
 const bark=0x694034;
 class Surface{
  constructor(){this.p=[];this.c=[];this.indices=[];this.types=[];this.part=0}
  v(p,c,q=1){
    this.types.push(this.part);this.p.push(p.x,p.y,p.z);this.c.push(c.r*q,c.g*q,c.b*q);
    return this.p.length/3-1
  }
  tri(i,j,k){this.indices.push(i,j,k)}
  quad(i,j,k,l){this.indices.push(i,j,k,i,k,l)}
  tube(a,b,r,s,col,n=6){
    this.part=0;const d=b.clone().sub(a).normalize(),u=V().crossVectors(d,Math.abs(d.y)>.93?V(1,0,0):V(0,1,0)).normalize(),v=V().crossVectors(d,u);
    const start=this.p.length/3;
    for(let k=0;k<n;k++){
      const t=tau*k/n,off=u.clone().multiplyScalar(cos(t)).addScaledVector(v,sin(t));
      this.v(a.clone().addScaledVector(off,r),col,.78+.17*sin(37*k));
      this.v(b.clone().addScaledVector(off,s),col,.95+.09*sin(37*k));
      const j=start+2*k,h=start+2*((k+1)%n);this.quad(j,h,h+1,j+1)
    }
  }
  geo(){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
   g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('part',new T.Float32BufferAttribute(this.types,1));g.setIndex(this.indices);
   g.computeVertexNormals();g.computeBoundingSphere();return g
  }
 }
 // Rough, closed clumps with a diffuse dark interior. Independent radial lobes
 // and individual folded leaves break up the silhouette even at grazing angles.
 function clump(g,o,w,h,d,shade,n,r,crag=.24,bearing=0,slope=0){
   g.part=1;const top=g.v(o.clone().add(V(0,h,0)),shade,1.13),foot=g.v(o.clone().sub(V(0,h,0)),shade,.46);
   const layers=n>=8?5:n>=6?3:2,first=top+2;
   for(let j=0;j<layers;j++){
    let a=PI*(j+1)/(layers+1),b=cos(a);
    for(let k=0;k<n;k++){
     const t=tau*(k+.38*(j%2)+.17*r())/n;
     const l=sin(a)*(1+crag*(2*r()-1)),x=w*cos(t)*l,z=d*sin(t)*l;
     const y=h*(b+.77*crag*(r()-.5))+slope*x;
     const p=g.v(V(o.x+x*cos(bearing)-z*sin(bearing),o.y+y,o.z+x*sin(bearing)+z*cos(bearing)),shade,(.82+.28*b)*(.68+r()*.6));
     const next=first+j*n+(k+1)%n;
     if(j===0)g.tri(top,next,p);
     if(j>0)g.quad(p,p-n,next-n,next);
     if(j===layers-1)g.tri(foot,p,next)
    }
   }
 }
 function broadleaf(g,variant,lod,fall){
   const r=rng(2335+281*variant),a=rng(471+variant);
   const green=variant===2,twig=color(fall?0x56382d:bark),low=lod===2;
   const tint=fall?[0xd74116,0xff9c16,0xeab43a,0xb32f11]:[0xf4a8b5,0xffd3d4,0x789d38,0xed8aab];
   const dark=fall?0x8d300f:green?0x3d6b27:0xbb5b7e, trunk=[V(0,-.37,0),V(.13,.92,-.03),V(-.09,2.03,.12),V(.15,3.23,.07),V(-.2,5.24,-.34),V(.12,6.73,-.42)];
   for(let j=0;j<trunk.length-1;j++)g.tube(trunk[j],trunk[j+1],.38-.071*j,.282-.061*j,twig,low?4:10);
   if(!low)for(let i=0;i<7;i++){
     const t=i*tau/7;g.tube(V(.1,.64,.01),V(cos(t)*.85,-.07,sin(t)*.83),.17,.065,twig)
   }
   for(let i=0;i<15;i++){
     let j=i<4?1:i<7?2:i<11?3:4,theta=i*2.397+r()*.68;
     const spread=(i<7?3.35:i<12?2.68:1.27)*(.7+r()*.43),anchor=trunk[j].clone();
     anchor.lerp(trunk[j+1],r()*.72);
     let mid=anchor.clone().add(V(spread*.54*cos(theta),.75+r()*.66,spread*.52*sin(theta)));
     let tip=V(spread*cos(theta+.18),Math.max(mid.y+.26,4.7+i*.202+r()*.87),spread*sin(theta+.18));
     if(low){g.tube(anchor,mid,.11,.08,twig,3);g.tube(mid,tip,.084,.035,twig,3)}
     else{
       let a1=anchor.clone().lerp(mid,.48).add(V(.17,.21,-.13));
       let a2=mid.clone().lerp(tip,.37).add(V(.12,-.14,.09));
       g.tube(anchor,a1,.126,.091,twig,7);g.tube(a1,mid,.106,.085,twig,7);
       g.tube(mid,a2,.092,.069,twig,6);g.tube(a2,tip,.072,.033,twig,6)
     }
     const baseTone=color(tint[variant],.8+r()*.25);
     if(low)clump(g,tip,1.72,1.21,1.72,baseTone,5,a,.31);
     for(let k=0;k<5;k++){
       const t=k*2.4+theta,reach=k===0?0:.86+r()*.7;
       const u=tip.clone().add(V(cos(t)*reach,r()*.94-.32+(!k?.6:0),sin(t)*reach));
       const extent=.69+r()*.55;
       if(low)continue;
       const topTint=baseTone.clone().lerp(color(dark),a()*.55).multiplyScalar(.57+.51*(u.y-3)/6);
       g.tube(k%2?tip:mid,u,.043,.012,twig,4);
       clump(g,u,extent*.91,extent*.66,extent*.87,topTint,lod?5:8,a,.46);
       if(!lod)for(let b=0;b<7;b++){
         const l=b*2.40,p=u.clone().add(V(.77*extent*cos(l),.76*(a()-.5),.75*extent*sin(l)));
         clump(g,p,.38+a()*.34,.28+a()*.26,.38+a()*.32,topTint.clone().multiplyScalar(.95+a()*.54),4,a,.41)
       }
       g.part=2;const count=lod?21:91;
       for(let q=0;q<count;q++){
         const phi=a()*tau,ry=a()*2-1,rz=Math.sqrt(1-ry*ry),rad=(.76+a()*.5)*extent;
         const o=u.clone().add(V(cos(phi)*rz*rad,rad*.73*ry,sin(phi)*rz*rad));
         const sz=(.046+a()*.128)*(lod?1.4:1),ang=phi+a()*2-1;
         const x=V(sz*cos(ang),sz*(a()-.24),sz*sin(ang)),z=V(-sz*.58*sin(ang),sz*(a()-.57),sz*.58*cos(ang));
         const hue=baseTone.clone().lerp(color((!fall&&!green)?0xfff8ef:0xffce45),a()*(green?.17:.47)).multiplyScalar((.72+.32*ry)*(.7+.72*a()));
         let l=g.v(o.clone().sub(x),hue,.72),b=g.v(o.clone().sub(z),hue,1.13),e=g.v(o.clone().add(x),hue,1.26),d=g.v(o.clone().add(z),hue,.95);
         const point=g.v(o.clone().addScaledVector(x,.62).addScaledVector(z,.16).add(V(0,.041,0)),hue,1.15);g.tri(l,b,point);g.tri(point,d,l);g.tri(point,b,e)
       }
     }
   }
 }
 function fir(g,v,lod){
   const r=rng(3475+v*217),a=rng(101+v),spruce=color(0x23473e),snow=color(0xe2edff),low=lod===2;
   g.tube(V(0,-.51,0),V(0,9.18,0),.26,.05,color(0x54352c),low?4:8);
   for(let j=0;j<12;j++){
     let h=1.63+j*.642,range=(9.87-h)*.306+.15;
     const angle=r()*tau;
     if(low){clump(g,V(0,h,0),range,.97,range,spruce.clone().lerp(snow,.48),6,a,.26);continue}
     for(let k=0;k<8;k++){
       let t=angle+k*tau/8,w=range*(.8+.34*r()),x=cos(t)*w,z=sin(t)*w,y=h+r()*.23;
       const o=V(x*.53,y-.29,z*.53),l=w*.61,s=.47*w+.07;
       clump(g,o,l,.34,s*.82,spruce,5,a,.24,t,-.19);
       o.y+=.233;
       clump(g,o,l*.95,.31,s*.79,snow,lod?5:7,a,.25,t,-.17);
       if(!lod)for(let m=0;m<4;m++){
         let p=V(x*(.65+.12*m),y-.45,z*(.65+.12*m));
         const ang=t+(m%2?-.7:.7);
         clump(g,p,w*.32,.17,.24,spruce,4,a,.41,ang,-.48);
         p.y+=.103;clump(g,p,w*.27,.16,.21,snow,5,a,.32,ang,-.36)
       }
     }
   }
   clump(g,V(0,9,0),.42,.88,.42,snow,6,a)
 }
 function stone(g,i){
   const r=rng(104+i),slate=color(0x665c60),snow=color(0xe4f2ff);
   for(let j=0;j<5;j++){
     const o=V((r()-.5)*4,.03,(r()-.5)*4),w=.6+r()*1.8,h=.68+r()*1.39;
     clump(g,o,w,h,w*.79,slate,9,r,.32);
     o.y+=h*.54;clump(g,o,w*.96,h*.615,w*.79,snow,9,r,.22)
   }
 }
 const foliageVS=`
    attribute float part;varying float partId;varying vec3 objPos;
    varying vec3 dye;
    varying float mist;
    void main(){
      objPos=position;partId=part;vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
      float top=smoothstep(1.,8.,position.y);
      p.xz+=top*top*breeze*(.034+.033*sin(dot(p.xz,vec2(.35,.25))+position.y*.88-seconds*2.4));
      vec3 n=normalize(mat3(instanceMatrix)*normal);
      vec3 center=instanceMatrix[3].xyz;
      float light=dot(n,lightDir);
      float canopy=mix(.48,1.09,smoothstep(-.85,.77,n.y));
      float sun=max(0.,light);
      vec3 lit=vec3(.48,.56,.69)*canopy+sun*sunTint*.86;
      float scatter=pow(max(dot(normalize(p-cameraPosition),lightDir),0.),5.);
      dye=color*instanceColor*(lit+.26*scatter*top+.11*top);
      mist=1.-exp(-.000038*dot(p-cameraPosition,p-cameraPosition));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `;
 // Surface relief is sampled in object space, with small patches of botanical colour
 // projected over actual geometry. A view change never rotates the trees or their grain.
 const grain=`
   uniform sampler2D grainTex,leafTex;
   varying vec3 objPos;
   varying float partId;
   vec2 mirrorCell(vec2 p){return 1.-abs(2.*fract(p*.5)-1.);}
   vec3 grainAt(vec3 p) {
     vec2 u=vec2(p.x+.48*p.z,p.y+.58*p.z);
     vec2 v=vec2(p.z-.62*p.y,p.x-.57*p.y);
     return texture2D(grainTex,u*.37).rgb*.55+texture2D(grainTex,v*.41).rgb*.45;
   }
   vec3 cluster(vec3 p,vec3 n){
      vec2 uv=mirrorCell((vec2(p.x+.37*p.z,p.y-.37*p.z))*.64+n.gb*.28);
      vec2 uv2=mirrorCell(vec2(p.z-.37*p.x,p.y+.31*p.x)*.83-n.gb*.14);
      return mix(texture2D(leafTex,vec2(.29,.56)+uv*vec2(.33,.24)).rgb,
                 texture2D(leafTex,vec2(.235,.38)+uv2*vec2(.25,.285)).rgb,.34);
   }
 `;
 function relief(){
   const size=256,data=new Uint8Array(size*size*4),r=rng(160487);
   const noise=Float32Array.from({length:size*size},()=>r()),value=(x,y)=>noise[(x&255)+(y&255)*256];
   const add=(x,y,fre)=>{
     const u=x*fre,v=y*fre,i=Math.floor(u),j=Math.floor(v);
     let fx=u-i,fy=v-j;fx*=fx*(3-2*fx);fy*=fy*(3-2*fy);
     return mix(mix(value(i,j),value(i+1,j),fx),mix(value(i,j+1),value(i+1,j+1),fx),fy)
   };
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
     const k=4*(x+y*size);
     data[k]=255*value(x,y);
     data[k+1]=255*(.56*add(x,y,.125)+.23*add(x,y,.25)+.21*add(x,y,.5));
     data[k+2]=255*(.52*add(y,x,.03125)+.31*add(x,y,.0625)+.17*add(y,x,.25));data[k+3]=255;
   }
   const texture=new T.DataTexture(data,size,size);
   texture.wrapS=texture.wrapT=T.RepeatWrapping;
   texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;texture.generateMipmaps=true;
   texture.needsUpdate=true;return texture
 }
 const foliageFS=grain+`
    varying vec3 dye;
    varying float mist;
    uniform float cold;
    void main(){
      vec3 p=objPos;
      vec3 n=grainAt(p);
      vec3 c=dye;
      float luma=dot(n-vec3(.5),vec3(1.25,1.78,1.04));
      if(partId<.5){
         vec3 bark=grainAt(p*vec3(1.74,.28,1.74));
         float furrow=abs(bark.g-.47);
         c*=vec3(.85,.89,.85)*clamp(.66+2.38*furrow+1.43*(bark.b-.44)+.84*(n.r-.5),.21,1.55);
      }else{
         vec3 detail=cluster(p,n);
         float lum=dot(detail,vec3(.49,.33,.18));
         float contrast=.42+1.28*lum+.51*luma;
         float relief=clamp(contrast,.17,1.98);
         if(cold>.5){
           c=mix(c,c*relief,.82);
           c+=detail*(.16+.2*max(luma,0.));
           if(luma<-.57&&partId<1.5)discard;
         }else{
           float scatter=lum+.44*luma;
           if(partId<1.5&&scatter<.19)discard;
           c*=clamp(.33+1.45*scatter,.28,2.21);
           c+=smoothstep(.59,1.17,scatter)*vec3(.22,.13,.056);
         }
      }
      gl_FragColor=vec4(mix(c,haze,mist),1.);
 `;

 // A sun-aligned height buffer is rendered once from the actual branch and rock meshes.
 // The terrain, grass and paper all sample the same projection as they pass in and out of shade.
 const shadeCode=`
   uniform sampler2D groveDepth;
   float underTrees(vec3 p){
     vec2 st=(p.xz-lightDir.xz*p.y/lightDir.y+vec2(110.,411.))/vec2(220.,476.);
     float edge=min(min(st.x,st.y),min(1.-st.x,1.-st.y));
     float caster=texture2D(groveDepth,st).r*35.;
     return smoothstep(.0,.02,edge)*smoothstep(p.y+.05,p.y+.85,caster);
   }
 `;
 function bake(stand,sun,renderer){
    const map=new T.WebGLRenderTarget(save.quality===2&&renderer.capabilities.maxTextureSize>=3072?1536:1024,save.quality===2&&renderer.capabilities.maxTextureSize>=3072?3072:2048,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,stencilBuffer:false});
    const shadowMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{sun:{value:sun}},
      vertexShader:`uniform vec3 sun;varying float h;
        void main(){
          vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
          vec2 st=(p.xz-sun.xz*p.y/sun.y+vec2(110.,411.))/vec2(220.,476.);
          h=clamp(p.y/35.,0.,1.);gl_Position=vec4(2.*st-1.,.999-h*1.995,1.);
        }`,fragmentShader:`varying float h;void main(){gl_FragColor=vec4(h,h,h,1.);}`});
    const prev=renderer.getRenderTarget(),bg=renderer.getClearColor(new T.Color()),cam=new T.OrthographicCamera(-1,1,1,-1,.01,2);
    stand.overrideMaterial=shadowMat;
    renderer.setRenderTarget(map);renderer.setClearColor(0);renderer.render(stand,cam);
    renderer.setRenderTarget(prev);renderer.setClearColor(bg);
    stand.overrideMaterial=null;shadowMat.dispose();
    return map
 }
 function forest({group,env,renderer,fxMat,tex},c){
    const r=rng(4361+c.i),winter=c.i===3;
    const noise=relief(),map=new T.Scene(),slots=[],all=[],frustum=new T.Frustum(),vp=new T.Matrix4(),ball=new T.Sphere();
    // Templates share a mesh within each group. Wind only bends the crowns.
    for(let v=0;v<4;v++){
      const rock=winter&&v===3,meshList=[];
      const m=fxMat(foliageVS,foliageFS,{grainTex:noise,leafTex:tex(winter?'t3':c.i===2?'t2':v===2?'t1':'t0'),cold:winter?1:0}, {vertexColors:true});
      for(let l=0;l<(rock?1:3);l++){
        let b=new Surface();
        if(rock)stone(b,v);else if(winter)fir(b,v,l);else broadleaf(b,v,l,c.i===2);
        const part=new T.InstancedMesh(b.geo(),m,420);part.frustumCulled=false;part.count=0;
        part.setColorAt(0,color(0xffffff));part.instanceMatrix.setUsage(T.DynamicDrawUsage);
        part.instanceColor.setUsage(T.DynamicDrawUsage);
        map.add(part);meshList.push(part);all.push(part);
      }
      slots.push(meshList)
    }
    const layout=[];
    function add(x,z,h,v){
      const rock=winter&&v===3,s=h/(rock?2:9.17),p=V(x,terrainHeight(c.i,x,z)-.04,z);
      const matrix=new T.Matrix4().makeRotationY(tau*r()),scale=s*(.79+.38*r());
      matrix.scale(V(scale,s,scale));matrix.setPosition(p);
      const hue=color(0xffffff,.72+r()*.47);
      if(!winter)hue.g*=.8+.28*r();
      layout.push({p,h,rock,matrix,parts:slots[v],hue})
    }
    for(let side of [-1,1]){
      for(let j=0;j<46;j++){
        const z=j<2?(j===0?(side===-1?-13:-17):(side===-1?-31:-41)):52-j*10.2+4*r();
        const x=side*(j===0?(winter?9.9:11.3):15+4*Math.sin(z*.08)+r()*8);
        if(j>1&&z<-6&&z>-46)continue;
        add(x,z,j===0?side===1?8.3:10.2:(5.4+4.6*r())*(winter?1.28:1),j===0?(side===1?1:0):Math.floor(r()*(winter?3:4)));
        if(winter&&j%2===0)add(x-side*3,z+2.15,.65+1.1*r(),3)
      }
      for(let j=0;j<226;j++){
        const z=r()*490-424,x=side*(26+r()*72+sin(z*.062)*5);
        add(x,z,(4.45+r()*6.85)*(winter?1.4:1),Math.floor(r()*(winter?3:4)));
        if(winter&&j%6===0)add(x+side*3.46,z-4,1+2.11*r(),3)
      }
    }
    function batch(cam){
      if(cam){cam.updateMatrixWorld();frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))}
      for(let mesh of all)mesh.count=0;
      for(let {p,h,rock,matrix,parts,hue} of layout){
        let level=rock?0:Math.abs(p.x)<36?1:2;
        if(cam){
          const dist=cam.position.distanceTo(p);
          if(dist>163)continue;
          ball.center.set(p.x,p.y+h*.5,p.z);ball.radius=h*(rock?2.5:.82);
          if(!frustum.intersectsSphere(ball))continue;
          // Keep the target visible while the orbit camera passes close to a trunk.
          const target=env.focusPos.value;
          if(!rock&&Math.hypot(target.x-p.x,target.z-p.z)<h*(winter?.36:.48)&&target.y<p.y+h+.45)continue;
          level=rock?0:dist<(save.quality?29:20)?0:dist<(save.quality?64:47)?1:2;
        }
        const mesh=parts[level],k=mesh.count++;
        mesh.setMatrixAt(k,matrix);mesh.setColorAt(k,hue)
      }
      for(let mesh of all){
        mesh.visible=mesh.count>0;
        if(mesh.visible){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
      }
    }
    batch(null);
    const depth=bake(map,env.lightDir.value,renderer);
    env.groveDepth={value:depth.texture};
    group.add(...map.children.slice());
    if(!winter)blades(group,fxMat,c.i);
    return {update:batch,dispose:()=>{depth.dispose();noise.dispose()}}
 }
 function blades(group,fxMat,season){
    const r=rng(3171+season),g=new Surface(),wheat=season===2;
    const n=wheat?14:18;
    for(let k=0;k<n;k++){
      const t=tau*r(),l=.12*r(),x=cos(t)*l,z=sin(t)*l,h=(.69+.51*r())*(wheat?.46:.235);
      const bend=.08+.093*r(),w=wheat?.009:.016,phi=t+r()*1.8;
      const u=V(w*cos(phi),0,w*sin(phi));
      const base=V(x,-.04,z),mid=V(x+cos(t)*bend*.27,h*.64,z+sin(t)*bend*.27),tip=V(x+cos(t)*bend,h,z+sin(t)*bend);
      const rgb=color(wheat?0xe1a840:k%3?0x91ac3c:0x598028,.73+r()*.55);
      const a=g.v(base.clone().sub(u),rgb,.25),b=g.v(base.clone().add(u),rgb,.29),d=g.v(mid.clone().addScaledVector(u,.77),rgb,.91),e=g.v(mid.clone().addScaledVector(u,-.77),rgb),f=g.v(tip,rgb,1.24);
      g.quad(a,b,d,e);g.tri(e,d,f);
      if(wheat&&k%3===0){
        const q=color(0xffdb78),p=tip.clone().lerp(mid,.26);
        const v=V(.012,.038,.015);
        for(let j=0;j<3;j++){
          const y=p.clone().addScaledVector(v,j);
          const edge=V(.016*cos(j*2.4),.015,.016*sin(j*2.4));
          g.quad(g.v(y,q,.8),g.v(y.clone().sub(edge),q),g.v(y.clone().addScaledVector(v,1.27),q,1.27),g.v(y.clone().add(edge),q,1.16))
        }
      }
      if(!wheat&&k===0){
         for(let j=0;j<6;j++){
           const t=j*PI/3,white=color(0xfffbd8);
           g.tri(g.v(tip,color(0xffbf27)),g.v(tip.clone().add(V(cos(t)*.04,.018,sin(t)*.04)),white,1.3),g.v(tip.clone().add(V(cos(t+.9)*.04,.022,sin(t+.9)*.04)),white,1.16))
         }
      }
    }
    const geo=g.geo(),data=new Float32Array(3350*4),inst=new T.InstancedBufferGeometry();
    inst.index=geo.index;inst.setAttribute('position',geo.attributes.position);inst.setAttribute('color',geo.attributes.color);
    for(let i=0;i<data.length;i+=4)data.set([r()*28,r()*28,r()*tau,.56+r()*.77],i);
    inst.setAttribute('root',new T.InstancedBufferAttribute(data,4));inst.instanceCount=data.length/4;
    const m=fxMat(shadeCode+`
       attribute vec4 root;
       varying vec3 dye;
       float terrain(vec2 p) {
          float t=clamp((abs(p.x)-9.)/62.,0.,1.);
          float k=sin(p.x*.072-p.y*.038)+.6*cos(p.x*.088+p.y*.087)+.24*sin(p.x*.24+p.y*.092);
          return max(0.,(4.6+k*1.94)*t*t*(3.-2.*t)+t*(.54+.4*cos(p.x*.27+p.y*.13)));
       }
       void main(){
         vec2 pad=cameraPosition.xz+mod(root.xy-cameraPosition.xz+14.,28.)-14.;
         float h=terrain(pad);
         vec2 arm=pad-cameraPosition.xz;
         float size=(1.-smoothstep(10.,13.9,length(arm)))*(1.-smoothstep(8.,15.,cameraPosition.y-h))*root.w;
         float a=sin(root.z),b=cos(root.z);
         vec2 shift=mat2(b,-a,a,b)*position.xz;
         float pulse=sin(dot(pad,vec2(.77,.49))-seconds*2.41);
         shift+=breeze*(.49+pulse*.32)*position.y*position.y*.28;
         vec3 p=vec3(pad.x,h,pad.y)+vec3(shift.x,position.y,shift.y)*size;
         dye=color*(.72+root.w*.29+sin(dot(pad,vec2(.41,.88)))*.17)*(1.-.57*underTrees(p));
         gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
       }`,`varying vec3 dye;void main(){gl_FragColor=vec4(dye,1.);`,{}, {vertexColors:true});
    let field=new T.Mesh(inst,m);field.frustumCulled=false;group.add(field)
 }
 // Revolved masonry, ironwork, granite outcrops, lofted hulls and cambered sails.
 function harbor({group,Shapes,place,mesh,env,tex}){
    const r=rng(481),boats=[],lamps=[],noise=relief();
    const material=(h,props)=>new T.MeshStandardMaterial({color:h,roughness:.68,...props});
    function island(x,z,size,angle,tower){
      let island=place(group,new T.Group(),x,0,z);island.rotation.y=angle;island.scale.setScalar(size);
      const g=new Surface(),b=new Shapes(island);
      const granite=[0x72594e,0x56515b,0x978571,0x544942],herbs=[0x526634,0x769537,0x5c833b,0x7f992e];
      clump(g,V(0,.32,0),10.55,4.48,7.41,color(0x564b40),16,r,.18);
      for(let j=0;j<115;j++){
        let t=tau*r(),v=Math.sqrt(r()),h=4.7*(1-v*v*.9);
        let o=V(cos(t)*v*10.9,h*.36-.45,sin(t)*v*8.21);
        let w=.67+1.83*r(),top=h*.58+.4+1.26*r();
        clump(g,o,w,top,w*.81,color(granite[j%4]),8,r,.37,t,r()-.5);
        if(v<.86){
           o.y+=top*.9;clump(g,o,w*.92,.51+r()*.33,w*.95,color(herbs[j%4]),7,r,.36);
           if(r()<.58)clump(g,o.clone().add(V(.31,.45,.21)),w*.75,1.1,w*.71,color(herbs[j%3]),7,r,.39)
        }
      }
      if(tower){
        const drum=(y,h,rt,rb,hex,opts)=>mesh(island,new T.CylinderGeometry(rt,rb,h,44),material(hex,opts),0,y,0);
        drum(4,4.0,2.56,3.53,0x726253);
        drum(6,.36,2.64,2.78,0xbfaf91);
        drum(8.26,4.3,1.38,1.72,0xfffcf1);
        drum(11.16,1.5,1.26,1.38,0xde3520);
        drum(13.04,2.26,1.08,1.26,0xfffcf1);
        drum(14.25,.43,1.72,1.08,0x64646a);drum(14.5,.14,1.8,1.8,0x283341);
        drum(14.74,.44,1.06,1.09,0xc02b23);
        drum(15.51,1.28,.91,.91,0x6bbad0,{roughness:.12,metalness:.34,transparent:true,opacity:.46});
        const lamp=drum(15.56,.87,.53,.53,0xffe091,{emissive:0xffbc3b,emissiveIntensity:1.7});lamps.push(lamp);
        drum(16.48,.75,.27,1.32,0xb12f24);drum(16.98,.42,.06,.25,0x243447);
        drum(17.51,1.2,.019,.029,0x394857);
        for(let j=0;j<26;j++){
          let t=j*tau/26;
          const rod=(rad,l,h,q)=>g.tube(V(rad*cos(t),l,rad*sin(t)),V(rad*cos(t),h,rad*sin(t)),q,q,color(0x203345),6);
          rod(1.64,14.55,15.33,.026);
          if(j%2===0)rod(.962,14.91,16.15,.042)
        }
        for(let y of [14.95,15.32])mesh(island,new T.TorusGeometry(1.64,.033,6,48),material(0x34414d),0,y,0).rotation.x=PI/2;
        for(let i=0;i<6;i++){
          let t=i*PI/3;
          for(let j=0;j<2;j++){
            let rad=j?1.154:1.505;
            const p=mesh(island,new T.BoxGeometry(.43,.77,.14),material(0x263441),rad*sin(t),j?13.13:9.39,rad*cos(t));p.rotation.y=t;
          }
        }
        b.block(0,7.31,1.68,.91,2.26,.16,0x613f31);b.block(0,2.94,2.29,5.35,6,3.22,0x796156);
        b.block(-3.05,4.88,1.23,4.8,4.5,3.14,0xf3e5c8);
        for(let side of [-1,1])b.block(-3.05+side*1.31,7.62,1.23,2.92,.26,3.84,0xd24024,-side*.37);
        for(let j=0;j<3;j++)b.block(-4.6+j*1.46,6.32,2.82,.7,.98,.15,0x39424b);
        b.build()
      }
      const cliffMat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
      cliffMat.onBeforeCompile=shader=>{
        shader.uniforms.leafTex={value:tex('t1')};shader.uniforms.grainTex={value:noise};
        shader.uniforms.slateTex={value:tex('rocks')};
        shader.vertexShader='varying vec3 objPos;varying float partId;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nobjPos=position;partId=0.;');
        shader.fragmentShader=grain+'uniform sampler2D slateTex;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
            vec3 n=grainAt(objPos*.71);
            float grit=dot(n-.5,vec3(1.2,1.8,1.42));
            vec2 u=mirrorCell((vec2(objPos.x+.47*objPos.z,objPos.y-.28*objPos.z))*.44+n.gb*.31);
            vec2 v=mirrorCell((vec2(objPos.z-.47*objPos.x,objPos.y+.18*objPos.x))*.39-n.gr*.21);
            vec3 stone=mix(texture2D(slateTex,vec2(.586,.446)+u*vec2(.234,.16)).rgb,
                           texture2D(slateTex,vec2(.168,.027)+v*vec2(.224,.182)).rgb,.48);
            float rock=dot(stone,vec3(.28,.58,.14));
            float bushes=dot(cluster(objPos,n),vec3(.45,.35,.20));
            if(diffuseColor.g>diffuseColor.r*1.045){
              diffuseColor.rgb*=clamp(.47+4.8*bushes+.51*grit,.19,2.06);
            }else{
              diffuseColor.rgb*=clamp(.32+5.2*rock+.68*grit,.31,2.32);
              diffuseColor.rgb*=.51+.49*smoothstep(0.,.67,objPos.y);
            }
        `)
      };
      mesh(island,g.geo(),cliffMat,0,0,0)

    }
    island(23,-42,1,-.65,true);island(-46,-125,1.45,.54,true);
    for(let [x,z,k] of [[85,-88,2],[-35,34,2.6],[69,-207,3.1],[4,-288,1.8],[-112,-37,3.8]])island(x,z,k,r()*tau,false);
    function yacht(x,z,s,heading,hue){
      let ship=place(group,new T.Group(),x,0,z);ship.scale.setScalar(s);ship.rotation.y=heading;
      const g=new Surface(),b=new Shapes(ship);
      const mast=color(0x645144),canvas=color(0xfffbee),ink=color(hue);
      let last=null;
      for(let i=0;i<=20;i++){
        const f=i/20,u=f*4.85-2.26,w=.91*Math.pow(Math.sin((.19+f*.81)*PI),.63),rail=.55+.63*(f-.37)**2;
        const row=[[-w,rail,canvas],[-w*.99,rail-.12,canvas],[-w*.98,rail-.155,ink],[-w*.93,rail-.284,ink],[-w*.73,.01,canvas],[0,-.32,ink],[w*.73,.01,canvas],[w*.93,rail-.284,ink],[w*.98,rail-.155,ink],[w*.99,rail-.12,canvas],[w,rail,canvas]].map(([q,h,c])=>g.v(V(q,h,u),c));
        if(last)for(let j=0;j<row.length;j++){const n=(j+1)%row.length;g.quad(last[j],last[n],row[n],row[j])}
        else for(let j=2;j<row.length;j++)g.tri(row[0],row[j-1],row[j]);
        last=row
      }
      b.block(0,.71,-.36,1.29,.41,1.83,0xe8e5d8);b.block(0,.87,-.36,1.31,.21,1.68,0x173547);
      b.block(0,1,-.36,1.34,.071,1.87,0xfffbed);b.build();
      g.tube(V(0,.5,0),V(0,6.68,0),.048,.026,mast,8);
      g.tube(V(0,1.29,0),V(0,1.32,-2.13),.043,.053,mast,8);
      for(let side of [-1,1]){
        g.tube(V(0,6.43,0),V(0,.57,side*2.23),.009,.009,mast,4);
        for(let i=0;i<22;i++)for(let j=0;j<9;j++){
          const pt=(i,j)=>{
            const t=i/22,u=j/9,w=(1-t)*2.07+.04;
            const bend=sin(PI*u)*sin((1.-t)*1.5);
            return g.v(V(-.39*bend-w*u*.17,(side<0?1.37:1.08)+t*(side<0?5.12:4.81)+.16*u*(1-t),side*(.07+u*w)),(i===3||i===4||i===14||side>0&&j<2)?ink:canvas,.86+.25*u)
          };
          g.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1))
        }
      }
      mesh(ship,g.geo(),new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),0,0,0);
      boats.push({ship,x,z,heading,phase:r()*tau})
    }
    for(let [x,z,s,a,h] of [[-11.2,-25,1.1,1.18,0xe63a23],[13,-72,.91,-.78,0x276db1],[-38,-61,1.48,1.56,0xffb12b],[36,8,1.37,-.76,0xd4461a],[7,-157,1.13,2.34,0xff6132],[-12,-215,.93,1.96,0x1553ab],[-26,15,.91,.14,0x2860a4]])yacht(x,z,s,a,h);
    return {dispose:()=>noise.dispose(),update(){
      const t=env.seconds.value;
      for(let {ship,x,z,heading,phase} of boats){
        const v=phase+t*.95+x*.13;
        ship.position.set(x+sin(phase+t*.126)*1.15,.05+.072*sin(v),z+.87*cos(t*.122+phase));
        ship.rotation.set(.028*cos(v*.87),heading+.14*sin(v*.22),.069*sin(v+.35),'YXZ')
      }
      for(let lamp of lamps)lamp.material.emissiveIntensity=1.11+2.64*Math.pow(Math.max(0,cos(t*1.22)),9)
    }}
 }
 // Window reveals, deep steel jambs and external sun screens. End walls are
 // closed at floor level and have natural light above the doors.
 function windows(b,pool,w,d,r){
    const span=d+4,z0=2-d*.5,base=pool?2.65:4.25,beam=pool?0xc5c7c2:0x596775,trim=pool?0xf2ede1:0xb1865e;
    for(let s of [-1,1]){
      const end=s===1?-d-.16:4.23;
      b.block(0,2,end,2*w+.5,4,.39,pool?0xe4efeb:0xc68c53);
      for(let z of [1,2.17,3.6,4.17,r-.35])b.block(0,z,end+s*.23,2*w,.11,.16,trim);
      for(let j=-7;j<=7;j++){
        const x=j*w/7;
        b.block(x,r*.5+1,end,.27,r+2,.58,beam);
        if(j%3===0&&Math.abs(j)<7){
           b.block(x,1.43,end+s*.37,2.63,2.84,.22,0x3c5360);
           for(let t of [-1,1]){
             b.block(x+t*.62,1.36,end+s*.5,1.18,2.62,.092,pool?0x518295:0x936443);
             b.block(x+t*.62,1.87,end+s*.57,.77,1.1,.057,0x96bcc9)
           }
        }
      }
      for(let j=-15;j<=15;j++)b.block(j*w/15,r*.5+1.95,end,.084,r-4,.16,beam);
      for(let y=5.84;y<r;y+=1.86)b.block(0,y,end,2*w,.11,.23,beam);
      b.block(0,r-.14,end,2*w,.61,.4,trim);
      b.block(s*w,base/2,z0,.43,base,span,trim);
      for(let k=0;k<=50;k++){
        const z=4-span*k/50,large=k%5===0;
        b.block(s*w,(base+r)*.5,z,large?.79:.23,r-base+.23,large?.34:.094,beam);
        if(!pool&&large)b.block(s*(w+.87),(base+r)*.5,z,.93,r-base+.75,.12,trim)
      }
      for(let j=0;j<=5;j++){
        const y=base+j*(r-base)/5;
        b.block(s*w,y,z0,j%5===0?.85:.26,j%5===0?.28:.087,span,beam);
        if(j>2)b.block(s*(w+.53),y+.09,z0,1.07,.079,span,trim)
      }
      for(let j=0;j<3;j++)b.block(s*(w+.61),base-.17+j*.22,z0,1.28,.12,span,trim)
    }
 }
 return {forest,harbor,windows,shadeCode}
})();
