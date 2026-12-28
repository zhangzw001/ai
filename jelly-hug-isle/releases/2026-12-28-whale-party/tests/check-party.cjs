'use strict';
const S=require(process.cwd()+'/shoal.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const clone=v=>JSON.parse(JSON.stringify(v));
const stamp=Date.UTC(2026,11,28)/86400000
let moves=0,chains=0,waves=0,bonus=0,dayRuns=0;
function check(s,choices=[],log=false){
 const trace=[];
 assert.ok(S.hasMove(s.cells));
 while(S.state(s)==='pick'||S.state(s)==='playing'){
   if(S.state(s)==='pick'){
     const k=s.perks.length;
     assert.equal(s.used,4*(k+1));
     assert.equal(S.play(s,[1,2,3]),null);
     assert.equal(S.select(s,3-k*3),false);
     assert.ok(S.select(s,choices[k]));
     assert.equal(S.select(s,choices[k]),false);
     if(log)trace.push({pick:choices[k]})
     continue
   }
   const pre=clone(s);
   const a=S.hint(s,S.available(s));
   assert.ok(a)
   assert.deepEqual(s,pre)
   assert.ok(!a.isWave?S.legal(s,a.path,a.ring):S.available(s))
   const params=[a.path,a.ring,a.whale]
   if(a.isWave){ waves++; if(s.used===s.limit)bonus++ }
   else if(a.ring)chains++;
   const redo=clone(pre)
   const b=S.play(s,...params)
   assert.deepEqual(S.play(redo,...params),b)
   assert.deepEqual(s,redo)
   assert.equal(b.removed.length,new Set(b.removed).size);
   assert.equal(b.score,s.score-pre.score);
   assert.equal(b.value,s.got-pre.got);
   assert.equal(s.used,pre.used+Number(!a.isWave));
   assert.equal(s.cells.length,36);
   assert.ok(s.foam.every(v=>v>=0&&v<=2));
   assert.ok(S.hasMove(s.cells));
   assert(s.whales<=s.used+1&&s.used<=s.limit);
   assert(s.cells.every(v=>v.c>=0&&v.c<=5));
   if(s.kind==='foam')assert.equal(s.foam.reduce((v,u)=>v+u,0)+s.got,s.goal)
   if(log)trace.push([a.isWave?'W':a.ring?'R':'C',a.isWave?[a.whale]:[...a.path,a.ring?a.path[0]:a.path.at(-1)],s.used,s.score])
   moves++;
 }
 if(s.index!==-1){
   assert.equal(S.state(s),'win','level '+(s.index+1));
   assert.equal(S.award(s),3,'level '+(s.index+1))
 } else {
   assert.equal(S.state(s),'end');
   assert.deepEqual(s.perks,choices)
   assert.equal(s.used,12)
   assert.equal(S.award(s),0)
   dayRuns++;
 }
 assert.equal(S.play(s,[],false,0),null)
 assert.equal(S.hint(s),null)
 if(log)console.log(JSON.stringify(trace))
}
let a=S.newGame(0),first=clone(a);
for (const p of [[7,14],[0,3,9],[14,15,14],[7,9,14]])assert.equal(S.play(a,p),null)
assert.equal(S.play(a,[],false,0),null)
assert.deepEqual(a,first)
assert.equal(S.play(a,[14,15,21,20],true).removed.length,9)
assert.equal(a.mana,18)
assert.equal(S.play(a,[],false,6).removed.length,17)
assert.equal(a.got,26)
assert.equal(S.play(a,[3,9,15,22,28]).score,96)
assert.equal(S.award(a),3);
assert.equal(a.used,2);assert.equal(a.score,500);
for(let rem=0;rem<=2;rem++)assert.equal(S.award({...a,used:a.limit-rem}),rem+1)
let last={...first,used:first.limit,mana:18}
assert.equal(S.state(last),'playing')
assert.equal(S.play(last,[14,15,21]),null)
assert.ok(S.play(last,[],false,7))
assert.equal(S.state(last),'lost')
assert.equal(S.award(last),0)
for(let i=0;i<S.stages.length;i++)check(S.newGame(i))
for(let i=0;i<9;i++){
 const day=stamp+i;
 assert.deepEqual(S.newGame(-1,day),S.newGame(-1,day));
 assert.notDeepEqual(S.newGame(-1,day).cells,S.newGame(-1,day+1).cells);
 for(let a=0;a<3;a++)for(let b=3;b<6;b++)check(S.newGame(-1,day),[a,b],i===0&&a===1&&b===3)
}
console.log({perfectPartyLevels:S.stages.length,moves,chains,waves,bonus,dayRuns})
const doc=fs.readFileSync(__dirname+'/../build/果冻抱抱岛-鲸鱼派对-H5.html','utf8');
for(const [,script] of doc.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(script);
assert(!doc.includes('trial0.html')&&!doc.includes('bubble-mobile-page')&&!doc.includes('http://')&&!doc.includes('https://'));
console.log('Standalone script check passed')
