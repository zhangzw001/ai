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
assert.deepStrictEqual([...script.matchAll(/G\.cash\s*\+=\s*[^;\n}]*/g)].map(m=>m[0]), [], '不能有直接增加灵石总额的旧奖励逻辑');
assert.match(script, /time:0,cash:0/, '新存档初始灵石应为0');
assert.match(script, /stoneNames14=\['初品灵石','中品灵石','高品灵石','极品灵石'\]/, '必须包含四阶灵石');
assert.match(script, /stoneValues14=\[1,10,100,1000\]/, '四阶兑换比例应递增');
assert.match(script, /veinChances14=\[92,66,38,18\]/, '高阶灵脉开采成功率必须递减');
assert.match(script, /veinCooldown14=\[8,14,22,32\]/, '高阶灵脉恢复时间必须递增');
assert.match(script, /function mineVein14\(i\).*?G\.stoneWallet14\[i\]=\(G\.stoneWallet14\[i\]\|\|0\)\+qty/s, '只有采集行为可增加对应品阶灵石');
assert.match(script, /function sectShop14\(\)/, '宗门商店存在');
assert.match(script, /const taichuPrice14=\{grade:3,qty:1\}/, '太初露应严格收取1枚极品灵石');
assert.match(script, /function buyTaichu14\(\).*?takeSubStone14\(taichuPrice14\).*?G\.seeds=\(G\.seeds\|\|0\)\+1/s, '购买太初露应扣除指定品阶并增加库存');
assert.doesNotMatch(script, /G\.seeds\+\+|G\.seeds\s*\+=/, '太初露不得再由掉落增加');
assert.doesNotMatch(script, /\['herb','ore','cash'/, '地域采集不得再直接产出灵石');
assert.doesNotMatch(script, /\['cash'\s*,|"cash"\s*:/, '不得通过动态字段绕过灵石来源限制');
assert.match(script, /前往宗门商店/, '空间节点页应可进入宗门商店');
assert.match(script, /灵脉采集/, '宗门页面应提供灵脉采集入口');
// Spending one unit from a top-grade stone makes change without creating value.
const G = {cash:999, stoneWallet14:[0,0,0,1]};
vm.runInNewContext(`const stoneValues14=[1,10,100,1000]; ${extractFunction('syncStoneWallet14')}; syncStoneWallet14();`, {G});
assert.strictEqual(G.cash, 999);
assert.deepStrictEqual(Array.from(G.stoneWallet14), [9,9,9,0]);
// A guaranteed successful shallow-vein attempt adds only the mined grade.
const mineG = {cash:0,time:10,grade:0,link14:false,stoneWallet14:[0,0,0,0],vein14:{last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]}};
vm.runInNewContext(`const stoneValues14=[1,10,100,1000],stoneNames14=['初品灵石','中品灵石','高品灵石','极品灵石'],veinChances14=[92,66,38,18],veinCooldown14=[8,14,22,32]; const veinUnlocked14=i=>i===0,pioneerCore14=()=>false; const note=()=>{},log=()=>{},save=()=>{},veinMenu14=()=>{}; const Math={random:()=>0,round:globalThis.Math.round,floor:globalThis.Math.floor,max:globalThis.Math.max,min:globalThis.Math.min}; ${extractFunction('syncStoneWallet14')}; const rankMining27=()=>0; ${extractFunction('veinBonus14')}; ${extractFunction('veinMiningTerms14')}; ${extractFunction('veinMiningSuccess14')}; ${extractFunction('veinMiningQty14')}; ${extractFunction('mineVein14')}; mineVein14(0);`, {G:mineG});
assert.strictEqual(mineG.stoneWallet14[0], 50);
assert.strictEqual(mineG.cash, 50);
// Taichu dew is bought from the sect shop, not dropped.
const shopG = {cash:2500,stoneWallet14:[500,0,0,2],seeds:0};
vm.runInNewContext(`const stoneValues14=[1,10,100,1000],taichuPrice14={grade:3,qty:1}; ${extractFunction('syncStoneWallet14')}; ${extractFunction('canSubStone14')}; ${extractFunction('takeSubStone14')}; ${extractFunction('buyTaichu14')}; const note=()=>{},log=()=>{},save=()=>{},sectShop14=()=>{}; buyTaichu14();`, {G:shopG});
assert.strictEqual(shopG.cash, 1500);
assert.strictEqual(shopG.stoneWallet14[3], 1);
assert.strictEqual(shopG.stoneWallet14[0], 500);
assert.strictEqual(shopG.seeds, 1);
console.log('PASS 18 项灵石唯一来源、四阶难度、太初露商店与找零逻辑检查');
