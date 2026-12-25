// ==== P0/P1: 高阶灵石突破、灵脉驻守、长周期傀儡制造、统一材料获取图鉴 ====
function subCost14(h){
  let lv=h?.lv||0,sub=h?.sub||0;
  if(lv<=0)return {grade:0,qty:20+sub*20};       // 炼气小境界：初品灵石 20 / 40
  if(lv===1)return {grade:0,qty:60+sub*40};      // 筑基小境界：初品灵石 60 / 100
  if(lv===2)return {grade:1,qty:12+sub*10};      // 金丹小境界：中品灵石 12 / 22
  if(lv===3)return {grade:2,qty:6+sub*6};        // 元婴小境界：高品灵石 6 / 12
  return {grade:3,qty:3+(lv-4)*2+sub*3};         // 化神及以上：极品灵石
}
function subCostText14(h){let r=subCost14(h);return stoneNames14[r.grade]+' ×'+r.qty+'（折合 '+r.qty*stoneValues14[r.grade]+' 灵石）'}
function canSubStone14(req){syncStoneWallet14();return !!req&&Number.isInteger(req.grade)&&req.grade>=0&&req.grade<4&&Number.isSafeInteger(req.qty)&&req.qty>=0&&(G.stoneWallet14?.[req.grade]||0)>=req.qty}
function takeSubStone14(req){if(!canSubStone14(req))return false;G.stoneWallet14[req.grade]-=req.qty;G.cash=G.stoneWallet14.reduce((n,q,i)=>n+Math.max(0,q||0)*stoneValues14[i],0);syncStoneWallet14();return true}

