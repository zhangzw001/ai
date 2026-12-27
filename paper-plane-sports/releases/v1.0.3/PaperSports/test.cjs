const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const mem={},els={},ctx=new Proxy({},{get(){return ()=>{}}}), fakeEl=()=>({style:{setProperty(){}},parentNode:{style:{}},dataset:{},value:'0',getContext:()=>ctx,addEventListener(){},classList:{add(){},remove(){},toggle(){}},querySelectorAll(){return []}});
Object.assign(global,{innerWidth:393,innerHeight:851,devicePixelRatio:1,localStorage:{getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v},window:{addEventListener(){}},document:{getElementById(id){return els[id]??=fakeEl()},addEventListener(){}},World:{setup(){},resize(){},draw(){},reset(){},supported:()=>true},requestAnimationFrame(){},setTimeout:()=>{},assert});
for(let file of ['core','paper','design','photo','fold','club','tour','progress','video','game'])vm.runInThisContext(fs.readFileSync('app/src/main/assets/'+file+'.js','utf8'),{filename:file+'.js'});
vm.runInThisContext(`
let massOf=p=>Origami.measure(p).mass;
let references=new Set();
for(let i=0;i<=5;i++){
 const a={p:i},folds=Origami.preset(i);
 for(let j=0;j<=folds.length;j++)assert(Math.abs(massOf({...a,folds:folds.slice(0,j)})-4.9896)<.00001);
 let m=Origami.measure(a);references.add(Math.round(m.area));
 assert(Math.abs(m.leftG+m.rightG-m.mass)<1e-6&&Math.abs(m.front+m.rear-m.mass)<1e-6);
 assert(m.pitchI>0&&m.rollI>0);
}
assert.equal(references.size,6);
const custom={p:5,folds:[[-105,-148.5,-1,25],[105,148,42,60]],gsm:100,clipG:.5,clipX:.37,clipY:.38};
assert(Math.abs(massOf(custom)-6.737)<1e-6);assert.deepEqual(Origami.from(Origami.validate(custom)),Origami.from(custom));
function tossTest(item,seed=142,c=4){
 let f=newThrow({item,c,a:0,el:10,yaw:0,power:1,seed});while(!f.done)integrate(f,1/120);
 return [f.x,f.z,f.peak,f.t]
}
const sheet=Origami.measure({p:5}),diagonal=Origami.drawn([-105,85],[105,138],sheet,45);
const slanted=theta=>({p:5,folds:[[...diagonal.slice(0,4),theta]]});
for(const theta of Origami.angles)for(const sign of [-1,1]){
 let item=slanted(theta*sign),m=Origami.measure(item);
 assert(Math.abs(m.mass-sheet.mass)<1e-6);
 assert(Math.abs(m.front+m.rear-sheet.mass)<1e-6);
 assert(Math.abs(m.leftG+m.rightG-sheet.mass)<1e-6);
 assert.deepEqual(Origami.validate(item).folds,item.folds);
 assert.equal(m.raised,theta<180);
 if(theta<180)assert.equal(Math.sign(m.Z),sign);
 assert(tossTest(item,215,0).every(Number.isFinite))
}
assert.throws(()=>Origami.validate(slanted(90)));
assert.throws(()=>Origami.validate({p:5,folds:[diagonal,diagonal]}));
assert.notDeepEqual(tossTest(slanted(45),215,0),tossTest(slanted(-45),215,0));
assert.deepEqual(rewards({dist:19,t:3},[],false,false,false),[1,1,0,0,0,0]);
assert.deepEqual(rewards({dist:32.22,t:5.3},[],false,false,false),[1,2,1,0,0,0]);
assert.deepEqual(rewards({dist:150,t:14},[0,2,7],false,false,false),[1,4,3,0,2,0]);
assert.equal(score({dist:25,t:5,rolls:1}),218);
console.log('pass: raised wing, upper/lower hinges, gram balance, gesture validation, scaled payout tiers');
const wingBallast=(clipX,clipY=.68)=>tossTest({p:0,clipG:.5,clipX,clipY});
assert(wingBallast(-.3)[0]<-1&&wingBallast(.3)[0]>1);
assert.notEqual(wingBallast(0,.15)[1],wingBallast(0,.86)[1]);
assert.deepEqual(tossTest(custom),tossTest(custom));
assert.notDeepEqual(tossTest(custom,13,2),tossTest(custom,14,2));
assert.deepEqual(rewards({dist:28.46,t:3.6},[0,1,3,4,7,8],false,false,false),[1,1,0,0,2,0]);
console.log('pass: layers conserve mass, custom folds, wing ballast, pitch balance, deterministic wind, increased rewards');
let randtest=rng(1112),sims=0,tally=0;
for(let c=0;c<6;c++)for(let p=0;p<5;p++)for(let n=0;n<42;n++){
 const f=newThrow({p,c,a:n%6,weather:n%4,seed:n*17+6,tech:n%10-1,power:randtest()*.72+.28,el:randtest()*59-7,yaw:randtest()*120-60,trim:n%7-3,tips:n%3-1});
 let steps=0;
 while(!f.done){integrate(f,1/120);assert.ok(++steps<10800)}
 assert(['落地','落水','碰到场边'].includes(f.reason))
 assert(Number.isFinite(score(f))&&f.dist>=0&&f.y>=0&&f.t>0&&f.y<=19,JSON.stringify([p,c,n,f.x,f.y,f.z,f.t,f.speed]));sims++;tally+=f.dist
}
console.log('pass: stable trajectories',sims,'average',tally/sims);
save=blank();save.sound=false;
act('blankPage');assert.equal(state,'folding');assert.equal(draft.p,5);
act('pickFold:1');foldPage(true,diagonal);act('bend:30');act('foldDown');
assert.equal(plan.step[4],-30);act('applyLine');assert(foldAnim);
draft.folds=[plan.step];foldAnim=null;tailor(false);act('forecast');assert.equal(dialog,'prediction');
const seedBefore=plannedWind;act('dismissForecast');newSession();assert.equal(roundSeed(),seedBefore);assert.equal(save.coins,0);
act('adjustFolds');assert.equal(plan.step[4],-30);act('cancelLine');act('backFold');
assert.equal(draft.folds[0][4],-30);assert.equal(save.hangar.length,1);home();
act('edit:1');act('forecast');const retained=plannedWind,estimate=overlay.innerHTML;
act('dismissForecast');act('store:edit');act('use:1');assert.equal(roundSeed(),retained);
ready();startHold('blow','key');holdAt-=1300;release('key');startHold('toss','key');holdAt-=1350;release('key');
while(state==='flight'||state==='land')step(.04,performance.now());
assert(estimate.includes('预计飞行距离 '+flight.dist.toFixed(2)+' m'));home();
console.log('pass: same launch after hangar save, identical preview and actual distance');
save=blank();save.sound=false;paperShop(4);draft.folds=Origami.preset(4);$('airname').value='白羽';tailor(false);assert.equal(save.hangar.length,1);
act('tips:1');act('paint:2');$('trim').value=2;$('trim').oninput();assert.equal(JSON.parse(localStorage.getItem(key)).hangar[0].tips,1);storePlane('copy');
assert.equal(save.hangar.length,1);assert.equal(save.hangar[0].k,2);assert.equal(save.hangar[0].trim,2);
act('edit:1');act('paint:3');act('tips:-1');storePlane('copy');assert.equal(save.hangar.length,2);assert.equal(save.hangar[1].tips,1);assert.equal(save.hangar[0].tips,-1);
act('edit:2');act('paint:4');storePlane('edit');assert.equal(save.hangar.length,2);assert.equal(currentAir().version,2);console.log('pass: autosave, modify and copy, previous model retained');
function fly(){
 ready();assert.equal(state,'breath');takeoff();assert.equal(state,'breath');startHold('blow','test');holdAt-=1250;release('test');assert.equal(state,'aim');
 startHold('toss','test');holdAt-=1190;release('test');assert.equal(state,'flight');
 while(state==='flight'||state==='land')step(1/60,performance.now());
 assert.equal(state,'results');assert(session.history.length===session.turn);let cash=save.coins,fl=save.flights;
 replay();while(state==='replay')step(.1,performance.now());
 assert.equal(state,'results');assert.equal(save.coins,cash);assert.equal(fl,save.flights)
}
home();save.mode=1;newSession();
for(let i=0;i<4;i++){if(i>0)advance();fly();assert.equal(scene.i,i)}
assert(session.scores.every(v=>v>0)&&recap.final&&save.badges[17]);console.log('pass: 4 stages, AI opponents, scores',session.scores);
for(let q=2;q<=4;q++)for(let r of [1,3,5]){
 home();save.mode=2;save.players=q;save.rounds=r;save.scene=(q+r)%6;newSession();
 for(let i=0;i<q*r;i++){
  if(i)advance();
  if(i<q){save.active=1+(i%2);save.pilot=i%2}
  else {assert.equal(save.active,1+(i%q)%2);assert.equal(save.pilot,(i%q)%2)}
  fly();assert.equal(recap.seat,i%q);assert.equal(recap.final,i===q*r-1)
 }
 assert.equal(session.scores.reduce((a,b)=>a+b),session.history.reduce((a,b)=>a+b.pts,0))
}
assert.equal(save.badges[19],9);assert.equal(save.flights,85);console.log('pass: all 9 player/round combinations and no replay rewards',save.flights,'flights');
home();save.mode=0;newSession();save.active=1;fly();
let original=JSON.stringify(chosen),prev=flight;
act('compare');assert(ui.innerHTML.includes('store:test')&&!ui.innerHTML.includes('store:edit'));act('gsm:120');act('cancelTrial');assert.equal(state,'results');assert.equal(JSON.stringify(chosen),original);
act('compare');act('gsm:120');act('clipG:0.25');act('store:test');assert.equal(state,'breath');
startHold('blow','test');holdAt-=1200;release('test');assert.equal(state,'aim');
startHold('toss','test');holdAt-=60;release('test');assert.equal(state,'flight');
assert.equal(flight.opt.power,prev.opt.power);assert.equal(flight.seed,prev.seed);assert.equal(flight.opt.el,prev.opt.el);
while(state==='flight'||state==='land')step(.04,performance.now());act('chart:1');
assert.equal(state,'results');assert.equal(save.hangar.length,3);assert.equal(JSON.stringify(save.hangar.find(i=>i.id===1)),original);assert.notEqual(flight.dist,prev.dist);assert(trackChart(0).includes('polyline')&&!trackChart(1).includes('NaN'));
console.log('pass: same wind comparison, charts and unmodified original');
save.coins=1000;let before=save.coins;home();act('unlock:3');act('unlock:3');assert.equal(save.coins,before-pilots[3].price);assert.equal(save.pilot,3);console.log('pass: pilot spends only once')

// New saves and upgrades from v3, dynamic weather, same-day best, and repeatable missions.
home();save={...blank(),camera:0,tech:undefined,learned:undefined,hangar:save.hangar,active:1,badges:{0:1,14:1},flights:6};setupClub();
assert(save.learned[7]&&save.learned[1]);assert.equal(save.camera,4);
save.camera=2;setupClub();assert.equal(save.camera,2);
assert.equal(awards.length,badgeSkill.length);
const unlocked=new Set();
for(let d=19900;d<20265;d++){
  const plan=schedule(d);assert.equal(plan.jobs.length,3);assert.equal(plan.jobs.reduce((s,j)=>s+j.coins,0),15);
  assert.deepEqual(plan,schedule(d));assert(plan.scene>=0&&plan.scene<6);
  plan.jobs.forEach(j=>unlocked.add(j.skill))
}
assert.equal(unlocked.size,9);
for(const t of techniques){
 const without=aeroBonus(0),withTech=aeroBonus(0,t.id),boost=aeroBonus(0,t.id,true);
 assert(Math.abs(withTech[t.key]/without[t.key]-1-t.percent*.01)<1e-9);
 assert(Math.abs(boost[t.key]/without[t.key]-1-t.percent*.0125)<1e-9);
}
for(const [i,t] of traits.entries())assert.equal(aeroBonus(i)[t[2]],1+t[3]);
let attempts=0;const today=schedule(),ssTest={mode:3,daily:today},fakeFlight={dist:82,t:14,peak:16};
for(let i=0;i<5;i++)attempts+=awardFlight(fakeFlight,[],ssTest).bonus;
assert.equal(save.daily.attempts,5);assert.equal(save.challengeDays,1);assert.equal(attempts,15);assert.deepEqual(save.daily.completed,[true,true,true]);
for(const j of today.jobs){assert(save.learned[j.skill]);assert(boosted(j.skill))}
refreshClub(today.day+1);assert.deepEqual(save.daily.completed,[false,false,false]);assert.equal(save.daily.attempts,0);for(const j of today.jobs){assert(save.learned[j.skill]);assert(!boosted(j.skill))}
console.log('pass: old achievements migrated, 365 daily schedules, 9 permanent skills, +25% daily buff, 6 pilot traits, daily coins capped at 15');
function goWeather(weather=1,tech=-1,c=0){
 let o=newThrow({p:0,c,a:0,power:1,el:10,yaw:0,weather,seed:1123,tech});while(!o.done)integrate(o,1/120);
 return o
}
const wxModes=[0,1,2,3].map(w=>goWeather(w));
assert.equal(wxModes[2].dist,goWeather(2).dist);assert(wxModes[2].maxGust>wxModes[0].maxGust+1);assert(wxModes[3].peakUp>wxModes[1].peakUp);
assert(Math.abs(wxModes[2].drift-wxModes[0].drift)>1);assert(goWeather(2,1).dist>wxModes[2].dist);
assert(Math.abs(goWeather(2,6).drift-wxModes[2].drift)>.1);assert(goWeather(2,-1,4).maxGust<wxModes[2].maxGust);
assert.equal(new Set(wxModes.map(f=>f.dist)).size,4);
console.log('pass: changing wind modifies flight, fixed seed repeats exactly',wxModes.map(f=>[f.dist.toFixed(2),f.drift.toFixed(2),f.t.toFixed(2)]));
save={...blank(),hangar:save.hangar,active:1};home();act('jobs');assert.equal(dialog,'club');act('dailyGo');assert.equal(session.mode,3);
assert.equal(courseChoice().i,today.scene);assert.equal(weatherChoice(),today.weather);assert.equal(roundSeed(),today.seed);
act('cameras');assert.equal(dialog,'cameras');act('selectCam:6');assert.equal(save.camera,6);assert.equal(dialog,'prepare');
act('skills');act('jobs');act('clubBack');assert.equal(dialog,'prepare');
fly();assert(save.daily.path.track.length);assert.equal(save.daily.attempts,1);assert(recap.club.personal);
assert.equal(save.coins,recap.money);assert.equal(recap.amounts.reduce((a,b)=>a+b),recap.money);
const priorBest=save.daily.best;act('next');fly();assert.equal(save.daily.attempts,2);assert.equal(recap.club.record.dist,priorBest);assert(trackChart(1).includes('此前最佳'));
act('skills');act('clubBack');assert.equal(state,'results');assert(overlay.hidden);
act('quit');save.mode=0;newSession();prepare();act('weather');act('weatherSet:2');assert.equal(session.weather,2);
act('skills');act('equip:7');act('clubBack');fly();assert.equal(flight.opt.tech,7);assert.equal(flight.weather,2);assert(Number.isFinite(frameAt(.3).gust));
let sample=flight.dist;
replay();stick={id:126,free:true,x:40,y:100,base:.3,tilt:.35};move({pointerId:126,clientX:125,clientY:170});assert.equal(view,8);
assert.equal(flight.dist,sample);act('pause');act('cameras');act('selectCam:5');assert.equal(dialog,'pause');assert.equal(view,5);act('resume');act('replayEnd');assert.equal(flight.dist,sample);
console.log('pass: challenge menu, course lock, skills, personal best graph, weather selection, free and replay cameras')


assert.equal(codeChars.length,32);
for(let i=0;i<6;i++)for(let w=0;w<4;w++)for(let seed of [0,1,9876,100002]){
 const code=makeCode(i,w,seed,314.239);
 assert.deepEqual(readCode(code.toLowerCase().replace(/-/g,' ')),{scene:i,weather:w,seed,dist:314.24,code});
 assert(!readCode(code.slice(0,-1)+(code.endsWith('2')?'3':'2')))
}
for(const garbage of ['<img>','XXX','P4-ALS5D-UU4','',null,72])assert.equal(readCode(garbage),null);
let publicCode=makeCode(0,2,1123,wxModes[2].dist);
home();act('mode');act('choose:4');assert.equal(dialog,'invite');
$('inviteCode').value='P4-BAD';act('accept');assert.equal(dialog,'invite');
$('inviteCode').value=publicCode;describeCode();act('accept');
assert.equal(dialog,'prepare');assert.equal(roundSeed(),1123);assert.equal(courseChoice().i,0);assert.equal(weatherChoice(),2);
assert.equal(session.rival.dist,79.68);fly();assert.equal(flight.seed,1123);assert.equal(flight.weather,2);
assert.equal(save.badges[24],1);assert(save.learned[0]);assert(ui.innerHTML.includes('好友 79.68 米'));
act('challenge');assert.equal(dialog,'passcode');assert(overlay.innerHTML.includes(makeCode(0,2,1123,flight.dist)));act('backScore');assert(overlay.hidden);
advance();fly();assert.equal(flight.seed,1123);assert.equal(save.badges[24],1);assert(!recap.fresh.includes(24));assert.equal(roundSeed(),1123);
home();act('scene:3');assert.equal(save.mode,0);assert.equal(courseChoice().i,3);
console.log('pass: friendly competition, 96 code round trips, first participation benefit, invalid input, replay and return to free flight. Example',publicCode)

`)

