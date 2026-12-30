"""Count Canvas 2D painting commands from 480 real render ticks. No FPS claims."""
from qa import E,b,p,pw,errs,srv,load,printv,plat
try:
 p.add_init_script("""(()=>{let seed=5419;Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)})()""")
 load()
 result=E("""()=>{
  Jade52.go();Jade52.ready();
  let d=lensQA(),tally={},frames=[];
  let oldRandom=Math.random,seed=359;
  Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  const proto=CanvasRenderingContext2D.prototype;
  for(let key of ['drawImage','stroke','fill','fillText','strokeText','fillRect']){
   let f=proto[key];tally[key]=0;
   proto[key]=function(...args){tally[key]++;return f.apply(this,args)}
  }
  let count=()=>Object.values(tally).reduce((a,v)=>a+v,0);
  for(let n=0;n<480;n++){
   if(n===108)Jade52.cast(1);
   if(n===375)Jade52.cast(2);
   let start=count();qaTick();draw();frames.push(count()-start)
  }
  Math.random=oldRandom;
  return [count(),count()/480,frames.sort((a,b)=>a-b)[455],tally,[d.bossHP,d.hp,d.hits,d.parry,d.combo,d.shots.length]]
 }""")
 printv("draw totals / average / p95 / commands / encounter",result)
 assert not errs
finally:
 printv("errors",errs[:2]);b.close();pw.stop();srv.shutdown()
