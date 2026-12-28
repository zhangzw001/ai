'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=process.cwd()+'/'
const T=require(dir+'tide.js'),S=require(dir+'starlight.js')
const levels=new Function(fs.readFileSync('night.js','utf8')+';return StarIslands')()
let stars=0,sea=0,cases=0,fullWithoutClear=0,clearsWithoutFull=0,denied=0
let all=0, routesWithStars=0
const walks=[]
function actualMotion(trace,cells){
  let bits=0
  for(const step of trace)for(const {from,to} of step.motion){
    const width=Math.sqrt(step.before.length)
    const delta=to-from,unit=Math.sign(delta)*(Math.abs(delta)>=width?width:1)
    if(!unit)continue
    for(let at=from;at!==to;){
      at+=unit
      if(cells.includes(at))bits|=1<<cells.indexOf(at)
    }
  }
  return bits
}
for(const [i,[initial,cells,par]] of levels.entries()){
  const graph=S.build(initial,cells)
  assert.equal(graph.par,par)
  assert.equal(graph.full,(1<<cells.length)-1)
  const best=graph.route(initial,0)
  assert.equal(best.length,par)
  let state=initial,mask=0
  for(const direction of best){
    const steps=[]
    const result=T.slide(state,+direction,steps)
    const crossed=actualMotion(steps,cells)
    assert.equal(crossed,S.crossings(steps,cells))
    mask|=crossed; state=result
  }
  assert(T.cleared(state))
  assert.equal(mask,graph.full)
  sea+=cells.length
  stars+=S.score(state,mask,graph.full,par,par)
  for(let extra=-1;extra<=5;extra++){
    if(par+extra<1)continue
    const n=par+extra
    assert.equal(S.score(state,mask,graph.full,n,par),extra<=0?3:extra<=2?2:1)
    assert.equal(S.score(initial,mask,graph.full,n,par),0)
    for(let m=0;m<graph.full;m++){
      assert.equal(S.score(state,m,graph.full,n,par),0)
      cases++
    }
    cases+=2
  }
  const positions=new Map([[initial+0,[initial,0]]])
  const solutionLengths={}
  for(const [key,[b,m]] of positions){
    const path=graph.route(b,m)
    if(T.cleared(b)){
      if(m!==graph.full){
        assert.equal(path,undefined);clearsWithoutFull++
        assert.equal(S.score(b,m,graph.full,par,par),0)
      }
      continue
    }
    if(m===graph.full){
      fullWithoutClear++
      assert.equal(S.score(b,m,graph.full,par,par),0)
    }
    for(let d=0;d<4;d++){
      const steps=[]
      const next=T.slide(b,d,steps)
      if(next===b)continue
      const crossed=actualMotion(steps,cells)
      assert.equal(crossed,S.crossings(steps,cells))
      const found=m|crossed
      if(!positions.has(next+found))positions.set(next+found,[next,found])
      if(path!==undefined&&graph.route(next,found)===undefined)denied++
    }
  }
  assert.equal(positions.size,graph.size)
  all+=positions.size
  let current=[[initial,0,'']]
  for(let k=1;k<=par+4;k++){
    const nexts=new Map()
    for(const [pos,m,moves] of current)for(let d=0;d<4;d++){
      let steps=[]
      const b=T.slide(pos,d,steps)
      if(b===pos)continue
      const fm=m|S.crossings(steps,cells)
      if(graph.route(b,fm)===undefined)continue
      if(T.cleared(b)){
        assert(k>=par)
        const score=S.score(b,fm,graph.full,k,par)
        assert.equal(score,k===par?3:k<=par+2?2:1)
        if(!solutionLengths[k])solutionLengths[k]=moves+d
        routesWithStars++
      }else if(!nexts.has(b+fm))nexts.set(b+fm,[b,fm,moves+d])
    }
    current=nexts.values()
  }
  walks.push({level:i+1,par,solutions:solutionLengths,items:cells.length})
}
assert.equal(levels.length,48)
assert.equal(stars,144)
assert.equal(sea,157)
assert.equal(S.grade(undefined,5),0)
assert.equal(S.grade(0,5),0)
assert.equal(S.grade(14,11),1)
console.log({levels:levels.length,stars,sea,cases,all,fullWithoutClear,clearsWithoutFull,denied,routesWithStars})
console.log(walks.slice(0,3),walks[6],walks[25],walks[47])
fs.writeFileSync(__dirname+'/../build/walks.json',JSON.stringify(walks,null,2))

