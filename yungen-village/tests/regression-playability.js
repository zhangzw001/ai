const fs = require('fs');
const assert = require('assert');
const vm = require('vm');
const s = fs.readFileSync('index.html', 'utf8');
assert(!s.includes('data:image/png;base64,'), '所有内嵌 PNG 应已转为 WebP');
assert(s.includes('data:image/webp;base64,'), '应包含内嵌 WebP 资源');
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

// 1. Check save() throttling & single-stringify manualSave
assert.match(script, /function flushSave14\(/, 'save 应有 flushSave14');
assert.match(script, /saveTimer14=setTimeout\(flushSave14,600\)/, 'save 应支持 600ms 节流');
assert.match(script, /addEventListener\('pagehide',\(\)=>save\(true\)\)/, 'pagehide 应立即落盘');

// 2. Check loop() pauses background while riftActive14 is true & caps substeps
assert.match(script, /if\(riftActive14\)\{stepRift14\(dt\);(?:if\(paintNow\))?drawRiftMap14\(\);requestAnimationFrame\(loop\);return\}/, '进入星坠峡应暂停主循环并驱动裂隙动画');
assert.match(script, /steps<24/, '高倍速单帧 tick 步数应有上限保护');

// 3. Check three-peak bonus affects vein cooldown/chance/yield
const bonusG = {peaks17:[1, 5, 1]};
const bonus = vm.runInNewContext(`const rankMining27=()=>0; ${extractFunction('veinBonus14')}; veinBonus14();`, {G: bonusG});
assert.strictEqual(bonus.peak, 5);
assert.strictEqual(bonus.chance, 12);
assert(Math.abs(bonus.cdScale - 0.72) < 1e-6);
assert(Math.abs(bonus.yieldScale - 1.32) < 1e-6);

// 4. Check zero-stone guide exists in attention()
assert.match(script, /if\(!G\.cash\)return \['灵石告罄 · 前往灵脉采集','veinMenu14\(\)'\]/, '灵石为0时应有主界面引导');

// 5. Check rift quick buttons & first-clear logic
assert.match(script, /function riftBestTeam14\(/, '应有最强6人一键编队');
assert.match(script, /function riftHealTeam14\(/, '应有回春整队按钮');
assert.match(script, /got=firstClear;if\(firstClear\)/, '星坠峡应支持首通必得 1 份材料');
assert.match(script, /r\.pity\[r\.zone\]>=Math\.min\(3,z\.pity\)/, '星坠峡应按区域独立保底计数');
assert.match(script, /G\.insight=\(G\.insight\|\|0\)\+loot\.insight/, '星坠峡胜利应奖励参悟而非灵石');

console.log('PASS 12 项可玩性、性能、星坠峡平衡与三峰灵脉联动检查');
