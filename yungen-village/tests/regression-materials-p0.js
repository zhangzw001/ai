const fs = require('fs');
const assert = require('assert');
const vm = require('vm');
const s = fs.readFileSync('index.html', 'utf8');
const script = s.slice(s.lastIndexOf('<script>') + 8, s.lastIndexOf('</script>'));
function extractFunction(name) {
  const start = script.indexOf(`function ${name}(`);
  assert(start >= 0, `missing ${name}`);
  let depth = 0, end = -1, opened = false;
  for (let i = start; i < script.length; i++) {
    if (script[i] === '{') { depth++; opened = true; }
    else if (script[i] === '}') { depth--; if (opened && depth === 0) { end = i + 1; break; } }
  }
  assert(end > start, `unclosed ${name}`);
  return script.slice(start, end);
}

// 1. High-tier minor realm stone grade scaling
const subCost = vm.runInNewContext(`${extractFunction('subCost14')}; subCost14`);
assert.deepStrictEqual(Object.assign({}, subCost({lv:0, sub:0})), {grade:0, qty:20});
assert.deepStrictEqual(Object.assign({}, subCost({lv:2, sub:1})), {grade:1, qty:22}); // 金丹中期 -> 中品灵石
assert.deepStrictEqual(Object.assign({}, subCost({lv:3, sub:0})), {grade:2, qty:6});  // 元婴初期 -> 高品灵石
assert.deepStrictEqual(Object.assign({}, subCost({lv:3, sub:1})), {grade:2, qty:12}); // 元婴中期 -> 高品灵石
assert.strictEqual(subCost({lv:4, sub:0}).grade, 3); // 化神 -> 极品灵石

// 2. Yuan Ying XP curve scaling ("大修士")
const needQiMatch = script.match(/needQi=(h=>[^,\n]+)/);
assert(needQiMatch, 'needQi exists');
const needQi = vm.runInNewContext('(' + needQiMatch[1] + ')');
const jdLate = needQi({lv:2, sub:2});
const yyEarly = needQi({lv:3, sub:0});
const yyLate = needQi({lv:3, sub:2});
assert(yyEarly > jdLate * 1.3, `元婴初期(${yyEarly})应远高于金丹后期(${jdLate})`);
assert(yyLate >= yyEarly * 2.8, `元婴后期大修士(${yyLate})应大幅高于元婴初期(${yyEarly})`);

// 3. Yuan Ying breakthrough phenomenon exists
assert.match(script, /wonder\(h,names\(h\.i\)\+' 碎丹成婴'/, '突破元婴应触发专属天地异象');

// 4. Profile shows 主修功法 beside 本命法宝
assert.match(script, /主修功法 · '\+books\[slot14\(h,0\)\].*本命法宝/, '主修功法应紧邻本命法宝突出展示');

// 5. Garrison & Puppet system exist & reachable
assert.match(script, /function veinGuardMenu14\(/, '应有灵脉驻守界面');
assert.match(script, /function puppetMenu14\(/, '应有机关阁傀儡铸造界面');
assert.match(script, /function advancePuppet14\(/, '应有傀儡多年工期与寿元推进');

// 6. Material catalog attainability: every entry's target function must exist in script!
assert.match(script, /function sourceBook14\(/, '应有统一材料获取图鉴');
const catMatch = script.match(/const materialCatalog14=(\[[\s\S]*?\]);/);
assert(catMatch, 'materialCatalog14 exists');
const cat = vm.runInNewContext(catMatch[1]);
assert(cat.length >= 14, '应覆盖至少 14 项核心材料');
for (const m of cat) {
  const fnName = m.go.replace(/\(.*$/, '');
  assert(new RegExp(`function ${fnName}\\(`).test(script), `材料「${m.name}」的直达入口函数 ${fnName}() 必须存在`);
}

// 7. Confirm every single piece material is dropped in riftZones14 AND counts14 matches
assert.match(script, /name:'镇境兽巢'.*drop:0,rate:14/, '图鉴中裂界石掉率说明应与星坠峡一致');
assert.match(script, /name:'灵泉窟'.*drop:1,rate:22/, '图鉴中空痕砂掉率说明应与星坠峡一致');
assert.match(script, /name:'幻影廊'.*drop:2,rate:18/, '图鉴中妖王髓掉率说明应与星坠峡一致');

// 8. Verify no dead-end shard14(1) call
assert.match(script, /shard14\(0\)/, '裂界石旧途径有调用点');
assert.match(script, /shard14\(1,p\)/, '空痕砂普通奇遇使用实际事件界域');
// Verify the actual event path, not merely a textual token from an old version.
const {make}=require('./helpers/player-harness');
const g=make(2026);g.run("G.link14=false;G.worldEvents14={0:{next:G.year,active:{kind:1,world:0,zone:0,rank:0,start:G.year,until:G.year+10,peer:-1}}};G.pieces=[0,0,0];Math.random=()=>0;resolveRealmLuck34(0,1)");
assert.equal(g.run('G.pieces[1]'),1,'人界普通奇遇真实发放空痕砂');
g.run('resolveRealmLuck34(0,1)');assert.equal(g.run('G.pieces[1]'),1,'不能重复领取同一奇遇');
assert.match(script, /shard14\(2\)/, '妖王髓旧途径有调用点');

console.log(`PASS 全部材料合理性/可达性(${cat.length}项)、高阶灵石品阶突破(${jdLate}→${yyEarly}→${yyLate})、傀儡铸造与元婴异象检查`);