vm.runInThisContext(`
{
  const w=160,h=200,data=new Uint8ClampedArray(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const fg=y>=15&&y<182&&Math.abs(x-80)<Math.min(64,(y-15)*.44+2);
    data.set(fg?[244,238,203,255]:[7,72,101,255],(y*w+x)*4)
  }
  const trace=PhotoPaper.detect(data,w,h,42);
  assert(trace&&trace.length>=5&&trace[0][0]>.44&&trace.at(-1)[0]<.17);
  assert.equal(PhotoPaper.detect(new Uint8Array(w*h*4),w,h),null);
  const profile=PhotoPaper.outline(trace,w,h);
  const pic={data:'data:image/webp;base64,UklGRiIAAABXRUJQ',scale:1,rotation:90,w:80,h:120,x:.09,y:.15};
  const traced=Origami.validate({p:5,k:0,name:'相片',wide:false,gsm:80,folds:[],outline:profile,print:pic});
  const m=Origami.measure(traced);
  assert(m.w>=200&&m.h>=245);assert(Math.abs(m.mass-4.9896)<1e-5);
  const altered=Origami.copy(traced);
  altered.outline.at(-1)[0]+=48;altered.print.scale=2;
  assert.notEqual(altered.outline.at(-1)[0],profile.at(-1)[0]);
  assert.equal(traced.print.scale,1);
  assert(Math.abs(m.X-Origami.measure(altered).X)>.04);
  assert.deepEqual(tossTest(traced),tossTest({...traced,print:null}));
  assert.notDeepEqual(tossTest(traced),tossTest(altered));
  const copy=Origami.validate(JSON.parse(JSON.stringify(traced)));
  assert.deepEqual(tossTest(copy),tossTest(traced));
  assert.throws(()=>Origami.validate({...traced,outline:[[1,8,5],[2,100,3]]}));
  assert.throws(()=>Origami.validate({...traced,print:{...pic,data:'data:image/svg+xml,<svg/>'}}));
  assert.throws(()=>Origami.validate({...traced,print:{...pic,data:'https://example.invalid/a.jpg'}}));
  for(let p of [0,1,2,3,4]){
    const item={p,folds:Origami.preset(p)},base=Origami.box(Origami.blankFor(item));
    for(let poly of Origami.from(item))for(const point of poly){
      const [u,v]=Origami.unmap(poly,point);
      assert(u>=base.left-.001&&u<=base.right+.001&&v>=base.top-.001&&v<=base.bottom+.001)
    }
  }
  const f=Origami.split(Origami.blank(false),[-105,-148.5,0,-43.5]);
  const [u,v]=Origami.unmap(f.folded[0],[0,-43.5]);assert(Math.abs(u+105)<1e-6&&Math.abs(v+148.5)<1e-6);
  for(const angle of [180,30,-60]){
    const sheet={...traced,folds:[[0,m.bottom,0,m.bottom-49,angle]]};
    assert(Math.abs(Origami.measure(sheet).mass-m.mass)<1e-5);
    assert(tossTest(sheet,232).every(Number.isFinite))
  }
  home();act('blankPage');
  assert.deepEqual(shortcuts.map(x=>x.name),['折尖机头','收窄双翼','折双尾角']);
  act('suggest:0');assert(plan.other);assert.equal(draft.folds.length,0);
  assert(Math.abs(plan.m.leftG-plan.m.rightG)<1e-6);
  const two=[plan.step,...plan.rest];act('applyLine');assert.equal(foldAnim.rest.length,1);
  draft.folds=two.map(q=>q.slice());foldAnim=null;foldPage(true);act('undo');assert(!draft.folds.length);
  act('redo');assert.deepEqual(draft.folds,two);act('suggest:0');assert(plan.other);
  assert(Math.abs(plan.m.mass-4.9896)<.0001);
  act('cancelLine');act('pickFold:1');assert(!mirrorFold);
  act('pickFold:0');act('resetSheet');act('redo');assert.deepEqual(draft.folds,two);
  console.log('pass: photo outline, weight, copied artwork, fold UVs, profile validation, editable symmetric shortcuts and paired undo')
}
`);

