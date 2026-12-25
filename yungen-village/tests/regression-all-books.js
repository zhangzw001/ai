const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(42);
const rows=JSON.parse(g.run("JSON.stringify(codex13.map(a=>({id:a.id,title:a.title,rank:a.rank,slot:a.slot,main:a.main,aux:a.aux,spell:a.spell,trigger:a.trigger,extra:a.extra})))"));
assert.equal(rows.length,360);assert.equal(new Set(rows.map(r=>r.title)).size,360);
g.run("var h=G.people[0],n=G.npcs15[0];h.bio.age=18;h.bio.grade=4;h.line=null;h.mode='闲逛';h.path=[];h.rolling=null;h.restUntil=0;h.hp=hpmax(h);G.scroll=100000;G.insight=100000;delete h.deep19;delete h.bindPending13;G.shelf14={...entry14};for(let a of codex13)G.shelf14[a.id]='测试';");
for(let row of rows){
 const {id,slot,rank,main,aux}=row;
 assert(id>=0&&rank>=0&&rank<=35&&slot>=0&&slot<=2&&main!==aux&&main>=0&&aux>=0&&main<12&&aux<12);
 // actual availability gate, source coverage, scaled attributes, mastery and validated slots.
 let valid=g.run(`(()=>{let a=codex13[${id}];h.lv=Math.floor(a.rank/3);h.sub=a.rank%3;h.hp=hpmax(h);h.skills[a.id]=1;set14(h,a.slot,a.id);let ok=available13(h,a.id)&&slot14(h,a.slot)===a.id&&books[a.id]===a.title&&bookSourceNames14(a).length>=2;let low=raw14(a,a.main,1),high=raw14(a,a.main,5);if(a.rank>0){h.lv=Math.floor((a.rank-1)/3);h.sub=(a.rank-1)%3;ok=ok&&!available13(h,a.id)}return ok&&low>0&&raw14(a,a.aux,1)>0&&high>=low&&studyYears19(h,a.id)>=2})()`);
 assert(valid,'metadata/realm/source/attribute audit '+id);
 // Actual player view exposes the title, attribute names, source choices and role.
 g.run(`h.lv=${Math.floor(rank/3)};h.sub=${rank%3};sutra13(0,${id})`);
 const html=g.nodes.get('content').innerHTML;
 assert(html.includes(row.title)||g.nodes.get('title').textContent.includes(row.title),'real detail '+id);
 assert(html.includes('获取途径')&&html.includes(g.run('units13['+main+']'))&&html.includes(g.run('units13['+aux+']')),'detail stats '+id);
 // Verify real round adapter triggers every main/aux or active skill by setting the documented context.
 let proof=g.run(`(()=>{let a=codex13[${id}],b={build22:[a.id],book22:a.slot===2?a.id:null,bookDepth22:{[a.id]:5},elements22:[a.el],bookStats22:Array(12).fill(0)},ctx={life:.3,enemyLife:.3,boss:true,allies:3,enemies:1,turn:3};let out=roundBook22(b,{k:11},ctx);return a.slot!==2?out.mult>1:Object.entries(out).some(([k,v])=>k==='mult'?v>1:v>0)})()`);
 assert(proof,'actual round trigger '+id);
 let wild=g.run(`(()=>{let a=codex13[${id}];h.lv=Math.floor(a.rank/3);h.sub=a.rank%3;h.skills[a.id]=5;set14(h,a.slot,a.id);h.bio.elements=[a.el];h.hp=Math.floor(hpmax(h)*.3);h.strike=3;F=G.fronts[0];F.type=2;F.team=[0,1,2];F.mob=[{hp:10}];F.stun=F.shield=F.break=F.charge=F.rage=F.ward=0;let hp=h.hp;if(a.slot!==2)return synergies14(h,100)>100;let out=cast14(h,100);return out>100||h.hp>hp||F.stun>0||F.shield>0||F.break>0||F.charge>0||F.rage>G.time||F.ward>G.time})()`);
 assert(wild,'actual wild trigger '+id);

 // External learned selections use their own library and rank, not the player's shelf.
 assert(g.run(`(()=>{let a=codex13[${id}];n.lv=Math.floor(a.rank/3);n.sub=a.rank%3;n.scrolls=[...Object.keys(entry14).map(Number),a.id];n.skills[a.id]=3;n.focus[a.slot]=a.id;let u=stats15(n);return slot14(n,a.slot)===a.id&&u.build22.includes(a.id)&&u.bookStats22[a.main]>0&&u.bookStats22[a.aux]>0})()`),'external book passive '+id);
}
assert(g.run('new Set(codex13.map(a=>a.main)).size===12&&new Set(codex13.filter(a=>a.slot===2).map(a=>a.spell)).size===10'));
// First learning and paid precision both through player-visible buttons, with exact elapsed year and cost.
g.run('var j=30;h.lv=1;h.sub=0;h.hp=hpmax(h);h.mode="闲逛";h.line=null;h.path=[];delete h.deep19;delete h.bindPending13;h.skills[j]=0;G.scroll=100;var sc=G.scroll;sutra13(0,j)');
g.click('pin14(0,30)');assert(g.run('h.deep19?.kind==="book"&&h.deep19.j===j&&G.scroll===sc&&h.skills[j]===0'));
g.run('G.year=h.deep19.end-1;year19(h)');assert(g.run('h.skills[j]===0'));
g.run('G.year=h.deep19.end;year19(h);sutra13(0,j)');assert(g.run('h.skills[j]===1'));
g.click('train(0,30)');assert(g.run('G.scroll===sc-8&&h.deep19.j===j'));
g.run('G.year=h.deep19.end;year19(h);h.skills[j]=5;var saved=G.scroll;learn19(h,j,false,0)');
assert(g.run('!h.deep19&&G.scroll===saved&&h.skills[j]===5'));
console.log('PASS 全360功法独立名称/境界/槽位/属性/来源及真实详情、360回合适配触发、360外宗有效功法、首次研习/精研费用与闭关时限、满重硬限制');
