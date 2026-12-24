const fs = require('fs'), vm = require('vm'), assert = require('assert');
const s=fs.readFileSync('index.html','utf8');
const js=s.slice(s.lastIndexOf('<script>')+8,s.lastIndexOf('</script>'));
const lifespan=vm.runInNewContext(js.match(/const spanYears=(h=>[^\n]+?),remaining=/)[1]);
assert.deepStrictEqual([0,1,2,3,4].map(lv=>lifespan({lv,blood:0,extraYears:0})),[100,220,520,1000,2000],'保持用户确认的寿元');
assert.match(js,/function block14\(h\)\{[\s\S]*?道龄只影响寿元与经历，不再作为突破门槛/);
for(const fn of ['fishingMenu','buildFishing19','castFishing19','yearPeer15','autoLearn14','summits17','enter17','ruinMenu']) assert(js.includes('function '+fn+'('),fn);
assert.match(js,/root17/);assert.match(js,/power17/);
console.log('PASS 原寿元、突破规则及既有核心入口');