// Tournament regression: initial wind, seed, equipment and score must be reproducible
// by the playable simulation. Swapping replay subjects must not pay twice.
vm.runInThisContext(`{
  home(); save.mode=1;save.tier=3;save.weather=1;save.active=save.hangar[0].id;newSession();session.seed=142;
  const original=save.active;
  let results=[];
  for(let i=0;i<4;i++){
    if(i)advance();else prepare();
    assert.equal(session.mode,1);
    const grid=session.grid;grid.finish();
    const a=grid.team[3],best=a.opts;
    assert.equal(best.seed,roundSeed());
    assert.equal(best.c,i);
    assert.equal(best.weather,session.weather);
    const f=newThrow({...best,body:glider(Origami.validate(a.item))});
    while(!f.done)integrate(f,1/120);
    assert.equal(f.dist,a.dist);
    assert.equal(score(f),a.pts);
    assert.equal(Tour.at(grid.team,f.t+.15,f.c).dist,f.dist);
    results.push(+f.dist.toFixed(2));
    fly();
    assert.equal(session.grid,grid);
    assert.equal(session.last[3],a.pts);
    const old=[save.coins,save.flights,...session.scores];
    act('watchAce');assert(watchingAce);assert.equal(state,'replay');
    step(.1,performance.now());act('speed');act('replayEnd');
    assert(!watchingAce);assert.equal(state,'results');
    assert.deepEqual([save.coins,save.flights,...session.scores],old);
    if(i===0){
      const n=save.hangar.length;
      act('keepAce');act('keepAce');assert.equal(save.hangar.length,n+1);
      assert.deepEqual(save.hangar[0].folds,a.item.folds);assert.equal(save.active,original);
      assert.equal(Origami.validate(save.hangar[0]).teamWing,true)
    }
  }
  assert(Math.max(...results)>140);
  assert.equal(terrainHeight(3,0,25),0);assert.equal(terrainHeight(1,70,0),0);
  assert(terrainHeight(2,56,74)>0);
  console.log('pass: 4 deterministic, same-wind ace races, opponent camera + hangar copy',results);
}`);

