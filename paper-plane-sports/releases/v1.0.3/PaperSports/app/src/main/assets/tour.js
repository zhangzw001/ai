'use strict';
// A tour round is determined entirely by its field, weather and seed. No player stats enter the search.
const Tour=(()=>{
 const names=['我','山雀队','白帆队','凌云'];
 const tiers=['轻松','标准','进阶','王牌'];
 function buildPlanes(tier=1){
   const albatross=Origami.preset(3);
   if(tier>=2)albatross[albatross.length-1]=[0,105,0,45];
   if(tier<2)return [null,Origami.copy({name:'子弹号',p:0,k:2,trim:0,gsm:80}),
     Origami.copy({name:'风铃猫',p:1,k:1,trim:0,gsm:80}),
     Origami.copy({name:'信天翁·赤霞',teamWing:true,p:3,k:0,trim:0,gsm:tier===1?80:100,folds:albatross})];
   return [null,Origami.copy({name:'风铃猫',p:1,k:2,trim:2,gsm:70}),
     Origami.copy({name:'信天翁',p:3,k:1,trim:0,gsm:70}),
     Origami.copy({name:'信天翁·赤霞',teamWing:true,p:3,k:0,trim:0,gsm:tier===2?100:60,folds:albatross})]
 }
 function* plan(c,seed,weather,tier=1){
   const items=buildPlanes(tier),team=[null];
   const field=courses[c],wind=windAt(field,seed,0,field.h,0,0,weather);
   const cross=clamp(-wind.wx*3,-9,9);
   // Estimate the most buoyant lane near the first thermal, then try straight and offset launches.
   let bestUp=-Infinity,lane=0;
   for(let x=-12;x<=12;x+=2){
     let lift=0;
     for(let z=16;z<=40;z+=4)lift+=windAt(field,seed,x,6,z,z/9,weather).up;
     if(lift>bestUp){bestUp=lift;lane=x}
   }
   const steer=clamp(cross+lane*1.4,-18,18);
   // Lower tiers commit to one launch. Seeded release errors are fixed before
   // the player's throw. Restarts and replays use the very same parameters.
   const rand=rng(Math.imul(seed,42179)+1412837+c*371);
   const spread=w=>(rand()*2-1)*w;
   for(let k=1;k<=3;k++){
     const item=items[k],body=glider(item);
     const casual=tier===0;
     const launch=casual?
       [null,[21,10,19,.55,.13],[20,9,17,.55,.13],[22,9,16,.55,.13]][k]:
       tier===1?[null,[16,7,13,.82,.10],[15,7,11,.86,.10],[15,7,9,.79,.12]][k]:
       [null,[14,6,11,.84,.08],[16,6,10,.80,.10],[15,6,8,.86,.10]][k];
     const attempts=tier<3?[[Math.round(launch[0]+spread(launch[1])),(k===1?2:cross)+spread(launch[2]),Math.round((launch[3]+spread(launch[4]))*100)/100]]:
       k===1?[[14,1,.91]]:k===2?[[11,cross,.96],[16,steer,1]]:
       [[10,0,1],[14,steer,1],[7,cross-6,.98],[18,cross+6,1],[11,cross,1],[9,steer*.52,.96]];
     let best=null;
     for(let [el,yaw,power] of attempts){
       const opts={c,seed,weather,a:(casual?[0,1,0,5]:[0,1,4,5])[k],p:item.p,body,tech:tier===3?[-1,-1,3,1][k]:-1,el,yaw:Math.round(yaw*10)/10,power};
       const f=newThrow(opts),track=k===3?[record(f)]:null;
       let step=0;
       while(!f.done){
         integrate(f,1/120);step++;
         if(track&&(step%4===0||f.done))track.push(record(f));
         if(step%480===0)yield;
       }
       let pts=score(f);
       if(!best||pts>best.pts)best={item,track,body,opts,pts,t:f.t,dist:f.dist,rolls:f.rolls,climb:climb(f),parts:flightPoints(f)};
       // For weak or turbulent launches also refine the best heading on both sides.
       if(k===3&&attempts.length===6&&el===9&&best.dist<155){
         const a=best.opts;
         attempts.push([a.el+2,a.yaw-3.5,1],[Math.max(5,a.el-2),a.yaw+3.5,1])
       }
     }
     team.push(best)
   }
   return team
 }
 // Amortise real, fixed-step trials over the time the player spends in the ready room.
 function prepareRound(ss,c,seed,weather){
   const key=[c,seed,weather,ss.tier].join('/');
   if(ss.grid?.key===key)return ss.grid;
   const work=plan(c,seed,weather,ss.tier);
   const grid=ss.grid={key,team:null,finish:()=>advance(true)};
   function advance(now=false){
     if(grid.team||ss.grid!==grid||session!==ss)return;
     const start=performance.now();
     do{
       const next=work.next();
       if(next.done){grid.team=next.value;return grid.team}
     }while(now||performance.now()-start<7);
     requestAnimationFrame(()=>advance())
   }
   requestAnimationFrame(()=>advance());
   return grid
 }
 function at(team,t,c){
   if(!team)return null;
   const leader=team[3];
   return sampleRun(leader.track,t,c,leader.body)
 }
 return {names,plan,prepareRound,at,buildPlanes,tiers}
})();
