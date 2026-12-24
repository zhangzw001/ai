const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),s=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
function f(name){let st=s.indexOf('function '+name+'('),d=0;assert(st>=0,name);for(let i=st;i<s.length;i++){if(s[i]==='{')d++;else if(s[i]==='}'&&--d===0)return s.slice(st,i+1)}throw Error(name)}
const sv=[1,10,100,1000],total=a=>a.reduce((n,q,i)=>n+q*sv[i],0);
function wallet(a,spend){const G={cash:total(a)-spend,stoneWallet14:a.slice()};vm.runInNewContext('const stoneValues14=[1,10,100,1000];'+f('syncStoneWallet14')+';syncStoneWallet14()', {G});assert.equal(G.cash,total(a)-spend);assert.equal(total(G.stoneWallet14),G.cash);return Array.from(G.stoneWallet14)}
assert.deepStrictEqual(wallet([100,0,0,1],1),[99,0,0,1]);
assert.deepStrictEqual(wallet([0,0,0,1],1),[9,9,9,0]);
assert.deepStrictEqual(wallet([0,2,1,1],15),[5,0,1,1]);
for(let n=0;n<400;n++){let a=[n%23,n%7,n%5,n%3],spend=n%Math.max(1,total(a)+1);if(spend<=total(a))wallet(a,spend)}
const G={year:10,people:[{i:0,bio:{age:40}}],puppetJob14:{hero:0,tier:0,done:0,total:3,extra:2,extraPaid:0,lastYear:10}};
const ctx={G,puppetTiers14:[{name:' test ',power:1,spanCost:2}],remaining:()=>100,save:()=>{},lifeStart:()=>{},log:()=>{},note:()=>{}};
const run=x=>vm.runInNewContext(f('advancePuppet14')+';'+x,ctx);
run('advancePuppet14();advancePuppet14();');assert.equal(G.puppetJob14.done,0);
G.year++;run('advancePuppet14();advancePuppet14()');assert.equal(G.puppetJob14.done,1);
G.year++;run('advancePuppet14()');G.year++;run('advancePuppet14()');assert.equal(G.puppetJob14,null);assert.equal(G.puppets14.length,1);assert.equal(G.people[0].bio.age,42);
assert.match(s,/h\.bio\.age\+\+;if\(puppetBusy14\(h\)\)\{advancePuppet14\(\);continue\}/);
assert.match(s,/if\(r\.readyAt\[r\.zone\]>G\.time\)return note/);
assert.match(s,/r\.readyAt\[r\.zone\]=G\.time\+riftCooldown14\[r\.zone\]/);
assert.match(s,/if\(!team\.some\(h=>h\.lv>=z\.baseLv\)\)/);
assert.match(s,/if\(hp\[j\]<=0\).*?h\.restUntil=/s);
assert.match(s,/function riftEligible14\(h\).*?h\.line==null/s);
console.log('PASS 400组找零模型、年度傀儡工期防连点、星坠峡冷却/境界/养伤规则');
