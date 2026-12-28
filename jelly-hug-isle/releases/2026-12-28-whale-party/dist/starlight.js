/* Starfish sit on the seabed. A jelly can collect one at any point in a
   slide, including the second or third wave of the same swipe. */
const Starlight = (() => {
  const tide = typeof Tide === 'undefined' ? require('./tide.js') : Tide;
  // Night scores use a fixed two-move grace range, including on long boards.
  function grade(moves, target){
    if(!Number.isSafeInteger(moves)||moves<1)return 0;
    return moves<=target?3:moves<=target+2?2:1;
  }
  function score(board,mask,full,moves,target){
    return tide.cleared(board)&&mask===full?grade(moves,target):0;
  }
  function crossings(steps, places){
    const side=Math.sqrt(steps[0].before.length);
    let bits=0;
    for(const step of steps){
      step.stars=[];
      for(let j=0;j<places.length;j++){
        const cell=places[j],flag=1<<j;
        if(bits&flag)continue;
        let first=Infinity;
        for(const {from,to} of step.motion){
          if(from===to || cell===from || cell<Math.min(from,to) || cell>Math.max(from,to))continue;
          if(Math.floor(from/side)===Math.floor(to/side)){
            if(Math.floor(cell/side)!==Math.floor(from/side))continue;
          } else if(cell%side!==from%side)continue;
          first=Math.min(first,(cell-from)/(to-from));
        }
        if(first===Infinity)continue;
        bits|=flag;
        step.stars.push({cell,flag,first});
      }
    }
    return bits;
  }
  function key(board,collected){return board+collected}
  function build(board,places,limit=5000){
    const complete=(1<<places.length)-1;
    const boards=new Map(),states=new Map(),queue=[],goals=[];
    function intern(current,mask){
      const id=key(current,mask);
      if(!states.has(id)){
        const entry={current,mask,previous:[],distance:Infinity,direction:-1};
        states.set(id,entry);queue.push(entry);
      }
      return states.get(id);
    }
    const root=intern(board,0);
    for(let i=0;i<queue.length;i++){
      if(queue.length>limit)return null;
      const here=queue[i];
      if(tide.cleared(here.current)){
        if(here.mask===complete){here.distance=0;goals.push(here)}
        continue;
      }
      if(!boards.has(here.current)){
        const edges=[];
        for(let d=0;d<4;d++){
          const steps=[],next=tide.slide(here.current,d,steps);
          if(next!==here.current)edges.push({next,dir:d,bits:crossings(steps,places)});
        }
        boards.set(here.current,edges);
      }
      for(const edge of boards.get(here.current)){
        const next=intern(edge.next,here.mask|edge.bits);
        next.previous.push([here,edge.dir]);
      }
    }
    // A reverse search computes every hint and detects unwinnable swipes.
    for(let i=0;i<goals.length;i++){
      const here=goals[i];
      for(const [prior,dir] of here.previous){
        if(prior.distance!==Infinity)continue;
        prior.distance=here.distance+1;
        prior.direction=dir;
        goals.push(prior);
      }
    }
    const routes=new Map();
    for(const entry of goals){
      if(!entry.distance){routes.set(key(entry.current,entry.mask),'');continue}
      const edge=boards.get(entry.current).find(e=>e.dir===entry.direction);
      routes.set(key(entry.current,entry.mask),entry.direction+routes.get(key(edge.next,entry.mask|edge.bits)));
    }
    return {
      route:(current,mask)=>routes.get(key(current,mask)),
      par:root.distance, size:queue.length, solvable:routes.size,
      full:complete
    };
  }
  return {build,crossings,grade,score};
})();
if(typeof module==='object'&&module.exports)module.exports=Starlight;