vm.runInThisContext(`{
 // Round scores use the same height *gain* from all platforms.
 const x={c:{h:5},peak:9,dist:70,t:12,level:2.5,rolls:1};
 assert.deepEqual(flightPoints(x),[200,150,100,50]);assert.equal(score(x),500);
 assert.equal(score({...x,c:{h:9},peak:13}),500);
 assert.equal(score({...x,peak:4}),400);
 assert.equal(score({...x,level:0,rolls:400}),550);
 assert.deepEqual(rewards(x,[],false,false,false),[1,4,3,2,0,0]);
 for(const field of ['peak','t','level','dist','rolls']){
   assert(score({...x,[field]:x[field]+1})>500);
   assert(score({...x,[field]:100000})<=1000)
 }
 console.log('pass: 4 event caps, reference values, launch height, forward monotonicity');
 save=blank();home();save.sound=false;
 assert.equal(save.tier,1);assert.deepEqual(save.pilotLevels,[1,1,1,1,1,1]);
 assert(!train(0,1));save.coins=1000;assert(!train(5,1));
 const previousSave=localStorage.setItem;localStorage.setItem=()=>{throw Error('No space')};
 assert.equal(collectStamp(22330),0);assert.deepEqual([save.stamps,save.coins,save.stampDay],[0,1000,-1]);
 assert.equal(train(0,1),false);assert.deepEqual([save.pilotLevels[0],save.coins],[1,1000]);
 localStorage.setItem=previousSave;
 let income=0;
 for(let n=0;n<15;n++){
   const d=22330+(n<3?n:n+3);
   const prize=collectStamp(d);income+=prize;
   assert.equal(prize,stampCoins[n%7]);assert.equal(collectStamp(d),0);assert.equal(collectStamp(d-2),0);
   if(n===6)assert.equal(income,140);
   save=JSON.parse(localStorage.getItem(key));setupClub();
   assert.equal(save.stampDay,d);assert.equal(save.stamps,n+1);assert.equal(save.coins,1000+income);
   assert.equal(collectStamp(d),0)
 }
 assert.equal(income,292);
 console.log('pass: 15 check-ins, next week, missed days, duplicate taps, rollback, reload');
 save.coins=3000;save.owned=[0,1,2,3,4,5];
 const mods=new Set();
 for(let a=0;a<6;a++){
   const money=save.coins;
   for(let i=1;i<=4;i++){
     const old=save.coins;
     assert(train(a,i));assert.equal(save.coins,old-trainingCosts[i]);
     assert(!train(a,i));assert.equal(save.coins,old-trainingCosts[i]);
     assert.equal(JSON.parse(localStorage.getItem(key)).pilotLevels[a],i+1)
   }
   assert.equal(save.coins,money-264);assert(!train(a,5));
   const spec=activeModifiers(a,5);mods.add(JSON.stringify(spec));
   const shots=[];
   for(let active of [0,1,5]){
     const f=newThrow({p:3,c:0,seed:712,a,el:11,yaw:0,tech:6,boost:true,power:.96,active});
     while(!f.done)integrate(f,1/120);
     shots.push(f.dist);assert(Number.isFinite(score(f)));
   }
   assert.notEqual(shots[0],shots[1]);assert.notEqual(shots[1],shots[2]);
 }
 assert.equal(mods.size,6);
 console.log('pass: all six distinct skill effects change trajectories; 24 level upgrades, max level, stale button, wallet guard');
 save=blank();save.sound=false;
 save.hangar=[{...Origami.copy({p:3,k:0,name:'测试翼',trim:0}),flights:0,id:1,best:0,version:1}];save.active=1;save.next=2;home();save.coins=150;
 act('mode');act('choose:1');act('tier:2');act('modeDone');
 assert.equal(session.tier,2);const seed=session.seed;
 act('tierPrep:0');assert.equal(session.seed,seed);assert.equal(session.tier,0);
 act('trainPanel:0');act('trainUp:0,1');act('trainBack');assert.equal(save.pilotLevels[0],2);
 function runSkill(expected=2){
   ready();assert.equal(state,'breath');act('arm');assert.equal(armedLevel,0);
   startHold('blow','tap');holdAt-=1300;release('tap');assert.equal(state,'aim');
   act('arm');assert.equal(armedLevel,expected);act('arm');assert.equal(armedLevel,0);
   act('arm');startHold('toss','tap');holdAt-=1200;release('tap');
   assert.equal(flight.opt.active,expected);act('arm');assert.equal(flight.opt.active,expected);
   while(state==='flight'||state==='land')step(1/20,performance.now());
   assert.equal(state,'results');assert.equal(recap.pts,score(flight));
   const old=save.coins;act('points');assert.equal(dialog,'points');act('backScore');replay();while(state==='replay')step(.12,performance.now());assert.equal(save.coins,old)
 }
 runSkill();
 for(let j=1;j<4;j++){advance();act('tierPrep:3');assert.equal(session.tier,0);runSkill()}
 assert.equal(save.tourByTier[0],session.scores[0]);assert.equal(save.tourByTier[1],0);
 home();save.mode=0;newSession();runSkill();const c=save.coins;
 act('compare');act('gsm:100');act('store:test');assert.equal(session.pair.active,2);
 startHold('blow','a');holdAt-=1275;release('a');act('arm');assert.equal(armedLevel,2);
 startHold('toss','a');release('a');assert.equal(flight.opt.active,2);
 while(state==='flight'||state==='land')step(.03,performance.now());
 assert(save.coins>c);home();save.mode=2;newSession();assert(train(0,2));runSkill(3);assert(!train(0,3));
 assert.equal(launchLevel(0),3);assert(save.bestPoints>=recap.pts);
 console.log('pass: skill after breath only, fixed until landing, comparison, replay, tour difficulty lock, historical score separation, hot seat level lock');
}`);