// 非战斗弟子驻守灵脉（加速冷却、提升成功率与产量，仍保持灵脉采集为唯一灵石来源）
function veinGuardBusy14(h){return !!h&&(G.veinGuards14||[]).includes(h.i)}
function canGuard14(h){return !!h&&!realmWorkBusy34(h)&&!h.bindPending13&&!h.pillJob22&&h.mode!=='炼丹备药'&&h.mode!=='做工'&&G.pendingRift17?.i!==h.i&&!G.riftMap14?.battle?.ids?.includes(h.i)&&!h.fallen&&!h.deep19&&!injured(h)&&!h.rolling&&h.line==null&&h.hp>0&&h.mode!=='返村'&&!puppetBusy14(h)}
function placeGuard14(h){G.queue=G.queue.filter(i=>i!==h.i);G.focus=G.focus.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.mode='灵脉驻守';}
function guardAutoQuota14(){return Math.max(0,Math.min(G.veinGuardTarget14||0,Math.max(0,G.people.filter(h=>!h.fallen).length-3)))}
function reconcileGuards14(){
 G.veinGuards14??=[];
 G.veinGuardTarget14??=Math.min(4,G.veinGuards14.length||(G.veinAuto14===false?0:1));
 let target=guardAutoQuota14(),before=G.veinGuards14.slice();G.veinGuardManual14??=before.slice();
 G.veinGuards14=[...new Set(before)].filter(i=>canGuard14(G.people[i])).slice(0,4);G.veinGuardManual14=G.veinGuardManual14.filter(i=>G.veinGuards14.includes(i));
 for(let i of before)if(!G.veinGuards14.includes(i)){let h=G.people[i];if(h&&!h.fallen&&h.mode==='灵脉驻守')lifeStart(h)}
 if(G.veinAuto14!==false&&G.veinGuards14.length>target){let excess=G.veinGuards14.filter(i=>!G.veinGuardManual14.includes(i)).sort((a,b)=>G.people[b].bio.grade-G.people[a].bio.grade);for(let i of excess){if(G.veinGuards14.length<=target)break;G.veinGuards14=G.veinGuards14.filter(id=>id!==i);lifeStart(G.people[i]);log('灵脉 · 人手紧缺，'+names(i)+' 自动返峰')}}
 if(G.veinAuto14!==false&&G.veinGuards14.length<target){
   let pool=G.people.filter(h=>canGuard14(h)&&!veinGuardBusy14(h)&&!G.focus.includes(h.i)).sort((a,b)=>a.bio.grade-b.bio.grade||(a.bio.bone+a.bio.mind)-(b.bio.bone+b.bio.mind)||a.lv-b.lv||remaining(b)-remaining(a));
   for(let h of pool){if(G.veinGuards14.length>=target)break;G.veinGuards14.push(h.i);placeGuard14(h);log('灵脉 · '+names(h.i)+' 自动补任驻守')}
 }
 // 临时顶岗的天骄在低资质空闲弟子归队后自动换岗；玩家手动指定者不动。
 if(G.veinAuto14!==false){let auto=G.veinGuards14.filter(i=>!G.veinGuardManual14.includes(i)).sort((a,b)=>G.people[b].bio.grade-G.people[a].bio.grade);
   for(let id of auto){let old=G.people[id],candidate=G.people.filter(h=>canGuard14(h)&&!veinGuardBusy14(h)&&!G.focus.includes(h.i)&&h.bio.grade<old.bio.grade).sort((a,b)=>a.bio.grade-b.bio.grade||remaining(b)-remaining(a))[0];
     if(candidate){G.veinGuards14=G.veinGuards14.map(i=>i===id?candidate.i:i);lifeStart(old);placeGuard14(candidate);log('灵脉 · '+names(candidate.i)+' 接替 '+names(id)+' 自动驻守')}
   }
 }
 for(let i of G.veinGuards14){let h=G.people[i];if(h.mode!=='灵脉驻守')placeGuard14(h)}
 if(before.join(',')!==G.veinGuards14.join(','))save();
}
function veinGuardMenu14(){
 reconcileGuards14();
 let living=G.people.filter(canGuard14),rows=living.map(h=>{let on=veinGuardBusy14(h);return card('<div class=row><b>'+names(h.i)+' · '+stage(h)+' · '+h.mode+'</b>'+btn(on?'撤离':'驻守','toggleVeinGuard14('+h.i+')',on)+'</div>')}).join('');
 panel('灵脉驻守 · 最多 4 人',card('<b>实际驻守 '+G.veinGuards14.length+' / 目标 '+G.veinGuardTarget14+' 人</b>'+para('新宗门默认1人驻守；自动采集开启时伤亡、闭关或失散会优先派低资质空闲弟子补位。驻守不出征、不同时生产，仍可获得年度修为。')+para('每人成功率 +2% · 冷却 -5% · 产量 +6%。自动补位严格保留3人历练；人数不足4且缺突破灵石时，空闲者短时轮采，不占永久驻守岗位。手动指定不强制撤离。'))+rows+group(btn('返回灵脉','veinMenu14()',true)));
}
function toggleVeinGuard14(i){
 reconcileGuards14();let h=G.people[i],at=G.veinGuards14.indexOf(i);
 if(at>=0){G.veinGuards14.splice(at,1);G.veinGuardManual14=G.veinGuardManual14.filter(x=>x!==i);G.veinGuardTarget14=Math.max(0,G.veinGuardTarget14-1);lifeStart(h)}
 else{if(G.veinGuards14.length>=4)return note('最多驻守 4 名弟子');if(!canGuard14(h))return note('该弟子正忙，不能驻守');G.veinGuards14.push(i);G.veinGuardManual14.push(i);G.veinGuardTarget14=Math.min(4,Math.max(G.veinGuardTarget14,G.veinGuards14.length));placeGuard14(h)}
 save(true);veinGuardMenu14();
}

