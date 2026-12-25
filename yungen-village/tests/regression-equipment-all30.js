const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
const g=make(42);prepareRiftParty(g,11);
const results=JSON.parse(g.run(`JSON.stringify((()=>{
let h=G.people[0],oldRand=Math.random;Math.random=()=>.99;h.lv=11;h.sub=2;h.gear=[];let hp=hpmax(h),atk=hitPower13(h),nameset=new Set(),issues=[],count=0;
for(let set=0;set<6;set++)for(let k=0;k<10;k++)for(let variant22=0;variant22<3;variant22++)for(let q=0;q<7;q++){
 let e={id:1,k,q,set,variant22,name:titleItem(k,set,variant22),base:[[0,8],[1,12],[2,4]],mods:[[3,4],[4,6],[5,3]],etch:q>=4?[{k:0,v:2,pct:48},{k:1,v:2,pct:62}]:[]};nameset.add(e.name);count++;
 h.lv=11;h.gear=[];h.gear[k]=e;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h);h.off15={};let u=stats15(h),cost=itemCosts15(u,k),t=itemTraits15(e),a=choose15(u,1,1,k),expectMp=Math.min(u.maxMp,u.maxMp-cost[0]+t.mpReturn*u.maxMp),expectSp=Math.min(u.maxSp,u.maxSp-cost[1]+t.spReturn*u.maxSp);
 let label=[set,k,variant22,q].join('/'),bad=(x,msg)=>{if(!x)issues.push(label+':'+msg)};
 bad(a.k===k&&a.power===multiplier15(u,e)&&cost.every(n=>n>0&&Number.isFinite(n))&&Math.abs(u.mp-expectMp)<1e-5&&Math.abs(u.sp-expectSp)<1e-5,'actual spend');
 bad(Object.values(t).every(Number.isFinite)&&t.crit>=0&&t.crit<=.32&&t.guard<=.68,'trait values');bad(hpmax(h)===hp&&hitPower13(h)===atk,'ordinary passive absent');
 let panel=perf15(h,e);bad(panel.includes(lineage15[set])&&panel.includes('法力 '+cost[0])&&panel.includes('神识 '+cost[1])&&!/NaN|undefined/.test(panel),'real panel');
 if(q>0){let low=gearMinLv22(e)-1;if(low>=0){h.lv=low;h.mp=maxi15(h);h.sp=mind15(h);let w=stats15(h);bad(!canWear(h,e)&&choose15(w,1,1,k).k===-1&&perf15(h,e).includes('未解封'),'realm seal')}}
 h.lv=11;h.mp=maxi15(h);h.sp=mind15(h);let w=stats15(h);w.off={[k]:true};bad(choose15(w,1,1,k).k===-1,'disabled gate');
}
Math.random=oldRand;return {count,names:nameset.size,issues:issues.slice(0,100),failures:issues.length}
})())`));assert.equal(results.names,180);assert.equal(results.count,1260);assert.equal(results.failures,0,JSON.stringify(results.issues.slice(0,10)));
// Each of six rune types makes a measurable active change even on an already high-score item.
for(let k=0;k<6;k++){let result=g.run('(()=>{let e={k:6,q:6,set:0,base:[['+((k+1)%6)+',800]],mods:[]},a=itemTraits15(e);e.etch=[{k:'+k+',v:6,pct:99}];let b=itemTraits15(e);return a.strength!==b.strength||a.mp!==b.mp||a.sp!==b.sp||a.crit!==b.crit})()');assert(result,'active rune '+k)}
g.run('G.grade=5;G.maxGrade12=5;G.quench=100;G.core=100;G.jade=100;G.people[0].lv=11;G.people[0].gear[0]=createItem(0,6);G.people[0].gear[0].lock=false;slotView(0,0)');
assert.match(g.nodes.get('rinse').innerHTML,/基础词条洗练/);assert.match(g.nodes.get('rinse').innerHTML,/催动倍率/);let oldSand=g.run('G.quench'),oldCore=g.run('G.core');g.run('fire11(-1)');assert.equal(g.run('G.quench'),oldSand);g.run('fire11(5)');assert.equal(g.run('G.quench'),oldSand-10);assert.equal(g.run('G.core'),oldCore-5);assert(g.run('currentItem().try11.length===5&&currentItem().try11.every(a=>a.length===5)'));let oldJade=g.run('G.jade');g.run('use11()');assert.equal(g.run('G.jade'),oldJade-1);assert(g.run('currentItem().etch.length===5&&!currentItem().try11'));g.run('hideItem()');
g.run('var oldGear={k:0,q:0,set:0,v:2,name:"旧器",etch:[null]};normalizeGear30(oldGear)');assert(g.run('Number.isFinite(gearScore(oldGear))'));assert(g.run('Object.values(itemTraits15(oldGear)).every(Number.isFinite)'));
g.run('var h30=G.people[0];h30.lv=11;h30.gear=[];h30.gear[4]=createItem(4,6);h30.mp=maxi15(h30);h30.sp=mind15(h30);h30.next15=4;F=G.fronts[0];F.team=[0,1,2];F.enemyLv=11;F.enemyRank=35;F.stun=F.shield=F.break=0;F.ultTimer=2;F.toolDrain15=0;invoke15(h30)');assert(g.run('F.toolDrain15>0&&F.ultTimer>2&&F.toolDrainUntil15>G.time'));
g.run('h30.lv=9;h30.ancient=200;h30.sigil={bound:true,dur:100,heat:30,days:0,loss:0};G.grade=0;G.maxGrade12=0;G.pages.forEach(x=>{if(x)x.grade=0})');assert(!g.run('hasSoul15(h30)'));assert.equal(g.run('stats15(h30).soul'),0,'unqualified ancient cannot contribute to common hit');
g.run('G.grade=5;G.maxGrade12=5;F=G.fronts[0];F.enemyLv=5;F.enemyRank=17;F.team=[0,1,2];F.mob=[{type:2,hp:200,max:1000,x:200,y:400}];var chk30=structuredClone(G.people[1]);chk30.i=null;chk30.lv=5;chk30.sub=2;chk30.world=1;chk30.sigil={bound:true,dur:100,heat:0,days:0,loss:0};');
let entries=JSON.parse(g.run('JSON.stringify(catalog.map(a=>({id:a.id,t:a.t,k:a.k,g:a.gift})))'));assert.equal(entries.length,234);
for(let {id,t,k,g:gift} of entries){
 g.run('chk30.ancient='+id+';chk30.k='+k+';chk30.sigil.dur=100;chk30.sigil.heat=0;chk30.hp=Math.floor(hpmax(chk30)*.1);chk30.mp=0;chk30.sp=0;chk30.cd=10;chk30.life.energy=0;chk30.strike='+ (gift.j===0?1:3)+';chk30.proc12=chk30.mandate21=0;F.stun=F.shield=F.break=F.charge=0;');
 let old=g.run('G.echo12?.['+id+']||0'),field=gift.war;
 let before=g.run('JSON.stringify([chk30.hp,chk30.mp,chk30.sp,chk30.cd,chk30.sigil.heat,chk30.life.energy,F.stun,F.shield,F.break,F.charge,G.insight,G.herb,G.quench,G.core,G.scroll,G.jade,G.ore,G.pills[3],G.runes])');
 if(field){
  let n=g.run('war12(chk30,F.mob[0],100,'+(gift.j!==3)+',[chk30])');let after=g.run('JSON.stringify([chk30.hp,chk30.mp,chk30.sp,chk30.cd,chk30.sigil.heat,chk30.life.energy,F.stun,F.shield,F.break,F.charge,G.insight,G.herb,G.quench,G.core,G.scroll,G.jade,G.ore,G.pills[3],G.runes])');assert(before!==after||n>100,'actual field effect '+id);
  g.run('var u30=stats15(chk30);u30.awaken22=false;var fx30=localRoundBook22(u30,{k:'+(gift.j!==3?11:-1)+'},{turn:'+(gift.j===0?1:3)+',life:.1,enemyLife:.2,boss:true,allies:3,enemies:1})');assert(g.run('fx30.relic===catalog['+id+'].name'),'actual round effect '+id);
 }else{g.run('civil12(chk30,'+gift.j+',0)');let after=g.run('JSON.stringify([chk30.hp,chk30.mp,chk30.sp,chk30.cd,chk30.sigil.heat,chk30.life.energy,F.stun,F.shield,F.break,F.charge,G.insight,G.herb,G.quench,G.core,G.scroll,G.jade,G.ore,G.pills[3],G.runes])');assert.notEqual(after,before,'actual civil effect '+id)}
 assert.equal(g.run('G.echo12['+id+']'),old+1);assert(g.run('record12(catalog['+id+']).includes(catalog['+id+'].gift.title)&&!/NaN|undefined/.test(record12(catalog['+id+']))'),'real detail '+id);
 g.run('chk30.sigil.dur=0');assert(!g.run('wearing(chk30,'+id+')'));
}
console.log('PASS all '+results.names+' names ×7 grades='+results.count+' actual costs, gates, panels and no passive; all '+entries.length+' named ancient/spirit/supreme primary effects, round or civilian effect, broken gates and panels');
