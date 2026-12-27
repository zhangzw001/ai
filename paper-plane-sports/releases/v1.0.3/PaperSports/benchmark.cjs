// Run in the project root. One player line per wind, all four tiers share it.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
for(let n of ['core','paper','club','tour','progress'])vm.runInThisContext(fs.readFileSync('app/src/main/assets/'+n+'.js','utf8'));
global.record=f=>({t:f.t,dist:f.dist});
const r=rng(5907),N=Number(process.argv[2]||24),weather=Number(process.argv[3]||1);
const avg=a=>+(a.reduce((s,v)=>s+v,0)/a.length).toFixed(1);
const players=[[0,0,0],[1,1,1],[0,3,0],[0,3,1],[0,3,5],[2,3,1],[0,Tour.buildPlanes(3)[3],1]];
const tiers=Tour.tiers.map(()=>({distance:[[],[],[]],tally:players.map(()=>[0,0,0,0]),win:players.map(()=>0),solo:players.map(()=>0)}));
for(let trial=0;trial<N;trial++){
 const seed=1+Math.floor(r()*99991);
 const totals=tiers.map(()=>[0,0,0]),us=players.map(()=>0);
 for(let c=0;c<4;c++){
  const s=(seed+c*7717)%100003;
  const pts=players.map(([a,p,active],i)=>{
   const f=newThrow({item:typeof p==='number'?{p}:p,c,seed:s,weather,a,yaw:0,el:10,power:1,active});
   while(!f.done)integrate(f,1/120);us[i]+=score(f);return score(f)
  });
  tiers.forEach((runs,k)=>{
   const gen=Tour.plan(c,s,weather,k);let res;do{res=gen.next()}while(!res.done);
   const rivals=res.value.slice(1);
   rivals.forEach((op,j)=>{runs.distance[j].push(op.dist);totals[k][j]+=op.pts;assert.equal(op.pts,op.parts.reduce((s,x)=>s+x,0));assert.equal(op.opts.seed,s)});
   pts.forEach((p,i)=>runs.solo[i]+=Number(p>=Math.max(...rivals.map(x=>x.pts))))
  })
 }
 tiers.forEach((runs,k)=>us.forEach((p,i)=>{
   const pos=totals[k].filter(n=>n>p).length;
   runs.tally[i][pos]++;if(!pos)runs.win[i]++
 }))
}
console.log('4 seasons, weather',weather,'trials',N);
console.log('Player rows: Dart, Cat Lv1, Albatross off/Lv1/Lv5, Pitcher Lv1, original red wing Lv1');
for(let [k,v] of tiers.entries())console.log(Tour.tiers[k],JSON.stringify({avgMetres:v.distance.map(avg),champions:v.win,podiums:v.tally,stageWins:v.solo}));

