'use strict';
const PI=Math.PI, RAD=PI/180, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), mix=(a,b,x)=>a+(b-a)*x, damp=(v,to,k,t)=>mix(v,to,1-Math.exp(-k*t));
function rng(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
const courses=[
 ['樱风原野','春','草坡起飞，樱花随风向右飘',.58,1.25,5.2,1.65],
 ['晴空海岸','夏','越过灯塔，在海面乘强顺风',-.68,2.35,6.2,2.25],
 ['落日麦田','秋','风向多变，注意左侧阵风',-1.55,.8,4.8,1.9],
 ['雪松山麓','冬','高处出发，冷空气让升力更强',.3,.4,7.1,1.1],
 ['青空体育馆','室内','木地板上方，避开两侧看台',0,0,1.82,0],
 ['涟漪游泳馆','室内','从跳台出发，贴近水面滑翔',0,0,3.7,0]
].map(([name,tag,info,wx,wz,h,thermal],i)=>({i,name,tag,info,wx,wz,h,thermal,inside:i>3,depth:i===4?68:78,width:i===4?15:16,roof:i===4?13:15}));
const pilots=[
 ['小满','追风少年',52,47,0],['小葵','田野画家',44,60,0],['阿炽','棒球投手',82,62,180],['青禾','折纸达人',68,92,240],['老麦','滑翔教练',87,85,360],['凌云','试飞队长',98,96,520]
].map(([name,job,power,skill,price],i)=>({i,name,job,power,skill,price}));
const planes=[
 ['子弹号','经典尖头，适合第一飞',.011,.005,.014,.14,8.3,1,1,.53,9,7,7],
 ['风铃猫','猫耳翼尖，自动回稳',.018,.0052,.019,.14,6.2,.91,.83,.74,6,9,10],
 ['歼-20','后掠翼，机头锁折更稳',.013,.0053,.014,.13,8.9,1.07,1.28,.62,10,6,6],
 ['信天翁','长翼低阻，擅长留空',.022,.0049,.013,.098,6.5,.94,.8,.96,7,10,8],
 ['回旋燕','非对称翼，擅长盘旋',.014,.0048,.016,.15,7.1,.97,1.53,.73,8,8,5],
 ['自由折纸','一张白纸，折出你的机型',.016,.005,.016,.16,7.4,1,1,.72,7,7,7]
].map(([name,info,area,mass,cd,ind,trim,speed,turn,span,rate,stay,stable],i)=>({i,name,info,area,mass,cd,ind,trim,speed,turn,span,rate,stay,stable}));
const colors=['#ed4938','#318dd4','#159c87','#f9a323','#9460cc','#ffdc80'];
const modes=['自由飞行','四季巡回赛','同机对赛','今日挑战','好友挑战'];
const awards=[
 ['纸上初飞','完成第一次投掷','plane'],['一直向左','持续左转 1.8 秒','left'],['右转也浪漫','持续右转 1.8 秒','right'],['旋转大师','单次完成至少 2 圈滚转','roll'],
 ['直入云霄','比出手点高 5 米','up'],['飞流直下','下降速度达到 5 米/秒','dive'],['极速','速度达到 68 千米/时','flash'],['百米传奇','直线飞跃 100 米','flag'],
 ['世界纪录','飞到 120 米 · 游戏内挑战','cup'],['空中漫步','留空 12 秒','clock'],['平稳滑行','连续平飞 5 秒','wind'],['从一张纸开始','从白纸自折至少 3 道折痕并试飞','stack'],
 ['巧手配平','加配重后左右重心偏差小于 1 毫米，飞过 20 米','target'],['立体纸翼','用带有立体折角的纸飞机飞过 15 米','plane'],['贴地飞行','在 1 米内飞满 1 秒','wave'],['水上漂','平缓落在泳池水面','water'],
 ['风的孩子','在上升气流中飞行 1 秒','leaf'],['四季邮戳','完成四季巡回赛','map'],['巡回冠军','巡回赛总分第一','cup'],['童年玩伴','完成一次同机对赛','users'],
 ['足迹遍野','在六个场地都留下纪录','pin'],['纸翼收藏家','用五款图样各飞一次','stack'],['十次起飞','累计投掷 10 次','plane'],['千米之旅','累计直线距离达 1000 米','mount'],['纸翼传书','完成一场好友挑战','users']
];
// Spatial wind in SI units, shared by competitors on the same round. No post-release input.
function baseWind(c,seed,x,y,z,t){
 const ph=(seed%100003)*.03781,si=Math.sin,co=Math.cos;
 const height=clamp(y/8,.03,2),a=si(.14*z+.12*x-1.52*t+ph),b=co(.33*x-.17*z+2.18*t+ph*.39);
 const r=si(.68*t+.051*z+ph*.74);
 const core=(cz,cx,w)=>Math.exp(-(((z-cz)**2+(x-cx)**2)/(w*w)));
 if(c.inside){
   const jets=.19*core(18,6,6)+.25*core(40,-5,7),k=c.i===5?.14:.082;
   return {wx:k*(.63*a+.21*r)+jets,wy:.028*b+.46*jets,wz:k*(.57+.25*r),shear:.018*b,up:0}
 }
 const strength=[.65,.9,1.45,.48][c.i],profile=.53+.47*Math.pow(height,.3);
 const shelter=(c.i===1?.08:.37)*clamp((Math.abs(x)-3)/9,0,1)*(1-clamp(y/11,0,1));
 const flow=(profile-shelter)*(1+.13*si(ph)+.14*r),gust=strength*(a*.48+b*.18+.45*r);
 // Buoyant regions wander with the background air. At different launch times their
 // position, radius and strength differ. They never pull a plane toward their centre.
 const advX=.4*c.wx*t,advZ=.37*c.wz*t;
 const thermal=c.thermal*(core(25+si(ph)*8+advZ,c.wx*2+co(.71*ph)*7+advX,7.8+si(ph*.31)*1.2)
   +core(62+co(ph*1.23)*13+advZ,c.wx*5+si(ph*.65)*12+advX,10)
   +core(113+si(ph*.38)*16+advZ,c.wx*8+co(ph)*13+advX,12))*(.82+.17*co(.8*t+ph))*(1-clamp((y-11)/11,0,1));
 const wx=c.wx*flow+gust+.23*strength*si(ph*1.4),wz=c.wz*flow+strength*(.37*b+.32*co(.55*t+.07*x+ph));
 const wy=thermal+strength*(.18*a+.11*b+.062*si(4.1*t+.38*z))-.12*shelter;
 return {wx,wy,wz,shear:(.23*b+.38*a+.21*r)*strength+.15*wx,up:thermal}
}
// A moving front sweeps across the course. Sample at both wings as well as at the CG.
function windAt(c,seed,x,y,z,t,weather=1){
 const w=baseWind(c,seed,x,y,z,t);
 const phi=seed*.09367,local=t+.023*z+.014*x;
 const phase=local-1.72-.4*Math.sin(phi);
 const pulse=Math.exp(-((phase-4.15*Math.round(phase/4.15))**2)/.43);
 const direction=Math.cos(phi*.18+phase*.73);
 const speed=[.32,1,1.2,.88][weather];
 const strength=[.15,1,2.55,.78][weather]*(c.inside?.135:1);
 const push=strength*pulse;
 const cross=push*(.85*Math.tanh(5*direction)+.12*Math.sin(phi));
 const boost=weather===3?(c.inside?.34:1.8)*Math.exp(-((x-3*Math.sin(.42*t+phi))**2/80+((z-16-.84*t)**2)/148)):0;
 const vertical=boost+push*(.2+.25*Math.sin(phi+.32*x+.36*t));
 return {wx:w.wx*speed+cross,wz:w.wz*speed+push*.64*Math.cos(.32*local+phi),wy:w.wy*speed+vertical,
  up:w.up*(weather===3?1.38:speed)+boost,shear:w.shear*speed+cross*.26,gust:Math.abs(cross)}
}
function glider(item){
 const m=Origami.measure(item),base=planes[item.p],wing=item.tips||0;
 const flap=m.flap,ratio=flap?.ratio||0;
 const bendRoll=flap?clamp(ratio*flap.rx*flap.ny*.12,-.015,.015):0;
 const bendPitch=flap?clamp(ratio*flap.ry*flap.ny*.10,-.023,.023):0;
 const bendYaw=flap?clamp(ratio*flap.rx*(.006*flap.nx**2+.055*flap.ny**2),-.02,.02):0;
 const CD0=(flap?ratio*(.010*flap.nx**2+.24*flap.ny**2):0)+.010+.0018*(1/Math.max(m.ar,.42))+.0013*Math.abs(wing)+.00055*(item.folds||Origami.preset(item.p)).length+.006*Math.abs(m.asym)+.0009*Math.abs(item.trim||0);
 const clSlope=clamp(2*PI*m.ar/(m.ar+2.3),1,4.65);
 const loading=m.mass*.001/m.areaM;
 const trimmed=clamp(.130+.009*(item.trim||0)+.012*(m.ar-1),.085,.25);
 return {...base,m,blankStart:item.p===5,bendRoll,bendPitch,bendYaw,foldCount:(item.folds||Origami.preset(item.p)).length,area:m.areaM,mass:m.mass*.001,cd:CD0,clSlope,
  cl0:trimmed,ind:1/(PI*clamp(m.ar,.44,4.8)*.85),speed:clamp((.032/m.areaM)**.06*(.005/(m.mass*.001))**.19,.76,1.14),
  span:.78*m.w/Math.max(m.h,m.w),wing,loading}
}
// Flight uses the same rolling surface as the ground mesh. Three.js looks down -Z.
function terrainHeight(i,x,z){
 if(i===1||i>3||Math.abs(x)<9)return 0;
 let side=clamp((Math.abs(x)-9)/62,0,1),h=side*side*(3-2*side);
 const ridge=Math.sin(x*.072-z*.038)+.6*Math.cos(x*.088+z*.087)+.24*Math.sin(x*.24+z*.092);
 return Math.max(0,(i===3?1.44:1)*((4.6+ridge*1.94)*h+side*(.54+.4*Math.cos(x*.27+z*.13))))
}
function floorLevel(f){return terrainHeight(f.c.i,f.x,-f.z)}

function newThrow(opt){
 const c=courses[opt.c],p=opt.body||glider(opt.item||opt),a=pilots[opt.a],seed=opt.seed??142;
 const effects=aeroBonus(a.i,opt.tech,opt.boost,opt.active),weather=opt.weather??1;
 const el=opt.el*RAD,yaw=opt.yaw*RAD;
 const speed=(12.5+a.power*.087)*(.49+.51*opt.power)*p.speed*effects.throw;
 const w=windAt(c,seed,0,c.h,0,0,weather);
 const error=(1-a.skill/100)*Math.sin(43*seed)*.023*effects.error;
 return {c,p,a,opt,seed,speed,weather,effects,maxGust:0,peakUp:0,x:0,y:c.h,z:0,vx:speed*Math.cos(el)*Math.sin(yaw),vy:speed*Math.sin(el),vz:speed*Math.cos(el)*Math.cos(yaw),t:0,dist:0,air:speed,peak:c.h,vmax:speed,sink:0,yaw,pitch:el+.014,bank:error,angle:error,aoa:.014,spin:0,rot:0,rolls:0,left:0,right:0,lt:0,rt:0,glide:0,level:0,near:0,low:0,thermal:0,...w,done:false,apex:false,stall:false,reason:'落地',length:0,ev:[],
 pitchRate:0,rollRate:(opt.twist||0)*4+error*4,yawRate:0,rotation:0,rollTravel:0,sideMax:0,drift:0,vWind:Math.hypot(w.wx,w.wz),alphaMax:0,windMax:0}
}
function wrap(a){return Math.atan2(Math.sin(a),Math.cos(a))}
// Fixed 1/120 s. World x right, y up, z downrange. Resolve lift normal to relative wind.
// Moments use the measured inertias in kg m². Angular drag is integrated implicitly.
function integrate(f,dt){
 // Substep when dynamic pressure is high relative to wing loading.
 const steps=clamp(Math.ceil(dt*f.p.clSlope*.65*f.p.area*Math.max(5,f.air)/(.68*f.p.mass)),1,12);
 for(let n=0;n<steps&&!f.done;n++)airStep(f,dt/steps)
}
function airStep(f,dt){
 const {c,p,opt,effects,weather}=f,m=p.m;
 f.t+=dt;const t=f.t;
 const air=windAt(c,f.seed,f.x,f.y,f.z,t,weather),{wx,wy,wz,shear,up}=air;
 f.gust=air.gust;f.maxGust=Math.max(f.maxGust,air.gust);f.peakUp=Math.max(f.peakUp,wy);
 f.wx=wx;f.wy=wy;f.wz=wz;f.up=up;if(up>.85)f.thermal+=dt;
 f.windMax=Math.max(f.windMax,Math.hypot(wx,wy,wz));
 const ux=f.vx-wx,uy=f.vy-wy,uz=f.vz-wz;
 const hor=Math.hypot(ux,uz)||.001,v=Math.max(.05,Math.hypot(hor,uy));
 const sy=ux/hor,cy=uz/hor,st=uy/v,ct=hor/v;
 const gamma=Math.atan2(uy,hor),course=Math.atan2(ux,uz);
 const rho=[1.215,1.17,1.218,1.305,1.2,1.18][c.i];
 const q=.5*rho*v*v*p.area;
 const slip=wrap(course-f.yaw);
 const alpha=clamp(wrap(f.pitch-gamma),-.66,.66);
 const alphaStall=.235*effects.stall,aa=Math.abs(alpha);
 const cl=Math.sign(alpha)*p.clSlope*Math.min(aa,alphaStall)*Math.exp(-3.7*Math.max(0,aa-alphaStall));
 const flatDrag=1.06*Math.sin(alpha)**2;
 const cd=p.cd*effects.profile+p.ind*effects.induced*cl*cl+.61*flatDrag+.28*Math.sin(slip)**2+.0007*Math.abs(f.rollRate);
 // Reflex at the trailing edge supplies a small nose-up moment. Aft CG reduces stability.
 const kPitch=q*m.chord/m.pitchI,kRoll=q*m.span/m.rollI,kYaw=q*m.span/(m.pitchI+m.rollI);
 const equilibrium=p.cl0/p.clSlope/(1+.036*(q/p.area));
 const pitchMoment=.34*(equilibrium-alpha)+cl*clamp(m.lon,-.21,.21)+.00085*shear+p.bendPitch;
 f.pitchRate=(f.pitchRate+dt*kPitch*pitchMoment)/(1+dt*kPitch*1.02*effects.pitch*m.chord/(2*v));
 f.pitch+=dt*clamp(f.pitchRate,-8,8);
 // Offset of the force centre from the centre of mass, dihedral and differential gusts.
 const stability=effects.stability*(.014+.0062*p.wing)*(1-.5*Math.min(1,Math.abs(m.asym)));
 // Opposing samples at the two half-wing force centres capture vertical and horizontal wind gradients.
 const lever=.25*m.span, dx=lever*Math.cos(f.yaw)*Math.cos(f.bank),dy=-lever*Math.sin(f.bank),dz=-lever*Math.sin(f.yaw)*Math.cos(f.bank);
 const L=windAt(c,f.seed,f.x-dx,f.y-dy,f.z-dz,t,weather),R=windAt(c,f.seed,f.x+dx,f.y+dy,f.z+dz,t,weather);
 const dW=(L.wy-R.wy)*Math.cos(f.bank)+((L.wx-R.wx)*cy-(L.wz-R.wz)*sy)*Math.sin(f.bank);
 const dQ=((R.wx-L.wx)*sy+(R.wz-L.wz)*cy)*ct+(R.wy-L.wy)*st;
 const differential=clamp((p.clSlope*dW+2*cl*dQ)/Math.max(2,v),-.08,.08);
 const rollMoment=cl*m.lat-stability*Math.sin(f.angle)+effects.gust*(.00042*shear+.125*differential)+.008*slip*(.6+p.wing*.27)+p.bendRoll;
 f.rollRate=(f.rollRate+dt*kRoll*rollMoment)/(1+dt*kRoll*.129*effects.roll*m.span/(2*v));
 f.rollRate=clamp(f.rollRate,-15,15);
 const dr=f.rollRate*dt;
 f.angle+=dr;f.bank=wrap(f.angle);
 f.spin=Math.abs(f.rollRate)>2.6?1:0;
 f.rollTravel+=dr;
 if(Math.abs(f.rollTravel)>=PI*2){f.rollTravel-=Math.sign(f.rollTravel)*2*PI;f.rolls++;f.ev.push('roll')}
 f.yawRate=(f.yawRate+dt*kYaw*(.14*Math.sin(slip)+.0018*shear+p.bendYaw))/(1+dt*kYaw*.49*m.span/(2*v));
 f.yaw=wrap(f.yaw+dt*clamp(f.yawRate,-8,8));
 f.aoa=alpha;f.stall=aa>alphaStall;f.alphaMax=Math.max(f.alphaMax,aa);
 const cb=Math.cos(f.bank),sb=Math.sin(f.bank);
 const lift=q*cl/p.mass,drag=q*cd/(v*p.mass),lateral=-q*.125*Math.sin(slip)/p.mass;
 // Lift and side force rotate the air-relative velocity but cannot supply energy.
 const ax=ux+(lift*(-st*sy*cb+cy*sb)+lateral*cy)*dt;
 const ay=uy+lift*ct*cb*dt;
 const az=uz+(lift*(-st*cy*cb-sy*sb)-lateral*sy)*dt;
 const mag=v/(Math.max(.0001,Math.hypot(ax,ay,az))*(1+dt*drag));
 const oldX=f.vx,oldY=f.vy,oldZ=f.vz;
 f.vx=wx+ax*mag;f.vy=wy+ay*mag-9.81*dt;f.vz=wz+az*mag;
 f.x+=(oldX+f.vx)*.5*dt;f.y+=(oldY+f.vy)*.5*dt;f.z+=(oldZ+f.vz)*.5*dt;
 f.air=v;f.speed=Math.hypot(f.vx,f.vy,f.vz);f.length+=f.speed*dt;
 f.dist=Math.hypot(f.x,f.z);f.peak=Math.max(f.peak,f.y);f.sink=Math.max(f.sink,-f.vy);f.vmax=Math.max(f.speed,f.vmax);
 f.drift=f.x*Math.cos(opt.yaw*RAD)-f.z*Math.sin(opt.yaw*RAD);
 if(!f.apex&&f.vy<=0&&t>.18){f.apex=true;f.ev.push('apex')}
 const turn=wrap(Math.atan2(f.vx,f.vz)-(f.lastHeading??course))/dt;
 f.lastHeading=Math.atan2(f.vx,f.vz);
 f.lt=turn<-.037?f.lt+dt:0;f.rt=turn>.037?f.rt+dt:0;
 f.left=Math.max(f.left,f.lt);f.right=Math.max(f.right,f.rt);
 f.glide=Math.abs(f.vy)<1.5&&Math.abs(f.bank)<.28&&!f.spin&&!f.stall?f.glide+dt:0;
 const floorY=f.y<16?floorLevel(f):0;
 f.level=Math.max(f.level,f.glide);f.near=f.y-floorY<1?f.near+dt:0;f.low=Math.max(f.low,f.near);
 if(c.inside){
   if(Math.abs(f.x)>c.width||f.z>=c.depth||f.z< -4){f.done=true;f.reason='碰到场边'}
   if(f.y>c.roof){f.y=c.roof-.02;f.vy=-Math.abs(f.vy)*.38;f.vx*=.68;f.vz*=.68;f.pitch*=.52;f.ev.push('roof')}
 }
 if(f.y<=floorY+.055){f.y=floorY+.055;f.done=true;f.reason=(c.i===1||(c.i===5&&Math.abs(f.x)<13&&f.z>1.5&&f.z<c.depth-1.5))?'落水':'落地'}
 if(t>240){f.done=true;f.reason='长航时纪录'}
}
// Compare height gained after release, never the height of a starting platform.
function climb(f){return Math.max(0,(f.peak??0)-(f.c?.h??0))}
function rewards(f,fresh,tour,champion,multi){
 return [1,Math.min(4,Math.floor(f.dist/15)),Math.min(3,Math.floor(f.t/4)),Math.min(3,Math.floor(climb(f)/2)),Math.min(2,fresh.length),champion?8:tour?5:multi?3:0]
}
// At the reference performance earn half the category. Extra distance/time
// still helps, but a single long thermal doesn't decide the entire tour.
const scoring=[
 ['距离','plane',400,70],['留空','clock',300,12],['爬升','up',200,4],['技巧','roll',100,0]
];
function flightPoints(f){
 const values=[f.dist,f.t,climb(f)];
 return scoring.map(([, ,cap,ref],i)=>ref?Math.round(cap*values[i]/(values[i]+ref)):
   Math.min(cap,Math.round((f.level||0)*10)+(f.rolls||0)*25))
}
function score(f){return flightPoints(f).reduce((s,v)=>s+v,0)}
function prizes(f,save,tour,win,multi,friend=false){
 const bits=[save.flights===1,f.left>=1.8,f.right>=1.8,f.rolls>=2,f.peak-f.c.h>=5,f.sink>=5,f.vmax*3.6>=68,f.dist>=100,f.dist>=120,f.t>=12,f.level>=5,f.p.blankStart&&f.p.foldCount>=3,f.dist>=20&&f.p.m.clipG>0&&Math.abs(f.p.m.X-f.p.m.px)<1,f.dist>=15&&f.p.m.raised,f.low>=1,f.reason==='落水'&&f.c.i===5&&Math.abs(f.vy)<1.95,f.thermal>=1,tour,win,multi,save.records.filter(Boolean).length===6,save.fleet.slice(0,5).filter(Boolean).length===5,save.flights===10,save.total>=1000,friend];
 return awards.map((a,i)=>i).filter(i=>bits[i]&&(i<20||!save.badges[i]));
}
