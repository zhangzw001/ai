// Reproducible active-player long-horizon simulation. No injected disciples, realm levels,
// currencies, drops, HP, wins, ages or world time. The policy uses actual game buttons.
// Standard integration .025; optional coarse .125 for long accelerated stress, declared in output.
// In long mode suppress routine serialization only, then take real checkpoint saves.
const {make}=require('../tests/helpers/player-harness'),fs=require('fs');
const seed=Number(process.env.SEED||42),years=Number(process.env.YEARS||5000),dt=Number(process.env.DT||.125),stepYears=Number(process.env.STEP_YEARS||5),out=process.env.SIM_OUTPUT;
const resume=process.env.RESUME_SAVE?fs.readFileSync(process.env.RESUME_SAVE,"utf8"):null;const g=make(seed,resume?{yun_deep19:resume}:null);let checks=[1,300,1000,5000].filter(n=>n<=years&&n>=g.run("G.year")),lastHeartbeat=0,samples=[],errors=[],actions={},events=[],lastMajor=-1,lastWorld=0,lastGrade=-1,riftVictory=0,lastCrossYear=-999;
const J=x=>JSON.parse(g.run('JSON.stringify('+x+')')),R=x=>g.run(x),has=cmd=>g.options().some(b=>b.cmd===cmd&&!b.disabled);
function click(cmd){if(!has(cmd))return false;g.click(cmd);actions[cmd.split('(')[0]]=(actions[cmd.split('(')[0]]||0)+1;return true}
function close(){if(R('riftActive14')){if(R('riftState14().lootPending14'))click('closeRiftLoot14()');if(!click('riftLeave14()'))click('resumeRift14()');if(R('riftActive14')&&!R('riftState14().battle'))R('resumeRift14()')}if(R('modal'))click('closePanel()')}
function menu(cmd){close();if(!click('hub()'))return false;return click(cmd)}
function waitTime(sec,delta=dt){while(sec>1e-8){let chunk=Math.min(30,sec);g.wait(chunk,delta);sec-=chunk}}
function invariant(){
 let bad=J(`(()=>{let bad=[],v=G.stoneWallet14||[];if(!v.every(n=>Number.isSafeInteger(n)&&n>=0)||G.cash!==v.reduce((n,q,i)=>n+q*stoneValues14[i],0))bad.push('wallet');for(let k of ['cash','herb','ore','core','scroll','insight','fortune19'])if(!Number.isFinite(G[k])||G[k]<0)bad.push(k);
 if(new Set(G.queue).size!==G.queue.length)bad.push('duplicate queue');let ids=G.fronts.flatMap(f=>f.team).concat((G.patrolWorlds23||[]).filter(p=>p?.front?.team?.length).flatMap(p=>p.front.team));if(new Set(ids).size!==ids.length)bad.push('duplicate expedition');if(G.veinGuards14.some(i=>ids.includes(i)))bad.push('guard expedition');
 for(let h of G.people){if(!Number.isFinite(h.hp)||!Number.isFinite(h.xp)||h.xp<0||h.xp>limit(h)||h.sub<0||h.sub>2)bad.push('hero '+h.i);if(!h.fallen&&h.world===0&&!G.link14&&(h.lv>4||h.lv===4&&h.sub>0))bad.push('human cap '+h.i)}
 if(G.hoard.some((n,i)=>catalog[i]?.t&&(n>1||n>0&&G.worldFactions28?.relics?.[i])))bad.push('named unique');return bad})()`);
 if(bad.length)throw Error(bad.join(';'));
}
function sample(){
 const s=J(`(()=>{let live=G.people.filter(h=>!h.fallen),byRealm=Array.from({length:12},(_,lv)=>live.filter(h=>h.lv===lv).length),byWorld=[0,1,2].map(w=>live.filter(h=>(h.world||0)===w).length),d=[0,1,2].map(p=>rankRegion27(p));return {year:G.year,time:Math.round(G.time),living:live.length,dead:G.people.length-live.length,generations:G.people.reduce((n,h)=>n+(h.rounds||0),0),passed:G.people.reduce((n,h)=>n+(h.passed||0),0),maxRank:Math.max(-1,...live.map(step11)),strongest:live.slice().sort((a,b)=>step11(b)-step11(a)||b.xp/limit(b)-a.xp/limit(a)).slice(0,3).map(h=>({name:names(h.i),stage:stage(h),age:h.bio.age,xp:h.xp,need:limit(h),grade:h.bio.grade,world:h.world,mode:h.mode,reason:block14(h)})),byRealm,byWorld,open:G.open,link:!!G.link14,node:!!G.node14,grade:d.map(x=>x?.grade||0),fame:d.map(x=>x?.fame||0),wins:G.wins,stone:[...G.stoneWallet14],mined:G.vein14.total.slice(),cash:G.cash,materials:{herb:G.herb,ore:G.ore,core:G.core,jade:G.jade,quench:G.quench,pieces:[...G.pieces]},books:Object.keys(G.shelf14).length,named:catalog.reduce((n,a)=>{if(G.hoard[a.id]>0)n[a.t]++;return n},[0,0,0]),items:Object.keys(G.catalog).length,fortune:G.fortune19,guards:G.veinGuards14.length,riftWins:(G.riftMap14?.wins||[]).reduce((a,b)=>a+b,0),gaps:rankRequirements14().list.filter(x=>x.have<x.need).map(x=>[x.name,x.have,x.need]),worldActivity:G.worldFactions28?{relics:Object.keys(G.worldFactions28.relics).length,events:G.worldFactions28.realms.map(r=>r.factions.reduce((a,f)=>[a[0]+f.wars,a[1]+f.clears,a[2]+f.lessons],[0,0,0]))}:null,npcMax:[0,1,2].map(p=>Math.max(-1,...G.npcs15.filter(n=>n.world===p).map(step11))),log:G.log.slice(0,4)}})()`);
 return s;
}
function milestone(){let s=sample();if(s.maxRank>lastMajor){lastMajor=s.maxRank;events.push({year:s.year,kind:'realm',rank:s.maxRank,top:s.strongest[0]})}if(s.open>lastWorld){lastWorld=s.open;events.push({year:s.year,kind:'world',open:s.open})}let n=s.grade.reduce((a,b)=>a+b,0);if(n>lastGrade){lastGrade=n;events.push({year:s.year,kind:'sect',grade:s.grade})}return s}
function mine(){
 if(!R('G.stoneWallet14[0]<Math.max(480,rankReserve27()+120)'))return;
 if(menu('veinMenu14()')){
  click('mineVein14(0)');
  for(let j=0;j<15&&R('G.stoneWallet14[0]<Math.min(1200,rankReserve27()+200)&&G.stoneWallet14[1]>Math.max(15,veinReserve14(1)/3)');j++)if(!click('marketChange22(1)'))break;
 }close()
}
function focus(){
 let i=R('G.people.filter(h=>!h.fallen&&h.bio.grade>=3).sort((a,b)=>step11(b)-step11(a)||b.bio.bone+b.bio.mind-a.bio.bone-a.bio.mind)[0]?.i??-1');
 if(i<0||i===R('G.star'))return;
 if(menu('peopleMenu()')&&click('profile('+i+')'))click('favorite('+i+')');close();
}
function recruits(){
 let live=R('G.people.filter(h=>!h.fallen).length'),target=R('Math.min(18,10+rankHighest27()*2)');
 if(live>=target)return;
 if(R('G.people.some(h=>h.departed)')&&live<target-1){
  let i=R('G.people.filter(h=>h.departed).sort((a,b)=>b.lv-a.lv||b.bio.grade-a.bio.grade)[0]?.i??-1');
  if(i>=0&&menu('family()')&&click('fateBook('+i+')')){let v=R('G.people['+i+'].lv>=2&&G.over.shard>=3')?1:0;click('reborn('+i+','+v+')');}close();live=R('G.people.filter(h=>!h.fallen).length');
 }
 if(live>=target||!R('G.stoneWallet14[0]>=110&&occupiedNovices14()<limitPeople()'))return;
 if(menu('recruit()')){
  // Reserve fortune for exceptional talent later, but keep enough living hands for expeditions.
  if(R('G.fortune19>=200&&G.year>=350')&&has('autoRecruit14(10,4)'))click('autoRecruit14(10,4)');
  else if(R('G.fortune19>=50')&&has('autoRecruit14(10,3)'))click('autoRecruit14(10,3)');
  else {let j=R('G.batch?.map((x,i)=>({i,s:100*x.bio.grade+x.bio.bone+x.bio.mind})).sort((a,b)=>b.s-a.s)[0]?.i??-1');if(j>=0&&(live<6||R('G.batch['+j+'].bio.grade>=2')))click('hire('+j+')')}
 }close()
}
function grantDew(){
 let a=R('G.people.find(needsDew14)?.i??-1');if(a<0)return;
 if(!R('canSubStone14(taichuPrice14)||G.seeds>0')){if(menu('veinMenu14()'))click('mineVein14(3)');close()}
 if(R('canSubStone14(taichuPrice14)||G.seeds>0')&&menu('dewGuide14('+a+')'))click('buyAndGrantDew14('+a+')');close()
}
function progressRank(){
 if(R('rankRequirements14().ready')&&menu('sect()'))click('rankUp()');close();
 if(R('typeof fundingTarget29!=="function"||G.newPlane!=null'))return;let p=R('fundingTarget29()?.kind==="rank"&&G.stoneWallet14[0]>=fundingTarget29().fee?fundingTarget29().p:-1');
 if(p>=0&&p!==R('plane()')){if(menu('sky()'))click('shiftTo('+p+')');close()}
 else if(p<0&&R('plane()<G.open')){let dest=R('G.open');if(menu('sky()'))click('shiftTo('+dest+')');close()}
}
function trial(){
 // Old saves have safety confirmation; a player accepts only actual ready trials.
 let i=R('G.people.filter(h=>trialReady(h)&&canTakeTask14(h)&&!h.path.length&&h.mode!=="做工").sort((a,b)=>b.lv-a.lv)[0]?.i??-1');
 if(i<0||!R('G.safeStorm||!G.opts.storm'))return;
 if(menu('peopleMenu()')&&click('profile('+i+')')&&click('destiny('+i+')')&&click('checkRisk('+i+')'))click('beginStorm('+i+')');close()
}
function rift(){
 if(!R('G.year%15<5&&(!G.link14||G.open>0)'))return;
 let need=R('!G.link14&&!enough14()');
 let z=R(`(()=>{let r=riftState14();return riftZones14.map((z,i)=>({i,z,party:riftZoneParty14({ ...r,zone:i })})).filter(a=>!riftEntryWait14(r,a.i)&&r.readyAt[a.i]<=G.time&&(a.party.length>=6||a.party.some(h=>h.lv>a.z.baseLv))&&(${need} ? G.pieces[a.z.drop]<counts14[a.z.drop] : a.z.baseLv>=Math.max(0,Math.floor(${lastMajor}/3)-2))).sort((a,b)=>b.z.baseLv-a.z.baseLv)[0]?.i??-1})()`);
 if(z<0)return;
 if(menu('node14()')&&click('openRiftMap14()')&&click('riftSetZone14('+z+')')){
  click('riftBestTeam14()');let w=R('riftState14().wins.reduce((a,b)=>a+b,0)');
  if(click('riftChallenge14()')){waitTime(24,.05);riftVictory+=R('riftState14().wins.reduce((a,b)=>a+b,0)')-w;if(R('riftState14().lootPending14'))click('closeRiftLoot14()')}
 }close()
}
function ascent(){
 if(R('!G.link14&&enough14()&&G.people.some(qual17)&&(!G.node14||G.rein14<3)')){
  if(menu('node14()'))click('fuse14()');close();
 }
 let ready=R('G.people.find(h=>!h.fallen&&normal(h)&&canTakeTask14(h))?.i??-1');
 if(ready>=0){if(menu('sky()'))click('cross('+ready+',false)');close();return}
 // First human crossing: actual solo gate duel, only if prepared. No random roll is forced.
 if(!R('G.link14')&&R('G.node14&&G.year>='+Number(lastCrossYear+30)+'&&G.stoneWallet14[0]>=300&&G.scroll>=30')){
  let i=R('G.people.filter(h=>qual17(h)&&canTakeTask14(h)&&h.hp>=hpmax(h)*.88&&h.mp>=maxi15(h)*.75&&h.sp>=mind15(h)*.75).sort((a,b)=>hitPower13(b)-hitPower13(a))[0]?.i??-1');
  if(i>=0&&menu('node14()')&&click('risk('+i+')')&&click('enter17('+i+')')){
   if(R('!!spar15')){lastCrossYear=R('G.year');waitTime(45,.05)}
  }close()
 }
}
function policy(){mine();grantDew();trial();progressRank();rift();ascent();if(R('G.people.filter(h=>!h.fallen).length<4')||!R('typeof fundingGoal29==="function"&&fundingGoal29()>0'))recruits();focus();close()}
function finishResult(){let s=sample();let r={seed,years,dt,stepYears,resumedFrom:resume?JSON.parse(resume).year:null,actualYear:s.year,actions,riftVictory,events,samples,final:s,errors};if(out)fs.writeFileSync(out,JSON.stringify(r,null,2));return r}
if(process.env.FAST_SAVE!=='0')R('saveBoot14=true');
try{
 samples.push({...milestone(),checkpoint:R("G.year")});let next=R("G.year")+stepYears;
 while(R('G.year')<years){
  const y=R('G.year'),target=Math.min(next,...checks.filter(x=>x>y),years);
  if(!Number.isFinite(target)||target<=y)throw Error('progress checkpoint');
  let sec=Math.min(30,Math.max(dt,(target-y)*6-R('G.seasons')));
  let before=R('G.time');waitTime(sec);
  if(R('G.time')<=before){close();if(R('spar15&&!modal'))waitTime(45,.05);if(R('G.time')<=before&&!R('spar15'))throw Error('time paused')}
  if(R('G.year')>=next){policy();next=R('G.year')+stepYears;invariant();let s=milestone();if(process.env.SIM_HEARTBEAT&&s.year-lastHeartbeat>=250){lastHeartbeat=s.year;console.log(JSON.stringify({heartbeat:s.year,rank:s.maxRank,grade:s.grade,link:s.link,open:s.open,wallet:s.stone}));}}
  for(let c of checks)if(R('G.year')>=c&&!samples.some(s=>s.checkpoint===c)){let s=sample();s.checkpoint=c;samples.push(s);R('saveBoot14=false;save(true);saveBoot14='+String(process.env.FAST_SAVE!=='0'));console.log(JSON.stringify({seed,checkpoint:c,...s}));finishResult();if(process.env.CHECKPOINT_SAVE&&out)fs.writeFileSync(out+'.save-'+c+'.json',g.store.get('yun_deep19'))}
 }
}catch(e){errors.push({year:R('G.year'),message:String(e),stack:e.stack.split('\n').slice(0,5)});console.error(errors.at(-1))}
let result=finishResult();console.log(JSON.stringify({seed,years,actualYear:result.actualYear,dt,actions,events:result.events,final:result.final,errors}));if(errors.length)process.exitCode=1;
