const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8'),code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const elements=new Map();
const cx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get(t,n){return t[n]||(()=>{})}});
function element(id){if(!elements.has(id))elements.set(id,{getContext:()=>cx,addEventListener(){},setAttribute(){},querySelectorAll:()=>[],hidden:false});return elements.get(id)}
const ctx={document:{getElementById:element},window:{addEventListener(){},devicePixelRatio:1},localStorage:{getItem(){return '0'},setItem(){}},requestAnimationFrame(){},setTimeout(){},performance:{now:()=>0},console};
vm.createContext(ctx);vm.runInContext(code,ctx);
const report=vm.runInContext(`(()=>{
muted=true;let failures=[];let placed=0;let solved=0;const random=(i,j)=>{let v=Math.sin(i*17.133+j*51.159)*9231.73;return v-Math.floor(v)}
for(let n=0;n<packs.length;n++){
  let ok=false;
  for(let a=0;a<36&&!ok;a++){
    newLevel(n); if(n!==0){objs[0].placed=true;objs[0].x=cabin.l+objs[0].r+3;objs[0].y=cabin.b-objs[0].r;}
    if(a>=8)squeeze();
    const sequence=objs.slice(1).sort((x,y)=>a%3===0?y.r-x.r:a%3===1?x.r-y.r:x.id-y.id);
    for(const o of sequence){const r=radius(o);const px=cabin.l+r+(cabin.r-cabin.l-2*r)*random(a+1,o.id+2+n*2);
      put(o,{x:px,y:cabin.t+10});for(let k=0;k<240;k++)physics(1/120)
    }for(let k=0;k<360;k++)physics(1/120);
    ok=fit();
  }
  if(ok)solved++;else failures.push(n+1);
}
newLevel(0);let r=radius(objs[0]);squeeze();let first=radius(objs[0]);squeeze();let second=radius(objs[0]);
let squeezeOK=first<r&&first===second&&squeezeLeft===0;newLevel(0);let unplaced=objs.find(o=>!o.placed);put(unplaced,{x:195,y:220});stash(unplaced);let stashOK=!unplaced.placed;render();
return {solved,total:packs.length,failures,squeezeOK,stashOK};
})()`,ctx);console.log(JSON.stringify(report));assert.equal(report.solved,30);assert.equal(report.squeezeOK,true);assert.equal(report.stashOK,true)
