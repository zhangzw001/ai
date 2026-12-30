const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
let width=320;
const stub={open:false,showModal(){this.open=true},close(){this.open=false},querySelector(){return {}},clientWidth:390,clientHeight:844,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},lastChild:{},parentElement:{classList:{toggle(){}}},setAttribute(){},remove(){},addEventListener(){},append(){},getBoundingClientRect(){return {left:40,top:50,width,height:width}},setPointerCapture(){},closest(){},pause(){},play(){return Promise.resolve()}};
const ids={},document={body:stub,createElement:()=>({...stub}),documentElement:stub,getElementById:id=>ids[id]??={...stub},addEventListener(){}};
let closeAd,errorAd,calls=0,fail=false,instances=0;
const env={...stub,tap:{createRewardedVideoAd(o){
  instances++;assert.equal(o.orientation,"portrait");
  return {onClose(x){closeAd=x},onError(x){errorAd=x},async load(){if(fail)throw Error()},async show(){calls++}};
}}};
const ctx=vm.createContext({Audio:function(){return {...stub}},window:env,document,navigator:{},now:1001,performance:{now:()=>ctx.now},setTimeout:()=>0,clearTimeout(){},console,requestAnimationFrame(){},localStorage:{setItem(){},getItem(){return JSON.stringify({medals:[2,1,1,...Array(27).fill(0)],skin:1,level:1,home:{level:1,path:[0,4,8,12]},audio:false})}},getComputedStyle(){return {paddingTop:0,paddingBottom:0}},Restaurant(){return {layout(){},load(){},step(){},bump(){},spawn(){},render(){}}},matchMedia(){return {matches:false}},assert});
const read=f=>fs.readFileSync('tap-build/'+f,'utf8');
const code=Array.from(read('index.html').matchAll(/<script src="([^"]+)"/g),m=>m[1]).filter(f=>f!=='paint.js').map(read).join('\n');
const run=s=>vm.runInContext(s,ctx);
run(code);
run(`
assert.equal(level,1);assert.equal(path.join(),'0,4,8,12');
assert.equal(save.cafe.fish,29);
showShop(0);shopAction('buy0');assert.equal(tier(),1);shopAction('buy0');assert.equal(tier(),1);
let checked=0,steps=0,gestures=0;
function point(v,pid=1,type='pointerdown'){
 const r=$('board').getBoundingClientRect();
 return {type,pointerId:pid,pointerType:'touch',isPrimary:pid===1,button:0,preventDefault(){},
 clientX:r.left+(v%b.size+.5)*r.width/b.size,clientY:r.top+(Math.floor(v/b.size)+.5)*r.width/b.size};
}
function walk(i,kind){
  start(i,kind);let lim=72;
  while(!ending&&lim-->0){
    const h=Kitchen.hint(b,path);
    const a=point(h.kind==='flip'?path[0]:path.at(-1));
    down(a);
    if(h.kind==='move'){
      const q=point(h.target,1,'pointermove');drag(q);release({...q,type:'pointerup'});
    }else {assert.equal(h.kind,'flip');release({...a,type:'pointerup'})}
    gestures++;
  }
  assert(ending,kind+' '+i+' '+path.join());assert.equal(path.length,b.route.length);showWin(false);
}
function all(w){
  for(let i=0;i<90;i++)walk(i,'story');
  for(let i=0;i<36;i++)walk(i,'market');
}
function verify(o){
 const board=Kitchen.prepare(o);let p=[board.start],n=80;
 while(n-->0){
   const h=Kitchen.hint(board,p);
   if(h.kind==='flip'){p.reverse();continue}
   assert.equal(h.kind,'move');const a=Kitchen.move(board,p,h.target);
   assert(a?.path);steps++;p=a.path;
   if(a.kind==='finish')break;
 }
 assert.equal(p.at(-1),board.end);assert.equal(p.length,board.route.length);checked++;
}
[...ORDERS,...MARKET,...SPECIALS,...EXPRESS].forEach(verify);
for(let n=0;n<640;n++)verify(Kitchen.special(new Date(1780000000000+n*86400000).toISOString().slice(0,10)));
console.log('solutions',checked,steps);
`);
for(width of [286,323,360,406,520,702])run('all()');
run(`
assert.equal(nightsDone(),12);assert.equal(stars(),90);assert(save.cafe.night.every(x=>x===2));
for(let j=0;j<12;j++){street(j);shopAction('plate'+j);assert.equal(save.cafe.plate,j)}
console.log('gestures',gestures,'gold seals',save.cafe.night.length);
start(0);down(point(0));drag(point(3,1,'pointermove'));release(point(3,1,'pointercancel'));assert.equal(path.length,4);assert(!gesture);undo();assert.equal(path.at(-1),2);reset();
showShop(0);for(let i=0;i<3;i++)for(let j=0;j<3;j++)shopAction('buy'+i);assert.equal(rank(),2);assert.equal(tier(),9);
shopAction('theme1');assert.equal(save.cafe.theme,1);shopAction('hire1');const price=save.cafe.fish;shopAction('hire1');assert.equal(save.cafe.fish,price);
beginRush();settleDish(true,true);settleDish(true,true);pauseRush();let remain=round.remaining;now+=70000;resumeRush();assert.equal(round.deadline-now,remain);
cashout();home();for(let i=0;i<3;i++)shopAction('claim'+i);shopAction('chest');assert(ledger().chest);let count=save.cafe.fish;shopAction('chest');assert.equal(count,save.cafe.fish);
ledger().date='2001-01-01';assert(!ledger().chest);assert.equal(ledger().served,0);
save.medals.fill(0);save.medals[0]=1;save.bestServed=0;start(0);assert(!TapRewards.offer('gift',''));start(1);
`);
(async()=>{
const ask=t=>run("TapRewards.watch('"+t+"')"), used=t=>run("ledger().ads."+t),next=()=>ctx.now+=1800,money=()=>run('save.cafe.fish');
const before=money();
await Promise.all([ask('gift'),ask('gift')]);assert.equal(calls,1);assert.equal(used('gift'),0);closeAd({isEnded:false});assert.equal(used('gift'),0);
next();await ask('gift');closeAd({isEnded:true});closeAd({isEnded:true});assert.equal(used('gift'),1);assert.equal(money(),before+18);
next();fail=true;await ask('wood');assert.equal(used('wood'),0);assert.equal(run("TapRewards.active()"),false);
next();fail=false;await ask('wood');errorAd({errCode:'2004'});closeAd({isEnded:true});assert.equal(used('wood'),0);
next();await ask('wood');closeAd({isEnded:1});assert.equal(used('wood'),0);
next();await ask('wood');closeAd({isEnded:true});assert.equal(used('wood'),1);
next();await ask('trial');closeAd({isEnded:true});assert.equal(run('save.skin'),5);assert.equal(run('canWear(5)'),true);
run('save.cafe.trial.until=Date.now()-1;frame(now)');assert.equal(run('save.skin'),0);
next();await ask('gift');closeAd({isEnded:true});next();const n=calls;await ask('gift');assert.equal(calls,n);assert.equal(used('gift'),2);
run('beginRush()');next();await ask('wood');assert.equal(calls,n);assert.equal(instances,1);
console.log('PASS economy, save import, timers, album, unlocks, trial, simulated ad delivery/failure/caps');
})().catch(e=>{console.error(e);process.exitCode=1})
