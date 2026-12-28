/* Turn-based island party. A saved run contains its own deterministic source of refills. */
const Shoal=(()=>{
  'use strict';
  const W=6,ids=Array.from({length:36},(_,i)=>i);
  const x=i=>i%W,y=i=>Math.floor(i/W);
  const adj=(a,b)=>a!==b&&Math.abs(x(a)-x(b))<=1&&Math.abs(y(a)-y(b))<=1;
  const friends=ids.map(i=>ids.filter(j=>adj(i,j)));
  const fruit=['草莓','芒果','蓝莓','葡萄','青果','蜜桃'];
  const areas=['蜜糖浅湾','泡泡群岛','珊瑚花园','鲸歌海峡'];
  const colors=[0,1,2,4,3,5];
  const stages=[
    // mission, target or pattern, turns, number of colors, fruit / number of starting sparks
    ['all',30,7,4,-1,0], ['fruit',20,8,4,1,1], ['foam','heart',10,4,-1,1],
    ['all',55,9,4,-1,2], ['foam','corners',9,4,-1,1], ['score',1360,10,4,-1,2],
    ['fruit',16,10,5,2,1], ['foam','wave',9,5,-1,2], ['spark',5,9,5,-1,3],
    ['foam','bow',10,5,-1,1], ['all',79,10,5,-1,2], ['foam','whale',11,5,-1,1],
    ['foam','crown',10,5,-1,1], ['fruit',21,10,5,3,2], ['spark',7,11,5,-1,2],
    ['foam','reef',11,5,-1,2], ['score',1830,11,5,-1,2], ['foam','anchor',12,5,-1,1],
    ['fruit',21,11,6,5,1], ['foam','cross',12,6,-1,2], ['all',94,12,6,-1,3],
    ['spark',8,12,6,-1,3], ['score',2010,13,6,-1,2], ['foam','treasure',14,6,-1,2]
  ];
  const shapes={
    heart:'011110/111111/011110/001100/000000/000000',
    corners:'110011/110011/000000/000000/110011/110011',
    wave:'000000/011001/111111/100110/011001/100110',
    bow:'110011/111111/011110/011110/111111/110011',
    whale:'000010/001011/011111/111111/111110/011100',
    crown:'100001/110011/121121/112211/111111/000000',
    reef:'010010/120021/121121/011110/111111/122221',
    anchor:'002200/012210/001100/201102/211112/022220',
    cross:'210012/121121/012210/012210/121121/210012',
    treasure:'111111/122221/211112/212212/122221/111111'
  };
  const perks=[
    ['潮汐召唤','立刻充满能量，之后只需 12 点','whale'],
    ['闪电双生','连 4 个或成环，生成两颗闪电','bolt'],
    ['金色光环','每次成环额外获得 220 分','ring'],
    ['深海雷暴','闪电的爆炸范围扩大到 5 × 5','bolt'],
    ['十字巨浪','鲸鱼冲浪额外冲过两条斜线','whale'],
    ['甜蜜加分','之后每消除一只，多得 8 分','heart']
  ];
  const has=(s,p)=>s.perks.includes(p);
  const capacity=s=>has(s,0)?12:18;
  const available=s=>s.mana>=capacity(s);
  function info(index){
    if(index===-1)return {kind:'daily',limit:12,n:5,goal:0,color:-1,sparks:2,foam:ids.map(()=>0)};
    const [kind,value,limit,n,color,sparks]=stages[index];
    const foam=kind==='foam'?[...shapes[value].replaceAll('/','')].map(Number):ids.map(()=>0);
    return {kind,limit,n,color,sparks,goal:kind==='foam'?foam.reduce((a,b)=>a+b,0):value,foam};
  }
  function rand(s){
    s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;
    return s.seed/4294967296;
  }
  function pick(s,a){return a[Math.floor(rand(s)*a.length)]}
  function randomColor(s){return colors[Math.floor(rand(s)*s.n)]}
  function attach(s,where){
    const cell=s.cells[where];
    cell.b=true;
    // A fresh spark needs company. Prefer colors already next to it.
    let match=friends[where].find(i=>s.cells[i].c===cell.c);
    if(match===undefined)cell.c=s.cells[pick(s,friends[where])].c;
  }
  function newGame(index,stamp=0,variant=0){
    const stage=info(index),daily=index===-1;
    const layout=({1:4,6:4,8:3,14:5,19:3,21:6,23:7})[index]||0;
    const seed=((daily?Math.imul(stamp,32173):Math.imul(index+700,18433))+20741+(layout+variant)*2311)>>>0;
    const s={v:1,index,stamp:daily?stamp:0,seed,variant,...stage,cells:[],used:0,got:0,mana:0,score:0,perks:[],rings:0,blasts:0,biggest:0,whales:0,chain:0,peak:0};
    for(let i=0;i<36;i++)s.cells.push({c:randomColor(s),b:false});
    if(index===0){
      // A visible four-berry loop gives a player a spectacular first move.
      const start='214124'+'402041'+'110021'+'240042'+'012140'+'404112';
      s.cells=[...start].map(c=>({c:Number(c),b:false}));
      s.mana=9;
    }else{
      const loop=index===1||daily||index%6===0;
      if(loop){
        const q=7+Math.floor(rand(s)*3)*6+Math.floor(rand(s)*3), c=index===1?1:randomColor(s);
        for(const d of [0,1,6,7])s.cells[q+d].c=c;
      }
      for(let i=0;i<stage.sparks;i++)attach(s,pick(s,ids.filter(j=>!s.cells[j].b)));
    }
    playable(s);
    return s;
  }
  function hasMove(cells){return ids.some(i=>friends[i].filter(j=>cells[j].c===cells[i].c).length>=2)}
  function playable(s){
    if(hasMove(s.cells))return false;
    for(let i=0;i<12;i++){
      for(let j=35;j>0;j--){
        const k=Math.floor(rand(s)*(j+1));
        [s.cells[k],s.cells[j]]=[s.cells[j],s.cells[k]];
      }
      if(hasMove(s.cells))return true;
    }
    for(const j of [14,15,21])s.cells[j].c=s.cells[20].c;
    return true;
  }
  function legal(s,path,ring=false){
    if(path.length<(ring?4:3)||new Set(path).size!==path.length)return false;
    if(ring&&!adj(path[0],path[path.length-1]))return false;
    return path.every((j,i)=>s.cells[j]&&s.cells[j].c===s.cells[path[0]].c&&(!i||adj(j,path[i-1])));
  }
  function state(s){
    if(s.index!==-1&&s.got>=s.goal)return 'win';
    if(s.used>=s.limit&&!available(s))return s.index===-1?'end':'lost';
    if(s.index===-1&&s.perks.length<2&&s.used>=4*(s.perks.length+1))return 'pick';
    return 'playing';
  }
  function select(s,p){
    if(state(s)!=='pick'||!Number.isInteger(p)||p<0||p>5||Math.floor(p/3)!==s.perks.length)return false;
    s.perks.push(p);if(p===0)s.mana=capacity(s);
    return true;
  }
  const cross=(i,k,diagonals)=>x(i)===x(k)||y(i)===y(k)||diagonals&&Math.abs(x(i)-x(k))===Math.abs(y(i)-y(k));
  function preview(s,path,ring=false,whale=-1){
    const isWave=whale!==-1;
    if(state(s)!=='playing')return null;
    if(isWave?(!available(s)||!ids.includes(whale)):(s.used>=s.limit||!legal(s,path,ring)))return null;
    const hit=new Set(isWave?ids.filter(i=>cross(i,whale,has(s,4))):ring?ids.filter(i=>s.cells[i].c===s.cells[path[0]].c):path);
    const sparks=[];
    for(const i of hit)if(s.cells[i].b){
      sparks.push(i);
      if(has(s,3)){
        for(const k of ids)if(Math.abs(x(i)-x(k))<=2&&Math.abs(y(i)-y(k))<=2)hit.add(k);
      }else for(const k of friends[i])hit.add(k);
    }
    const removed=[...hit],cnt=removed.length;
    const combo=isWave?s.chain:cnt>=5?Math.min(s.chain+1,5):0;
    const cast=isWave?0:ring||path.length>=(has(s,1)?4:5)?(has(s,1)?2:1):0;
    const score=cnt*(has(s,5)?18:10)+Math.max(0,path.length-3)*14+(ring?(has(s,2)?300:80):0)+sparks.length*50+Math.max(0,combo-1)*18;
    const value=s.kind==='fruit'?removed.filter(i=>s.cells[i].c===s.color).length:
                s.kind==='foam'?removed.filter(i=>s.foam[i]).length:
                s.kind==='spark'?sparks.length:s.kind==='score'||s.kind==='daily'?score:cnt;
    return {removed,ring,isWave,whale,sparks,score,value,combo,cast,path:path.slice()};
  }
  function play(s,path,ring=false,whale=-1){
    const a=preview(s,path,ring,whale);
    if(!a)return null;
    const before=s.cells,removed=new Set(a.removed),cells=Array(36),from=Array(36),newborn=[];
    for(const cell of removed)if(s.foam[cell])s.foam[cell]--;
    if(a.isWave){s.mana=0;s.whales++}
    else{s.used++;s.mana=Math.min(capacity(s),s.mana+removed.size)}
    s.chain=a.combo;s.peak=Math.max(s.peak,s.chain);
    s.score+=a.score;s.got+=a.value;s.rings+=Number(ring);
    s.blasts+=a.sparks.length;s.biggest=Math.max(s.biggest,removed.size);
    for(let col=0;col<W;col++){
      let row=W-1;
      for(let r=W-1;r>=0;r--){
        const i=r*W+col;
        if(removed.has(i))continue;
        const at=row--*W+col;
        cells[at]={...before[i]};from[at]=r;
      }
      const space=row+1;
      while(row>=0){
        const at=row*W+col;
        cells[at]={c:randomColor(s),b:false};from[at]=row-space;
        newborn.push(at);row--;
      }
    }
    s.cells=cells;
    const created=[];
    for(let k=0;k<a.cast;k++){
      const options=newborn.filter(j=>!s.cells[j].b);
      if(!options.length)break;
      const place=options.find(j=>x(j)===x(path[k?0:path.length-1]))??pick(s,options);
      attach(s,place);created.push(place);
    }
    const mixed=playable(s);
    return {...a,from,created,mixed};
  }
  function award(s){
    if(s.index<0||state(s)!=='win')return 0;
    return Math.min(3,1+s.limit-s.used);
  }
  function hint(s,wave=false){
    let best=null,quality=-1,visits=0;
    function consider(path,ring=false,whale=-1){
      const a=preview(s,path,ring,whale);if(!a)return;
      const weight=s.kind==='daily'||s.kind==='score'?0:s.kind==='spark'?16:s.kind==='all'?1:3;
      const val=a.score+weight*Math.min(s.goal-s.got,a.value)*37+a.cast*30;
      if(val>quality){quality=val;best=a}
    }
    if(wave||s.used>=s.limit){
      if(available(s))for(const k of ids)consider([],false,k);
      return best;
    }
    function visit(path){
      if(++visits>200)return;
      const tail=path[path.length-1];
      if(path.length>=3)consider(path);
      if(path.length>=4&&adj(path[0],tail))consider(path,true);
      if(path.length===9)return;
      for(const j of friends[tail]){
        if(s.cells[j].c===s.cells[tail].c&&!path.includes(j))visit([...path,j]);
      }
    }
    for(const j of ids){visits=0;visit([j])}
    return best;
  }
  return {newGame,info,legal,preview,play,state,award,select,hint,hasMove,available,capacity,areas,perks,fruit,adj,x,y,stages};
})();
if(typeof module==='object'&&module.exports)module.exports=Shoal;

