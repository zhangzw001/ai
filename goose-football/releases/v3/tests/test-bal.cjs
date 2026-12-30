const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8').match(/<script[^>]*>([\s\S]*?)<\/script>/)[1],start=src.indexOf('var levels=['),end=src.indexOf('function objectiveOk()',start);
const {styles,levels}=Function(src.slice(start,end)+'return {styles,levels}')();
const attack=src.slice(src.indexOf('let typ=i.tech||tech'),src.indexOf('let F=!t&&V'));
const paceFor=k=>Math.min(2.65,1+Math.max(0,k-1)*.23);
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n)),Vec=class{constructor(x,y,z){Object.assign(this,{x,y,z})}clone(){return new Vec(this.x,this.y,this.z)}copy(v){return Object.assign(this,v)}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z)}lerp(v,t){this.x+=(v.x-this.x)*t;this.y+=(v.y-this.y)*t;this.z+=(v.z-this.z)*t;return this}};
let solve=Function('i','styles','tech','Pe','jn','_n','Qn','e','Zn','ie','Me','t','n','vd','level','Pn','history','stamina','Ni','ml','stageIndex','cr','Zh','Ht','fe','Xt','Te','St','dr','je','paceFor',attack+'return {typ,legal,post,wide,V,breakthrough,cur,arc,o,x,flightSpeed}');
const obj=(lvl,types)=>lvl.objective==='any'||lvl.objective==='curl'&&(types.curlL||types.curlR)||lvl.objective==='chip'&&types.chip||lvl.objective==='dip'&&types.dip||lvl.objective==='mix2'&&Object.keys(types).length>=2||lvl.objective==='mix3'&&Object.keys(types).length>=3;
function trial(stage,kind,seed){
 let lv=levels[stage],stamina=100,history=[],charge=0,combo=0,goalCount=0,types={},shots=0,from=0,first=0,post=0,wide=0,blocked=0;
 let rand=()=>((seed=seed*1664525+1013904223>>>0)/2**32);
 for(;shots<(lv.shots||40)&&!(goalCount>=lv.goals&&obj(lv,types));shots++){
 let mode=kind==='center'?'drive':kind==='skilled'?['curlL','curlR','chip','dip','drive'][shots%5]:Object.keys(styles)[Math.floor(rand()*5)];
 if(kind==='skilled'){if(lv.objective==='chip'&&!types.chip)mode='chip';if(lv.objective==='dip'&&!types.dip)mode='dip';if(lv.objective==='curl'&&!types.curlL&&!types.curlR)mode=shots%2?'curlL':'curlR'}
 let sign=shots%2?1:-1;
 let x=kind==='center'?0:kind==='skilled'?sign*(.87+rand()*.045):(rand()*2.16-1.08),y=kind==='center'?.45:kind==='skilled'?(shots%3===0?.84:.17):.06+rand()*.94;
 let fake=kind==='skilled'&&shots%3===1,p=charge===3,volley=combo>0,perfect=volley&&kind==='skilled'&&shots%2===0;++combo;
 let angle=lv.ang*Math.PI/180, pos=new Vec(Math.sin(angle)*lv.dist,.22,Math.cos(angle)*lv.dist);
 let o=solve({tech:mode,x,y,fake,bait:fake?-sign:0,spin:0},styles,mode,3.66,2.44,.22,pos,volley,0,{position:pos},combo,p,perfect,0,()=>lv,{x:from},history,stamina,rand()*2.5,1+Math.floor(rand()*12),stage,[.66,.69,.65,.82,.73,.78][stage],0,Math.max,Math.min,clamp,Math.abs,Math.sin,Math.sign,(x,y,z)=>new Vec(x,y,z),paceFor);
 if(p)charge=0;
 if(o.wide||o.post){wide+=o.wide;post+=o.post;combo=0;from=0}
 else if(!o.V||o.breakthrough){goalCount++;if(!first)first=combo;types[mode]=(types[mode]||0)+1;combo=0;from=0;stamina=Math.min(100,stamina+18)}
 else{blocked++;from=o.x*.18;stamina=Math.max(5,stamina-(p?24:perfect?14:9)-Math.abs(clamp(o.x/1.78,-1,1))*6);charge=Math.min(3,charge+(perfect?1.65:.77));if(charge>2.94)charge=3;}
 }
 return {won:goalCount>=lv.goals&&!!obj(lv,types),goalCount,shots,types,first,wide,post,blocked};
}
for(let stage=0;stage<6;stage++){
 let wins={center:0,skilled:0,mixed:0}, sample={};
 for(let seed=1;seed<=60;seed++)for(let k of Object.keys(wins)){let r=trial(stage,k,seed);wins[k]+=r.won;if(seed===4)sample[k]=r}
 console.log(stage+1,levels[stage].n,JSON.stringify(wins),JSON.stringify(sample.skilled));
 assert(wins.skilled>=10,"skilled stage impossible "+stage);
}
const body=src.slice(src.indexOf('function shotPath('),src.indexOf('function xv(',src.indexOf('function shotPath(')));
const shotPath=Function('St','se','Kn','_n','Vec',body+'return shotPath')(Math.sin,Math.PI,Math.PI*2,.22,Vec);
let a=new Vec(2,.22,24), b=new Vec(-2,1.1,0);
for(let k in styles){let st=styles[k],q=shotPath(a,b,.5,st.curve,st.arc,k);assert(Math.abs(shotPath(a,b,1,st.curve,st.arc,k).x-b.x)<1e-8);console.log(k,q)}
