const {make}=require('../tests/helpers/player-harness');
const fs=require('fs');
function brief(g){let s=g.status();return {year:s.year,cash:s.cash,stone:s.stones,grade:s.grade,fame:s.fame,kills:s.kills,wins:s.wins,ore:s.ore,core:s.core,herb:s.herb,live:s.people.filter(h=>!h.fallen).length,dead:s.people.filter(h=>h.fallen).length,max:Math.max(...s.people.filter(h=>!h.fallen).map(h=>h.lv*3+h.sub),-1),star:s.people[0],guardStates:s.guards.map(i=>({i,mode:s.people[i].mode,line:s.people[i].line,fallen:s.people[i].fallen,deep:s.people[i].deep})),pieces:g.run('JSON.stringify(G.pieces)'),node:g.run('G.link14'),puppet:s.puppet,log:s.log.slice(0,2)}}
function act(g,cmd){return g.click(cmd)}function close(g){if(g.run('riftActive14'))act(g,'resumeRift14()');if(g.run('modal'))act(g,'closePanel()')}
function hub(g,cmd){close(g);act(g,'hub()');act(g,cmd)}
function mining(g,guards){hub(g,'veinMenu14()');if(g.options().some(x=>x.cmd==='mineVein14(0)'))act(g,'mineVein14(0)');act(g,'veinGuardMenu14()');for(let id of guards)if(g.options().some(x=>x.cmd==='toggleVeinGuard14('+id+')'&&x.label==='驻守'))act(g,'toggleVeinGuard14('+id+')');close(g)}
function recruit(g){hub(g,'recruit()');if(g.run('G.fortune19>=50'))act(g,'seek19(50)');if(g.run('G.cash>=45'))act(g,'hire(0)');close(g)}
function upgrade(g){hub(g,'sect()');if(g.options().some(x=>x.cmd==='rankUp()'&&!x.disabled))act(g,'rankUp()');close(g)}
function test(seed,type,years){
 const g=make(seed),samples=[brief(g)],errs=[];
 if(type!=='idle'){mining(g,type==='manual'?[2]:[2,3,4,5]);if(type==='active')recruit(g);}
 while(g.status().year<years+1){
  try{g.wait(6*10);let s=g.status();
   if(type==='active'){if(g.run('G.novices.length===0&&G.cash>=45||G.novices.length<8&&G.fortune19>=50&&G.cash>=45'))recruit(g);
   if(g.run('G.grade<6&&G.cash>80&&G.fame>=9'))upgrade(g);
   if(!s.guards.some(i=>!s.people[i].fallen&&!s.people[i].deep)){let ids=s.people.filter(h=>!h.fallen&&!h.deep&&h.line==null).slice(-4).map(h=>h.i);mining(g,ids);}
   }
   if(s.year%20<=10||s.year>=years)samples.push(brief(g));
  }catch(e){errs.push({year:g.status().year,error:String(e),stack:e.stack.split('\n').slice(0,5)});break}
 }
 return {seed,type,years,events:g.events,samples,errs,final:brief(g),tickCalls:g.tickCalls}
}
let results=[];for(const seed of [42,73,2026])for(const type of ['idle','manual','active']){let r=test(seed,type,type==='idle'?100:200);results.push(r);if(process.env.SIM_OUTPUT)fs.writeFileSync(process.env.SIM_OUTPUT,JSON.stringify(results,null,2));console.log(JSON.stringify({seed,type,final:r.final,errs:r.errs,clicks:r.events.length,ticks:r.tickCalls}));}

if(results.some(r=>r.errs.length))process.exitCode=1;