// 长周期傀儡制造系统（无傀儡术时耗费多年与寿元；造出的傀儡可驻守灵脉或护山）
function puppetBusy14(h){return !!h&&G.puppetJob14?.hero===h.i}
const puppetTiers14=[
  {name:'筑基机关偶',lv:1,minLv:1,ore:12,core:4,years:18,spanCost:20,power:120},
  {name:'金丹守山傀',lv:2,minLv:2,ore:28,core:10,years:45,spanCost:55,power:360},
  {name:'元婴初期灵傀',lv:3,minLv:2,ore:60,core:24,years:120,spanCost:180,power:980,hard:3},
  {name:'炼气木灵偶',lv:0,minLv:0,ore:6,core:2,years:8,spanCost:5,power:45},
  {name:'化神玄铁傀',lv:4,minLv:4,ore:100,core:40,jade:8,quench:12,years:160,spanCost:220,power:1800},
  {name:'炼虚星纹傀',lv:5,minLv:5,ore:160,core:60,jade:12,quench:20,years:220,spanCost:320,power:3200},
  {name:'合体镇岳傀',lv:6,minLv:6,ore:240,core:90,jade:20,quench:30,years:340,spanCost:480,power:5500},
  {name:'大乘玄甲傀',lv:7,minLv:7,ore:360,core:135,jade:30,quench:45,years:480,spanCost:680,power:8500},
  {name:'渡劫御雷傀',lv:8,minLv:8,ore:520,core:195,jade:45,quench:65,years:650,spanCost:900,power:13500},
  {name:'真仙玉骨傀',lv:9,minLv:9,ore:760,core:280,jade:65,quench:90,years:850,spanCost:1250,power:21000},
  {name:'金仙天工傀',lv:10,minLv:10,ore:1100,core:400,jade:90,quench:135,years:1100,spanCost:1700,power:32000},
  {name:'道祖万法傀',lv:11,minLv:11,ore:1600,core:600,jade:140,quench:200,years:1600,spanCost:2400,power:50000}
];
function ensurePuppets14(){G.puppets14??=[];G.puppetSerial14=Math.max(G.puppetSerial14||0,...G.puppets14.map(p=>p.uid14||0));for(let p of G.puppets14){p.uid14??=++G.puppetSerial14;p.dur14??=100;p.dur14=Math.max(0,Math.min(100,p.dur14))}return G.puppets14}
function puppetRealm14(p){return puppetTiers14[p.tier]?.lv??Math.max(0,Math.min(11,p.tier+1))}
function puppetCraftPlan14(h,t){let skill=(h.life?.xp?.[21]||0)>0;return {h,skill,total:skill?Math.ceil(t.years/2):t.years*(t.hard||1),extra:skill?Math.ceil(t.spanCost/2):t.spanCost}}
function puppetReq14(t){return {ore:t.ore,core:t.core,jade:t.jade||0,quench:t.quench||0}}
function puppetHasMats14(req){return Object.entries(req).every(([k,v])=>(G[k]||0)>=v)}
function puppetMats14(req){return Object.entries(req).filter(([k,v])=>v>0).map(([k,v])=>({ore:'玄铁',core:'妖核',jade:'灵髓',quench:'淬砂'}[k])+' '+v).join(' · ')}
function puppetRepairReq14(p){let t=puppetTiers14[p.tier],v=(100-p.dur14)/100;return {ore:Math.ceil(t.ore*v*.5),core:Math.ceil(t.core*v*.5),jade:Math.ceil((t.jade||0)*v*.25),quench:Math.ceil((t.quench||0)*v*.25)}}
function puppetMenu14(){
 let arr=ensurePuppets14();G.puppetJob14??=null;let j=G.puppetJob14;
 let jobCard=j?card('<b>正在铸造：'+puppetTiers14[j.tier].name+'</b>'+para('主持弟子：'+names(j.hero)+' · '+j.done+' / '+j.total+' 年 · 额外寿元已付 '+(j.extraPaid||0)+' / '+j.extra)+para(j.hasSkill?'傀儡师熟练度生效，工期及额外寿元减半':'未掌握傀儡术，按基础工期；元婴初期灵傀为三倍工期')+para('每游戏年推进一年，暂停其他活动。')+group(btn('返回宗门继续铸造','closePanel();home()',true)+btn('中止退料一半','cancelPuppet14()'))):card('<b>机关阁 · 十二境傀儡</b>'+para('傀儡师完成过生产方视为掌握傀儡术，工期与额外寿元减半。带入秘境最多2具同境或更高傀儡；护山待命者可出战，采矿者需先撤回。耐久损坏可修理。'));
 let list=arr.map((p,idx)=>card('<div class=row><b>'+p.name+' · '+realm[puppetRealm14(p)]+'</b><small>耐久 '+Math.round(p.dur14)+'% · '+(p.job==='vein'?'驻守灵脉':'护山待命')+'</small></div>'+track(p.dur14,100)+group(btn(p.job==='vein'?'改回护山':'派去灵脉','togglePuppetJob14('+idx+')',p.job==='vein')+(p.dur14<100?btn('修理 · '+puppetMats14(puppetRepairReq14(p)),'repairPuppet14('+idx+')',true):'')))).join('')||para('暂未铸成傀儡。');
 let blueprints=puppetTiers14.map((t,i)=>({t,i})).sort((a,b)=>a.t.lv-b.t.lv).map(({t,i})=>{let need=puppetReq14(t),plan=G.people.filter(h=>free19(h)&&h.mode!=='做工'&&h.lv>=t.minLv).map(h=>puppetCraftPlan14(h,t)).filter(v=>remaining(v.h)>v.total+v.extra).sort((a,b)=>Number(b.skill)-Number(a.skill)||b.h.lv-a.h.lv||remaining(b.h)-remaining(a.h))[0];return card('<div class=row><b>'+t.name+'</b><small>'+realm[t.lv]+' · 机关战力 '+t.power+'</small></div>'+para('主持最低 '+realm[t.minLv]+' · '+puppetMats14(need))+para('无术 '+(t.years*(t.hard||1))+' 年 + 额外寿元 '+t.spanCost+'；有术 '+Math.ceil(t.years/2)+' 年 + '+Math.ceil(t.spanCost/2)+' 寿元。')+para(plan?'推荐 '+names(plan.h.i)+' · '+plan.total+' 年，额外 '+plan.extra+' 寿元':'暂无境界及余寿符合主持者')+(j?'':btn('开始铸造','startPuppet14('+i+')',!!plan&&puppetHasMats14(need))))}).join('');
 panel('机关阁 · 傀儡铸造',jobCard+'<h3>已成傀儡（'+arr.length+'）</h3>'+list+'<h3>十二境铸造图谱</h3>'+blueprints+group(btn('返回宗门','sect()')+btn('材料图鉴','sourceBook14()')));
}
function startPuppet14(tier){
 if(G.puppetJob14)return note('已有铸造任务进行中');ensurePuppets14();let t=puppetTiers14[tier];if(!t)return;
 let req=puppetReq14(t);if(!puppetHasMats14(req))return note('铸造材料不足');
 let eligible=G.people.filter(h=>free19(h)&&h.mode!=='做工'&&h.lv>=t.minLv).map(h=>puppetCraftPlan14(h,t)).filter(m=>remaining(m.h)>m.total+m.extra).sort((a,b)=>Number(b.skill)-Number(a.skill)||b.h.lv-a.h.lv||remaining(b.h)-remaining(a.h));
 if(!eligible.length)return note('暂无符合境界、空闲及剩余寿元要求的主持弟子');
 let {h:maker,skill:hasSkill,total,extra}=eligible[0];for(let [k,v] of Object.entries(req))if(v)G[k]-=v;
 G.puppetJob14={tier,hero:maker.i,done:0,total,extra,extraPaid:0,lastYear:G.year,hasSkill,paid:req};
 G.queue=G.queue.filter(i=>i!==maker.i);G.focus=G.focus.filter(i=>i!==maker.i);maker.path=[];maker.pending=null;maker.delay=maker.anim=0;maker.mode='铸造傀儡';
 log('机关阁 · '+names(maker.i)+' 开始铸造「'+t.name+'」');save(true);puppetMenu14();
}
function advancePuppet14(){
 let j=G.puppetJob14;if(!j)return;let h=G.people[j.hero];if(!h||h.fallen){G.puppetJob14=null;save(true);return}
 j.lastYear??=G.year-1;if(j.lastYear>=G.year)return;j.lastYear=G.year;
 let t=puppetTiers14[j.tier];j.extra??=j.hasSkill?Math.ceil(t.spanCost/2):t.spanCost;j.extraPaid??=Math.floor(j.extra*j.done/j.total);
 let next=Math.min(j.total,j.done+1),due=Math.floor(j.extra*next/j.total)-j.extraPaid;
 if(remaining(h)<=due){log('机关阁 · 主持弟子余寿不足，铸造中止');cancelPuppet14(false);return}
 h.bio.age+=due;j.extraPaid+=due;j.done=next;
 if(j.done>=j.total){G.puppets14??=[];G.puppetSerial14=(G.puppetSerial14||0)+1;G.puppets14.push({name:t.name,tier:j.tier,power:t.power,job:'guard',uid14:G.puppetSerial14,dur14:100});G.puppetJob14=null;lifeStart(h);log('机关阁 · 铸成「'+t.name+'」！');note('铸成 '+t.name)}
 save();
}
function cancelPuppet14(show=true){
 let j=G.puppetJob14;if(!j)return;let t=puppetTiers14[j.tier],req=j.paid||puppetReq14(t);for(let [k,v] of Object.entries(req))if(v)G[k]=(G[k]||0)+Math.floor(v/2);
 G.puppetJob14=null;let h=G.people[j.hero];if(h&&!h.fallen)lifeStart(h);save(true);if(show){puppetMenu14();note('已中止并退回一半已付材料')}
}
function togglePuppetJob14(idx){let p=ensurePuppets14()[idx];if(!p||!p.dur14)return note('傀儡损坏，请先修理');if(p.job!=='vein'&&G.puppets14.filter(p=>p.job==='vein').length>=4)return note('最多四具机关驻守灵脉');p.job=p.job==='vein'?'guard':'vein';save(true);puppetMenu14()}
function repairPuppet14(idx){let p=ensurePuppets14()[idx];if(!p||p.dur14>=100)return;let req=puppetRepairReq14(p);if(!puppetHasMats14(req))return note('修理材料不足');for(let [k,v] of Object.entries(req))if(v)G[k]-=v;p.dur14=100;save(true);puppetMenu14();note('傀儡耐久恢复')}

