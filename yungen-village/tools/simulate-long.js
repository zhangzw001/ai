const {make}=require('../tests/helpers/player-harness');
const fs=require('fs');
function close(g){if(g.run('riftActive14'))g.click('resumeRift14()');if(g.run('modal'))g.click('closePanel()')}
function menu(g,cmd){close(g);g.click('hub()');g.click(cmd)}
function sample(g){let s=g.status(),p=s.people.filter(h=>!h.fallen);return {year:s.year,live:p.length,dead:s.people.length-p.length,cash:s.cash,stones:s.stones,fortune:s.fortune,sect:s.grade,max:Math.max(-1,...p.map(h=>h.lv*3+h.sub)),world:g.run('G.open'),link:g.run('!!G.link14'),guards:s.guards.length,rift:g.run('JSON.stringify(G.riftMap14?.wins||[])'),pieces:g.run('JSON.stringify(G.pieces)')}}
function invariant(g){let errors=g.run(`JSON.stringify((()=>{let bad=[];syncStoneWallet14();if(G.cash!==G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0))bad.push('wallet');for(let k of ['cash','herb','ore','core','scroll','fortune19'])if(!Number.isFinite(G[k])||G[k]<0)bad.push(k);if(new Set(G.queue).size!==G.queue.length)bad.push('duplicate queue');for(let h of G.people){if(!Number.isFinite(h.hp)||!Number.isFinite(h.xp)||h.xp<0||h.xp>limit(h)||h.sub<0||h.sub>2)bad.push('invalid hero '+h.i);if(!h.fallen&&h.world===0&&!G.link14&&(h.lv>4||h.lv===4&&h.sub>0))bad.push('human cap '+h.i)}let ids=G.fronts.flatMap(f=>f.team);if(new Set(ids).size!==ids.length)bad.push('duplicate expedition');if(G.veinGuards14.some(i=>ids.includes(i)))bad.push('guard expedition');return bad})())`);if(errors!=='[]')throw Error(errors)}
function play(seed,years){let g=make(seed),samples=[sample(g)],errors=[],dews=0,recruits=0,rebirths=0,riftWins=0;
while(g.status().year<=years){try {g.wait(60);invariant(g);
 let status=g.status(),a=g.run('G.people.find(needsDew14)?.i??-1');
 if(a>=0&&g.run('G.cash>=500||G.seeds>0')){menu(g,'dewGuide14('+a+')');if(g.options().some(b=>b.cmd==='buyAndGrantDew14('+a+')')){g.click('buyAndGrantDew14('+a+')');dews++}close(g)}
 if(g.run('G.fortune19>=50&&G.cash>=45&&occupiedNovices14()<limitPeople()')&&status.people.filter(h=>!h.fallen).length<10){menu(g,'recruit()');if(g.options().some(b=>b.cmd==='autoRecruit14(10,3)')){let n=g.status().people.length;g.click('autoRecruit14(10,3)');recruits+=g.status().people.length-n}close(g)}
 if(g.status().people.filter(h=>!h.fallen).length<4){let h=g.run('G.people.find(h=>h.departed)?.i??-1');if(h>=0){menu(g,'family()');g.click('fateBook('+h+')');if(g.options().some(b=>b.cmd==='reborn('+h+',0)')){g.click('reborn('+h+',0)');rebirths++}close(g)}}
 if(g.run('rankRequirements14().ready')){menu(g,'sect()');if(g.options().some(b=>b.cmd==='rankUp()'))g.click('rankUp()');close(g)}
 if(status.year%30<=10&&g.run('riftAlive14().length>0&&!G.link14&&!enough14()')){menu(g,'node14()');g.click('openRiftMap14()');let zones=g.run('JSON.stringify(riftZones14.map((z,i)=>({i,open:G.pieces[z.drop]<counts14[z.drop]&&riftAlive14().some(h=>h.lv>=z.baseLv)})))');let z=JSON.parse(zones).find(x=>x.open);if(z){g.click('riftSetZone14('+z.i+')');g.click('riftBestTeam14()');let prev=g.run('riftState14().wins.reduce((a,b)=>a+b,0)');g.click('riftChallenge14()');g.wait(24);riftWins+=g.run('riftState14().wins.reduce((a,b)=>a+b,0)')-prev;g.click('closeRiftMap14()');}close(g)}
 if(g.run('!G.node14&&enough14()&&G.people.some(qual17)')){menu(g,'node14()');g.click('fuse14()');close(g)}
 if(status.year%100<=10)samples.push(sample(g));
 }catch(e){errors.push({year:g.status().year,error:String(e),stack:e.stack.split('\n').slice(0,4)});break}}
 return {seed,years,clicks:g.events.length,ticks:g.tickCalls,dews,recruits,rebirths,riftWins,samples,final:sample(g),errors}
}
let results=[];for(let seed of [42,73,2026]){let r=play(seed,Number(process.env.YEARS)||600);results.push(r);console.log(JSON.stringify(r));if(process.env.SIM_OUTPUT)fs.writeFileSync(process.env.SIM_OUTPUT,JSON.stringify(results,null,2))}
if(results.some(r=>r.errors.length))process.exitCode=1;