// 三峰晋升分境界稀有材料门槛（全部对应 materialCatalog14 可达来源）
const peakMatTable14=[
  {herb:10,ore:6},   // 1→2 阶
  {ore:12,core:4},   // 2→3 阶
  {core:8,jade:3},   // 3→4 阶
  {jade:6,quench:4}  // 4→5 阶
];
const matLabels14={herb:'灵草',ore:'玄铁',core:'妖核',jade:'灵髓',quench:'淬砂'};
function peakMatReq14(l){return peakMatTable14[Math.max(0,Math.min(3,(l||1)-1))]}
function peakMatText14(l){return Object.entries(peakMatReq14(l)).map(([k,v])=>matLabels14[k]+' '+v).join(' + ')}
function hasPeakMats14(req){return Object.entries(req).every(([k,v])=>(G[k]||0)>=v)}
function takePeakMats14(req){Object.entries(req).forEach(([k,v])=>G[k]=Math.max(0,(G[k]||0)-v))}

// 统一材料与核心道具获取图鉴（确保无“无来源死材料”）
const materialCatalog14=[
  {name:'初品灵石',src:'灵脉采集（浅层，开局即开）',use:'炼气/筑基小境界突破、日常购买与建筑升级',rate:'基础 92% · 50～80 枚',go:'veinMenu14()'},
  {name:'中品灵石',src:'灵脉采集（中层，宗门 1 阶开放）',use:'金丹小境界突破（12/22 枚），1 中品 = 10 初品',rate:'基础 66% · 8～12 枚',go:'veinMenu14()'},
  {name:'高品灵石',src:'灵脉采集（深层，元婴或宗门 3 阶+贯通灵脉）',use:'元婴小境界突破（6/12 枚），1 高品 = 10 中品',rate:'基础 38% · 2～4 枚',go:'veinMenu14()'},
  {name:'极品灵石',src:'灵脉采集（元婴圆满试采核心裂隙；化神或宗门五阶+贯通灵脉正式开采）',use:'化神及以上突破，1 极品 = 10 高品',rate:'试采基础12% · 1枚 · 8次保底；正式18% · 1～2枚',go:'veinMenu14()'},
  {name:'太初露',src:'宗门商店专售（1 枚极品灵石/瓶，禁止抵价）',use:'人界未贯通前赐予元婴修士冲击化神',rate:'商店直购（秘境不掉落）',go:'sectShop14()'},
  {name:'裂界石',src:'星坠峡 · 镇境兽巢 / 旧秘境通层 / 化神后宗门商店',use:'合成定界盘（需 4 枚）',rate:'各阶首领（每胜必得，首通或概率/3胜保底额外一份；百年限次，库存不限）',go:'node14()'},
  {name:'空痕砂',src:'星坠峡 · 灵泉窟 / 山野奇遇 / 化神后宗门商店',use:'合成定界盘（需 3 枚）',rate:'各阶首领（每胜必得，首通或概率/3胜保底额外一份；百年限次，库存不限）',go:'node14()'},
  {name:'妖王髓',src:'星坠峡 · 幻影廊 / 讨伐高阶妖王 / 化神后宗门商店',use:'合成定界盘（需 5 枚）',rate:'各阶首领（每胜必得，首通或概率/3胜保底额外一份；百年限次，库存不限）',go:'node14()'},
  {name:'灵草',src:'药圃/百业灵植/奇遇/三峰产出 / 宗门商店',use:'炼丹、回春整队、建筑升级',rate:'稳定产出（多途径）',go:'industry()'},
  {name:'玄铁',src:'百业灵矿/讨妖/奇遇/拍卖/宗门商店',use:'炼器、铸造机关傀儡',rate:'稳定产出（多途径）',go:'industry()'},
  {name:'妖核',src:'讨妖/百业猎营/奇遇/宗门商店',use:'炼器、铸造高阶傀儡',rate:'稳定产出（多途径）',go:'industry()'},
  {name:'灵髓 / 淬砂',src:'界域珍材巡山/拍卖/领地产出 / 宗门商店',use:'法宝温养、高阶淬炼与延寿',rate:'每 25 秒按占领地结算',go:'resources()'},
  {name:'典籍',src:'剑峰产出/奇遇/宗门任务/宗门商店',use:'研习秘典、三峰晋升、偷渡消耗',rate:'每 12 秒按峰阶产出',go:'summits17(0)'},
  {name:'仙晶',src:'行会订单/云游仙商 / 宗门商店',use:'夺舍重修（耗 3 仙晶）',rate:'订单/奇遇稳定获取',go:'orderBoard()'},
  {name:'太虚晶',src:'星坠峡 · 镇境兽巢 / 化神妖王战 / 化神后宗门商店',use:'长周期珍材（可佐证大修士破境积累）',rate:'元婴及以上首领 2% 起（无保底）',go:'node14()'}
];
let srcBookCat14='all',srcBookQuery14='';
function allMaterials14(){
  let list=materialCatalog14.map(m=>({...m,cat:(m.name.includes('灵石')||m.name==='太初露'||m.name==='仙晶')?'stone':(['裂界石','空痕砂','妖王髓','太虚晶'].includes(m.name)?'rift':'base'),qty:
    m.name==='初品灵石'?(G.stoneWallet14?.[0]||0):m.name==='中品灵石'?(G.stoneWallet14?.[1]||0):m.name==='高品灵石'?(G.stoneWallet14?.[2]||0):m.name==='极品灵石'?(G.stoneWallet14?.[3]||0):
    m.name==='太初露'?(G.seeds||0):m.name==='裂界石'?(G.pieces?.[0]||0):m.name==='空痕砂'?(G.pieces?.[1]||0):m.name==='妖王髓'?(G.pieces?.[2]||0):m.name==='太虚晶'?(G.voidCrystal14||0):
    m.name==='灵草'?(G.herb||0):m.name==='玄铁'?(G.ore||0):m.name==='妖核'?(G.core||0):m.name==='灵髓 / 淬砂'?((G.jade||0)+' / '+(G.quench||0)):m.name==='典籍'?(G.scroll||0):m.name==='仙晶'?(G.over?.shard||0):0
  }));
  // 丹药（动态读取 pills）
  if(typeof pills!=='undefined')pills.forEach((n,i)=>list.push({name:n,cat:'craft',qty:G.pills?.[i]||0,src:'丹房炼制 / 百业丹炉',use:pillDesc21(i),rate:'炼丹即时入库',go:'work(1)'}));
  // 符箓（动态读取 G.runes）
  ['天火符','镇灵符','护身符'].forEach((n,i)=>list.push({name:n,cat:'craft',qty:G.runes?.[i]||0,src:'百业符坊 / 落雷奇遇',use:'出战辅助、破防与护身',rate:'符坊稳定产出',go:'industry()'}));
  // 钓鱼台 6 种灵鱼（动态读取 fishNames19）
  if(typeof fishNames19!=='undefined')fishNames19.forEach((n,i)=>list.push({name:n,cat:'fish',qty:G.fishing19?.records?.[i]||0,src:'听涛钓鱼台（'+(i>=2?'稀有':'普通')+'）',use:'计入百业渔获库存，用于炼材与订单',rate:'钓鱼台阶数越高稀有率越高',go:'fishingMenu()'}));
  // 百业 22 种产出（动态读取 trades / shops）
  if(typeof trades!=='undefined'&&typeof shops!=='undefined')trades.forEach((tr,i)=>list.push({name:tr+'产物（'+shops[i]+'）',cat:'trade',qty:G.stock?.[i]||0,src:'百业工坊 · '+shops[i]+'（安排 '+tr+'）',use:'行会订单、炼材与宗门流转',rate:'弟子在岗持续产出',go:'showTrade('+i+')'}));
  // 当前界域珍材（动态读取 charts[plane()][4]）
  if(typeof charts!=='undefined'&&charts[plane()]?.[4])charts[plane()][4].forEach((n,i)=>list.push({name:n+'（'+planes[plane()]+'）',cat:'realm',qty:G.goods?.[i]||0,src:'界域巡山 / 讨妖 / 领地收获',use:'珍材炼化、温养法宝与延寿',rate:'每 25 秒按占领地结算',go:'resources()'}));
  return list;
}
function filterSourceBook14(cat,q){if(cat!=null)srcBookCat14=cat;if(q!=null)srcBookQuery14=q;sourceBook14()}
function sourceBook14(){
  let all=allMaterials14(),q=(srcBookQuery14||'').trim().toLowerCase();
  let items=all.filter(m=>(srcBookCat14==='all'||m.cat===srcBookCat14)&&(!q||((m.name+' '+m.src+' '+m.use).toLowerCase().includes(q))));
  let tabs=[['all','全部'],['stone','灵石/突破'],['rift','空间节点'],['base','基础'],['craft','丹符'],['trade','百业22'],['fish','灵鱼'],['realm','界域珍材']];
  let bar='<input id="srcQ14" type="search" value="'+(srcBookQuery14||'').replace(/"/g,'&quot;')+'" placeholder="搜索材料名 / 来源 / 用途…" oninput="srcBookQuery14=this.value;clearTimeout(window._sbT14);window._sbT14=setTimeout(()=>sourceBook14(),180)" style="width:100%;padding:9px 11px;margin:6px 0;border-radius:8px;border:1px solid #759a87;background:#0e2a26;color:#fff4d2;font-size:14px">';
  let tabRow=group(tabs.map(([k,v])=>btn(v,"filterSourceBook14('"+k+"')",srcBookCat14===k)).join(''));
  let body=items.map(m=>card('<div class=row><b>'+m.name+'</b><small>持有 '+m.qty+'</small>'+btn('前往','closePanel();'+m.go,true)+'</div>'+para('来源：'+m.src)+para('用途：'+m.use)+para('效率：'+m.rate))).join('')||para('未找到匹配材料，请换个关键词或切换分类。');
  panel('全量材料查询 · '+items.length+' / '+all.length+' 项',bar+tabRow+body+group(btn('返回宗门','hub()')+btn('灵脉采集','veinMenu14()')));
}

