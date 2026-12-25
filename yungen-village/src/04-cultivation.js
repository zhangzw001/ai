const pieces14=['裂界石','空痕砂','妖王髓'],counts14=[4,3,5]
function age14(h){let best=h.bio.grade===4&&h.bio.bone+h.bio.mind>=182
return (best?[38,100,240,800]:h.bio.grade===4?[42,128,305,850]:h.bio.grade===3?[48,148,360,880]:[58,175,410,940])[h.lv]||0}
function block14(h){
if(h.world===0&&h.lv===4&&h.sub===0&&!G.link14)return '人界灵脉未通 · 化神后仍受环境压制'
if(h.sub!==2)return ''
if(h.lv===1&&!h.bio.grade)return '伪灵根 · 无法结丹'
if(h.lv===11)return '已至巅峰'
if(!h.world&&h.lv===4||h.world===1&&h.lv===8)return '圆满后飞升'
// 道龄只影响寿元与经历，不再作为突破门槛
if(!h.world&&h.lv===3&&!h.seed14&&!G.link14)return '缺化神机缘 · 需太初露'
return ''}
function ageText14(h){return '道龄 '+h.bio.age+' 岁 · 寿元 '+spanYears(h)+' 岁　'+(block14(h)||'突破不设固定年龄门槛')}
function shard14(k,world=plane()){if(world||G.link14)return;let chance=k===0?32:k===1?10:(F?.type===2&&F.enemyLv>=3?7:0);if(!chance||roll(100)>=chance)return;G.pieces[k]++;if(G.pieces[k]<=counts14[k])log('稀有界隙材料 · '+pieces14[k]+' '+G.pieces[k]+'/'+counts14[k])}
function enough14(){return counts14.every((n,i)=>G.pieces[i]>=n)}
function fuse14(){if(!G.people.some(qual17))return note('须有人界化神修士领路');
if(!enough14()||G.rein14>=3||G.link14)return note('碎片不足或已稳固')
counts14.forEach((n,i)=>G.pieces[i]-=n)
if(!G.node14){G.node14=true;log('发现空间节点 · 星坠峡')}else G.rein14=(G.rein14||0)+1
save();node14()}
function seed14(i){let h=G.people[i];if(h.fallen||h.lv!==3||h.seed14||!G.seeds||G.link14)return
G.seeds--;h.seed14=true;chapter(h,'太初露入体，已得化神机缘');save();node14()}
function riskPct14(h){return h.world?5:chance17(h)}
const stoneNames14=['初品灵石','中品灵石','高品灵石','极品灵石'],stoneValues14=[1,10,100,1000],veinChances14=[92,66,38,18],veinCooldown14=[8,14,22,32];
function syncStoneWallet14(){
if(!G)return;
G.stoneWallet14??=[Math.max(0,Math.floor(G.cash||0)),0,0,0];
let a=G.stoneWallet14=Array.from({length:4},(_,i)=>Math.max(0,Math.floor(G.stoneWallet14[i]||0))),actual=a.reduce((n,q,i)=>n+Math.max(0,q||0)*stoneValues14[i],0),target=Math.max(0,Math.floor(G.cash||0)),diff=actual-target;
if(diff>0){
 while(diff>0){
  for(let i=0;i<4&&diff>0;i++){let take=Math.min(Math.max(0,a[i]||0),Math.floor(diff/stoneValues14[i]));a[i]-=take;diff-=take*stoneValues14[i]}
  if(!diff)break;
  let i=a.findIndex((q,k)=>k>0&&q>0);
  if(i<0)break;
  a[i]--;a[i-1]=(a[i-1]||0)+10;
 }
}
else if(diff<0)a[0]=(a[0]||0)-diff;
G.cash=a.reduce((n,q,i)=>n+Math.max(0,q||0)*stoneValues14[i],0);
}
function stoneSummary14(){syncStoneWallet14();return stoneNames14.map((n,i)=>n+' ×'+(G.stoneWallet14?.[i]||0)).join('　')}
function highestLivingLv14(){return G.people?.reduce((m,h)=>!h.fallen&&h.lv>m?h.lv:m,0)||0}
function pioneerCore14(){return highestLivingLv14()<4&&!(G.grade>=5&&G.link14)&&!!G.people?.some(h=>!h.fallen&&h.lv===3&&h.sub===2&&h.xp>=limit(h))}
function veinUnlocked14(i){let lv=highestLivingLv14();return i===0||(i===1&&(G.grade>=1||lv>=2))||(i===2&&((G.grade>=3&&G.link14)||lv>=3))||(i===3&&((G.grade>=5&&G.link14)||lv>=4||pioneerCore14()))}
// 元婴圆满可尝试核心裂隙，解决第一次化神所需极品灵石的循环门槛。
// 探采一次最多1枚，连续8次未采出时保底；化神正式开采恢复普通核心产量。
function veinMiningTerms14(i,b){let pioneer=i===3&&pioneerCore14(),rng=[[50,80],[8,12],[2,4],[1,2]][i],p=pioneer?0:Math.max(0,Math.min(2,b.domain||0)),m=[[1,1,1,1],[1,1.15,1.5,2.2],[1,1.3,2,3.5]][p][i],cool=[[1,1,1,1],[1,.95,.87,.78],[1,.90,.75,.62]][p][i],extra=[[0,0,0,0],[0,3,5,8],[0,5,10,16]][p][i],yieldScale=b.yieldScale*m,cd=Math.max(2,veinCooldown14[i]*b.cdScale*cool),ch=Math.min(98,(pioneer?12:veinChances14[i])+b.chance+extra);return {pioneer,cd,ch,lo:pioneer?1:Math.max(1,Math.round(rng[0]*yieldScale)),hi:pioneer?1:Math.max(1,Math.round(rng[1]*yieldScale)),yieldScale,rng,domain:p}}
function veinMiningSuccess14(i,t,v){let success=Math.random()*100<t.ch;if(t.pioneer){v.coreDry14=(v.coreDry14||0)+1;if(v.coreDry14>=8)success=true}if(i===3&&success)v.coreDry14=0;return success}
function veinMiningQty14(t){return t.pioneer?1:Math.max(1,Math.floor((t.rng[0]+Math.floor(Math.random()*(t.rng[1]-t.rng[0]+1)))*t.yieldScale+.5))}
function veinBonus14(guardCount,puppetCount){let pl=Math.max(1,Math.min(5,G.peaks17?.[1]||1));let gv=Math.min(4,(G.veinGuards14||[]).filter(id=>canGuard14(G.people?.[id])).length),gp=Math.min(4,(G.puppets14||[]).filter(p=>p.job==='vein'&&(p.dur14??100)>0).length);gv=guardCount??gv;gp=puppetCount??gp;let domain=Math.max(0,...(G.people||[]).filter(h=>!h.fallen&&((h.world===1&&h.lv>=4)||(h.world===2&&h.lv>=8))).map(h=>h.world));return {domain,peak:pl,chance:(pl-1)*3+gv*2+gp*3,cdScale:Math.max(.45,1-(pl-1)*.07-gv*.05-gp*.08),yieldScale:Math.min(2.6,Math.min(2,1+(pl-1)*.08+gv*.06+gp*.12)*(1+rankMining27()))}}
function veinMenu14(){
G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};syncStoneWallet14();
let v=G.vein14,b=veinBonus14(0,0),top=G.stoneWallet14[3]||0;
let rows=[0,1,2,3].map(i=>{
 let unlock=veinUnlocked14(i),t=veinMiningTerms14(i,b),left=Math.max(0,t.cd-(G.time-(v.last[i]??-999)));
 let desc=['浅层灵脉 · 灵气平稳，适合初学采矿','中层灵脉 · 岩层坚硬，需要更强修为','深层灵脉 · 元婴修士可开采',t.pioneer?'核心裂隙 · 元婴圆满试采，只产1枚极品':'核心灵眼 · 化神修士可正式开采'][i];
 let lock=i===1?'宗门升至一阶后开放':i===2?'元婴修士，或宗门三阶并贯通人界灵脉后开放':'有元婴后期圆满修士即可试采；化神或宗门五阶并贯通人界灵脉后正式开放';
 return card('<div class=row><b>'+stoneNames14[i]+'灵脉</b><small>'+(unlock?'已开放':'尚未贯通')+'</small></div>'+para(desc)+para('正在驻守岗位 '+Object.values(v.jobs22||{}).filter(j=>j.layer===i&&j.until>G.time).length+' · 手动：')+para('成功率 '+t.ch+'% · 冷却 '+t.cd.toFixed(1)+' 秒 · 每次 '+t.lo+'～'+t.hi+' 枚 · 累计 '+(v.total[i]||0)+' 枚')+(t.pioneer?para('核心裂隙保底：连续未出 '+(v.coreDry14||0)+' / 8 次，第8次必出。'):'')+(unlock?(left>0?para('灵脉恢复中：'+left.toFixed(1)+' 秒'):btn('开采灵脉','mineVein14('+i+')',true)):para(lock)));
}).join('');
panel('灵脉采集 · 灵石唯一来源',card('<b>灵石储量 · '+G.cash+'</b>'+para(stoneSummary14())+para('丹峰 '+b.peak+' 阶 · 手动采集基础加成：成功率 +'+b.chance+'% · 冷却 -'+Math.round((1-b.cdScale)*100)+'% · 产量 +'+Math.round((b.yieldScale-1)*100)+'%（含最高宗门阶位产量 +'+rankPct27(rankMining27())+'，另可升丹峰提升效率）')+para(top?'已可前往宗门商店购入太初露 ×'+top:'太初露需1枚极品灵石，其他品阶不能抵价。元婴后期圆满即可试采核心裂隙。')+para('自动采集仅维持各品阶经营储备：'+stoneNames14.map((n,i)=>n+' '+veinReserve14(i)+' 枚').join(' · ')+'。库存达到目标后暂停该层，消耗后恢复；手动开采不限库存。')+para(b.domain?'本宗已有实际驻留'+planes[b.domain]+'的合阶修士，贯通上界灵脉：中、高、极品层采矿的实际产量、成功率与冷却改善。仍需真实采集，无自动发放或拆分。':'上界灵脉增益待实际修士入驻；人界原始矿产及首次核心裂隙保底不变。')+para(fundingHint29()+' 自动消费经营底线 '+lifeReserve29()+' 初品。')+para('自动采矿每名弟子或傀儡同一时间仅可占一个矿层，矿层作业冷却完成后才能调岗。所有新灵石只从灵脉开采；普通花费仅支付初品，不自动拆分。兑换比 1 中品 = 10 初品，1 高品 = 10 中品，1 极品 = 10 高品。'))+group([1,2,3].map(i=>btn('拆分1 '+stoneNames14[i],'marketChange22('+i+')')).join(''))+group([1,2,3].flatMap(i=>[10,50].map(n=>btn('拆分'+n+' '+stoneNames14[i],'marketChange22('+i+','+n+')',false))).join(''))+rows+group(btn('驻守灵脉 ('+((G.veinGuards14||[]).length)+'人)','veinGuardMenu14()')+btn('自动采集：'+(G.veinAuto14!==false?'开':'关'),'toggleVeinAuto14()',G.veinAuto14!==false)+btn('材料图鉴','sourceBook14()'))+group(btn('珍材商店','sectShop14()')+btn('古宝商店','shopAncient14()')+btn('三峰议事','summits17(1)')+btn('返回宗门','hub()')));
}
function mineVein14(i){syncStoneWallet14();let v=G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};if(!Number.isInteger(i)||!veinUnlocked14(i))return note('尚未达到此阶灵脉的开采条件');let t=veinMiningTerms14(i,veinBonus14(0,0)),left=t.cd-(G.time-(v.last[i]??-999));if(left>0)return note('灵脉尚未恢复：'+left.toFixed(1)+' 秒');v.last[i]=G.time;v.tries[i]=(v.tries[i]||0)+1;if(!veinMiningSuccess14(i,t,v)){log('灵脉采集失败 · '+stoneNames14[i]+'灵脉');save(true);veinMenu14();return note('灵脉反噬，未能采得灵石；等待恢复后可再试')}let qty=veinMiningQty14(t);G.stoneWallet14??=[0,0,0,0];G.stoneWallet14[i]=(G.stoneWallet14[i]||0)+qty;G.cash=G.stoneWallet14.reduce((n,q,j)=>n+q*stoneValues14[j],0);syncStoneWallet14();v.total[i]=(v.total[i]||0)+qty;log('灵脉采集 · '+stoneNames14[i]+' ×'+qty+'（唯一灵石来源）');save(true);veinMenu14();note('采得 '+stoneNames14[i]+' ×'+qty)}
const taichuPrice14={grade:3,qty:1};
const sectShopItems14=[
 {key:'herb',name:'灵草',amount:25,grade:0,qty:100,minLv:0,desc:'炼丹、养伤与峰脉建设'},
 {key:'ore',name:'玄铁',amount:12,grade:1,qty:8,minLv:0,desc:'炼器、傀儡与阵材基础'},
 {key:'core',name:'妖核',amount:8,grade:1,qty:10,minLv:0,desc:'兽核精华，用于炼器与傀儡'},
 {key:'jade',name:'灵髓',amount:4,grade:2,qty:4,minLv:3,desc:'高阶法宝温养、淬炼与傀儡'},
 {key:'quench',name:'淬砂',amount:10,grade:2,qty:5,minLv:3,desc:'高阶法器与机关铸造'},
 {key:'scroll',name:'典籍',amount:25,grade:1,qty:12,minLv:1,desc:'藏经阁研习与宗门传承'},
 {key:'shard',name:'仙晶',amount:4,grade:1,qty:10,minLv:1,desc:'夺舍重修等机缘消耗'},
 {key:'voidCrystal14',name:'太虚晶',amount:1,grade:3,qty:3,minLv:4,desc:'极稀有空间珍材'},
 {key:'piece0',name:'裂界石',amount:1,grade:3,qty:2,minLv:4,desc:'定界盘材料，须有化神修士'},
 {key:'piece1',name:'空痕砂',amount:1,grade:3,qty:2,minLv:4,desc:'定界盘材料，须有化神修士'},
 {key:'piece2',name:'妖王髓',amount:1,grade:3,qty:2,minLv:4,desc:'定界盘材料，须有化神修士'}
];
function shopPriceText14(req){return req.qty+' 枚'+stoneNames14[req.grade]}
function shopItemQty14(a){if(a.key==='shard')return G.over?.shard||0;if(a.key.startsWith('piece'))return G.pieces?.[Number(a.key.slice(5))]||0;return G[a.key]||0}
function shopItemOpen14(a){return highestLivingLv14()>=a.minLv}
function shopStock22(key,cap,period){let m=market22(),r=Math.floor(G.year/period);let a=m.shop[key];if(!a||a.round!==r)a=m.shop[key]={round:r,left:cap};return a}
function shopTabs14(ancient=false){return group(btn('珍材商店','sectShop14()',!ancient)+btn('古宝商店','shopAncient14()',ancient)+btn('灵脉采集','veinMenu14()'))}
function sectShop14(){syncStoneWallet14();let top=G.stoneWallet14[3]||0;panel('宗门商店 · 珍材商店',shopTabs14(false)+card('<b>化神机缘 · 太初露</b>'+para('价格：1 枚极品灵石 / 瓶（不接受其他品阶抵价）')+para('库存：'+(G.seeds||0)+' 瓶 · 元婴后期圆满即可试采核心裂隙，正式化神后核心灵脉正常开放。')+para('当前极品灵石 '+top+' 枚 · '+stoneSummary14())+(top?btn('购买太初露 · 1 极品灵石','buyTaichu14()',true):para('极品灵石不足，无法购买。')))+'<h3>各品阶材料</h3>'+sectShopItems14.map((a,i)=>card('<div class=row><b>'+a.name+' ×'+a.amount+'</b><small>持有 '+shopItemQty14(a)+'</small></div>'+para(a.desc)+(a.grade>=2?para('本期库存 '+shopStock22('mat'+i,3,10).left+' / 3 · 每十年补货'):'')+para('单份 '+shopPriceText14(a)+(shopItemOpen14(a)?'':' · 需'+realm[a.minLv]+'修士解锁'))+(shopItemOpen14(a)&&canSubStone14(a)&&(a.grade<2||shopStock22('mat'+i,3,10).left)?btn('购买一份','buySectMat14('+i+')',true):para(!shopItemOpen14(a)?'需'+realm[a.minLv]+'修士解锁':a.grade>=2&&!shopStock22('mat'+i,3,10).left?'本期已售罄，十年一期补货':'指定品阶不足：持有 '+(G.stoneWallet14[a.grade]||0)+' 枚'+stoneNames14[a.grade])))).join('')+group(btn('返回宗门','sect()')))}
function buyTaichu14(){if(!takeSubStone14(taichuPrice14))return note('需1枚极品灵石，其他灵石不可抵价');G.seeds=(G.seeds||0)+1;log('宗门商店：以1枚极品灵石购入太初露 ×1');save(true);sectShop14();note('已购入太初露 ×1')}
function buySectMat14(i){let a=Number.isInteger(i)?sectShopItems14[i]:null;if(!a||!shopItemOpen14(a))return note('商品未开放');let slot=a.grade>=2?shopStock22('mat'+i,3,10):null;if(slot&&!slot.left)return note('本期珍材售罄，十年一期补货');if(!takeSubStone14(a))return note('指定品阶灵石不足');if(slot)slot.left--;if(a.key==='shard'){G.over.shard=(G.over.shard||0)+a.amount}else if(a.key.startsWith('piece')){let p=Number(a.key.slice(5));G.pieces[p]=(G.pieces[p]||0)+a.amount}else G[a.key]=(G[a.key]||0)+a.amount;log('宗门商店：购入'+a.name+' ×'+a.amount);save(true);sectShop14();note('已购入'+a.name+' ×'+a.amount)}
function shopAncientPrice14(a){let premium=Math.max(0,a.v-[6,9,12][a.p]);return a.p===0?{grade:2,qty:8+premium}:a.p===1?{grade:3,qty:2+Math.floor(premium/2)}:{grade:3,qty:4+Math.floor(premium/2)}}
function shopAncientStatus14(a){
 if(a.t!==0)return relicTitles[a.t]+'为唯一宝物，仅展示，不出售';
 if(a.p!==plane())return '须实际进驻'+planes[a.p]+'后在本界商店购买';
 if(!shopStock22('ancient'+a.id,2,20).left)return '本期已售罄 · 二十年一期补货';
 let req=shopAncientPrice14(a);if(!canSubStone14(req))return '指定品阶不足 · 持有 '+(G.stoneWallet14[req.grade]||0)+' 枚'+stoneNames14[req.grade];
 return '';
}
function shopAncient14(k=-1,p=plane(),tier=0,stock=0,page=0){
 syncStoneWallet14();
 if(!Number.isInteger(k)||k<-1||k>=schoolName.length)k=-1;
 if(!Number.isInteger(p)||p<0||p>=planes.length)p=plane();
 if(![0,1,2].includes(tier))tier=0;
 if(![0,1,2].includes(stock))stock=0;
 let list=catalog.filter(a=>a.t===tier&&(tier?source12(a,p):a.p===p)&&(k<0||a.k===k)&&(!stock||(stock===1?a.t===0&&shopStock22('ancient'+a.id,2,20).left>0:(G.hoard[a.id]||0)>0)));
 let count=Math.max(1,Math.ceil(list.length/12));page=Math.max(0,Math.min(count-1,Number.isInteger(page)?page:0));
 let show=(kk=k,pp=p,tt=tier,ss=stock,nn=0)=>'shopAncient14('+[kk,pp,tt,ss,nn].join(',')+')';
 let pager=group((page>0?btn('上一页',show(k,p,tier,stock,page-1)):'')+para('第 '+(page+1)+' / '+count+' 页 · '+list.length+' 件商品')+(page<count-1?btn('下一页',show(k,p,tier,stock,page+1)):''));
 let rows=list.slice(page*12,(page+1)*12).map(a=>{
  let price=a.t===0?shopAncientPrice14(a):null,reason=shopAncientStatus14(a),owned=G.hoard[a.id]||0;
  let status=price?'单件 '+shopPriceText14(price)+' · 本期库存 '+shopStock22('ancient'+a.id,2,20).left+' / 2':'本存档唯一 · 非卖品';
  return card('<div class=crest>'+icon11(a.k,4+a.t)+'<div><b>'+a.name+'</b>'+para(relicTitles[a.t]+' · '+schoolName[a.k]+' · '+realmTag(a)+' · 持有 '+owned)+'</div></div>'+record12(a)+relicShopPreview33(a)+para(status)+group(reason?para(reason):btn('购入古宝 · '+shopPriceText14(price),'buyShopAncient14('+[a.id,k,p,tier,stock,page].join(',')+')',true))+btn('查看宝物','review('+a.id+')'))
 }).join('');
 panel('宗门商店 · 古宝商店',shopTabs14(true)+card('<b>'+planes[p]+' · '+relicTitles[tier]+'</b>'+para('在此预览三界全部宝物。仅实际驻地的可重复古宝出售；通天灵宝、玄天至宝均非卖品，保持唯一。购买古宝按实际品阶支付，每二十年每件补货2份。')+para(stoneSummary14())+btn('万宝录','collection()'))+group(planes.map((n,i)=>btn(n+(i===plane()?' · 本界':''),show(k,i),p===i)).join(''))+group(relicTitles.map((n,i)=>btn(n+(i?' · 展示':''),show(k,p,i,0),tier===i)).join(''))+group([btn('全部流派',show(-1),k<0),...schoolName.map((n,j)=>btn(n,show(j),k===j))].join(''))+group([btn('全部库存',show(k,p,tier,0),stock===0),btn('有库存',show(k,p,tier,1),stock===1),btn('已拥有',show(k,p,tier,2),stock===2)].join(''))+pager+(rows||card('无匹配宝物'+para('切换三界、稀有度、流派或库存筛选可查看其它商品。')+btn('清除筛选',show(-1,p,0,0))))+pager+group(btn('返回宗门','sect()')));
}
function buyShopAncient14(id,k=-1,p=plane(),tier=0,stock=0,page=0){
 let a=Number.isInteger(id)?catalog[id]:null;
 if(!a||a.t!==0||a.p!==plane())return note('仅出售实际进驻界域的可重复古宝');
 let reason=shopAncientStatus14(a);if(reason)return note(reason);
 let slot=shopStock22('ancient'+id,2,20);if(!takeSubStone14(shopAncientPrice14(a)))return note('指定品阶灵石不足');
 slot.left--;G.hoard[id]=(G.hoard[id]||0)+1;log('宗门商店：购入古宝 '+a.name);save(true);
 shopAncient14(k,p,tier,stock,page);note('已购入 '+a.name+' ×1，前往万宝录认主')
}
function needsDew14(h){return !!h&&!h.fallen&&!h.world&&h.lv===3&&h.sub===2&&h.xp>=limit(h)&&!h.seed14&&!G.link14}
function dewGuide14(i){let h=G.people[i];if(!needsDew14(h))return destiny(i);
 syncStoneWallet14();let have=G.seeds||0,top=G.stoneWallet14[3]||0,can=have>0||canSubStone14(taichuPrice14);
 panel('化神机缘 · '+names(i),card('<b>'+stage(h)+' · 修为圆满</b>'+para('需一瓶太初露才能引动化神之劫。商店单价 1 枚极品灵石；库存 '+have+'。')+para('现有极品灵石 '+top+' 枚'+(can?'':'，前往已开放的核心裂隙试采，连续8次未出必得1枚。'))+(can?btn(have?'赐予太初露':'购买并赐予 · 1 极品灵石','buyAndGrantDew14('+i+')',true):btn('前往灵脉采集','veinMenu14()',true)))+group(btn('查看修士','profile('+i+')')+btn('宗门','hub()')))}
function buyAndGrantDew14(i){let h=G.people[i];if(!needsDew14(h))return note('该修士当前无需太初露');
 if(!G.seeds){if(!takeSubStone14(taichuPrice14))return dewGuide14(i);G.seeds=(G.seeds||0)+1;log('宗门商店：以1枚极品灵石购入太初露 ×1')}
 if(!G.seeds)return note('太初露库存不足');seed14(i);save(true);destiny(i);note('已赐太初露 · 可引动化神天劫')}
function crossingGuide14(){
 if(G.link14)return '';
 let h=G.people.filter(v=>!v.fallen&&!v.world).sort((a,b)=>step11(b)-step11(a))[0];
 if(!h)return '';
 let ready=qual17(h),dew=h.lv===3&&!h.seed14,missing=pieces14.map((n,i)=>n+' '+(G.pieces[i]||0)+'/'+counts14[i]).join(' · ');
 return card('<b>首次破界路线 · 当前领路者 '+names(h.i)+'</b>'+para(stage(h)+' · '+Math.floor(h.xp/limit(h)*100)+'% 修为 · '+missing)+para('① 元婴后期圆满、备太初露，渡化神劫；② 收集三类材料，合定界盘；③ 化神单挑节点妖王；④ 击败后再判破界机缘。')+group((dew?btn('太初露准备','dewGuide14('+h.i+')',true):btn('修炼 / 渡劫','destiny('+h.i+')',!ready))+btn('材料图鉴','sourceBook14()')+(ready&&G.node14?btn('评估偷渡风险','risk('+h.i+')',true):'')))
}
function node14(){
let n=G.rein14||0
panel('空间节点 · '+(G.link14?'已贯通':G.node14?'星坠峡':'寻踪'),'<div class="gate14"><div class="ring14">'+(G.link14?'通':G.node14?'界':'寻')+'</div><b>'+(G.link14?'人界灵脉贯通 · 灵气仍仅为低浓度':G.node14?'裂隙稳固 '+n+' / 3　破界基础率 '+(18+10*n)+'%':'合成定界盘 · 探明坐标')+'</b></div>'+
(!G.link14?card(pieces14.map((s,k)=>'<div class=row><b>'+s+'　'+G.pieces[k]+' / '+counts14[k]+'</b>'+'</div>').join('')+(n<3&&G.people.some(qual17)?group(btn(G.node14?'再耗一套 · 破界基础率 +10%':'合成定界盘','fuse14()',enough14())):'')+para('在人界收集，化神后才能合盘探索。首次偷渡成功前，化神初期封顶。须化神领路，单挑战胜化神妖王后再判机缘。战败有七成陨落，破界失败有五成陨落，幸存养伤三十年。')):para('空间节点贯通后，人界灵气略有回升，但仍远低于灵界；化神不再受太初露硬性限制。'))+
crossingGuide14()+group(btn('三界飞升台','sky()')+btn('成长规则','stagesGuide()')+btn('本界外宗 / 结交','realmPeers14()'))+group(btn('进入星坠峡 · 十二境刷宝','openRiftMap14()',true))+para('十二境后期极限首领，建议同境后期六人组队；每副本滚动百年最多3次，同一修士同副本百年1次。胜利结算大量材料、极品以上法器、通天灵宝、玄天至宝及异虫；35%奇遇。此外围副本不同于化神偷渡单挑战。')+para('太初露 × '+G.seeds+' · 宗门商店1枚极品灵石购买，秘境与战斗不再掉落。')+group(btn('前往宗门商店','sectShop14()',true)+btn('灵脉采集','veinMenu14()')+btn('材料获取图鉴','sourceBook14()'))+G.people.filter(h=>!h.fallen&&!h.world).map(h=>card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para(ageText14(h))+group((h.lv===3&&!G.link14&&!h.seed14?btn('赐太初露','seed14('+h.i+')'):'')+(G.node14&&illicit(h)?btn('偷渡评估','risk('+h.i+')',true):'')+btn('详情','profile('+h.i+',1)')))).join(''))}
function risk(i){let h=G.people[i];if(!h.world)return brief17(h);
let p=riskPct14(h)
panel('裂隙偷渡 · '+names(i),card('<b>'+planes[h.world]+' → '+planes[h.world+1]+'</b>'+para('每次 300 灵石和 30 典籍，至少留一人。')+'<p class=warning>破界基础率 '+p+'%　永久陨落 '+(100-p)+'%</p>'+para('失败无法正常复活，确认让该修士冒险？'))+group(btn('放弃','stepBack()',true)+btn('确认冒死偷渡','cross('+i+',true)')))}
function announce14(i){let s=names(i)+' 偷渡成功，打通人界灵脉！';log(s);save();panel('三界通告','<div class=gate14><div class=ring14>通</div><b>'+s+'</b></div>'+para('人界灵脉略有复苏，但仍保持低浓度修行环境；解开化神初期限制，众生无需太初露也可尝试化神。')+group(btn('查看三界','sky()',true)))}
function stagesGuide(){panel('修行路线',card('<b>人界 · 每 6 秒一年</b>'+para('不设固定年龄门槛；是否突破只看修为圆满、灵根资质、功法与渡劫。人界灵气浓度约 1%，修行速度极慢，正常修士往往需数百年至千年。')+para('基础寿元 100 / 220 / 520 / 1000 / 2000 年，血脉和延寿另计。伪灵根不能结丹。人界灵气稀薄，元婴突破依赖长期积累、功法与机缘。'))+para('化神起可挑战节点妖王。首人成功后解除灵薄，化神后期圆满可正常飞升。灵界合体可偷渡，渡劫后期圆满可飞升仙界。')+group(btn('寻找节点','node14()',true)+btn('三界','sky()')))}
function sky(){panel('三界 · 飞升台','<div class=skyhead><b>'+planes[plane()]+'　修炼 ×'+[G.link14?1.4:.66,1.65,3.25][plane()]+'</b><br>人界'+(G.link14?'灵脉已通':'灵气浓度约 1% · 化神初期封顶')+'</div>'+group(planes.map((s,i)=>btn(s+(i>G.open?' · 封':''),'shiftTo('+i+')',i===plane())).join(''))+group(btn('空间节点','node14()',true)+btn('本界外宗 / 结交','realmPeers14()')+btn('三界历练','patrolOverview23()')+btn('路线','stagesGuide()')+btn('九霄','ascend()')+btn('仙盟天命','allianceMenu34()',true))+G.people.map((h,i)=>h.fallen?btn(names(i)+' · '+h.mode,'memorial('+i+')'):card('<b>'+names(i)+' · '+stage(h)+' · '+planes[h.world]+'</b>'+para(ageText14(h))+track(h.xp,limit(h))+group(btn('仙骨 · 4晶','immortal('+i+')')+btn('修炼','profile('+i+',1)')+(normal(h)?btn('飞升','cross('+i+',false)',true):illicit(h)?btn('偷渡','risk('+i+')'):'')))).join(''))}

const bookDepthScale14=l=>1+.10*(Math.max(1,Math.min(6,l||1))-1);
const artVal14=(a,l=1)=>Math.round((4+(a.id%17)*.25+Math.floor(a.id/30)*.55)*bookDepthScale14(l)*100)/100
const causes14=splitWords('气血低于一半 遭遇首领 同根共鸣 以多敌一 第三次出手')
function synergies14(h,n){
for(let j of builds14(h)){
let a=codex13[j];if(!a||a.slot===2)continue
if([h.hp<hpmax(h)*.5,F.type===2,h.bio.elements.includes(a.el),F.team.length>F.mob.filter(m=>m.hp>0).length,h.strike%3===0][a.trigger])n*=1+a.bonus14*bookDepthScale14(depth14(h,j))/100}
return n}
function perkText14(a,h){let n=artVal14(a,depth14(h,a.id)),s=pretty13(scaled13(h,n)),t=(n/12).toFixed(2)
return a.slot!==2?causes14[a.trigger]+'时，出手威力 +'+(a.bonus14*bookDepthScale14(depth14(h,a.id))).toFixed(1)+'% · '+kinds14[a.pattern]:'施法 · '+['增伤 '+n+'%','回复 '+s+' 气血','定身 '+t+' 秒','护盾 '+t+' 秒','充雷 '+n+'%（回合制回复法力）','破甲 '+(n/5).toFixed(2)+' 秒','全队回复 '+pretty13(scaled13(h,n/2)),'额外术伤 '+s,'狂怒 '+t+' 秒（回合制增伤）','护阵 '+t+' 秒（回合制减伤）'][a.spell]}
function bookPulse22(id,l=1){let a=codex13[id];if(!a||a.slot!==2)return null;let v=artVal14(a,l);return {id:a.id,spell:a.spell,v,t:v/12}}
function battleBook22(u,ctx){let n=1;for(let id of u.build22||[]){let a=codex13[id];if(!a||a.slot===2)continue;if([ctx.life<.5,ctx.boss,(u.elements22||[]).includes(a.el),ctx.allies>ctx.enemies,ctx.turn%3===0][a.trigger])n*=1+a.bonus14*bookDepthScale14(u.bookDepth22?.[id])/100}return Math.min(1.30,n)}
// One round adapter for tournament, PvP and rift. The underlying spell and magnitude
// are the same as cast14; seconds translate to bounded turn effects, not free extra turns.
function roundBook22(u,act,ctx){
let out={mult:battleBook22(u,ctx),heal:0,teamHeal:0,guard:0,expose:0,stun:0,mp:0,sp:0,extra:0},a=act.k===11?bookPulse22(u.book22,u.bookDepth22?.[u.book22]):null;
let b=u.bookStats22||[];out.mult*=1+Math.min(.24,(b[4]||0)/100);out.heal+=b[8]||0;if(act.k===11){out.mult*=1+Math.min(.25,(b[2]||0)*.005);out.heal+=b[5]||0;out.expose=Math.min(.15,(b[7]||0)*.045)}
if(a){let {spell,v,t}=a;switch(spell){case 0:out.mult*=1+v/100;break;case 1:out.heal+=v;break;case 2:out.stun=Math.min(.35,t*.24);break;case 3:out.guard=Math.min(.35,t*.24);break;case 4:out.mp=v/100;break;case 5:out.expose=Math.max(out.expose,Math.min(.24,v/65));break;case 6:out.teamHeal=v/2;break;case 7:out.extra=v;break;case 8:out.mult*=1+Math.min(.25,t*.15);break;case 9:out.guard=Math.min(.35,t*.20)}}
return out}
function bookGuard22(u){return Math.min(.24,(u.bookStats22?.[3]||0)*.008)}
function localRoundBook22(u,act,ctx){let e=roundBook22(u,act,ctx),h=u.i!=null?G.people[u.i]:null;
let a=catalog[u.relic22];if(a&&ctx.turn>=(u.relicNext22||0)){
 let g=a.gift,fire=[ctx.turn===1,ctx.turn%3===0,act.k===11,act.k!==11,ctx.enemyLife<.5,g.high26?ctx.life<.7:ctx.boss];
 if(g.war&&fire[g.j]){let v=g.amount;switch(g.k){case 0:e.heal+=v;break;case 1:e.stun=Math.max(e.stun,Math.min(.35,v*.22));break;case 2:e.guard=Math.max(e.guard,Math.min(.35,v*.18));break;case 3:e.expose=Math.max(e.expose,Math.min(.25,v*.10));break;case 4:e.mp+=v/100;break;case 5:e.mult*=1+v*.15;break;case 6:e.teamHeal+=v;break;case 7:e.mult*=1+v/100;break;case 8:e.mp+=v/100;break;case 9:e.sp+=v/100;break}u.relicNext22=ctx.turn+[5,4,3][a.t];e.relic=a.name}
}
if(a?.t===2&&u.awaken22&&ctx.turn>=(u.mandateNext26||0)&&[ctx.turn%3===0,ctx.turn%3===0,act.k===11,act.k===11,act.k===11,ctx.turn%3===0,act.k===11,ctx.enemyLife<.5,act.k!==11,act.k===11][a.id-200]){switch(a.id-200){case 0:e.mult*=1.42;break;case 1:e.heal+=35;break;case 2:e.extra+=36;break;case 3:e.stun=Math.max(e.stun,.28);break;case 4:e.guard=Math.max(e.guard,.35);break;case 5:e.mult*=1.24;break;case 6:e.teamHeal+=42;break;case 7:e.mult*=1.48;break;case 8:e.mult*=1.36;break;case 9:e.mult*=1.34;e.mp+=.25;break}u.mandateNext26=ctx.turn+5;e.relic=a.name}

if(h&&act.k===11){if(u.cupSoul14?.[0]??made13(h,1))e.heal+=Math.ceil((u.max||u.hp)/unit13(u.lv??h.lv)*.08);if(u.cupSoul14?.[1]??made13(h,2))e.mp+=.08}
return e}
function cast14(h,n){
let a=bookPulse22(slot14(h,2),depth14(h,slot14(h,2)));if(!a)return n
let {v,t}=a
switch(a.spell){case 0:n*=1+v/100;break;case 1:patchHP13(h,v);break;case 2:F.stun=Math.max(F.stun,t);break;case 3:F.shield=Math.max(F.shield,t);break;case 4:F.charge=Math.min(100,F.charge+v);break;case 5:F.break=Math.max(F.break,v/5);break;case 6:for(let i of F.team)if(G.people[i].hp)patchHP13(G.people[i],v/2);break;case 7:n+=v;break;case 8:F.rage=Math.max(F.rage||0,G.time+t);break;case 9:F.ward=Math.max(F.ward||0,G.time+t)}
return n}
function pattern14(q,a,x,y,t,r){
if(!a)return
q.save();q.translate(x,y);let j=a.id,n=4+a.form,u=t*6.283,f='hsl('+((j*137.508+38)%360)+' 96% 70%)',p=a.pattern
q.globalCompositeOperation='lighter';q.strokeStyle=f;q.fillStyle=colors[a.el];q.lineWidth=1.2;q.rotate(j+u*(1+j%4)*.25)
for(let i=0;i<n;i++){q.rotate(6.283/n);q.beginPath()
let d=r*(.7+.26*Math.sin(u+i*6.28/n)),b=r*.22
switch(p){
case 0:q.moveTo(0,d);q.lineTo(0,-b);q.lineTo(3,0);q.moveTo(-4,d*.8);q.lineTo(4,d*.8);break
case 1:q.moveTo(0,0);q.quadraticCurveTo(-d,d/3,0,d);q.lineTo(2,b);break
case 2:q.arc(0,b,d,.3,1.7);break
case 3:q.arc(0,0,d,0,1);break
case 4:for(let k=0;k<7;k++)q.lineTo(5*Math.sin(k*15+i+u*4),d*k/6);break
case 5:q.ellipse(0,d/2,b,d/2,0,0,6.284);break
case 6:q.rect(-b*.5,d,b,b);q.moveTo(-b,d);q.lineTo(b,d+b);break
case 7:q.arc(0,d,2,0,6.29);q.moveTo(0,d);q.lineTo(b,d+b);break
case 8:q.moveTo(-b,-d);q.lineTo(3,d);q.lineTo(-3,b);break
case 9:q.moveTo(0,0);q.quadraticCurveTo(b,d,b*2,d);q.lineTo(b,b);break
case 10:q.moveTo(0,0);q.lineTo(d,b);q.lineTo(d,-b);break
case 11:q.moveTo(0,0);q.bezierCurveTo(-d,b,d,b,0,r)}
q.stroke();q.fillRect(-1,d,2,3)}
q.restore()}
function tripleFx14(h,m,t){builds14(h).forEach((j,k)=>pattern14(c,codex13[j],k===2?m.x:h.x,(k===2?m.y:h.y)-12,t,12+k*6))}
function preview14(){if($("pk14")?.fight)return replay14($("pk14"));let e=$('art14');if(!e)return;let q=e.getContext('2d');q.clearRect(0,0,580,190);q.shadowBlur=10;q.shadowColor='#62fffc';q.lineWidth=3;pattern14(q,codex13[e.dataset.id],290,94,clock*.44,74)}

const provinces=splitWords('青萝州 鸣沙州 镜湖州 栖霞州 朔雪州 星陨州'),hues14=['#65d4ab','#ffc069','#62d5ed','#ff9985','#ceecff','#d3afff'],sects14=splitWords('竹溪楼 苍梧剑院 寒潭谷 松石门 听雨观 云栖宫 沙海阁 眠龙窟 驼铃寺 赤灯盟 风蚀堡 天砂宗 莲台水府 映星宫 渔火楼 秋汀庵 鱼龙宗 潮音院 烟岚阁 丹霞山 枫火殿 焚玉谷 朱雀台 照晚宗 雪螭洞 天霜院 断冰门 玄羽阁 北溟楼 寂雪宫 辰砂殿 长夜盟 天衡观 落星山 逐日门 紫微宫')
const sig14=splitWords('青鳞蛇 岩甲蝎 银须鲛 丹翎雀 雪原貂 星尾狐'),produce14=splitWords('灵草 玄铁 参悟 妖核 淬砂 灵髓')
function localLoot14(){
let a=G.area14||0,d=G.visits14??=Array(6).fill(0);d[a]++;for(let j=0;j<6;j++)if(G.treat14?.[6*a+j])G.scroll++
if(d[a]%[1,1,1,2,4,8][a]===0)G[['herb','ore','insight','core','quench','jade'][a]]+=[3,1,4,1,1,1][a]}
function land14(q){
let a=G.area14||0;q.save();q.fillStyle=hues14[a]+'25';q.fillRect(-180,340,720,mapEnd-340)
q.font='bold 17px serif';q.textAlign='center';q.fillStyle='#102425cd';q.fillRect(102,354,156,28);q.fillStyle=hues14[a];q.fillText(provinces[a]+' · '+sig14[a],180,374);q.restore()}
function provinces14(){
let a=G.area14||0
panel('人界 · 六州行旅',links16()+rankLinks15()+'<div class="six14">'+provinces.map((v,k)=>'<button onclick="peers14('+k+')" style="color:'+hues14[k]+';background-position:'+((k%3)*50)+'% '+(k<3?0:100)+'%"><b>'+v+(k===a&&!plane()?' ◈':'')+'</b><small>'+produce14[k]+' · '+(G.visits14?.[k]||0)+'胜</small></button>').join('')+'</div>'+para('点州名查看六宗、切磋或前往当地巡猎。各州共用山门，野外、特产与榜主各异。')+group(btn('同门切磋','peers14('+a+',-1,1)',true)+btn('称号榜','hall14()')+btn('驻地','regions()'))+card('<b>论道规矩</b>'+para('演武从满血开始，实耗法力、神识和符箓，点到为止。天骄至多逆战一小阶，绝不跨大境。击败同职业在位者即可夺魁，每十年外宗会挑战榜主。')))
for(let e of document.querySelectorAll('.six14 button'))e.style.backgroundImage='linear-gradient(#07172755,#031122df),url('+backdrop.src+')'}
function go14(a){
if(!plane()&&G.area14===a){closePanel();home();return}G.next14=a;closePanel();if(!active())enter14();else note('待本轮出征结束后转往'+provinces[a])}
function enter14(){
let a=G.next14;G.next14=null;if(plane())land(0);G.area14=a;resetWild();init16();home();log('入境 · '+provinces[a]);save()}
function local14(i){let h=G.people[i];return {...stats15(h),name:names(i),i,k:school(h),rank:step11(h),cap:cap11(h),hp:hpmax(h),atk:hitPower13(h),book:slot14(h,2),code:i+6,sect:G.sect}}
function rivals14(a,k){return Array.from({length:6},(_,j)=>rival14(a,j,k)).sort((x,y)=>y.rank-x.rank||y.atk-x.atk)}
function leader14(a,k){
let rec=(G.champ14??={})[a*8+k],h=G.people[rec?.i]
if(h&&!h.fallen&&rec.round===h.rounds)return local14(h.i)
let id=G.lords15?.[a*8+k];return id!=null?view15(G.npcs15[id]):rivals14(a,k)[0]}
function titles14(i){let h=G.people[i],k=school(h);if(!G.champ14)return ''
let n=provinces.filter((v,a)=>G.champ14[a*8+k]?.i===i&&leader14(a,k).i===i)
return n.length===6?'人界第一'+schoolName[k]:n.length?n[0]+'第一'+schoolName[k]+(n.length>1?' 等'+n.length+'冠':''):''}
function hall14(a=G.area14||0){
panel('风云榜 · '+provinces[a],group(provinces.map((v,b)=>btn(v,'hall14('+b+')',b===a)).join(''))+para('六州同职全冠可获「人界第一」。每十年守擂一次，下一轮在第 '+(Math.floor(G.year/10)+1)*10+' 年。')+schoolName.map((s,k)=>{let u=leader14(a,k);return card('<b>'+provinces[a]+'第一'+s+'</b>'+para(u.name+' · '+u.sect+' · '+level11(u.rank)+'期')+btn('论道','peers14('+a+','+(G.people.find(h=>!h.fallen&&school(h)===k)?.i??-1)+',0,'+k+')',u.i!=null))}).join('')+group(btn('六州','provinces14()')))}
function peers14(a=0,i=-1,inner=0,k=-1){
let h=G.people[i];if(!h||h.fallen)h=G.people.find(u=>!u.fallen)
if(!h)return family();i=h.i;if(k<0)k=school(h)
let king=leader14(a,k),list=inner?G.people.filter(u=>!u.fallen&&u.i!==i).map(u=>local14(u.i)):rivals14(a,k)
if(!inner&&king.i!=null&&king.i!==i)list.unshift(king)
panel(inner?'同门切磋':provinces[a]+' · 六宗论道',(!inner?'<div class="vista14" style="color:'+hues14[a]+'"><b>'+sig14[a]+'栖地 · '+produce14[a]+'</b>　'+btn(!plane()&&G.area14===a?'当前州域':'前往巡猎','go14('+a+')',true)+'</div>':'')+(!inner?localMap14(a,i):'')+group(btn('六州','provinces14()')+btn(inner?'外宗':'同门','peers14('+a+','+i+','+(1-inner)+')')+btn('称号榜','hall14('+a+')'))+para('出战 · '+schoolName[school(h)]+' '+names(i)+'　'+stage(h)+'　胜 '+(h.win14||0))+'<select class=sel14 onchange="peers14('+a+',+this.value,'+inner+')">'+G.people.filter(u=>!u.fallen).map(u=>'<option value='+u.i+(u.i===i?' selected':'')+'>'+names(u.i)+' · '+schoolName[school(u)]+' · '+stage(u)+'</option>').join('')+'</select>'+(!inner?para('夺魁需同职业对战榜主。普通修士与天骄一同成长。')+'<div class=jobs14>'+schoolName.map((s,b)=>btn(s,'peers14('+a+','+i+',0,'+b+')',k===b)).join('')+'</div>':'')+list.map(u=>card('<div class=row><b>'+(king.code===u.code&&!inner?'♛ ':'')+u.name+' · '+(u.i==null?u.sect:schoolName[u.k])+'</b>'+(u.i==null?btn('详情','outsider15('+u.id+','+i+')'):'')+btn(u.rank>cap11(h)?'试招':'切磋','match14('+[a,i,inner,k,u.code]+')',u.rank<=cap11(h))+'</div>'+para(level11(u.rank)+'期　'+(u.age?u.age+'岁 · ':'')+'气血 '+pretty13(u.hp)+'　攻 '+pretty13(u.atk)))).join(''));if(!inner)paint14(a)}
function localMap14(a,i){
return '<div class=chart14><canvas id=valley14 width=640 height=320></canvas>'+sects14.slice(6*a,6*a+6).map((s,j)=>'<button style="left:'+[18,51,81,19,48,81][j]+'%;top:'+[23,35,21,75,65,76][j]+'%" onclick="school14('+[a,j,i]+')">'+(G.treat14?.[6*a+j]?'盟 · ':'')+s+'</button>').join('')+'</div>'}
function paint14(a){
let e=$('valley14');if(!e||!backdrop.naturalWidth)return
let q=e.getContext('2d');q.drawImage(backdrop,a%3*512,80+Math.floor(a/3)*450,512,335,0,0,640,320)
q.fillStyle=hues14[a]+'35';q.fillRect(0,0,640,320);q.strokeStyle='#fff4c8';q.lineWidth=4;q.setLineDash([4,7]);q.beginPath();for(let [x,y] of [[114,72],[323,106],[518,68],[518,240],[307,206],[119,237],[114,72]])q.lineTo(x,y);q.stroke()}
function school14(a,j,i){
let h=G.people[i],d=6*a+j,r=G.rep14?.[d]||0
panel(provinces[a]+' · '+sects14[d],card('<b>'+(G.treat14?.[d]?'已结盟 · 巡猎额外得典籍':'同道声望 '+r+' / 3')+'</b>'+track(r,3)+para('首胜一名门人得 1 声望。战胜三人可缔结盟约，获宗门传承一卷，此后在本州每胜额外获得 1 典籍。')+(!G.treat14?.[d]?group(btn('缔结盟约','pact14('+[a,j,i]+')',r>=3)):group(btn('盟宗委托 / 换卷','allyTask14('+[a,j,i]+')',true))))+para('我方 · '+names(i)+'　'+stage(h)+'　'+schoolName[school(h)])+schoolName.map((v,k)=>{let u=rival14(a,j,k);return card('<div class=row><b>'+u.name+' · '+v+'</b>'+btn('详情','outsider15('+u.id+','+i+')')+btn(G.wins14?.[u.id]?'再战':'切磋','match14('+[a,i,0,k,j]+')',k===school(h))+'</div>'+para(u.age+'岁 · '+level11(u.rank)+'期 · '+books[u.book]+' · '+spouseText14(G.npcs15[u.id])))}).join(''))}
function pact14(a,j,i){if(!plane()&&G.over.state[factionForSect14(a*6+j)]===-1)return note('九域势力敌对，须先议和');if(grudge16(a*6+j)>0)return note("请先化解恩怨");
let d=6*a+j;if(G.treat14?.[d]||(G.rep14?.[d]||0)<3)return note('须战胜三名不同门人')
;(G.treat14??={})[d]=true;unlock14(3,step11(G.people[i]),'外宗交换');syncHumanDipl14(d);save();school14(a,j,i);note('与'+sects14[d]+'结盟')}

function allyTask14(a,j,i){let d=6*a+j,t=G.allyTask14?.[d]||0;
 panel(sects14[d]+' · 盟宗委托',card('<b>共同整理藏经</b>'+para('交付典籍15、灵草8；盟宗交换一卷不高于我方修士及对方持有的功法，额外参悟3。每20年一次。')+para('下次可交换：第 '+Math.max(t,G.year)+' 年')+(G.treat14?.[d]&&t<=G.year?btn('交付并交换','claimAllyTask14('+[a,j,i]+')',true):''))+btn('返回盟宗','school14('+[a,j,i]+')'))
}
function claimAllyTask14(a,j,i){
 let d=6*a+j,h=G.people[i],t=G.allyTask14??={};
 if(plane()||!h||h.fallen||!G.treat14?.[d]||grudge16(d)>=30||(t[d]||0)>G.year||G.scroll<15||G.herb<8)return note('委托条件不足');
 let ids=[...new Set(G.npcs15.slice(d*8,d*8+8).flatMap(n=>n.scrolls))].filter(id=>codex13[id]&&!known14(id)&&codex13[id].rank<=step11(h));
 let id=ids[roll(ids.length)]??pick14(3,step11(h));if(!receive14(id,{source:'外宗交换',rank:step11(h)}))return note('同境未收录的交换卷已集齐');
 G.scroll-=15;G.herb-=8;G.insight+=3;t[d]=G.year+20;save(true);allyTask14(a,j,i)
}
const tools15=splitWords('倒悬岫 眠星炉 绛翎焰 照汐鉴 囚岚绫 砾潮玺 震穹丸 甘霖盏 回鹤扇 碎隙锥'),types15=splitWords('山岳 宝鼎 异火 灵镜 灵索 印玺 雷珠 丹瓶 宝扇 飞梭')
const desc15=['镇压 · 短暂定身','吞灵 · 返还法力并疗伤','焚脉 · 后续两击灼烧','映月 · 减免下次来袭','拘魂 · 削神识与破甲','沙海 · 下次减伤','引雷 · 高额爆发','春生 · 大幅疗伤','疾风 · 额外回神','穿云 · 重击破甲']
const cost15=[44,32,40,35,36,37,56,34,32,48],sense15=[16,23,14,9,15,11,22,14,5,18]
kinds.splice(0,kinds.length,...types15)
const baseMp27=h=>(105+h.bio.mind*.7+step11(h)*12)*(1+h.lv*.38),baseSp27=h=>48+h.bio.mind*.38+step11(h)*6;
const maxi15=(h,source=h)=>Math.round(baseMp27(h)*(1+rankHeroPerk27(source,2))*(1+relicLiveStats26(h).mp)),mind15=(h,source=h)=>Math.floor((baseSp27(h)+(h.sense19||0))*(1+rankHeroPerk27(source,3))*(1+relicLiveStats26(h).sp))
function initBag15(h){
if(!h.bio)return
h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h));h.charm15??=3;h.gear??=[]
if(!h.pack15){h.pack15=true;for(let e of h.gear)if(e)convert15(e)
let n=1+(h.i%2);h.hp=Math.min(h.hp,hpmax(h))
h.pref15=h.i%3===0?0:n}}
function normalizeGear30(e){if(!e)return e;let valid=v=>Array.isArray(v)&&Number.isInteger(v[0])&&v[0]>=0&&v[0]<6&&Number.isFinite(v[1])&&v[1]>=0;if(!Array.isArray(e.base))e.base=[[mainStat[e.k]??0,Math.max(1,Number(e.v)||1)]];else if(e.base.some(v=>!valid(v)))e.base=e.base.filter(valid);if(!Array.isArray(e.mods))e.mods=[[3,1],[4,1]];else if(e.mods.some(v=>!valid(v)))e.mods=e.mods.filter(valid);return e}
function convert15(e){normalizeGear30(e);e.name=titleItem(e.k,e.set||0,e.variant22||0);delete e.job;return e}
function init15(){bystand15=null;
if(!G.v15){for(let e of [...G.bag,G.lastForge,G.lastItem,G.over.auction?.item])if(e)convert15(e);G.v15=true}
for(let h of G.people)initBag15(h)
initPeers15();init16();init17();if(!G.cache15)createCache15()}
function breathe15(h,dt){
if(!h.bio||h.fallen)return
if(!h.pack15)initBag15(h)
let calm=h.line==null
h.mp=Math.min(maxi15(h),h.mp+dt*maxi15(h)*(calm?.065:.012))
h.sp=Math.min(mind15(h),h.sp+dt*mind15(h)*(calm?.052:.005))}
function stats15(h){return {...(h.i!=null?baseTool15(h):{insight15:h.bio.mind*.002}),soul:hasSoul15(h)?soulFactor15(h):0,lv:h.lv,school31:school(h),relic22:wearing(h,h.ancient)?h.ancient:null,relicMit26:relicLiveStats26(h).mit,awaken22:awakened(h),book22:slot14(h,2),build22:builds14(h),bookDepth22:Object.fromEntries(builds14(h).filter(j=>j!=null).map(j=>[j,depth14(h,j)])),bookStats22:bookCaps14.map((_,k)=>sectBuff13(h,k)),elements22:h.bio?.elements||[],mp:h.mp,sp:h.sp,maxMp:maxi15(h),maxSp:mind15(h),baseMp27:Math.round(baseMp27(h)),baseSp19:Math.floor(baseSp27(h)),strain19:strain19(h),gear:h.gear,pref:h.pref15,off:h.off15||{},paper:h.charm15,policy:h.tactic15||0}}
// Every item has independent active-use attributes. Derived from stored runes and quality,
// so old saves, wash rolls and polish immediately use the same rules without rerolling.
const highGrade15=[0,0,0,0,.13,.28,.46],lineage15=['青竹 · 均衡','熔心 · 催动威力 +4%','霜华 · 定身 / 护盾延长 12%，非控制器降低神识消耗 3%','游龙 · 法力消耗 −5%','逐月 · 神识消耗 −6%','神霄 · 暴击率 +2个百分点']
function itemTraits15(e){
 let q=Number.isInteger(e.q)?fit(e.q,0,6):0,r=[0,0,0,0,0,0];
 for(let [k,v] of [...(e.base||[]),...(e.mods||[])].filter(v=>Array.isArray(v)))if(k>=0&&k<6)r[k]+=Math.max(0,Number(v)||0)/(k===1?4:1);
 for(let v of e.etch||[])if(v&&v.k>=0&&v.k<6)r[v.k]+=Math.max(0,Number(v.v)||0)/(v.k===1?4:1);
 let hi=highGrade15[q],v=e.variant22||0,f=e.set||0,strength=(1+hi)*(v===1?1.13:v===2?.94:1)*(f===1?1.04:1)*(1+Math.min(.10,r[0]*.0015))*(1+Math.min(.08,r[2]*.0012)),mp=(v===1?1.14:v===2?.78:1)*(1-Math.min(.38,hi*.48+r[1]*.0025))*(f===3?.95:1),sp=(v===1?1.12:v===2?.80:1)*(1-Math.min(.38,hi*.42+r[3]*.004))*(f===4?.94:f===2&&![0,3,4,5].includes(e.k)?.97:1)*(1-Math.min(.06,r[5]*.0015)),crit=Math.min(.32,.02+q*.011+hi*.15+r[4]*.004+(f===5?.02:0)),critPower=1.35+hi*.4;
 let spirit=spiritLevel35(e);strength*=1+.025*spirit;sp*=1-.02*spirit;
 return {strength,mp,sp,crit,critPower,heal:(e.k===1?.09:e.k===7?.24:0)*(strength+Math.min(.24,r[5]*.012)),
  mpReturn:e.k===1?.08*strength:0,spReturn:e.k===8?.25*strength:0,
  guard:e.k===3||e.k===5?Math.min(.68,.44+hi*.35+r[3]*.003):0,guardTime:1.8*strength*(f===2?1.12:1),
  stun:(e.k===0?.72*strength:e.k===4?.4*strength:0)*(f===2?1.12:1),expose:e.k===4||e.k===9?.24*(strength+Math.min(.2,r[2]*.01)):0,
  drain:e.k===4?Math.min(.35,.2*strength):0,burn:e.k===2?.32*strength:0};
}
function itemCosts15(u,k){
 let m=(u.baseMp27||u.maxMp)/160,s=(u.baseSp19||u.maxSp)/80*(u.strain19??1),e=u.gear?.[k],t=e?itemTraits15(e):{mp:1,sp:1};
 return [Math.ceil((cost15[k]??27)*m*t.mp),Math.ceil((sense15[k]??12)*s*t.sp)];
}
function choose15(u,turn,life,force=-1){
 let k=force;
 if(k===-1){
  if(u.policy===2&&u.paper>0&&turn===1)k=10;
  else if(u.policy!==1||u.mp>u.maxMp*.48){
   let reserve=itemCosts15(u,11)[0];
   let list=(u.gear||[]).filter(e=>{if(!e||u.off?.[e.k]||u.lv!=null&&u.lv<gearMinLv22(e))return false;let [a,b]=itemCosts15(u,e.k);return u.mp>=a+(life<.35&&e.k===7?0:reserve)&&u.sp>=b}).sort((a,b)=>b.q-a.q||a.k-b.k);
   if(turn%2===1&&list.length)k=(list.find(e=>e.k===1&&u.mp<u.maxMp*.55||e.k===7&&life<.48)||list.find(e=>e.k===u.pref&&u.last15!==e.k)||roleToolChoice31(u,list,turn,life)).k;
   else if(turn%2===0)k=11;
  }
 }
 if(k===10&&u.paper>0){u.paper--;return {k,name:'离火符',power:1.85}}
 if(k>=0&&k!==10&&(k===11||u.gear?.[k]&&!u.off?.[k]&&(u.lv==null||u.lv>=gearMinLv22(u.gear[k])))){
  let [a,b]=itemCosts15(u,k);
  if(u.mp>=a&&u.sp>=b){
   u.mp-=a;u.sp-=b;u.last15=k;
   let e=k===11?null:u.gear?.[k],traits=e?itemTraits15(e):null,power=e?multiplier15(u,e):1.38+u.soul,critical=!!traits&&Math.random()<traits.crit;
   if(traits){u.mp=Math.min(u.maxMp,u.mp+traits.mpReturn*u.maxMp);u.sp=Math.min(u.maxSp,u.sp+traits.spReturn*u.maxSp);if(critical)power*=traits.critPower;}
   return {k,power,name:(e?.name||'神通')+(critical?' · 暴击':''),traits,critical};
  }
 }
 u.mp=Math.min(u.maxMp,u.mp+.105*u.maxMp);u.sp=Math.min(u.maxSp,u.sp+(.12+(1-(u.strain19??1))*.2)*u.maxSp);
 return {k:-1,power:1,name:'回气'};
}
function invoke15(h){
 // Do not even consume resources or apply status for a suppressed caster.
 if(!strikeOK(h))return {k:-1,power:0,name:'境界压制'};
 let u=stats15(h);u.last15=h.last15;
 let act=choose15(u,h.strike+1,h.hp/hpmax(h),h.next15??-1);
 delete h.next15;h.mp=u.mp;h.sp=u.sp;h.charm15=u.paper;h.last15=u.last15;
 let k=act.k,t=act.traits;
 if(h.burn15>0){h.burn15--;act.power+=h.burnPower15??.32}
 if(k===11&&made13(h,1))h.hp=Math.min(hpmax(h),h.hp+Math.floor(hpmax(h)*.08));if(k===11&&made13(h,2))h.mp=Math.min(maxi15(h),h.mp+.08*maxi15(h));
 if(t){
  if(t.stun)F.stun=Math.max(t.stun,F.stun);
  if(t.heal)h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*t.heal));
  if(t.burn){h.burn15=2;h.burnPower15=t.burn}
  if(t.guard){F.shield=Math.max(F.shield,t.guardTime);F.toolGuard15=Math.max(F.toolGuard15||0,t.guard)}
  if(t.drain){F.ultTimer=Math.max(.1,(F.ultTimer||0)+t.drain*2);F.toolDrain15=Math.max(F.toolDrain15||0,t.drain);F.toolDrainUntil15=G.time+2}
  if(t.expose){F.break=Math.max(F.break,2.4*t.strength);F.toolExpose15=Math.max(F.toolExpose15||0,t.expose)}
 }
 h.fx15=k;effect(h,k===11?books[slot14(h,2)]:act.name,k===-1?'#83d7fb':'#ffd58e');return act;
}
function meter15(s,n,d,col){
let v=Math.min(100,Math.max(0,100*n/d))
return '<div class=meter15><span>'+s+'</span><strong>'+Math.floor(n).toLocaleString()+' / '+d.toLocaleString()+'</strong><div><i style="width:'+v+'%;background:'+col+'"></i></div></div>'}
function vitals15(h){return meter15('气血',h.hp,hpmax(h),'#76d293')+meter15('法力',h.mp,maxi15(h),'#54c9ff')+meter15('神识',h.sp,mind15(h),'#c694ff')+meter15('修为 '+Math.floor(100*h.xp/limit(h))+'%',h.xp,limit(h),'#ffca68')}
function pouch15(h){
let i=h.i;initBag15(h)
return '<div class=hero15><div><canvas id=man width=400 height=540></canvas></div><div>'+vitals15(h)+para('攻击 '+pretty13(hitPower13(h))+'　余寿 '+remaining(h)+' 年')+'</div></div>'+para(trialInfo(h)+'　'+ageText14(h))+relicStrip(h)+
'<div class=row><b>储物袋 · '+h.gear.filter(Boolean).length+' / 10</b>'+btn('离火符 ×'+h.charm15,'paper15('+i+')',true)+'</div>'+
group(['均衡催宝','节省法力','先手用符'].map((s,j)=>btn(s,'G.people['+i+'].tactic15='+j+';profile('+i+')',(h.tactic15||0)===j)).join(''))+
'<div class=pack15>'+types15.map((v,k)=>{let e=h.gear[k];return '<button onclick="slotView('+i+','+k+')">'+(e?token15(k,e.q):'<em>＋</em>')+'<small>'+(e?e.name:v)+'</small><small>'+(e?h.off15?.[k]?'已停用':(k===h.pref15?'★':'')+pretty13(estimate15(h,e)):'取宝')+'</small>'+(e?'<small>'+ratingDeltaTag33(gearContribution33(h,e))+'</small>':'')+'</button>'}).join('')+'</div>'+para('讨妖得宝，随队修士优先拾取。★ 优先催动，高阶法宝催动威力、效率与特殊效果更高；仅出手生效。自动催宝预留一次神通，危急疗伤除外。')}
function token15(k,q){return '<em style="color:'+qcolor[q]+'">'+['峯','鼎','焰','鏡','縛','印','雷','藥','風','梭'][k]+'</em>'}
function paper15(i){let h=G.people[i];panel('离火符 · '+names(i),card('<b>余 '+h.charm15+' 张 · 一击 185% 威力</b>'+para('每次使用销毁一张，无需法力神识。先手用符策略每场自动用一张，切磋也会消耗。每张需 2 草和 1 典籍。')+para('灵草 '+G.herb+' · 典籍 '+G.scroll)+group(btn('画一张','write15('+i+',1)',true)+btn('画五张','write15('+i+',5)')+btn('下击用符','queue15('+i+',10)')))+btn('回储物袋','profile('+i+')'))}
function write15(i,n){if(G.herb<2*n||G.scroll<n)return note('材料不足');G.herb-=2*n;G.scroll-=n;G.people[i].charm15+=n;save();paper15(i)}
function queue15(i,k){let h=G.people[i];if(k===10&&!h.charm15)return note('请先画符');h.next15=k;hideItem();closePanel();note('已安排下次有效出手，法力不足将回气')}
function toolPanel15(h,e){let i=h.i,k=e.k,u=stats15(h);let costs=itemCosts15({...u,gear:{[k]:e}},k)
return (e.source18?para(e.source18):'')+card('<b>'+desc15[k]+'</b>'+para('催动最低 '+realm[gearMinLv22(e)]+' · '+['均衡','炽锋：高威高耗','归元：低耗长战'][e.variant22||0])+para('消耗法力 '+costs[0]+'（约 '+Math.round(costs[0]*100/maxi15(h))+'%） · 神识 '+costs[1]+'　可反复催动')+group(btn(h.pref15===k?'已优先':'优先催动','prefer15('+i+','+k+',1)',true)+btn((h.off15?.[k]?'启用':'停用')+' · '+ratingDeltaText33(combatRating33(h,{...h,off15:{...h.off15,[k]:!h.off15?.[k]}})-combatRating33(h)),'prefer15('+i+','+k+',0)') +btn('下击使用','queue15('+i+','+k+')')+btn('对比','hideItem();compare15('+i+','+k+')')))}
function prefer15(i,k,v){let h=G.people[i];h.off15??={};if(v){h.pref15=k;h.off15[k]=false}else h.off15[k]=!h.off15[k];save();slotView(i,k)}
const runes15=splitWords('锋纹 岩纹 炎纹 玄纹 星纹 月纹'),ratios15=[1.6,.85,1.48,1.16,1.32,1.25,2.25,.76,1.4,1.99]
function multiplier15(u,e){
let n=gearScore(e),t=itemTraits15(e)
return Math.round((ratios15[e.k]+e.q*.082+Math.min(.68,n/1030)+(u.insight15||0))*.68*t.strength*1000)/1000}
function baseTool15(h){return {insight15:(h.sense19||0)*.002+Math.min(.38,(h.bio.mind-30)*.002+sectBuff13(h,2)*.003)}}
function estimate15(h,e){return Math.round(hitPower13(h)*multiplier15(baseTool15(h),e))}
function perf15(h,e){let a=hitPower13(h),b=multiplier15(baseTool15(h),e),t=itemTraits15(e),u=stats15(h),[mp,sp]=itemCosts15({...u,gear:{[e.k]:e}},e.k),pct=n=>(n*100).toFixed(1)+'%',extras=[];
 if(t.heal)extras.push('恢复气血 '+pct(t.heal));if(t.mpReturn)extras.push('返还法力 '+pct(t.mpReturn));if(t.spReturn)extras.push('返还神识 '+pct(t.spReturn));if(t.guard)extras.push('减伤 '+pct(t.guard)+' / '+t.guardTime.toFixed(2)+'秒');if(t.stun)extras.push('定身 '+t.stun.toFixed(2)+'秒（回合战折算为护身）');if(t.expose)extras.push('破甲增伤 '+pct(t.expose));if(t.drain)extras.push('拘魂削神识 '+pct(t.drain)+'（野外/秘境折算抑制妖兽攻击）');if(t.burn)extras.push('后两击额外威力 '+pct(t.burn));
 return gearPreview33(h,e,true)+'<div class=spec15><small>'+names(h.i)+' · '+stage(h)+'　'+(canWear(h,e)?'单次催动':'未解封 · 达'+realm[gearMinLv22(e)]+'后可催动')+'</small><strong>'+pretty13(Math.round(a*b))+'</strong> <small>未暴击基础威力</small>'+para('自身攻击 '+pretty13(a)+' × '+pct(b)+' · '+desc15[e.k])+para('法力 '+mp+' · 神识 '+sp+' · 暴击率 '+pct(t.crit)+' · 暴击威力 '+pct(t.critPower))+para(lineage15[e.set||0]||lineage15[0])+para(extras.join('　')||'专注爆发，无附加效果')+para('锋、炎纹提高催动威力；岩纹降低法力消耗；玄、月纹降低神识消耗；星纹提高暴击率。部分器型兼获对应附加效果；不提供常驻属性。境界压制优先，无法跨大境界伤害。')+'</div>'}
function soulFactor15(h,a=catalog[h.ancient]){
let e=h.sigil?.gem13
return (a?relicBaseSoul26(a)*relicScale(a,h):[.42,.26,.3,.48][h.sigil?.craft]||.15)+gemPower(h)*.01+Math.min(.4,etchSum(e?.etch||[])*.0008)}
function soulText15(h,a=catalog[h.ancient]){let r=soulFactor15(h,a),attack=hitPower13(h);if(a&&h.ancient!==a.id)attack=attack/(1+relicLiveStats26(h).atk)*(1+relicStats26(a,awakened(h)).atk);return '本命共击 · 神通命中追加 '+pretty13(Math.round(attack*r))+'（自身攻击 × '+(r*100).toFixed(1)+'%）'}
function hasSoul15(h){return !!(h.sigil?.bound&&h.sigil.dur>0&&(h.ancient!=null?wearing(h,h.ancient):h.sigil.craft>=0))}
function beast15(rank,type,w=localWins(),zone=G.zone,p=plane()){
let lv=Math.floor(rank/3),sub=rank%3,boss=type===2
let growth=unit13(lv)*(1+lv*.15)*[1,1.18,1.38][sub]
let hp=Math.round(([280,355,1700][type]+Math.min(w,8)*(boss?70:12))*growth*(1+zone*.45)*(1+p*.37))
let atk=Math.round(([49,62,83][type]+zone*15+Math.min(w,5)*2)*growth*(1+p*.16))
return {hp,atk}}
function bestiary15(){
panel('妖兽 · 境界图鉴',para('同一驻地同时刷新低、中、高阶普通妖兽、精英及妖王；各界保留自己的境界范围。按当前驻地、胜场与界域折算单只基础值。精英威压、秘境、合击另外结算。')+G.herds.map(g=>{let v=beast15(g.rank,g.type);return card('<b>'+level11(g.rank)+'期 · '+(g.type===2?bossName({id:g.form}):wild()[g.type])+'</b>'+para('气血 '+pretty13(v.hp)+'　攻击 '+pretty13(v.atk))+btn('追猎','G.mark='+g.id+';G.auto=true;closePanel()'))}).join('')+realm.map((s,l)=>'<details><summary>'+s+'</summary>'+[0,1,2].map(j=>card('<b>'+level11(3*l+j)+'期</b>'+[0,1,2].map(k=>{let v=beast15(3*l+j,k);return para(['普通','精英','妖王'][k]+'　血 '+pretty13(v.hp)+' · 攻 '+pretty13(v.atk))}).join(''))).join('')+'</details>').join(''))}
function compare15(i,k){let h=G.people[i],e=h.gear[k];if(!e)return profile(i)
panel('同宝异主 · '+e.name,para('相同法器在不同修士手中的单次基础威力。仅比较，不转移法器。')+priority().sort((a,b)=>estimate15(b,e)-estimate15(a,e)).map(u=>card('<div class=row><b>'+names(u.i)+' · '+stage(u)+'</b><b>'+pretty13(estimate15(u,e))+'</b></div>'+gearPreview33(u,e)+para('自身攻击 '+pretty13(hitPower13(u))+' × '+(100*multiplier15(baseTool15(u),e)).toFixed(1)+'%　悟性 '+u.bio.mind))).join('')+group(btn('回储物袋','profile('+i+')')))}

function chron15(n,s){n.history.unshift(n.bio.age+'岁 · '+s);if(n.history.length>20)n.history.pop()}
function news15(s){G.news15.unshift('第'+G.year+'年　'+s);if(G.news15.length>40)G.news15.pop()}
function peerGear15(k,q){return {k,q,name:titleItem(k,roll(6)),base:[[0,3*q+3],[1,10*(q+1)]],mods:[[2,2*(q+1)]]}}
function peerLearn15(n,j){
if(Number.isInteger(j)&&codex13[j]&&!n.scrolls.includes(j))n.scrolls.push(j)
for(let s=0;s<3;s++){
let best=-1,z
for(let id of n.scrolls){let a=codex13[id];if(!a||a.slot!==s||a.rank>step11(n))continue
let f=score14(n,a);if(f>best){best=f;z=id}}
if(z!=null){let old=n.focus[s]
if(old!=null&&!n.skills[z]){
if(!n.study19&&!n.rest&&G.year>=(n.studyAfter19||0)&&G.hunt16?.id!==n.id&&remaining(n)>studyYears19(n,z)+4){n.rest=studyYears19(n,z);n.studyAfter19=G.year+n.rest+8;n.study19=z;n.studyLevel19=1;n.mode='研习'+books[z];chron15(n,'闭关研习《'+books[z]+'》 '+n.rest+' 年')}
continue}
n.skills[z]??=1;n.focus[s]=z;if(old!=null&&z!==old)chron15(n,'改修'+roles14[s]+'《'+books[z]+'》')}}}
function newPeer15(id,gen=0){
let d=id>>3,a=d/6|0,j=d%6,k=id%8,b=makeBio()
b.grade=[4,2,1,3,2,0,1,2][(k+8-d%8)%8];b.bone=b.grade===4?83+roll(15):50+roll(32);b.mind=b.grade===4?83+roll(15):48+roll(35);delete b.elements;roots11(b)
let r=gen?0:(k===0?4+(d%4):k===1?2+(d%3):k===2?1+(d%2):0)
b.age=18+roll(7)+r*32
let name=gen?randName():'晏夏苏陆江温墨白叶周陶杜林宁顾钟秦沈谢洛宋赵姜黎'[id%24]+'晴渊知霜照落静辞澄飞绛玉'[Math.floor(id/24)]+'尘鹤羽音泉舟星南弦卿遥川'[(id*37+13)%12]
let n={id,name,gen,delay16:roll(b.grade===4?6:25),world:0,k,code:j,sect:sects14[d],bio:b,life:{policy:0},lv:Math.floor(r/3),sub:r%3,xp:0,skills:{},focus:[],scrolls:Array.from({length:18},(_,i)=>i),gear:[],history:[],wins:0,loss:0,raids:0,rest:0,seed14:r===12,charm15:3,mode:'闭关修炼'}
n.pref15=k%3
for(let z=1;z<=n.lv;z++)for(let l=0;l<3;l++)n.scrolls.push(30*z+l*10+roll(10))
peerLearn15(n);n.xp=roll(Math.ceil(limit(n)*.26));n.mp=maxi15(n);n.sp=mind15(n);chron15(n,'入'+n.sect+' · '+stage(n)+' · '+schoolName[k]);return n}
// Existing lifespan table is unchanged. Only the starting age distribution of high-world NPCs is corrected.
const realmPeerAgeBands23=[[1100,2600],[2200,4300],[3500,6500],[4800,7200],[6500,14000],[12000,28000],[24000,55000]];
function realmPeerAge23(lv,sub,grade){
 let [lo,hi]=realmPeerAgeBands23[Math.max(0,Math.min(6,lv-5))];
 // Later small realms skew older; gifted cultivators can be younger, never beyond the lifespan table.
 let f=(sub*.18)+(grade>=4?0:.12)+Math.random()*.52;
 return Math.round(lo+(hi-lo)*Math.min(1,f));
}
function migrateRealmPeerAge23(n){
 if(n.ageBand23)return;
 let [lo,hi]=realmPeerAgeBands23[Math.max(0,Math.min(6,n.lv-5))],old=n.bio.age;
 if(Number.isFinite(old)&&old<lo){
  // Shift every recorded age by the same offset, preserving years already elapsed and all other progress.
  let target=Math.min(spanYears(n)-1,lo+Math.floor((hi-lo)*(.08+(n.sub||0)*.15))+Math.max(0,old-(18+n.lv*45)));
  let delta=Math.max(0,target-old);n.bio.age+=delta;
  n.history=(n.history||[]).map(t=>typeof t==='string'?t.replace(/^(\d+)岁/,(_,a)=>(Number(a)+delta)+'岁'):t);
 }
 n.ageBand23=true;
}
// Stable additional NPC seats, separate from the 36 human sects. Each realm has 3 sects x 8 roles.
function newRealmPeer14(id,gen=0){
 let seat=id-288,home=1+Math.floor(seat/24),d=Math.floor(seat%24/8),k=seat%8,b=makeBio();
 b.grade=k===0?4:k===1?3:2;b.bone=65+roll(30);b.mind=65+roll(30);delete b.elements;roots11(b);
 let lv=home===1?5+(gen?0:k%4):9+(gen?0:k%3),sub=gen?0:k%3;
 b.age=realmPeerAge23(lv,sub,b.grade);
 let n={id,gen,ageBand23:true,name:randName(),homeWorld14:home,world:home,k,code:d,sect:charts[home][2][d],bio:b,life:{policy:0},lv,sub,xp:0,skills:{},focus:[],scrolls:Array.from({length:18},(_,i)=>i),gear:[],history:[],wins:0,loss:0,raids:0,rest:0,seed14:true,charm15:3,mode:'闭关修炼',pref15:k%10};
 for(let r=1;r<=lv;r++)for(let j=0;j<3;j++)n.scrolls.push(30*r+j*10+roll(10));
 peerLearn15(n);n.xp=roll(Math.max(1,Math.floor(limit(n)*.18)));n.mp=maxi15(n);n.sp=mind15(n);chron15(n,'入'+planes[home]+' · '+n.sect);return n;
}
function realmPeerTick14(){
 for(let p=1;p<=2;p++){
  let pool=G.npcs15.filter(n=>n.id>=288&&n.world===p&&!n.rest);
  let a=pool.filter(n=>(G.year+n.id)%5===0);
  for(let n of a){let rival=pool.filter(v=>v!==n&&v.sect!==n.sect&&Math.abs(v.lv-n.lv)<=1).sort((x,y)=>Math.abs(step11(x)-step11(n))-Math.abs(step11(y)-step11(n)))[0];
   if(!rival)continue;
   let win=pk14(view15(n),view15(rival),true).won;n.raids++;let w=win?n:rival,lev=Math.min(11,w.lv),id=30*lev+roll(30);peerLearn15(w,id);w.xp=Math.min(limit(w),w.xp+35);
   if(roll(100)<35){let e=peerGear15(roll(10),Math.min(6,3+roll(4)));if((w.gear[e.k]?.q??-1)<e.q)w.gear[e.k]=e}
   n.mode=charts[p][0][roll(3)]+' · '+(win?'争宝得胜':'败退');chron15(n,n.mode+' · 对手 '+rival.name);news15(planes[p]+' · '+n.name+'与'+rival.name+'争宝，'+w.name+'得胜');
  }
 }
}
function realmPeers14(p=plane(),only=0){
 let rows=G.npcs15.filter(n=>(n.world||0)===p&&(p!==0||only||(n.id/48|0)===(G.area14||0))&&(!only||realmAffinityMax23(n)>0)).sort((a,b)=>only?realmAffinityMax23(b)-realmAffinityMax23(a)||step11(b)-step11(a):step11(b)-step11(a)||b.wins-a.wins);
 panel(planes[p]+' · 外宗修士',group(btn('灵界','realmPeers14(1)',p===1)+btn('仙界','realmPeers14(2)',p===2)+btn('人界六州','provinces14()')+btn('人界修士','realmPeers14(0)',p===0))+group(btn('全部修士','realmPeers14('+p+',0)',!only)+btn('已结交','realmPeers14('+p+',1)',!!only))+para('修士随年岁修行、历练、争宝、突破及坐化。'+(plane()===p?'同界弟子可寻访论道，亦有自主结交机缘。':'尚未身处此界，仅可查阅生平，不可隔界结交。'))+(rows.length?'':para('暂无此界结交记录。'))+rows.map(n=>card('<b>'+n.name+' · '+n.sect+' · '+stage(n)+'</b>'+para('道龄 '+n.bio.age+' / '+spanYears(n)+'岁 · '+n.mode)+para(spouseText14(n)+' · '+(realmAffinityMax23(n)?'最高好感 '+realmAffinityMax23(n)+' / 100 · '+realmAffinityLabel23(realmAffinityMax23(n)):'尚未结交'))+btn('生平 / 结交',(n.id<288?'outsider15(':'realmPeerBio14(')+n.id+')'))).join(''))
}
function realmPeerBio14(id){let n=G.npcs15[id];if(!n||id<288)return realmPeers14();let v=view15(n);panel(n.name+' · '+n.sect,card('<b>'+planes[n.world]+' · '+stage(n)+'</b>'+para(n.bio.age+'/'+spanYears(n)+'岁 · '+spouseText14(n))+track(n.bio.age,spanYears(n))+para('攻击 '+pretty13(v.atk)+' · 气血 '+pretty13(v.hp)+' · 历练 '+n.raids+'次')+(worldRelicOwner28(n.ancient)?para('真实本命至宝 · '+catalog[n.ancient].name):'')+para(n.focus.map((j,k)=>roles14[k]+' '+books[j]+' '+n.skills[j]+'重').join(' / '))+para(n.gear.filter(Boolean).map(e=>quality[e.q]+'·'+e.name).join('、')||'暂无法宝'))+realmAffinityPanel23(n)+n.history.map(para).join('')+btn('本界外宗','realmPeers14('+n.world+')'))}
function initPeers15(){
G.news15??=[];G.npcs15??=Array.from({length:288},(_,id)=>newPeer15(id));G.lords15??={};G.skirmish15??=0;for(let id=288;id<336;id++){if(!G.npcs15[id])G.npcs15[id]=newRealmPeer14(id);else migrateRealmPeerAge23(G.npcs15[id])}
for(let z=0;z<48;z++)G.lords15[z]??=rivals14(z>>3,z%8)[0].id}
function view15(n){
let r=step11(n),l=builds14(n).reduce((s,j)=>s+(n.skills[j]||0),0)
let hp=Math.round((105+n.bio.bone*.38+r*13+12*n.lv+sectBuff13(n,1)+(n.bio.luck.includes(8)?35:0))*unit13(n.lv)*(1+relicLiveStats26(n).hp)),atk=Math.round((14+n.bio.mind*.055+r*2.45+l*.65+sectBuff13(n,0)+(n.bio.luck.includes(3)?12:0))*unit13(n.lv)*(has(n,0)?1.12:1)*(1+relicLiveStats26(n).atk))
return {...stats15(n),id:n.id,k:n.k,code:n.code,name:n.name,age:n.bio.age,sect:n.sect,rank:r,cap:cap11(n),hp,atk,book:slot14(n,2),wins:n.wins}}
function rival14(a,j,k){return view15(G.npcs15[48*a+8*j+k])}
function value15(u){return Math.round((u.hp+u.atk*4+u.maxMp+u.maxSp*2)*(1+Math.min(.1,(u.wins||0)*.002)))}
function yearPeer15(n){
n.bio.age++
if(remaining(n)<=0&&n.id>=288){unlinkMate14(n,'此世终结');let h=newRealmPeer14(n.id,n.gen+1);chron15(h,'承接'+n.name+'遗志');return G.npcs15[n.id]=h}
if(remaining(n)<=0){free16(n);let h=newPeer15(n.id,n.gen+1);chron15(h,'承接'+n.name+'遗志');let z=(n.id/48|0)*8+n.k;if(G.lords15[z]===n.id){let next=rivals14(z>>3,n.k).find(v=>v.id!==n.id);G.lords15[z]=next.id;news15(n.name+'寿尽，'+next.name+'暂代榜首')}/* first wins are credited per seat, not repeatedly for successors */return G.npcs15[n.id]=h}
if(n.rest>0){n.rest--;n.mode='闭关养伤';if(!n.rest&&n.riftRecovery34){delete n.riftRecovery34;chron15(n,'星坠峡伤势痊愈，出关')}
if(n.study19!=null){let j=n.study19;n.mode='研习'+books[j]+' · '+n.rest+'年'
if(!n.rest){if(available13(n,j)){n.skills[j]=Math.min(5,Math.max(n.skills[j]||0,n.studyLevel19||1));n.focus[codex13[j].slot]=j;chron15(n,'修成《'+books[j]+'》 '+n.skills[j]+'重')}delete n.study19;delete n.studyLevel19;n.mode='出关'}}
n.mp=maxi15(n);n.sp=mind15(n);return}
n.mp=Math.min(maxi15(n),n.mp+maxi15(n)*.36);n.sp=Math.min(mind15(n),n.sp+mind15(n)*.31);n.mode='闭关修炼'
if((G.year+n.id)%18===0&&G.year>=(n.studyAfter19||0)&&n.xp<limit(n)){let id=n.focus[roll(3)];if(available13(n,id)&&(n.skills[id]||0)<5&&remaining(n)>studyYears19(n,id)+4){n.rest=studyYears19(n,id);n.studyAfter19=G.year+n.rest+18;n.study19=id;n.studyLevel19=(n.skills[id]||0)+1;n.mode='精研'+books[id];return}}
let s=sectBuff13(n,6)
n.xp=Math.min(limit(n),n.xp+Math.round((6+n.bio.mind/13+(n.bio.luck.includes(10)?5:0))*(1+s/100)*(n.world===2?2.5:n.world===1?1.25:G.link14?.35:.165)*[.085,.65,1,1.42,1.7][n.bio.grade]*(G.year<15?.6:1)))
if(n.xp<limit(n))return
if(n.id>=288&&n.world===1&&n.lv===8&&n.sub===2){n.world=2;n.sect=charts[2][2][n.code];n.mode='飞升仙界';chron15(n,'圆满飞升仙界');news15(n.name+'飞升仙界');return}
let block=block14(n);if(block){n.mode=block;return}
if(n.sub===2){
if(roll(100)>=Math.min(97,[94,81,75,63,50,45,40,35,30,25,20][n.lv]+sectBuff13(n,10))||roll(100)>=chance(n)){
n.rest=illYears[n.lv];n.xp=Math.floor(limit(n)*.6);chron15(n,'雷劫受创，静养'+n.rest+'年');return}
n.lv++;n.sub=0;news15(n.sect+' · '+n.name+'突破至'+stage(n))
}else n.sub++
n.xp=0;chron15(n,'突破 · '+stage(n));peerLearn15(n)}
function expedition15(d){
let j=d*8,team=G.npcs15.slice(j,j+8).filter(n=>!n.rest&&n.mp>maxi15(n)*.22).sort(()=>Math.random()-.5).slice(0,3)
if(team.length<3)return
let a=d/6|0,foe=G.npcs15[(6*a+(d+1+roll(5))%6)*8+roll(8)],capt=team.slice().sort((n,m)=>step11(m)-step11(n))[0],m=team[roll(3)],fight=roll(3)===0
if(fight&&foe.rest)return;let ok=fight?pk14(view15(capt),view15(foe),true).won:roll(100)<78
let scene=provinces[a]+['古窟','药谷','剑冢','雷池'][roll(4)]
for(let n of team){
n.mp=Math.max(0,n.mp-maxi15(n)*.22);n.sp=Math.max(0,n.sp-mind15(n)*.15)
n.mode=scene+' · '+(ok?'寻宝':'撤退');n.raids++;n.xp=Math.min(limit(n),n.xp+(ok?34:10))
if(n.raids%3===1||fight)chron15(n,'与'+team.filter(x=>x!==n).map(x=>x.name).join('、')+'赴'+scene+(fight?'争宝对阵'+foe.name:'')+(ok?'得胜':'退走'))}
if(fight){chron15(foe,'与'+capt.name+'争夺'+scene+'机缘，'+(ok?'惜败':'夺魁'));if(!ok)m=foe}
if(!ok&&!fight)return
let reward
if(roll(2)){let e=peerGear15(roll(10),Math.min(6,1+roll(2+m.lv)));if((m.gear[e.k]?.q??-1)<=e.q){m.gear[e.k]=e;reward=e.name}else{m.charm15++;reward='离火符'}}
else{let id=30*Math.min(4,m.lv+roll(2))+roll(30);peerLearn15(m,id);reward=books[id]}
chron15(m,'取得'+reward)
if(fight){news15(scene+'争夺 · '+m.name+'取得'+reward);G.skirmish15++}}
function rotate15(z,force=false){
let a=z>>3,k=z%8,king=leader14(a,k),ch=rivals14(a,k).find(u=>u.code!==king.code&&!G.npcs15[u.id].rest)
if(!ch)return
let res=pk14(ch,king,true)
if(res.won){delete G.champ14[z];G.lords15[z]=ch.id;let title=provinces[a]+'第一'+schoolName[k]
chron15(G.npcs15[ch.id],'击败'+king.name+'，夺得'+title);news15(ch.name+'取代'+king.name+'，成为'+title)
if(king.i!=null){let h=G.people[king.i];chapter(h,'守擂惜败，失去'+title);note(title+'易主')}}}
function season14(){
if(!G.npcs15)return
if(bystand15){let d=bystand15;while(!d.done)strike15(d);settle15(d,true);bystand15=null}
if(!G.cache15||G.year>=G.cache15.until)createCache15()
for(let n of G.npcs15)yearPeer15(n)
for(let d=G.year%4;d<36;d+=4)if(plane()||(d/6|0)!==G.area14)expedition15(d)
for(let a=0;a<6;a++){
let k=(G.year+a)%8,j=roll(6),l=(j+1+roll(5))%6,x=rival14(a,j,k),y=rival14(a,l,k)
if(!G.npcs15[x.id].rest&&!G.npcs15[y.id].rest){if(!plane()&&a===G.area14&&G.year%3===0){bystand15={...duelState15(x,y),a,x:roll(2)?38:318,y:416+roll(230)};continue}
let w=pk14(x,y,true).won;news15(provinces[a]+'论道 · '+(w?x.name:y.name)+'胜'+(w?y.name:x.name))}}
realmPeerTick14();worldFactionTick28();if(G.year%10===0)for(let z=0;z<48;z++)rotate15(z)}
function rankLinks15(){return group(btn('天骄榜','rank15(0)',true)+btn('宗门实力榜','rank15(1)')+btn('六州动态','log15()')+btn('三界修士 / 结交','realmPeers14()')+btn('宗门争霸','worldFactionPanel28()'))+cacheLink15()}
function log15(){panel('六州动态 · 第'+G.year+'年',group(btn('江湖恩怨','ledger16()'))+rankLinks15()+para('外宗每年修炼、轮队历练，同职业切磋，每十年争夺称号。')+G.news15.map(para).join('')+(!G.news15.length?para('开山第一年，静候各地传讯。'):''))}
function rank15(mode=0,a=-1,page=0){
let all=G.npcs15.filter(n=>n.id<288).filter(n=>a===-1||(n.id/48|0)===a).map(view15),own=G.people.filter(h=>!h.fallen).map(h=>({...local14(h.i),wins:h.win14||0,age:h.bio.age})),rows=[]
if(mode){for(let d=0;d<36;d++)if(a<0||a===(d/6|0))rows.push({name:sects14[d],list:all.filter(u=>(u.id>>3)===d),d})
rows.push({name:G.sect,list:own,d:-1});for(let r of rows){r.list.sort((x,y)=>value15(y)-value15(x));r.score=r.list.slice(0,8).reduce((s,u)=>s+value15(u),0)}}
else rows=all.filter(u=>G.npcs15[u.id].bio.grade===4).concat(own.filter(u=>G.people[u.i].bio.grade===4)).map(u=>({...u,score:value15(u)}))
rows.sort((x,y)=>y.score-x.score)
let ix=rows.findIndex(r=>mode?r.d===-1:r.i!=null),i=own[0]?.i||0
panel((mode?'宗门实力榜':'天骄榜')+' · '+(provinces[a]||'人界'),rankLinks15()+group(['全境',...provinces].map((s,k)=>btn(s,'rank15('+mode+','+(k-1)+')',a===k-1)).join(''))+para((mode?'各宗最强八人实力合计':'按气血、攻击、法力神识和战绩排序')+' · 含本宗')+(ix>=0?group(btn('本宗最高 #'+(ix+1)+'　'+rows[ix].name,'rank15('+mode+','+a+','+Math.floor(ix/12)+')',true)):'')+rows.slice(page*12,page*12+12).map((r,j)=>'<button class="rk15 '+(r.i!=null||r.d===-1?'mine15':'')+'" onclick="'+(mode?r.d===-1?'peopleMenu()':'school14('+[r.d/6|0,r.d%6,i]+')':r.i!=null?'profile('+r.i+')':'outsider15('+r.id+','+i+')')+'"><em>'+(page*12+j+1)+'</em><span><b>'+r.name+'</b><small>'+(mode?'首席 · '+(r.list[0]?.name||'暂无'):r.sect+' · '+level11(r.rank)+' · '+schoolName[r.k])+'</small></span>'+pretty13(r.score)+' ›</button>').join('')+group((page?btn('上一页','rank15('+[mode,a,page-1]+')'):'')+btn((page+1)+' / '+Math.ceil(rows.length/12),'rank15('+[mode,a,0]+')')+((page+1)*12<rows.length?btn('下一页','rank15('+[mode,a,page+1]+')'):'')))}
function outsider15(id,i=0){
if(id>=288)return realmPeerBio14(id);let n=G.npcs15[id],u=view15(n),b=n.bio,a=id/48|0,k=n.k
if(!G.people[i]||G.people[i].fallen)i=priority()[0]?.i??0
panel(n.name+' · '+n.sect,peerTools16(n)+card('<div class=row>'+avatar(faces[id%6],'mini')+'<b>'+stage(n)+' · '+schoolName[k]+'</b>'+btn('切磋','match14('+[a,i,0,k,n.code]+')',true)+'</div>'+para((leader14(a,k).id===id?provinces[a]+'第一'+schoolName[k]+' · ':'')+n.mode)+para('寿元 '+b.age+'/'+spanYears(n)+' · 历练 '+n.raids+'次 · '+n.wins+'胜 '+n.loss+'负')+para(spouseText14(n))+para('气血 '+pretty13(u.hp)+'　攻 '+pretty13(u.atk)+'　我方 '+names(i))+(worldRelicOwner28(n.ancient)?para('真实持宝 · '+catalog[n.ancient].name):'')+meter15('法力',n.mp,maxi15(n),'#5ccaff')+meter15('神识',n.sp,mind15(n),'#cc9df7')+meter15('修为',n.xp,limit(n),'#ffda8b'))+group(btn('访宗','school14('+[a,n.code,i]+')')+btn('选出战者','peers14('+[a,i,0,k]+')'))+card('<b>'+rootLine(b)+' · '+ways[b.type]+'</b>'+para('根骨 '+b.bone+'　悟性 '+b.mind)+b.luck.map(j=>para(luck[j]+' · '+benefits[j])).join(''))+card('<b>主辅神通</b>'+n.focus.map((v,j)=>para(roles14[j]+'　'+books[v]+' · '+n.skills[v]+'重')).join(''))+card('<b>储物袋 · 离火符 ×'+n.charm15+'</b>'+n.gear.filter(Boolean).map(e=>para(quality[e.q]+' · '+e.name+' · 威力 '+pretty13(Math.round(u.atk*multiplier15(u,e)))+'　'+desc15[e.k])).join(''))+realmAffinityPanel23(n)+'<h3>生平</h3>'+n.history.map(para).join(''))}
function legacyDuel15(dt){
let d=bystand15
if(!d)return
d.timer-=dt;d.elapsed+=dt
if(d.timer<=0){
if(!d.done)strike15(d)
else{settle15(d,true);news15('野外切磋 · '+d.pair[d.won?0:1].name+'战胜'+d.pair[d.won?1:0].name);bystand15=null}}}
function localDuel15(){
let d=bystand15;if(!d||plane()||G.area14!==d.a)return
c.save();c.translate(d.x,d.y);let l=d.last,p=l?Math.min(1,(d.elapsed-l.at)/.55):0
for(let [j,u] of d.pair.entries()){
let hit=l?.k===j,x=(j?1:-1)*(49-(hit?37:0)*sin(P*p)),y=7*sin(j*P+d.elapsed*2)
doll(u.id%6,x,y,j?3:1,hit?3:l?4:0,p,1.25)
bar(x,y-35,d.hp[j]/u.hp,'#ffca76',36);label(u.name,x,y-47,10,gold)
if(!hit&&l&&p<1)toolFx15(l.b,x,y,p)}
label('外宗切磋',0,21,11,'#ffe8bc');c.restore()}
function createCache15(){
if(G.cache15&&!G.cache15.used){let n=G.npcs15[G.cache15.id];let e=peerGear15(6,3);if((n.gear[6]?.q||0)<3)n.gear[6]=e;else n.charm15++;peerLearn15(n,Math.min(4,n.lv+1)*30+roll(30));chron15(n,'独得星落遗藏');news15(n.name+'带走星落遗藏')}
let a=G.area14||0,id=48*a+roll(48);G.cache15={id,a,until:G.year+8,used:false}}
function claimCache15(i){let b=G.cache15,n=G.npcs15[b.id]
if(!b||b.used||G.people[i].fallen)return log15()
match14(b.a,i,0,n.k,n.code);if(spar15)spar15.cache=true}
function cacheMenu15(){
let b=G.cache15;if(!b||b.used)return panel('星落遗藏','下一处遗藏将在第 '+(b?.until||G.year+1)+' 年出现。')
let n=G.npcs15[b.id]
panel('星落遗藏 · '+provinces[b.a],card('<b>'+n.sect+' · '+n.name+' · '+stage(n)+'</b>'+para('第 '+b.until+' 年关闭，胜者获得极品震穹丸和一卷秘境功法。失败或未赴约，对方带走宝物。')+btn('查看对手','outsider15('+n.id+')'))+priority().map(h=>card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para('法力 '+Math.floor(h.mp)+'　神识 '+Math.floor(h.sp))+btn('争夺','claimCache15('+h.i+')',cap11(h)>=step11(n)))).join(''))}
function cacheLink15(){let b=G.cache15;return b&&!b.used?group(btn('争夺星落遗藏 · 余 '+(b.until-G.year)+' 年','cacheMenu15()',true)):''}

let spar15=null,bystand15=null
function duelState15(x,y){return {pair:[x,y],hp:[x.hp,y.hp],timer:.65,elapsed:0,seq:0,turn:roll(2),done:false,log:[],angle:Math.random()*2*P}}
function strike15(d){
let k=d.turn,u=d.pair[k],v=d.pair[1-k],t=d.hp,cmd=k===0?d.cmd??-1:-1
if(!k)delete d.cmd
let blocked=u.cap<v.rank||Math.floor(u.rank/3)<Math.floor(v.rank/3),act=blocked?{k:-1,power:0,name:'境界压制'}:choose15(u,(u.hits=(u.hits||0)+1),t[k]/u.hp,cmd),b=act.k,a=act.traits
if(b===11)act.name=u.beast17?'吞霞裂空吼':books[u.book]
let same=!blocked&&Math.floor(u.rank/3)===Math.floor(v.rank/3),spell=same?localRoundBook22(u,act,{life:t[k]/u.hp,enemyLife:t[1-k]/v.hp,boss:!!v.beast17,allies:1,enemies:1,turn:u.hits||1}):{mult:1,extra:0};
let n=blocked?0:Math.floor(u.rank/3)>Math.floor(v.rank/3)?v.hp:Math.round((u.atk*spell.mult+spell.extra*unit13(u.lv??Math.floor(u.rank/3)))*(act.power+(u.burn>0?(u.burnPower15??.32):0))*(u.rank<v.rank?.75:1)*(.92+Math.random()*.16)*(v.guard?1-(typeof v.guard==='number'?v.guard:.44):1)*(v.exposed?1+(typeof v.exposed==='number'?v.exposed:.24):1)*(1-(v.relicMit26||0))*(1-bookGuard22(v)))
if(!blocked){v.guard=false;v.exposed=false;if(u.burn>0)u.burn--}if(same){let scale=unit13(u.lv??Math.floor(u.rank/3));t[k]=Math.min(u.hp,t[k]+Math.round((spell.heal+spell.teamHeal)*scale));u.mp=Math.min(u.maxMp,u.mp+u.maxMp*spell.mp);u.sp=Math.min(u.maxSp,u.sp+u.maxSp*spell.sp);if(spell.guard||spell.stun)u.guard=Math.max(u.guard||0,spell.guard,spell.stun);if(spell.expose)v.exposed=spell.expose;}
if(a?.heal)t[k]=Math.min(u.hp,t[k]+Math.round(u.hp*a.heal))
if(a?.burn){u.burn=2;u.burnPower15=a.burn}
if(a?.guard||a?.stun)u.guard=Math.max(u.guard||0,a.guard||0,Math.min(.28,(a.stun||0)*.18))
if(a?.expose)v.exposed=a.expose
if(a?.drain)v.sp=Math.max(0,v.sp-v.maxSp*a.drain)
t[1-k]=Math.max(0,t[1-k]-n)
d.log.unshift(u.name+' · '+act.name+'　'+(n?pretty13(n):'未破防'));d.seq++;d.last={k,n,b,act,at:d.elapsed}
d.turn=b===0&&n&&!d.combo?k:1-k;d.combo=d.turn===k;d.timer=.64
if(!t[1-k]||d.seq>=48){d.done=true;d.won=t[0]/d.pair[0].hp>t[1]/d.pair[1].hp;d.timer=1.1}}
function settle15(d,auto=false){
for(let [i,u] of d.pair.entries()){
let n=u.id!=null?G.npcs15[u.id]:G.people[u.i],win=d.won===(i===0),s='与'+d.pair[1-i].name+'切磋 · '+(win?'胜':'负')+' · '+d.seq+'招'
if(u.id!=null||!auto){n.mp=u.mp;n.sp=u.sp;n.charm15=u.paper}
if(u.id!=null){if(win)n.wins++;else n.loss++;n.xp=Math.min(limit(n),n.xp+8);chron15(n,s)}
else if(!auto){if(win)n.win14=(n.win14||0)+1;chapter(n,s)}}}
function pk14(x,y,auto=false){let d=duelState15(x,y);while(!d.done)strike15(d);if(auto)settle15(d,true);return d}
function match14(a,i,inner,k,code){
let h=G.people[i];if(!h||h.fallen)return peopleMenu();if(realmWorkBusy34(h)||veinGuardBusy14(h)||puppetBusy14(h))return note('修士正在生产、探索、驻守或铸造，请先结束任务')
if(bystand15){let d=bystand15;while(!d.done)strike15(d);settle15(d,true);bystand15=null}
let x=local14(i),y=code<6?rival14(a,code,k):local14(code-6)
if(y.id!=null&&G.npcs15[y.id].study19!=null)return note("对方闭关研习中");if(!free19(h)||h.hp<=0||y.i!=null&&(!free19(G.people[y.i])||G.people[y.i].hp<=0))return note('双方须结束历练、驻守、铸造、养伤或闭关后才能切磋');if(y.i===i||spar15)return
closePanel();if(edit)finish()
spar15={...duelState15(x,y),a,i,inner,k,code,camera:[left,cam,zoom,follow]}
showSpar17()}
function showSpar17(){follow=-1;zoom=1.14;left=180-180/zoom;cam=595-270/zoom
document.body.classList.add('sparring');$('sparbar').innerHTML='<div id=score15></div>'+group(btn('催宝','order15(0)')+btn('离火符','order15(1)')+btn('回气','order15(2)')+btn('加速','spar15.quick=!spar15.quick'))+'<div id=turn15></div>';draw()}
function order15(j){let d=spar15,u=d.pair[0],k=[u.pref,10,-2][j]
if(j===0&&!u.gear[k])k=u.gear.find(e=>e)?.k
if(k==null||j===1&&!u.paper)return note('袋中没有此物')
d.cmd=k;if(d.rift17)save(true)}
function stepSpar15(dt){
let d=spar15;dt*=d.quick?3:1;d.elapsed+=dt;d.timer-=dt
if(d.timer<=0){if(d.done)return finish15(d);strike15(d);if(d.rift17)save(true)}
let x=d.pair[0]
$('score15').textContent=(d.lethal16?'生死战 · ':'')+d.pair.map((u,j)=>u.name+' '+Math.ceil(d.hp[j]/u.hp*100)+'%').join('　对　')
$('turn15').textContent='法 '+Math.floor(x.mp)+'　识 '+Math.floor(x.sp)+'　符 '+x.paper+'　'+(d.cmd!=null?'待发 · '+(d.cmd===10?'离火符':d.cmd===-2?'回气':x.gear[d.cmd].name):d.last?.act.name||'请指教')}
function finish15(d){if(d.rift17)return endRift17(d);
let {a,i,inner,k,code}=d,[x,y]=d.pair,h=G.people[i],t=''
settle15(d);spar15=null;document.body.classList.remove('sparring');[left,cam,zoom,follow]=d.camera
if(d.lethal16)return resolve16(d);
if(d.won){
if(!inner&&y.i==null&&!G.wins14?.[y.id]){(G.wins14??={})[y.id]=true;let z=a*6+code;G.rep14??={};G.rep14[z]=(G.rep14[z]||0)+1;t=y.sect+' · 声望 +1'}
if(!inner&&school(h)===k&&leader14(a,k).code===code){G.champ14[a*8+k]={i,round:h.rounds};t=provinces[a]+'第一'+schoolName[k];chapter(h,'夺得'+t);wonder(h,t,5,9,'六州夺魁','击败 '+y.name)}
}else if(!inner&&x.k===k&&leader14(a,k).i===i){delete G.champ14[a*8+k];if(y.id!=null)G.lords15[a*8+k]=y.id;else G.champ14[a*8+k]={i:y.i,round:G.people[y.i].rounds};t=y.name+'夺得'+provinces[a]+'第一'+schoolName[k]}
if(inner){let u=G.people[y.i];u.life.friends[i]=Math.min(100,(u.life.friends[i]||0)+1);h.life.friends[y.i]=Math.min(100,(h.life.friends[y.i]||0)+1)}
if(d.cache){G.cache15.used=true
if(d.won){let e=createItem(6,3);storeGear(e);unlock14(0);t+='　夺得遗藏 · '+e.name}
else{let n=G.npcs15[y.id];n.gear[6]=peerGear15(6,Math.max(3,n.gear[6]?.q||0));peerLearn15(n,30*Math.min(4,n.lv+1)+roll(30));chron15(n,'赢得星落遗藏');t+='　遗藏归'+n.name}}
let s=(d.won?x:y).name+'胜 · '+d.seq+'招';news15(x.name+'与'+y.name+'论道，'+s);save()
panel('切磋 · '+s,card('<b>'+(t||'点到为止，气血无损')+'</b>'+para(d.log[0])+para('剩余法力 '+Math.floor(x.mp)+'　神识 '+Math.floor(x.sp)+'　离火符 '+x.paper))+group(btn('继续论道','peers14('+[a,i,inner,k]+')',true)+(y.id!=null?btn('访宗','school14('+[a,code,i]+')'):'')+btn('返回地图','closePanel()'))+'<details><summary>逐招战报</summary>'+d.log.slice().reverse().map(para).join('')+'</details>')}
function toolFx15(k,x,y,t){
c.save();c.translate(x,y-20)
if(k===0){c.translate(0,-64*(1-t));for(let j=0;j<3;j++){let w=7+j*4;tile(-w,-24+j*9,w*2,10,['#d8f7c2','#579789','#376d72'][j])}stroke(0,4,8+t*28,0,7,gold,2)}
else if(k===1){tile(-11,-5,22,13,'#4ebda6');tile(-14,-7,28,4,gold);for(let j of [-9,6])tile(j,8,3,5,gold);sigil(23,t*3,'#89ffdd')}
else if(k===2||k===10){for(let j=0;j<18;j++)orb(14*sin(j*3+t*8),10-35*((j/18+t)%1),4-j%3,j%2?'#ff753f':gold)}
else if(k>=0)pattern14(c,codex13[k*7],0,0,t,25)
c.restore()}
function scene15(){
let d=spar15,t=d.elapsed,l=d.last,p=l?Math.min(1,(t-l.at)/.59):0,a=.33*sin(t*.86+d.angle)
c.save();c.fillStyle='#0b223840';c.fillRect(-180,mapTop,720,1100);c.translate(180,595)
c.save();c.scale(1,.58);sigil(121,t*.15,'#f1e9c090');c.restore()
for(let [j,u] of d.pair.entries()){
let atk=l?.k===j,sign=j?1:-1,delta=Math.sin(P*p),r=86+(atk?-69:11)*delta
let x=sign*r*cos(a),y=sign*r*sin(a)+9*sin(t*3+j)
c.save();if(u.id!=null){c.save();c.translate(x,y);c.scale(1,.3);stroke(0,0,24,0,7,hues14[u.id%6],2);c.restore()}
if(u.beast17){c.save();c.translate(x,y+12);c.scale(1.47,1.47);beast({type:2,x:0,y:0,hp:d.hp[j],max:u.hp,attack:atk?.3:0,hurt:0,turn:0,rift:true});c.restore()}else doll(u.i??u.id%6,x,y,j?3:1,l&&p<1?atk?(l.b<0?2:3):4:0,p,2.1);c.restore()
label(u.name,x,y-79,12,j?'#ffceb6':'#d2ffdb')
bar(x,y-66,d.hp[j]/u.hp,j?'#ff9870':'#7af5bd',66);bar(x,y-61,u.mp/u.maxMp,'#63cbff',66);bar(x,y-56,u.sp/u.maxSp,'#ca93ff',66)
if(!atk&&l&&p<1){if(l.b===11)pattern14(c,codex13[d.pair[l.k].book],x,y-24,p,38);else toolFx15(l.b,x,y,p)
label(l.n?'−'+pretty13(l.n):'压制',x,y-94-20*p,14,'#ffe184')}
if(atk&&l&&p<1){label(l.act.name,x,y+18,11,gold);stroke(x-sign*24,y-25,28,t*5,t*5+3,'#bfffff',3)}}
c.restore()}

const siteNames16=['镜墟遗址','九叶星芝','赤髓晶脉'],colors16=['#c1a4ff','#8bffbc','#ffb179']
const spots16=()=>G.fields16[G.area14].spots,walkers16=()=>G.fields16[G.area14].teams
function init16(){
G.fields16??={};G.bags16??=[];G.debt16??={};G.dead16??=[];G.foes16??=[];G.tales16??=[];G.serial16??=0
let a=G.area14
if(G.previousArea16!==a){G.order16=null;G.previousArea16=a}
if(!G.fields16[a]){
let spots=[[-91,483],[429,579],[98,765]].map(([x,y],id)=>({x,y,id,ready:true,epoch:1}))
G.fields16[a]={spots,teams:[]}
for(let k=0;k<3;k++)walkers16().push(make16(k,k*2))}}
function make16(k,j){
let used=walkers16().filter(t=>t.k!==k).map(t=>t.d)
while(used.includes(6*G.area14+j))j=(j+1)%6
let d=6*G.area14+j,ids=Array.from({length:8},(_,i)=>8*d+i).filter(i=>!G.npcs15[i].rest).sort(()=>Math.random()-.5).slice(0,3)
return {d,k,ids,x:[-98,440,191][k],y:[391,755,519][k],mode:'巡游',time:1+k*1.4,round:0,dir:0}}
function find16(t){return t.ids.map(i=>G.npcs15[i]).filter(n=>!n.rest&&G.hunt16?.id!==n.id)}
function captain16(t){return find16(t).sort((x,y)=>step11(y)-step11(x)||y.bio.bone-x.bio.bone)[0]}
function goal16(t){return t.key==='m'?G.herds.find(p=>p.id===t.target):t.key==='s'?spots16()[t.target]:null}
function idle16(t,delay=3){t.key=null;t.progress=0;t.time=delay;t.mode='调息';t.round++}
function fieldName16(t){let p=goal16(t);return !p?t.mode:t.key==='m'?'讨伐'+(p.type===2?'妖王':wild()[p.type]):'争夺'+siteNames16[p.id]}
function plan16(t){
if(!find16(t).length||t.round>=2){Object.assign(t,make16(t.k,(t.d%6+1)%6));return}
let p=spots16().filter(p=>p.ready&&!walkers16().some(v=>goal16(v)===p)).sort((x,y)=>dist(t,x)-dist(t,y))[0]
if(t.round&&G.year>8&&!roll(3)){let other=walkers16().find(u=>u!==t&&u.key==="s"&&u.progress<.5);if(other)p=goal16(other)}
let m=G.herds.filter(v=>!walkers16().some(u=>goal16(u)===v)&&v.rank<=cap11(captain16(t))).sort((x,y)=>dist(t,x)-dist(t,y))[0]
if(!t.round&&t.k===0&&spots16()[0].ready)p=spots16()[0]
if(p&&(!m||t.k!==2&&(!t.round||roll(2)))){t.key='s';t.target=p.id}
else if(m){t.key='m';t.target=m.id}
else return idle16(t)
t.mode='赶路';t.progress=0}
function grant16(t,index,monster=false){
let party=find16(t);if(!party.length)return
let n=party[roll(party.length)],s=monster?'妖兽内丹':siteNames16[index]
for(let h of party){h.raids++;h.xp=Math.min(limit(h),h.xp+(monster?23:31));h.mode='历练 · '+s;h.mp=Math.max(0,h.mp-maxi15(h)*.18);h.sp=Math.max(0,h.sp-mind15(h)*.1)}
if(index===0&&!monster){let pool=codex13.filter(x=>x.src===0&&x.rank<=step11(n)+3&&!n.scrolls.includes(x.id));if(pool.length)peerLearn15(n,pool[roll(pool.length)].id);if(n.lv===3&&!roll(18))n.seed14=true}
else if(index===1&&!monster)n.xp=limit(n)
else{let k=roll(10),e=peerGear15(k,1+roll(Math.min(5,n.lv+2)));if(!n.gear[k]||n.gear[k].q<e.q)n.gear[k]=e;else n.charm15++}
chron15(n,'与'+party.filter(x=>x!==n).map(x=>x.name).join('、')+'夺得'+s);news15(n.sect+' · '+n.name+'取得'+s)}
function closeSite16(p){p.ready=false;p.until=G.time+26+roll(15);if(G.order16===p.id&&p.id!==0){G.order16=null;log(siteNames16[p.id]+'已被外宗取走')}}
function walk16(dt){
if(plane())return
if(!G.fields16?.[G.area14])init16()
let parties=walkers16()
for(let p of spots16())if(!p.ready&&G.time>=p.until){p.ready=true;p.epoch++}
for(let t of parties){
if(!t.key){t.time-=dt;if(t.time<=0)plan16(t);continue}
let p=goal16(t),n=captain16(t);if(!n||!p||p.ready===false){idle16(t);continue}
let dx=p.x-t.x,dy=p.y-t.y,d=Math.hypot(dx,dy)
if(d>42){t.dir=Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?0:2;t.mode='赶路';slide(t,p.x,p.y,dt*(26+n.lv*8));continue}
let hunt=t.key==='m';t.mode=hunt?'斗法':'采集'
t.progress+=dt/(hunt?(p.type===2?17:9):p.id===0?15:11)
if(t.progress<1)continue
if(hunt){
if(cap11(n)>=p.rank&&roll(100)<(p.type===2?45:87)){
grant16(t,p.type,true);G.herds.splice(G.herds.indexOf(p),1);if(G.mark===p.id)G.mark=null;G.refill=G.time+4
}else chron15(n,'讨妖不敌，退回山门')}
else{
let team=G.fronts.find(f=>f.site16===p.id&&f.epoch16===p.epoch&&f.team.length)
if(team){team.race16={...t,ids:[...t.ids]};t.mode='争宝';t.progress=.95;continue}
grant16(t,p.id);closeSite16(p)}
idle16(t,5)}
if(G.time>=(G.nextField16||0)){G.nextField16=G.time+.35;fieldDuel16()}tickKarma16(dt)}
function enterRace16(f,p){
if(plane())return
if(f.site16!=null){
let z=spots16()[f.site16];f.epoch16=z.ready?z.epoch:-1
let dx=z.x-p.x,dy=z.y-p.y;p.x=f.cx=z.x;p.y=f.cy=z.y
for(let m of p.mob){m.x+=dx;m.y+=dy}}
let u=walkers16().find(t=>goal16(t)===p)
if(u){if(f.site16==null&&!f.kind){f.race16={...u,ids:[...u.ids]};u.mode='截猎';u.time=12;u.key=null;u.round++}
else idle16(u)}}
function spoils16(f){
if(plane()||f.kind>1)return true
let z=f.site16==null?null:spots16()[f.site16],t=f.race16
if(z&&z.ready&&z.epoch===f.epoch16){
t??=walkers16().find(v=>goal16(v)===z&&dist(v,z)<100);closeSite16(z)}
else if(z)return true
if(t&&captain16(t)){
let n=captain16(t),h=f.team.map(i=>G.people[i]).sort((a,b)=>step11(b)-step11(a)||hitPower13(b)-hitPower13(a))[0]
let result=pk14(local14(h.i),view15(n),true).won
let s=(z?siteNames16[z.id]:'妖兽战利品')+' · '+names(h.i)+'与'+n.name+'争夺，'+(result?'本宗得手':'外宗得手')
tale16(s);chapter(h,s);if(!G.treat14?.[t.d])addDebt16(t.d,result?4:2)
if(!result){grant16(t,z?.id??f.type,!z);return false}}
if(z){
if(z.id===0){G.insight+=8;G.scroll+=12}
if(z.id===1){G.herb+=15;for(let id of f.team)gain(G.people[id],65)}
if(z.id===2){G.jade+=2;G.ore+=15;G.quench+=4}
tale16('夺得'+siteNames16[z.id]);note('本宗夺得'+siteNames16[z.id])}
return true}
function pos16(t,j){return {x:t.x+[0,-24,24][j],y:t.y+(j?15:0)}}
function draw16(){
if(!G.fields16?.[G.area14])return
for(let p of spots16())if(p.ready){
c.save();c.translate(p.x,p.y);let f=colors16[p.id],t=G.time
c.save();c.scale(1,.48);sigil(28,t*.65,f);c.restore();c.translate(0,-12+sin(t*2)*3)
if(!p.id){stroke(0,-6,15,0,7,f,5);stroke(0,-6,10,0,7,cream,2);orb(0,-6,8,'#7e56be')}
else if(p.id===1){tile(-1,-10,3,17,f);for(let i=0;i<6;i++)orb(cos(i*P/3)*8,-10+sin(i*P/3)*7,5,f);orb(0,-10,5,gold)}
else for(let i=-1;i<=1;i++){c.save();c.translate(i*8,i*i*6);c.rotate(P/4);tile(-6,-6,12,12,f);box(-5,-5,6,3,cream);c.restore()}
label(siteNames16[p.id],0,-41,zoom<.7?16:11,f);c.restore()}
for(let t of walkers16()){
if(!find16(t).length)continue;let target=goal16(t),k=t.mode==='赶路'?1:t.key?3:0
for(let j=t.ids.length-1;j>=0;j--){let n=G.npcs15[t.ids[j]],p=pos16(t,j)
if(n.rest||G.hunt16?.id===n.id)continue
doll((n.id+Math.floor(n.id/8))%6,p.x,p.y,t.dir,k,(G.time*1.7+j*.22)%1,1.27)
if(k===3&&target&&j===0){let v=(G.time*1.6)%1;orb(p.x+(target.x-p.x)*v,p.y-20+(target.y-p.y)*v,4,colors16[t.k])}}
label(sects14[t.d]+(zoom>.75?' · '+t.mode:''),t.x,t.y-44,zoom<.72?16:11,grudge16(t.d)>=30?'#ff9784':colors16[t.k],'#131e37eb')
if(t.progress&&t.key)bar(t.x,t.y-33,t.progress,colors16[t.k],60)}
for(let b of G.bags16)if(b.area===G.area14){tile(b.x-10,b.y-17,20,16,'#a35732');box(b.x-7,b.y-20,14,5,gold);label('遗袋',b.x,b.y-33,14,gold)}
if(G.hunt16?.area===G.area14){let q=G.hunt16;doll(q.id%6,q.x,q.y,0,1,G.time%1,1.6);label('追杀 · '+G.npcs15[q.id].name,q.x,q.y-55,15,'#fff','#962d2d')}}
function tap16(x,y){
if(!G.fields16?.[G.area14])return false
let touch=p=>Math.hypot(x-p.x,y-p.y+20)<(zoom<.7?50:35)
if(G.hunt16?.area===G.area14&&touch(G.hunt16)){ledger16();return true}
let b=G.bags16.find(v=>v.area===G.area14&&touch(v));if(b){bag16(b.id);return true}
let t=walkers16().find(t=>touch(t)&&find16(t).length);if(t){party16(t.k);return true}
let z=spots16().find(v=>v.ready&&touch(v));if(z){place16(z.id);return true}
return false}
function links16(){return group(btn('野外争夺','wild16()',true)+btn('恩怨 · '+G.bags16.length+' 袋','ledger16()'))}
function wild16(){
if(plane())return panel('人界 · 野外争夺',para('外宗争夺发生在人界六州。')+group(btn('返回人界','shiftTo(0)',true)+btn('恩怨','ledger16()')))
panel(provinces[G.area14]+' · 野外争夺',links16()+group(btn(G.autoField16?'自动争宝 · 开':'自动争宝 · 关','G.autoField16=!G.autoField16;G.auto=true;save();wild16()',G.autoField16))+para('当前州三支外宗小队轮换历练。点地图上的队名、灵物或遗袋可互动。')+spots16().map(z=>card('<div class=row><b>'+siteNames16[z.id]+'</b>'+btn(z.ready?'前往争夺':Math.ceil(z.until-G.time)+'秒后再现','place16('+z.id+')',z.ready)+'</div>')).join('')+walkers16().map(t=>card('<div class=row><b>'+sects14[t.d]+'</b>'+btn('查看队伍','party16('+t.k+')')+'</div>'+para(fieldName16(t)+'　'+find16(t).map(n=>n.name).join('、')))).join('')+group(btn('换州','provinces14()')+btn('六州动态','log15()')+btn('三界修士 / 结交','realmPeers14()')))}
function party16(k){let t=walkers16()[k]
panel(sects14[t.d]+' · '+fieldName16(t),para('仇怨 '+grudge16(t.d)+' / 100　'+t.mode)+group(btn('追踪位置','locate16('+t.x+','+t.y+')')+btn('恩怨','ledger16()'))+find16(t).map(n=>card('<b>'+n.name+' · '+stage(n)+'</b>'+para(schoolName[n.k]+' · '+rootLine(n.bio))+group(btn('生平','outsider15('+n.id+')')+btn('切磋','match14('+[G.area14,priority()[0]?.i??0,0,n.k,n.code]+')')+btn('夺宝','ask16('+n.id+')')))).join('')+(goal16(t)?group(btn('争夺目标','intercept16('+k+')',true)):''))}
function locate16(x,y){closePanel();follow=-1;zoom=1.12;left=x-180/zoom;cam=y-270/zoom;draw()}
function intercept16(k){let t=walkers16()[k],p=goal16(t);if(!p)return wild16();if(t.key==='s')return place16(p.id);G.mark=p.id;G.auto=true;locate16(p.x,p.y);note('下一队优先截猎')}
function place16(k){
let z=spots16()[k];panel(siteNames16[k],card('<b>'+['遗址宝箱 · 8参悟 12典籍','灵草15 · 全队各得65基础修为','灵髓2 · 玄铁15 · 淬砂4'][k]+'</b>'+para('下一支1–3人巡猎队前去。若外宗先到，双方首席争胜。失去宝箱则空手而返。普通争宝不致死。')+group(btn('定位','locate16('+z.x+','+z.y+')')+(z.ready?btn('派队争夺','send16('+k+')',true):''))))}
function send16(k){if(!G.people.some(h=>!h.fallen&&(h.world||0)===plane()&&!veinGuardBusy14(h)&&!puppetBusy14(h)&&h.life.policy!==1))return note("至少一名可出征修士");let p=spots16()[k];if(!p.ready)return wild16()
if(G.order16!=null)return note("已有队伍等候出发")

G.order16=k;G.auto=true;locate16(p.x,p.y);note('已下令 · 等待可出征修士')}

function grudge16(d){return G.debt16?.[d]?.v||0}
function tale16(s){news15(s);log(s);G.tales16.unshift('第'+G.year+'年 · '+s);G.tales16.length=Math.min(35,G.tales16.length)}
function addDebt16(d,v){
let r=G.debt16[d]??={v:0,after:0}
if(v>0&&G.treat14?.[d]){delete G.treat14[d];tale16('与'+sects14[d]+'决裂')}
r.v=fit(r.v+v,0,100)
if(r.v>=30&&!r.after)r.after=G.time+14
if(r.v<30){r.after=0;if(G.hunt16?.d===d)G.hunt16=null}syncHumanDipl14(d)}
function peerTools16(n){return group(btn('生死夺宝','ask16('+n.id+')')+btn('仇怨 '+grudge16(n.id>>3),'ledger16()'))}
function eligible16(h){return !veinGuardBusy14(h)&&!puppetBusy14(h)&&!h.fallen&&!h.rolling&&!(injured(h)||h.deep19)&&h.hp>0&&!h.world}
function ask16(id){
let n=G.npcs15[id],d=id>>3
if(plane()||(G.area14!==(id/48|0)&&G.hunt16?.id!==id))return panel('追踪 · '+n.name,para('目标在'+provinces[id/48|0]+'。抵达后可通过外宗详情发起追击。')+btn('前往该州','go14('+(id/48|0)+')',true))
if(n.rest>0&&G.hunt16?.id!==id)return panel('闭关避战',para(n.name+'正在闭关，余 '+n.rest+' 年。')+btn('返回','stepBack()'))
panel('生死夺宝 · '+n.name,card('<b>'+n.sect+' · '+stage(n)+'</b>'+para('储物袋　'+n.gear.filter(Boolean).map(e=>e.name).join('、')+'　符箓 '+n.charm15)+'<p class=warning>胜者夺袋，败者永久陨落。普通切磋没有此风险。</p>'+para('仇怨 '+grudge16(d)+'，满30触发追杀。'+(G.treat14?.[d]?'开战会撕毁盟约。':'')))+para('指定出手修士 · 按当前气血与法力出战')+priority().filter(eligible16).map(h=>card('<div class=row><b>'+names(h.i)+' · '+stage(h)+'</b>'+btn(cap11(h)<step11(n)?'无法破防':'评估风险','duel16('+id+','+h.i+')',cap11(h)>=step11(n))+'</div>'+para('气血 '+pretty13(h.hp)+' · 法力 '+Math.floor(h.mp)+' · 神识 '+Math.floor(h.sp)))).join('')+group(btn('放弃','closePanel()')))}
function duel16(id,i){
let h=G.people[i],n=G.npcs15[id],u=local14(i),v=view15(n)
if(!eligible16(h))return ask16(id)
panel('生死契 · 不可撤回',card('<b>'+names(i)+' 对 '+n.name+'</b>'+para(stage(h)+' · '+pretty13(h.hp)+' 血 / '+pretty13(u.atk)+' 攻')+para(stage(n)+' · '+pretty13(v.hp)+' 血 / '+pretty13(v.atk)+' 攻')+'<p class=warning>'+(u.cap<v.rank?'境界压制，无法伤及对方。':'')+'败者永久陨落并丢失储物袋。胜者保留剩余气血，结仇 +40。'+(h.line!=null?'败北将使整队撤退。':'')+'</p>')+group(btn('放弃','stepBack()',true)+btn('确认生死战','begin16('+[id,i,n.gen]+')')))}
function begin16(id,i,gen){if(remotePatrolBusy23(G.people[i]))return note('该修士正在所属界域历练，请待归来');
let n=G.npcs15[id],h=G.people[i]
if(!eligible16(h)||n.gen!==gen||plane()||(G.area14!==(id/48|0)&&G.hunt16?.id!==id))return note('人选或目标已变化')
if(modal==='cup'&&G.cup&&!G.cup.done)return note('请先暂停宗门大比')
if(n.rest>0&&G.hunt16?.id!==id)return note("对方正在闭关养伤");if(G.people.filter(v=>!v.fallen).length<2)return note('宗门至少需一人留守')
match14(id/48|0,i,0,n.k,n.code);if(!spar15)return
spar15.lethal16=true;spar15.hp[0]=Math.min(h.hp,spar15.pair[0].hp)
if(G.hunt16?.id===id)G.hunt16=null}
function drop16(u,cause,held=null){
if(u.i!=null)legacyRecord34(u,cause);
let npc=u.i==null,name=npc?u.name:names(u.i),items=(u.gear||[]).filter(Boolean),paper=u.charm15||0
u.gear=[];u.charm15=0;delete u.next15
for(let e of items){delete e.personalOwner24;e.id??=++G.gid;e.set??=0;e.v??=e.base?.[0]?.[1]||1}
let b={id:++G.serial16,owner:name,cause,items,paper,area:G.area14,x:fit(u.x??180,-111,460),y:fit(u.y??590,395,795),year:G.year,held,hero:u.i}
if(npc){let t=walkers16().find(t=>t.ids.includes(u.id));b.x=t?.x??180;b.y=t?.y??590}
if(items.length||paper)G.bags16.push(b);else{tale16(name+" · "+cause+"，储物袋已空");return b}
tale16(name+' · '+cause+'，遗袋'+(held!=null?'落入'+G.npcs15[held].name+'之手':'可拾取'));return b}
function replace16(n){
if(n.partner14)unlinkMate14(n,'此世终结');
let id=n.id,z=(id/48|0)*8+n.k
if(G.lords15[z]===id){let next=rivals14(z>>3,n.k).find(u=>u.id!==id);G.lords15[z]=next.id;news15(next.name+'接任'+provinces[z>>3]+'第一'+schoolName[n.k])}
if(G.wins14)delete G.wins14[id]
let next=newPeer15(id,n.gen+1);chron15(next,'接替'+n.name+'入门');next.rest=2;G.npcs15[id]=next
for(let t of walkers16())if(t.ids.includes(id))idle16(t)
if(G.cache15?.id===id)G.cache15.used=true}
function fall16(h,n){
if(h.line!=null){let prev=F;F=G.fronts[h.line];endFight(false);F=prev}
let i=h.i;h.fallen=true;h.cause=n.name+'击杀';h.hp=0;h.mode='陨落';h.path=[];h.pending=null;h.line=null;h.mortality=G.time
G.queue=G.queue.filter(j=>j!==i);G.focus=G.focus.filter(j=>j!==i)
unlinkMate14(h,'此世终结')
chapter(h,'死于'+n.sect+n.name+'之手');G.foes16.push({name:names(i),id:n.id,gen:n.gen,killer:n.name,year:G.year});drop16(h,'斗法陨落',n.id)}
function free16(n){
unlinkMate14(n,'此世终结');
for(let b of G.bags16)if(b.held===n.id){b.held=null;b.area=n.id/48|0;tale16('寻回'+b.owner+'的遗袋')}
for(let f of G.foes16)if(f.id===n.id&&f.gen===n.gen&&!f.done)f.done=true
if(G.hunt16?.id===n.id)G.hunt16=null}
function resolve16(d){
let n=G.npcs15[d.pair[1].id],h=G.people[d.i],s=n.id>>3,dead=d.won?n.name:names(d.i),killer=d.won?names(d.i):n.name
let revenge=G.foes16.some(f=>!f.done&&f.id===n.id&&f.gen===n.gen)
addDebt16(s,40);G.debt16[s].target=d.won?d.i:null;G.debt16[s].after=G.time+16
if(d.won){
h.hp=Math.max(1,Math.min(hpmax(h),d.hp[0]));drop16(n,'生死战陨落');free16(n);replace16(n);chapter(h,'斩杀'+n.name+(revenge?'，为同门复仇':''))
if(revenge){G.fame+=30;G.insight+=10;wonder(h,'血仇得报',5,9,'复仇','声望 +30 · 参悟 +10')}}
else{chron15(n,'击杀'+dead+'，夺得储物袋');fall16(h,n)}
let s1=killer+'斩杀'+dead;G.dead16.unshift({name:dead,killer,year:G.year,sect:d.won?n.sect:G.sect});G.dead16.length=Math.min(50,G.dead16.length)
tale16(s1);save()
panel(d.won?revenge?'大仇得报':'夺宝得胜':'同门陨落',card('<b>'+s1+'</b>'+para(n.sect+'仇怨 '+grudge16(s)+' · 将派人追杀')+para(d.won?'遗袋留在战场，可拾取。':'遗袋被夺，击败凶手可取回。'))+group(btn(d.won?'拾取遗袋':'查看仇家','ledger16()',true)+btn('返回地图','closePanel()')))}
function bag16(id){
let b=G.bags16.find(v=>v.id===id);if(!b)return ledger16()
panel(b.owner+' · 遗落储物袋',card('<b>'+provinces[b.area]+' · 第'+b.year+'年</b>'+para('离火符 ×'+b.paper)+b.items.map(e=>para(itemText(e))).join(''))+(b.held!=null?btn('追踪凶手','ask16('+b.held+')',true):para('法器送入宝库并锁定，选择符箓接收人。')+group(priority().map(h=>btn('由'+names(h.i)+'拾取','pick16('+id+','+h.i+')')).join(''))))}
function pick16(id,i){
let k=G.bags16.findIndex(b=>b.id===id&&b.held==null),h=G.people[i];if(k<0||!h||h.fallen)return
let b=G.bags16.splice(k,1)[0];for(let e of b.items){e.lock=true;storeGear(e)}
h.charm15+=b.paper;chapter(h,'收起'+b.owner+'的遗袋');save();ledger16();note(b.items.length+'件法器入库 · 离火符 +'+b.paper)}
function tickKarma16(dt){
let q=G.hunt16
if(q){if(q.area!==G.area14){q.area=G.area14;q.arrive=null;q.x=-108;q.y=793}
let h=G.people[q.hero]
if(!h||h.fallen){h=priority()[0];q.hero=h?.i??0}if(!h)return
let p=h.y>350?h:{x:180,y:365};slide(q,p.x,p.y,39*dt)
if(dist(q,p)<35){if(!q.arrive){q.arrive=G.time;tale16(sects14[q.d]+'追兵已抵达山门');note('追兵已至 · 点江湖处理')}
if(G.time>q.arrive+18)raid16(q)}return}
for(let [d,r] of Object.entries(G.debt16)){
if(r.v<30||r.after>G.time||Math.floor(d/6)!==G.area14)continue
let n=G.npcs15.slice(d*8,d*8+8).filter(n=>!n.rest).sort((x,y)=>step11(y)-step11(x))[0]
if(!n)continue
G.hunt16={d:+d,id:n.id,area:G.area14,hero:r.target??priority()[0]?.i??0,x:roll(2)?-106:446,y:796};tale16(n.sect+'派'+n.name+'追杀本宗');note('追杀令 · '+n.name+'出动');break}}
function raid16(q){
let cash=Math.min(G.cash,60+grudge16(q.d)),cost=Math.min(G.scroll,5)
syncStoneWallet14();cash=Math.min(cash,G.stoneWallet14[0]);marketCost22(cash);G.scroll-=cost;G.hunt16=null;G.debt16[q.d].after=G.time+75;addDebt16(q.d,-12);tale16('追兵掠走 '+cash+' 灵石、'+cost+' 典籍后离开');save()}
function yield16(d){
let cost=grudge16(d)*4
panel('化解恩怨',card('<b>'+sects14[d]+' · 仇怨 '+grudge16(d)+'</b>'+para('支付 '+cost+' 灵石可消除仇怨并撤销该宗追杀。被夺的遗袋仍须追讨。持有 '+G.cash+' 灵石。'))+group(btn('返回','stepBack()')+btn('交付赔礼','peace16('+d+')',true)))}
function peace16(d){let cost=grudge16(d)*4;if(!cost||!pay(cost,0))return note('灵石不足');addDebt16(d,-100);tale16('与'+sects14[d]+'和解');save();ledger16()}
function ledger16(){
let q=G.hunt16,L=G.foes16.filter(f=>!f.done),rows=Object.keys(G.debt16).filter(d=>grudge16(d)).sort((x,y)=>grudge16(y)-grudge16(x))
panel('江湖 · 恩怨录',links16()+(q?card('<b class=red16>追杀令 · '+sects14[q.d]+' '+G.npcs15[q.id].name+'</b>'+para('目标 · '+names(q.hero)+'　可应战、和解或消耗一枚仙晶遁走。')+para(q.area!==G.area14?'追兵在'+provinces[q.area]:q.arrive?'距离掠夺约 '+Math.max(0,Math.ceil(q.arrive+18-G.time))+' 秒':'正在逼近 · 抵达后18秒掠夺物资')+group(btn('迎战','ask16('+q.id+')',true)+btn('和解','yield16('+q.d+')')+btn('遁走','resolveChase16()'))):'')+
(L.length?'<h3>未报之仇</h3>'+L.map(f=>card('<b>'+f.name+' · 殒于'+f.killer+'之手</b>'+group(btn('追踪复仇','ask16('+f.id+')',true)))).join(''):'')+
'<h3>遗落储物袋 · '+G.bags16.length+'</h3>'+G.bags16.map(b=>card('<div class=row><b>'+b.owner+' · '+b.items.length+'件'+(b.expire?' · '+Math.max(0,Math.ceil(b.expire-G.time))+'秒':'')+'</b>'+btn(b.held==null?'拾取':'追讨','bag16('+b.id+')',b.held==null)+'</div>')).join('')+
'<h3>宗门恩怨</h3>'+para('争宝积怨，生死战加40。满30派人追杀。未应战只损失物资，不会自动处决弟子。')+rows.map(d=>card('<div class=row><b>'+sects14[d]+'　'+grudge16(d)+'</b>'+btn('和解','yield16('+d+')')+'</div>'+track(grudge16(d),100))).join('')+
group(btn('陨落簿 · '+G.dead16.length,'history16()'))+'<h3>江湖纪事</h3>'+para('外宗互杀的遗袋保留45秒，本宗相关遗袋长期保留。')+G.tales16.slice(0,15).map(para).join('')+(!rows.length&&!G.tales16.length?para('山门初开，暂无仇家。'):''))}
function rivalWar16(a,b,p){
let x=captain16(a),y=captain16(b);if(!x||!y||x.id===y.id)return
let win=pk14(view15(x),view15(y),true).won,u=win?x:y,v=win?y:x
let tag=[a.d,b.d].sort((k,l)=>k-l).join('/'),ties=G.wars16??={},vow=ties[tag]
if(vow?.d===(u.id>>3)&&vow.gen===v.gen&&vow.id===v.id){
chron15(u,'在'+siteNames16[p.id]+'为同门复仇');delete ties[tag]}
if(G.year>8&&(!roll(5)||vow)&&!G.bags16.some(z=>z.held===v.id)&&!G.treat14?.[v.id>>3]){
let bag=drop16(v,'遭'+u.name+'截杀');bag.x=p.x+28;bag.y=p.y+50;bag.expire=G.time+45
if(bag.items.length>1){let e=bag.items.shift();if(!u.gear[e.k]||e.q>u.gear[e.k].q)u.gear[e.k]=e;else bag.items.push(e)}
chron15(u,'斩杀'+v.sect+v.name+'，争得'+siteNames16[p.id])
ties[tag]={d:v.id>>3,gen:u.gen,id:u.id};free16(v);replace16(v);G.dead16.unshift({name:v.name,killer:u.name,year:G.year,sect:v.sect});G.dead16.length=Math.min(50,G.dead16.length)
}else{chron15(v,'与'+u.name+'争宝落败');v.rest=1}
idle16(win?b:a,5)}
function fieldDuel16(){
for(let b of G.bags16)if(b.expire&&G.time>=b.expire){
let u=G.npcs15[48*b.area+roll(48)]
for(let e of b.items)if(!u.gear[e.k]||u.gear[e.k].q<e.q)u.gear[e.k]=e
u.charm15+=b.paper;chron15(u,'拾取了'+b.owner+'的储物袋');b.gone=true}
G.bags16=G.bags16.filter(b=>!b.gone)
for(let p of spots16()){
if(!p.ready)continue
let [a,b]=walkers16().filter(t=>goal16(t)===p&&t.progress>.08)
if(a&&b)rivalWar16(a,b,p)}}
function resolveChase16(){
let q=G.hunt16;if(!q)return ledger16()
let cost=Math.min(5,G.over.shard)
if(cost<1)return note('需一枚仙晶')
G.over.shard--;G.hunt16=null;G.debt16[q.d].after=G.time+96
tale16('以遁阵避开'+sects14[q.d]+'追兵，争得16年喘息');save();ledger16()}
function history16(){
panel('陨落簿 · 近五十人',links16()+G.dead16.map(v=>card('<b>'+v.name+' · '+v.sect+'</b>'+para('第 '+v.year+' 年　败于 '+v.killer))).join('')+(!G.dead16.length?para('尚未发生致命交锋。'):''))}

const peaks17=[[-40,-55,'剑峰','#b5ffd3'],[180,-240,'丹峰','#ffda93'],[400,-55,'栖灵峰','#abeaff']]
const peak17=h=>h.p17??h.i%3,members17=j=>G.people.filter(h=>!h.fallen&&peak17(h)==j)
function init17(){
if(!G.peaks17){
G.peaks17=[1,1,1];G.staff=[0,1,2];G.bugs17={};G.active17=-1
for(let t of G.towns)t.lots.fill(null)
if(!Object.keys(G.pets).length){G.pets[0]={lv:1,trust:1};G.bonds[0]=0;G.pet=0}
for(let h of G.people){let s=h.sigil;if(s?.bound){s.name=catalog[h.ancient]?.name??recipeName(h,s.craft);if(s.gem13)s.gem13.name=s.name}}
function rename(o){if(!o||typeof o!=='object')return;if(o.name&&o.k!=null&&o.q!=null&&o.k<10&&o.set!=null)convert15(o);for(let v of Object.values(o))if(typeof v==='object')rename(v)}
rename(G)
}
chiefs17()
}
function chiefs17(){syncRealmChiefs34()}
function year17(){for(let p=0;p<=Math.min(2,G.open||0);p++){let d=rankRegion27(p);if(d&&realmResidents34(p).length)d.herb+=G.peaks17[1]}
chiefs17()
for(let h of members17(0))if(!realmWorkBusy34(h)&&!h.deep19&&!injured(h)&&!h.rolling){gain(h,2*G.peaks17[0]);if(h.line==null)h.mp=Math.min(maxi15(h),h.mp+maxi15(h)*.05*G.peaks17[0])}
for(let j of G.bonds)if(j>=0)grow17(j,2+G.peaks17[2])
}
function manage17(j,i,k){
chiefs17();let h=G.people[i],l=G.peaks17[j],a=G.people[G.staff[j]]
if(k===3){
let req=peakMatReq14(l);if(!a||l>=5||G.scroll<8*l||!hasPeakMats14(req)||!pay(110*l*l,0))return note('需峰主在任、'+peakMatText14(l)+'、典籍 '+(8*l)+' 及灵石 '+(110*l*l))
takePeakMats14(req);G.scroll-=8*l;G.peaks17[j]++;G.promoted17=true;log(peaks17[j][2]+' 晋升至 '+(l+1)+' 阶（消耗'+peakMatText14(l)+'）')
}else if(k===4){
if(!a||a.deep19||G.scroll<5||injured(a)||a.rolling||G['teach17'+j]>G.year)return note('峰主需健康，且备齐典籍')
let id=slot14(a,0),list=members17(j).filter(v=>(v.world||0)===plane()&&v!==a&&!realmWorkBusy34(v)&&!v.deep19&&!injured(v)&&!v.rolling)
if(!list.length)return note('峰中暂无可受教弟子')
G.scroll-=5;G['teach17'+j]=G.year+5;G.taught17=true
for(let v of list){gain(v,l*18);study(v);if(available13(v,id)){v.guide19=id;v.chosen14=null}}
note(names(a.i)+' 传授 '+books[id]+' · '+list.length+' 人受益')
}else if(!h||h.fallen||(h.world||0)!==plane()||realmWorkBusy34(h)||h===a)return
else if(k===j){if(!setRealmChief34(plane(),j,i,lifeGen14(h)))return note('须本界同峰修士');chapter(h,'接掌'+peaks17[j][2])}
else {h.p17=k;chiefs17();j=k}
save();summits17(j)}
function summits17(j=0){
chiefs17();let a=G.people[G.staff[j]],l=G.peaks17[j],wait=(G['teach17'+j]||0)-G.year
panel('三峰议事',group(peaks17.map((p,n)=>btn(p[2],'summits17('+n+')',n===j)).join(''))+
'<div class=gate14><div class=ring14 style="color:'+peaks17[j][3]+'">'+['剑','丹','灵'][j]+'</div><b>'+peaks17[j][2]+' · '+l+' 阶　峰主 '+(a?names(a.i):'空缺')+'</b>'+para('设施随峰晋升 · 无需营建')+'</div>'+
facilities18(j,l)+group(btn('随行灵兽','spirit17()',true)+btn('异虫榜','bugs17()')+btn('空间节点','node14()'))+
card('典籍 '+G.scroll+' 卷 · 灵石 '+G.cash+para(a?'每十二秒产出'+['典籍 '+(1+a.lv)+' 卷','灵脉采集效率提示（不自动产石）','灵草 '+(1+Math.floor(a.lv/2))+' 株'][j]+'。峰主主修「'+books[slot14(a,0)]+'」 · 每五年可传功一次。全峰同门基础修为 +'+(18*l)+'，下次修习此法少用两年。':'从其他峰调入弟子，自动接任峰主。')+group((a&&wait<=0?btn('传功 · 5 卷','manage17('+j+',-1,4)',true):wait>0?'冷却 '+wait+' 年':'')+(l<5?btn('晋升 · '+110*l*l+' 灵石 '+8*l+' 卷','manage17('+j+',-1,3)'):'满阶')))+
para('历练优先同峰结队。更换峰主后，原峰主可转峰。')+
members17(j).filter(h=>(h.world||0)===plane()).sort((x,y)=>Number(y===a)-Number(x===a)).map(h=>card('<div class=row><b>'+(h===a?'◆ 峰主　':'')+names(h.i)+' · '+stage(h)+'</b>'+btn('详情','profile('+h.i+')')+'</div>'+ (h===a?'':group(peaks17.map((p,k)=>btn(k===j?'任峰主':'转'+p[2],'manage17('+[j,h.i,k]+')',k===j)).join(''))))).join('')+group(btn('招收弟子','recruit()')+btn('百业分工','industry()')+btn('宗门','sect()')))}
const ridge17=[]
function cliff17(j){
let out=document.createElement('canvas');out.width=128;out.height=132
let q=out.getContext('2d'),seed=386+j,r=n=>((seed=seed*16807%2147483647)%n),b=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(Math.floor(64+x),Math.floor(67+y),w,h)}
let rock=['#213f44','#2d5357','#41666a','#698579','#95a184','#c7bf91'],leaves=[['#123f40','#18574b','#307758','#66a457','#b6d369'],['#703946','#a24946','#d96649','#f69a4b','#ffcf82'],['#443962','#794877','#ad699e','#e69cbe','#ffd8cc']][j]
for(let y=25;y<=34;y++)b(-42,y,86,6,'#354f3722')
for(let x=-49;x<50;x++){
let y=Math.round(16-12*(x/50)**2),d=(1-(x/50)**2)*(22+6*sin(x*.34)+r(8))
let k=Math.floor(2.3+1.1*sin(x*.61)+.63*sin(x*1.7)-x/36)
b(x,y-16,1,d+16,rock[Math.max(0,k)])
for(let m=0;m<6;m++)b(x,y+r(Math.floor(d)+1),1,1+r(4),rock[Math.max(0,k-1+r(3))])
b(x,y-7,1,r(7)+6,'#3e652f');b(x,y-4,1,r(4)+3,'#90af4c')
}
for(let y=-19;y<=15;y++){let w=Math.sqrt(1-((y+2)/18)**2)*50;b(-w,y,w*2,1,y>12?'#c8d475':'#759b4b')
for(let x=0;x<28;x++)b(r(Math.floor(w*2))-w,y,r(4)+1,1,['#8ebe51','#b0c95c','#6d9640','#597b3d'][r(4)])}
for(let n=0;n<60;n++){let a=n/9;b(13*cos(a)-r(4),6*sin(a),4,2,'#d8cd92')}
for(let n=0;n<5;n++){
let x=-39+n*19,y=-5-r(7),h=17+r(17)
b(x-2,y-h,5,h,'#3b3231');b(x-1,y-h,2,h-1,'#946639')
for(let t=0;t<4;t++){
let u=x+(t%2?1:-1)*(9-t*2),v=y-h+12-5*t
b(Math.min(x,u),v,Math.abs(x-u)+2,2,'#543c32')
for(let z=0;z<68;z++){let w=r(20)-10,l=r(9)-5;if(w*w+4*l*l>108)continue
b(u+w,v+l-4,4,3,leaves[Math.min(4,Math.max(0,Math.floor(2-l*.38+r(2)-1)))])}}}
for(let i=0;i<120;i++){let x=r(86)-43,y=r(12)+1;b(x,y,1,1,r(2)?'#f6f391':'#e49384')}
return out}
function summitDraw17(){
for(let [x,y] of peaks17)for(let i=0;i<42;i++){let t=i/42,a=x+(180-x)*t+26*sin(t*8),b=y+(244-y)*t
box(a-8,b,19,10,'#94753b33');box(a-7,b,15,7,'#f1d39190');box(a-5,b,6,3,'#ffefbcaa')}
for(let [j,[x,y,s,color]] of peaks17.entries()){
c.save();c.translate(x,y);c.imageSmoothingEnabled=false;c.drawImage(ridge17[j]??=cliff17(j),-128,-134,256,264)
for(let i=0;i<7;i++){let a=12+3*i;box(a,25,3,61-i*3,i%2?'#8cddf7ab':'#52b9d8aa');box(a,25+(G.time*57+i*35)%48,3,10,'#e4ffff')}
for(let k=0;k<12;k++)orb(77*sin(k*44+G.time*.3),18-(k*19+G.time*17)%80,2,color)
draw18(j,G.time);if(zoom>=.95)label(['洗剑池 · 聚灵阵','丹房 · 药园','育兽苑 · 试炼场'][j],0,43,14,color);label(s+' · '+(G.staff[j]>=0?names(G.staff[j]):'空缺'),0,-113,zoom<.75?24:16,color,'#102e32f2')
c.restore()}}
// Loaned/equipped weapons and the sect vault are never silently privatized.
 // One in four eligible surplus ordinary field drops can instead become a real
 // disciple-owned item. All high-value drops and useful empty-slot equipment
 // retain the existing allocation priority.
function personalLootOwner24(e,boss,f=F){
 if(!G.opts.dress||boss||f.kind||!e||e.q>2||e.lock||e.bound||pending(e)||e.etch)return null;
 let eligible=f.team.map(i=>G.people[i]).filter(h=>h&&!h.fallen&&h.hp>0&&strikeOK(h,f)&&canWear(h,e));
 if(!eligible.length||eligible.some(h=>!h.gear?.[e.k]||diff(h,e)>0))return null;
 let pool=eligible.filter(h=>personalGear24(h).length<8).sort((a,b)=>personalGear24(a).length-personalGear24(b).length||(a.personalLootAt24??-1)-(b.personalLootAt24??-1)||a.i-b.i);
 if(!pool.length)return null;
 G.personalLootTurn24=(G.personalLootTurn24||0)+1;
 if(G.personalLootTurn24%4!==0)return null;
 let owner=pool[0];personalGear24(owner).push(e);owner.personalLootAt24=G.year;G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q);
 e.source18='第 '+G.year+' 年 · '+planes[plane()]+' · '+names(owner.i)+' 私人战利品';
 chapter(owner,'余宝按约分配 · 私人法器 '+e.name);return owner
}
function take18(e,boss){
let h=F.team.map(i=>G.people[i]).filter(v=>!v.fallen&&v.hp>0&&!v.gear?.[e.k]&&!v.keep15?.[e.k]&&canWear(v,e)).sort((a,b)=>a.gear.filter(Boolean).length-b.gear.filter(Boolean).length)[0]
let blank=boss||roll(100)<35
if(blank)G.blank18=(G.blank18||0)+1
e.source18='第 '+G.year+' 年 · '+squad()+' 击退'+opponent()+' · '+(h?names(h.i)+'拾取':'缴入宝库')
if(h&&G.opts.dress){
h.gear[e.k]=e;G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q)
if(h.gear.filter(Boolean).length===1){h.pref15=e.k;chapter(h,'首次讨妖得宝 · '+e.name);note(names(h.i)+' 首获 '+e.name)}
}else{h=personalLootOwner24(e,boss);if(!h){e.source18='第 '+G.year+' 年 · '+squad()+' 击退'+opponent()+' · 缴入宝库';storeGear(e)}}
if(blank)log('讨妖所得 · 妖器胚 +1')
return h}
function facilities18(j,l){
let a=[['聚灵阵','每年基础修为 +'+2*l,'洗剑池','归峰每年回法 '+5*l+'%'],['药园','每年收获 '+l+' 株灵草','丹房','炼丹省 '+l+' 草，峰内每批产量 +'+Math.ceil(l/2)],['育兽苑','随行灵兽每年修为 +'+(2+l),'试炼场','灵兽每次同队获胜额外修为 +'+2*l]][j]
return '<div style="display:flex;gap:8px;margin:10px 0">'+[0,2].map(k=>'<div style="flex:1;background:#132c32;border:1px solid #42605e;border-radius:10px;padding:10px"><b style="color:'+peaks17[j][3]+'">'+a[k]+' · '+l+' 阶</b><div style="font-size:13px;margin-top:6px;line-height:1.5">'+a[k+1]+'</div></div>').join('')+'</div>'}
function draw18(j,t){
let a=peaks17[j][3]
c.save();c.translate(-48,-6)
box(-30,-3,60,8,'#473c31');box(-28,-7,56,8,'#ded8b7')
box(-24,-39,48,32,'#633637');box(-19,-34,38,25,'#efd094')
for(let x of [-16,-5,6,17]){box(x-4,-31,8,19,'#593330');box(x-3,-27,6,11,'#ffc160');box(x,-28,1,14,'#883e29')}
box(-9,-31,18,24,'#4e292d');box(-6,-28,12,21,'#26323b')
for(let n=0;n<3;n++)box(-11-n*3,-6+n*4,22+n*6,3,'#fff5d9')
for(let y of [-54,-39]){let w=y===-54?23:34
for(let i=-w;i<=w;i+=2){let v=Math.round(y-12+Math.min(14,Math.abs(i)*.69)-Math.max(0,Math.abs(i)-w+8)*.75)
box(i,v,3,8,'#372738');box(i,v,3,5,i%4?['#286287','#923c34','#304858'][j]:['#4799b0','#d46c38','#578386'][j]);box(i,v,3,2,a);box(i,v+7,3,2,'#fed282')}}
box(-2,-75,4,10,gold);orb(0,-76,4,gold)
for(let x of [-27,27]){box(x-1,-34,2,10,gold);box(x-4,-26,8,11,'#cf3d28');box(x-2,-25,4,8,'#ffb03e')}
c.translate(96,2);c.scale(1,.54)
if(j===0){orb(0,0,36,'#194b61');for(let n of [19,30,36])stroke(0,0,n,0,7,'#a4ffff',2)
for(let i=0;i<8;i++){let r=t*.48+i*P/4;orb(cos(r)*26,sin(r)*26,4,cream)}
c.scale(1,1/.54);box(-3,-53,6,51,'#b5eeff');box(-10,-43,20,4,gold);box(-1,-40,2,34,'#4390a7');orb(0,-54,4,gold)}
else if(j===1){box(-35,-31,70,62,'#844830')
for(let y=-25;y<=25;y+=16){box(-34,y,68,5,'#da9a50');for(let x=-26;x<=26;x+=13){box(x,y-9,3,11,'#aef188');box(x-5,y-6,11,4,'#6ebd38');orb(x,y-11,4,(x+y)%3?'#ffdd74':'#ffc4e0')}}}
else{orb(0,0,33,'#476557');stroke(0,0,32,0,7,'#fff3ae',3);for(let i=0;i<=8;i++){let x=36*cos(i*.39),y=-36*sin(i*.39);box(x,y-20,6,26,'#804f37');box(x,y-21,6,5,gold)}
c.scale(1,1/.54);beastlet(G.bonds.find(n=>n>=0)??0,0,9,1.55,t)}
c.restore()}

const insects17=splitWords('苔灯萤 青瓷螳 雪针蜂 铜鼓蝉 桃雾蝶 石髓蚕 金纹甲 流焰蚁 藏溪蛉 乌绡蛾 霜须蜉 逐雷蝎 暮潮虻 灵犀蛄 瑶池蜻 玉盏蛛 饮虹螳 星砂蜂 返魂蝉 百梦蝶 月髓萤 截光蜈 照夜蝎 仙酿蚕 织界蛾 千秋蜉 断岳甲 食日虻 扶桑蝉 幻海蝶')
const need17=p=>36+22*(p.r17||0)+6*(p.r17||0)**2
function grow17(j,n){
let p=G.pets[j];if(!p?.trust)return
p.r17??=0;p.xp17??=0
if(p.r17>=35)return
p.xp17=Math.min(need17(p),p.xp17+n)
if(p.xp17>=need17(p)&&p.r17<Math.max(...G.people.filter(h=>!h.fallen).map(step11))+1){
p.xp17=0
if(p.r17%3===2&&roll(100)>=50+7*p.trust){p.xp17=Math.floor(.7*need17(p));return log(familiars[j]+' 渡劫受阻，保留七成修为')}
p.r17++;let s=familiars[j]+' 突破至'+level11(p.r17)+'期';log(s);if(p.r17%3===0)note(s)}}
function follow17(h){
if(h.fallen||h.line!=null||h.rolling||injured(h))return
let j=G.bonds.find((v,n)=>v>=0&&(G.pets[v]?.owner17??G.staff[(n+2)%3])===h.i)
if(j!=null&&h.mount!==j)beastlet(j,h.x-21,h.y+4*sin(G.time*4),.95,G.time)}
function pair17(j,i){for(let p of Object.values(G.pets))if(p.owner17===i)p.owner17=-1;G.pets[j].owner17=i;G.pets[j].root17??=Math.min(4,Math.floor(j/6));G.pets[j].power17??=1+(G.pets[j].lv||0)*2;save();spirit17(j)}
function spirit17(j=G.bonds.find(v=>v>=0)??0){
let p=G.pets[j],n=G.bonds.indexOf(j)
panel('御灵 · 同修',group(btn('灵兽榜','petRank()')+btn('驯服配队','work(3)')+btn('异虫榜','bugs17()'))+
group(Object.keys(G.pets).map(k=>btn(familiars[k],'spirit17('+k+')',+k===j)).join(''))+
(p?card('<div class=row><canvas data-pet="'+j+'" width=108 height=88 style="width:100px;image-rendering:pixelated"></canvas><b>'+familiars[j]+' · '+level11(p.r17||0)+'期<br>'+('★'.repeat(p.lv))+'　'+(n<0?'未随行':titles[n]+'队')+'</b></div>'+track(p.xp17||0,need17(p))+para('独立灵根 '+['凡','下品','中品','上品','天灵根'][p.root17??Math.min(4,Math.floor(j/6))]+'　灵兽战力 '+(p.power17??(1+(p.lv||0)*2))+'　修为 '+(p.xp17||0)+' / '+need17(p)+'　默契 '+p.trust+' / 5')+para(petSkill(j))+
(p.trust?group(G.fronts.slice(0,capacity()).map(f=>btn('随'+titles[f.id]+'队','G.petLine='+f.id+';summon('+j+');spirit17('+j+')',f.id===n)).join('')):btn('驯服 · 3 草','bond('+j+')'))):'')+
para('入队后每年修为 +'+(2+G.peaks17[2])+'，随队得胜再加 '+(12+2*G.peaks17[2])+'，斩王加 '+(30+2*G.peaks17[2])+'。大境渡劫率 50% + 每点默契 7%，最多领先宗内最高境界一小阶。境界强化协战，受对手境界限制。')+
(n>=0?card('山中跟随 · 选择同修弟子'+group(G.people.filter(h=>!h.fallen).map(h=>btn(names(h.i),'pair17('+j+','+h.i+')',h.i===(p.owner17??G.staff[(n+2)%3]))).join(''))):''));petIcons()}
function loot17(){
let j=G.bonds[F.id];if(j>=0)grow17(j,(F.type===2?30:12)+2*G.peaks17[2])
if(F.kind>1||Object.keys(G.bugs17).length&&roll(100)>=(F.type===2?75:F.kind===1?52:23))return
let k=plane()*10+roll(F.type===2||F.kind===1?10:7),n=G.bugs17[k]=Math.min(5,(G.bugs17[k]||0)+1)
if(G.active17<0){G.active17=k;if(G.bugTeams22)G.bugTeams22[0]=k}
let s='捕获异虫 · '+insects17[k]+' '+n+' 星';log(s);if(n===1)note(s)}
function bugV17(k){return (G.bugs17[k]||1)+Math.floor(k/5)+1}
function bugRank22(k){let base=[0,5,9][Math.floor(k/10)]||0,cap=[4,8,11][Math.floor(k/10)]||4;return Math.min(cap*3+2,base*3+(G.bugs17[k]||1)*2-1)}
function bugTeam22(f){G.bugTeams22??=[G.active17??-1];return G.bugTeams22[f.id]??-1}
function selectBugTeam22(i,p){G.bugLine22=i;bugs17(p)}
function assignBug22(k,p){if(!G.bugs17[k])return note('尚未捕获');let line=G.bugLine22||0;if(G.fronts[line]?.phase==='交战'||G.fronts.some(f=>bugTeam22(f)===k&&f.phase==='交战'))return note('交战中不可调换异虫');G.bugTeams22??=[G.active17??-1];G.bugTeams22=G.bugTeams22.map(v=>v===k?-1:v);G.bugTeams22[line]=k;G.active17=G.bugTeams22[0]??-1;save(true);bugs17(p)}
function bugs17(p=plane()){
panel('异虫榜 · '+Object.keys(G.bugs17).length+' / 30',group(planes.map((s,n)=>btn(s,'bugs17('+n+')',p===n)).join(''))+group(G.fronts.slice(0,capacity()).map(f=>btn(titles[f.id]+'队','selectBugTeam22('+f.id+','+p+')',(G.bugLine22||0)===f.id)).join(''))+para('巡野首胜必得，此后巡野 23% · 秘境 52% · 妖王 75%。各界前三仅后两处掉落；空间节点的十二境首领额外提供 65%～90% 异虫掉率，连续三胜保底捕获，按境界归属三界异虫池。重复升星，上限五星。每队可分配一只不同异虫；独立境界与6秒冷却，不可借队伍等级越境攻击或控制。')+
insects17.map((s,k)=>{let n=G.bugs17[k],v=bugV17(k);return Math.floor(k/10)===p?card('<div class=row><b style="color:'+['#83e8ca','#adc5ff','#ffd38a'][p]+'">'+(30-k)+'　'+s+'</b>'+(n?btn(k===bugTeam22(G.fronts[G.bugLine22||0])?'共鸣中':'派至本队','assignBug22('+k+','+p+')',k===bugTeam22(G.fronts[G.bugLine22||0])):'未捕获')+'</div>'+para((n?'★'.repeat(n):'一星')+' · '+level11(bugRank22(k))+' · '+['回法 '+(3+v)+'%','破甲 '+(1+v/5).toFixed(1)+' 秒','毒刺 '+(10+v*3)+' 倍境界基数','疗伤 '+(2+v)+'%','凝滞 '+(.3+v*.09).toFixed(2)+' 秒'][k%5])):''}).reverse().join('')+btn('随行灵兽','spirit17()'))}
function bugTick17(dt){
let k=bugTeam22(F);if(k<0||!G.bugs17[k]||!alive().length||G.time<(F.next17||0))return
let m=F.mob.find(u=>u.hp);if(!m)return
F.next17=G.time+6;let v=bugV17(k),rank=bugRank22(k);if(rank<F.enemyRank)return
switch(k%5){
case 0:for(let h of alive())h.mp=Math.min(maxi15(h),h.mp+maxi15(h)*(.03+.01*v));break
case 1:F.break=Math.max(F.break,1+v/5);break
case 2:injure(m,10+v*3);break
case 3:for(let h of alive())h.hp=Math.min(hpmax(h),h.hp+Math.round(hpmax(h)*(.02+.01*v)));break
case 4:F.stun=Math.max(F.stun,.3+v*.09)}
effect(m,insects17[k],'#d5ff85')}
function wing17(f,m){
if(bugTeam22(f)<0||!(f.next17>G.time+4.4))return
let t=G.time*8,x=m.x+33*sin(t),y=m.y-44+14*cos(t),d=4+3*sin(5*t)
for(let i of [-1,1])orb(x+i*d,y-3,4,'#b9ffefa0')
box(x-2,y-4,4,9,gold);box(x-2,y-1,4,2,ink)}

let pass17=-1
const qual17=h=>!h.fallen&&!h.world&&h.lv>=4,chance17=h=>18+10*(G.rein14||0)+(h.bio.mind>=90?6:0)+(h.bio.grade===4?4:0)
function guard17(h){return {...stats15(h),name:'裂穹吞霞犼',beast17:true,relic22:null,relicMit26:0,awaken22:false,book22:120,build22:[],hp:unit13(4)*380,atk:unit13(4)*54,rank:12,cap:12,book:120,k:0,gear:[],soul:0,policy:0,paper:0,mp:500,maxMp:500,baseMp27:500,sp:160,maxSp:160,baseSp19:160}}
function brief17(h){
if(!qual17(h))return note('须人界化神修士')
if(!G.node14)return node14()
let b=guard17(h)
panel('星坠峡 · '+names(h.i),'<div class=gate14><div class=ring14>劫</div><b>化神初期 · '+b.name+'</b>'+para('气血 '+pretty13(b.hp)+'　攻击 '+pretty13(b.atk))+'</div>'+card('<b>'+stage(h)+' · '+names(h.i)+'</b>'+para('气血 '+pretty13(h.hp)+'　攻击 '+pretty13(hitPower13(h))+'　法力 '+Math.floor(h.mp)+' / '+maxi15(h))+para('独自迎战，沿用当前气血与法力。48 招未击杀按战败结算。')+'<p class=warning>战败有 70% 概率陨落。</p>')+card('<b>胜后破界机缘 · '+chance17(h)+'%</b>'+para('基础 18% · 每次稳固 +10% · 悟性达 90 加 6% · 天骄加 4%')+'<p class=warning>破界失败有 50% 概率陨落。两关失利幸存者养伤 30 年，损失 30 点本命耐久。</p>')+group(btn('返回','stepBack()')+btn('赴险 · 300 灵石 30 卷','enter17('+h.i+')',true)))}
function enter17(i){
let h=G.people[i]
if(!h||spar15||!qual17(h)||!G.node14||!illicit(h))return note('须有人界化神与空间节点');if(veinGuardBusy14(h)||puppetBusy14(h))return note('修士正在驻守或铸造，请先解除任务')
if(h.line!=null||h.mode==='返村'||(injured(h)||h.deep19)||h.rolling||h.hp<=0||modal==='cup'&&G.cup&&!G.cup.done)return note('须归峰休整、大比暂停')
if(G.people.filter(v=>!v.fallen).length<2)return note('需留一人守宗')
if(G.scroll<30||!pay(300,0))return note('需 300 灵石与 30 典籍')
G.scroll-=30;closePanel()
let d=duelState15(local14(i),guard17(h));d.hp[0]=Math.min(h.hp,d.hp[0])
spar15={...d,i,rift17:true,camera:[left,cam,zoom,follow],chanceRoll17:roll(100)+1,deathRoll17:roll(100),lootRoll17:Math.random()*100};G.pendingRift17=spar15;save(true);showSpar17()}
function restoreRift17(){let d=G.pendingRift17;if(!d)return;if(!d.rift17||!G.people[d.i]||G.people[d.i].fallen){delete G.pendingRift17;save(true);return}spar15=d;showSpar17()}
function endRift17(d){
let i=d.i,h=G.people[i],u=d.pair[0],won=d.hp[1]<=0
spar15=null;delete G.pendingRift17;document.body.classList.remove('sparring');[left,cam,zoom,follow]=d.camera
h.mp=u.mp;h.sp=u.sp;h.charm15=u.paper;h.hp=Math.max(1,d.hp[0])
let n=d.chanceRoll17??roll(100)+1
if(won&&(d.lootRoll17??Math.random()*100)<12){G.voidCrystal14=(G.voidCrystal14||0)+1;log('化神妖王战利品 · 「太虚晶」×1')}if(won&&n<=chance17(h)){chapter(h,'斩裂穹吞霞犼，机缘 '+n+' / '+chance17(h)+'，穿过星坠峡');pass17=i;try{return cross(i,true)}finally{pass17=-1;save(true)}}
let reason=won?'斩妖后破界失败 · 掷得 '+n+'，需 ≤ '+chance17(h):'未能击杀裂穹吞霞犼'
h.path=[];h.pending=null;h.delay=0;h.anim=0;G.queue=G.queue.filter(v=>v!==i);G.focus=G.focus.filter(v=>v!==i)
let shieldIdx=G.puppets14?.findIndex(p=>puppetRealm14(p)>=3&&p.job==='guard'&&(p.dur14??100)>0)??-1;let usedShield=false;if(shieldIdx>=0){G.puppets14.splice(shieldIdx,1);usedShield=true;log('机关阁元婴灵傀替 '+names(i)+' 挡下致命劫波，损毁一具')}if((d.deathRoll17??roll(100))<(usedShield?15:(won?50:70))){
drop16(h,'界隙');h.fallen=true;h.cause='星坠峡';h.mode='陨落';h.hp=0;h.mortality=G.time
unlinkMate14(h,'此世终结')
chiefs17();chapter(h,reason+'，陨落星坠峡');log(names(i)+reason+'，身陨道消');save(true);return memorial(i)}
harm13(h,30);h.restUntil=G.time+180;h.hp=1;h.mode='养伤';chapter(h,reason+'，重伤归峰');save(true)
panel('星坠峡 · 劫后余生',card(names(i)+' · '+reason+para('已送回山中，静养三十年。'))+btn('回山','closePanel()'))}

function fortuneCard19(){return '<div class=gate14><div class=ring14>运</div><b>宗门气运　'+G.fortune19+'　·　每年 +1</b>'+para('单属性天灵根 · 根骨与悟性之和<br>165 起为天骄，182 起为极品天骄')+'</div>'+group(btn('天骄 · 50 气运','seek19(50)',G.fortune19>=50)+btn('极品天骄 · 200 气运','seek19(200)',G.fortune19>=200))+para('定向寻访将替换当前三人，首位保底对应品阶。纳徒另需 45 灵石。')}
function seek19(n){
if(![50,200].includes(n)||occupiedNovices14()>=limitPeople())return
if(G.fortune19<n)return note('气运不足，还需 '+(n-G.fortune19)+' 年')
let a=birth(),b=a.bio,sum=n===50?165+roll(17):182+roll(19)
b.bone=sum-100+roll(201-sum);b.mind=sum-b.bone;b.grade=4;delete b.elements;roots11(b);b.age=18+roll(10)
G.fortune19-=n;G.batch=[a,birth(),birth()];log('气运寻访 · '+b.name+'　潜力 '+sum);save();recruit()}
const strain19=h=>1-Math.min(.35,(h.sense19||0)/200+Math.max(0,h.bio.mind-65)/500)
const craftYears19=(h,k)=>Math.max(4,[7,9,12,20][k]-Math.floor((h.sense19||0)/15))
function studyYears19(h,j){
let a=codex13[j],l=h.skills?.[j]||0
return Math.max(2,5+Math.floor(a.rank/2)+2*l+(a.slot===2?2:0)-Number(h.bio.elements.includes(a.el))-Number(h.bio.mind>=85)-Math.floor((h.sense19||0)/20)-(h.guide19===j?2:0))}
function free19(h){return !realmWorkBusy34(h)&&!h.pillJob22&&!h.bindPending13&&!veinGuardBusy14(h)&&!puppetBusy14(h)&&!h.fallen&&!h.deep19&&!injured(h)&&!h.rolling&&h.line==null&&h.mode!=='返村'&&h.mode!=='炼丹备药'&&!(modal==='cup'&&G.cup&&!G.cup.done)&&!spar15}
function ready19(h,n){
if(h.mode==="做工"){note("请等本批生产完成再入关");return false}if(!free19(h)){note('须先出关、结束战斗或养伤归峰');return false}
if(remaining(h)<=n){note('余寿不足，请先延寿');return false}
return true}
function label19(d){return d.kind==='workshop35'?'天工阁 · '+(d.workshop35?.name||'定向炼器') : d.kind==='etch34'?'目标法宝淬炼':d.kind==='teach34'?'真传亲授 · '+books[d.j]:d.kind==='formation'?'阵法研习 · '+forms20[d.j].name:d.kind==='forge'?'铸造本命':d.kind==='sense'?'锤炼神识':d.kind==='qi'?'潜修':(d.l?'精研':'研习')+' · '+books[d.j]}
function start19(h,kind,n,j=0,pin=false,auto=false){
let d=h.deep19={kind,j,pin,l:h.skills?.[j]||0,n,start:G.year,end:G.year+n,auto}
h.mode='闭关';h.path=[];h.pending=null;h.anim=h.delay=0;h.dir=0;h.timer=1;G.queue=G.queue.filter(i=>i!==h.i)
let [x,y]=peaks17[peak17(h)];h.x=x-60+30*(Math.floor(h.i/3)%5);h.y=y+26+Math.floor(h.i/15)*10
chapter(h,label19(d)+'，闭关 '+n+' 年')
if(!auto){save();deepMenu19(h.i);note(names(h.i)+' 已入关，关闭窗口后时间继续')}}
function bookStudyCost14(h,j){let l=h.skills?.[j]||0;return l?(l+1)*(3+h.lv):0}
function learn19(h,j,pin,cost=0){
 if(!h||!available13(h,j)||(h.skills?.[j]||0)>=5)return note('功法未收录、境界不足或已圆满');
 let n=studyYears19(h,j);cost=bookStudyCost14(h,j);
 if(!ready19(h,n))return;if(cost>G.scroll)return note('典籍不足');
 G.scroll-=cost;start19(h,'book',n,j,pin);save(true)
}
function isolate19(i,n){let h=G.people[i];if(![3,5,10,30].includes(n)||!ready19(h,n))return
if(n===5&&(h.sense19||0)>=60)return note('神识已臻圆满')
if(n!==5&&h.xp>=limit(h))return note('修为已满，先看突破条件')
start19(h,n===5?'sense':'qi',n)}
function plan19(h){
if(h.mode==='候队'||h.xp>=limit(h)||h.bindPending13||!free19(h)||h.auto19===false||h.mode==='做工'||trialReady(h)||G.year<(h.after19||0)||G.year<4||G.focus.includes(h.i))return
let alive=G.people.filter(v=>!v.fallen),count=alive.filter(v=>v.deep19).length
if(count>=Math.floor(alive.length/3)||alive.filter(v=>(v.world||0)>=plane()&&v.life.policy!==1&&!v.bindPending13&&!v.pillJob22&&!veinGuardBusy14(v)&&!puppetBusy14(v)&&!v.deep19&&!v.rolling&&!injured(v)).length<=3)return
let j=h.nextBooks19?.find(id=>!h.skills[id]&&available13(h,id))
if(j==null&&((h.lessons19||0)%3===1||(h.sense19||0)===0)&&(h.sense19||0)<60&&remaining(h)>10)return start19(h,'sense',5,0,false,true)
j??=builds14(h).filter(id=>id!=null&&h.skills[id]<5).sort((a,b)=>h.skills[a]-h.skills[b])[0]
if(j!=null){let n=studyYears19(h,j),cost=bookStudyCost14(h,j);if(remaining(h)>n+4&&G.scroll>=cost){G.scroll-=cost;start19(h,'book',n,j,false,true)}}
else if(h.xp<limit(h)&&remaining(h)>15)start19(h,'qi',10,0,false,true)}
function year19(h){
let d=h.deep19
if(d.kind==='qi')gain(h,d.n===30?44:d.n===10?36:30)
else gain(h,6)
if(G.year<d.end)return
delete h.deep19;h.after19=G.year+8;h.lessons19=(h.lessons19||0)+1
let msg=label19(d)
if(d.kind==='formation')finishForm20(h,d);
if(d.kind==='workshop35')finishWorkshop35(h,d);
if(d.kind==='etch34')planEtchComplete34(h,d);
if(d.kind==='sense'){h.sense19=Math.min(60,(h.sense19||0)+10);h.sp=mind15(h);msg+=' · 神识 '+h.sp}
if(d.kind==='forge'){finishBond19(h,-1,d.j);msg+=' · '+h.sigil.name}
if(d.kind==='book'&&available13(h,d.j)){let j=d.j,k=codex13[j].slot;h.skills[j]=Math.min(5,(h.skills[j]||0)+1);msg+=' '+h.skills[j]+'重'
if(h.guide19===j)delete h.guide19
if(d.pin){set14(h,k,j);h.pins14[k]=1}
auto14(h,true);recordPlanLesson34(h,d)}
chapter(h,'出关 · '+msg);log(names(h.i)+' 出关 · '+msg);if(!d.auto)note(names(h.i)+' 出关 · '+msg)
h.mode='闲逛';h.timer=.2;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h);effect(h,'出关',gold)}
function progress19(h){
let d=h.deep19
if(h.riftRecovery14&&injured(h))return card('<b>秘境重伤 · 闭关疗养</b>'+para('余 '+leftYears(h)+' 年，气血保持 1，闭关期满自动痊愈。关闭面板后时间继续。'));
return d?card('<b>'+label19(d)+'　余 '+(d.end-G.year)+' 年</b>'+track(G.year-d.start,d.n)+para('第 '+d.start+' 年入关 · 第 '+d.end+' 年出关')):''}
function senseCard19(h){
return card('<div class=row><b>神识 '+Math.floor(h.sp)+' / '+mind15(h)+'</b>'+btn('闭关修行','deepMenu19('+h.i+')',true)+'</div>'+para('锤炼 '+(h.sense19||0)+' / 60 · 催宝与神通神识消耗 −'+Math.round(100*(1-strain19(h)))+'% · 催宝倍率 +'+((h.sense19||0)*.2).toFixed(0)+' 个百分点'))}
function toggle19(i){let h=G.people[i];h.auto19=h.auto19===false;save();deepMenu19(i)}
function deepMenu19(i=focusId){
let h=G.people[i];if(!h||h.fallen)h=G.people.find(v=>!v.fallen);if(!h)return family();i=h.i
let z=h.sense19||0
panel('洞天闭关 · 第 '+G.year+' 年',group(G.people.filter(v=>!v.fallen).map(v=>btn(names(v.i)+(v.deep19?' · '+(v.deep19.end-G.year)+'年':''),'deepMenu19('+v.i+')',v===h)).join(''))+
'<div class=gate14><div class=ring14>静</div><b>'+names(i)+' · '+stage(h)+'　余寿 '+remaining(h)+' 年</b>'+para('修为 '+h.xp+' / '+limit(h)+' · 神识 '+mind15(h))+'</div>'+progress19(h)+
group(btn('自动闭关 · '+(h.auto19===false?'关':'开'),'toggle19('+i+')',h.auto19!==false)+btn('修士录','profile('+i+',1)'))+
(h.riftRecovery14&&injured(h)?para('闭关疗伤期间不出征、不修炼、不生产。'):h.deep19?para('本次闭关不可中断，期间不出征、不生产，寿元照常流逝。关闭面板后时间继续。'):
card('<b>潜修 · 逐年积累修为</b>'+para('每年基础修为 30 / 36 / 44，另计灵根与功法。圆满后需出关渡劫。')+group([3,10,30].map(n=>btn(n+' 年','isolate19('+i+','+n+')')).join('')))+
group(btn('择法研习','manual('+i+')',true)+btn('本命法宝','shrine('+i+')')))+
card('<b>锤炼神识　'+z+' / 60</b>'+track(z,60)+para('每五年神识上限 +10，催宝倍率 +2 个百分点。每 20 点研习少一年，每 15 点铸造少一年。')+para('当前神识消耗降低 '+Math.round(100*(1-strain19(h)))+'%，普攻回复 '+Math.round(12+20*(1-strain19(h)))+'% 神识。')+(!h.deep19&&!injured(h)&&z<60?btn('锤炼 · 5 年','isolate19('+i+',5)',true):''))+
para('自动闭关优先修习新法，间隔至少八年，固定出征队免自动闭关。手动安排不受人数限制。入关后不可撤销。'))}
function draw19(h){
let d=h.deep19,t=G.time,x=h.x,y=h.y,f={book:'#ffe196',forge:'#ff9963',sense:'#bbadff',qi:'#86ffdf',formation:'#ffe297',workshop35:'#ffb77f',etch34:'#ffb777',teach34:'#bfe4ff'}[d.kind]
c.save();c.translate(x,y);c.scale(1,.35);stroke(0,0,21,t,t+5.8,f,2);stroke(0,0,16,-t,5-t,f,1);c.restore()
doll(h.i,x,y-3+sin(t*2)*2,0,0,0,1.05)
for(let a=0;a<5;a++)orb(x+sin(t*2+a*1.26)*18,y-(a*8+t*12)%41,1.7,f)
bar(x,y+5,(G.year-d.start)/d.n,f,30);if(zoom>.65)label('闭关 '+(d.end-G.year)+'年',x,y-43,11,f)}
function ordinary19(){if(!pay(10,0))return;G.batch=null;recruit()}

let trail=[],inside=false,restoring=false,panelRenderRoute14=null,lastPanelRoute14=null,panelSerial14=0
const screenRoute14=(key,args)=>key+':'+JSON.stringify(args);
function screenArgs14(key,a){
 switch(key){
  case 'sect':case 'summits17':return [a[0]??0];
  case 'vault':case 'industry':return [a[0]??-1];
  case 'manual':return [a[0]??focusId];
  case 'review':return [a[0],a[1]??-1];
  case 'rank15':return [a[0]??0,a[1]??-1,a[2]??0];
  case 'realmPeers14':return [a[0]??plane(),a[1]??0];
  case 'petRank':return [a[0]??plane()];
  case 'workshopMenu35':return [a[0]??4,a[1]??0,a[2]??0,a[3]??0];
  case 'shopAncient14':return [a[0]??-1,a[1]??plane(),a[2]??0,a[3]??0,a[4]??0];
  case 'collection':{let [t=0,i=-1,p=-1,have=false,kind=0,page=null]=a;if(t===2||!t&&kind===3)kind=0;return [t,i,p,have,kind,page??([t,i,p,have,kind].join(',')===relicSig22?relicPage22:0)]}
  // A paid refresh is an action, not a page identity. Back must never repeat it.
  case 'recruit':return [false];
  default:return a;
 }
}
function resetTrail(){trail=[];lastPanelRoute14=null;hideItem()}
function previousLabel(){$('previous').hidden=trail.length<2;$('previous').textContent='‹ 返回'}
function stepBack(){
 if(popup().open)return closeSlot()
 if(trail.length<2)return closePanel()
 trail.pop();let a=trail.at(-1);restoring=true;let old=panelRenderRoute14;panelRenderRoute14=a.id;
 try{window[a.key](...a.args);document.querySelector('section').scrollTop=a.scroll;lastPanelRoute14=a.id}finally{panelRenderRoute14=old;restoring=false;previousLabel()}
}
function screens(){
 let views='deepMenu19 summits17 spirit17 bugs17 history16 wild16 ledger16 ask16 duel16 bag16 party16 place16 yield16 compare15 cacheMenu15 bestiary15 rank15 outsider15 paper15 log15 school14 node14 provinces14 peers14 match14 hall14 balance13 bindAsk13 design13 sutra13 hunt12 foundationPlan unlocks collection shrine petRank review profile peopleMenu ordersMenu family historyPage destiny flyBook mountMenu hub atlasMenu diplomacy plot resources regions sky stagesGuide work vault inspectItem prizeDetail policyPanel recruit industry ledger showTrade pickWorker orderBoard fateBook askEnd descend ties choosePair fortune auction marketClaimsMenu22 marketHistory22 marketSell22 manual chooseStudent runeMenu warRoom fieldMenu formationMenu ruinMenu siegeMenu sect staff assign selectHero huntPet checkRisk risk memorial post newLot lot removeLot renameSect seeLinks tourney openPanel selectStudent sectShop14 shopAncient14 veinMenu14 contributionMenu22 realmPeers14 realmPeerBio14 realmContacts23 worldFactionPanel28 worldTeachMenu28 worldRelicMenu28 patrolOverview23 saveManager14 importSaveMenu14 guide22 veinGuardMenu14 puppetMenu14 sourceBook14 formStudyMenu20 dewGuide14 fishingMenu lineage14 personalMenu24 personalEstates24 personalRoster24 auctionAffinityMenu24 marketAttendees24 marketEnrollMenu24 marketPersonalMenu24 marketPrivateChoose24 marketPrivate24 marketLocalPrivateChoose24 marketLocalPrivate24 marketLocalGreetMenu24 workshopMenu35 spiritMenu35 procureMenu35'.split(' ')
 for(let key of new Set(views)){
  let fn=window[key];if(typeof fn!='function')continue
  window[key]=function(...args){
   if(gateNeed[key]>G.grade)return unlocks(gateNeed[key]);
   if(inside||restoring)return fn(...args);
   let section=document.querySelector('section'),prev=trail.at(-1),name=key;
   if(key==='openPanel'&&args[0]==='hero')return profile(focusId);
   if(key==='work'&&(args[0]||0)===0)return profile(args[1]??focusId);
   if(key==='profile'&&G.people[args[0]]?.fallen)return memorial(args[0]);
   if(key==='profile'&&args[1]==null)args[1]=0;
   if(key==='work'&&args[1]==null)args[1]=focusId;
   let invokeArgs=args;args=screenArgs14(name,args);if(name!=='recruit')invokeArgs=args;let id=screenRoute14(name,args),serial=panelSerial14,oldRoute=panelRenderRoute14;
   if(prev&&!$('cover').hidden&&prev.id===lastPanelRoute14)prev.scroll=section.scrollTop;
   inside=true;panelRenderRoute14=id;let result;
   try{result=fn(...invokeArgs)}finally{inside=false;panelRenderRoute14=oldRoute}
   // A failed action or a note is not a page transition.
   if(panelSerial14===serial||!modal||$('cover').hidden)return result;
   let idx=trail.findIndex(a=>a.id===id);
   if(idx>=0){let entry=trail[idx];trail.length=idx+1;section.scrollTop=entry.scroll;entry.args=args}
   else{
    // A deliberate tab/filter/character change starts at the top, replacing the
    // current view of the same screen instead of clogging the Back stack.
    let current=trail.at(-1),sameView=current?.key===name&&(name!=='work'&&name!=='openPanel'||current.args[0]===args[0]);
    if(sameView)trail.pop();
    trail.push({id,key:name,args,scroll:section.scrollTop});if(trail.length>16)trail.shift()
   }
   lastPanelRoute14=id;previousLabel();return result
  }
 }
}
screens()
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal&&!popup().open){e.preventDefault();stepBack()}})

function speed(){fast=fast>=16?1:fast*2;$('spd').textContent=fast+'×'}
function pauseGame(){paused=!paused;$('pause').textContent=paused?'▶':'Ⅱ';hudClock22=-99;draw()}
function closePanel(){resetTrail();modal='';$('cover').hidden=true;save()}
const desc=['用餐恢复全部气血，每级提高 6 气血上限。','修炼时每级多得 2 修为。','购丹后，下次出征增伤 6 + 等级 × 3。','每升一级全队伤害 +2，进店磨兵额外增伤。','打坐时每级多得 2 修为。','每 14 秒及每次售药按等级产出灵草。']
function up(i){let n=G.lv[i];if(n>=6||!pay(60*n,3*n))return;G.lv[i]++;log(build[i]+' 已升至 '+(n+1)+' 级');openPanel('shop',i);save();draw()}
function qi(i,v){if(G.qi[i]+v<0||G.qi.reduce((a,b)=>a+b)+v>6)return note('先从其他地方收回灵气');G.qi[i]+=v;openPanel('qi')}
function hero(i){focusId=i;openPanel('hero')}
function pill(s,on,fn){return '<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+s+'</button>'}
const skillDesc=['穿云剑额外造成 13 基础伤害','金钟罡让全队减伤 10，持续 2.4 秒','回春诀为存活队友各恢复 17 气血','镇妖符使敌人停手 1.25 秒','碎甲锤让全队增伤 5，持续 3 秒','灵狐引额外造成 9 点伤害，自疗 13']
function openPanel(which,z=-1){
if(which=="shop")return buildMode();let title=({hero:'修士录',shop:'三峰议事',qi:'灵泉分流',raid:'山门讨妖',log:'三境村志',reset:'重开三境'})[which]
let body='',h=G.people[focusId],i=h.i
if(which=='hero')return profile(focusId)
if(which=='qi'){body='<p>共 6 点灵气，剩余 <b>'+(6-G.qi.reduce((a,b)=>a+b))+'</b>。先减后加，调整立即生效。</p>'+['洞府','药田','山林'].map((s,j)=>'<article><div class=row><b>'+s+'</b>'+pill('－',false,'qi('+j+',-1)')+G.qi[j]+pill('＋',true,'qi('+j+',1)')+'</div><p>'+['每次修炼额外获得 '+G.qi[0]*2+' 修为','每 14 秒额外产出 '+G.qi[1]+' 灵草','每次遭受攻击减伤 '+G.qi[2]*2][j]+'</p></article>').join('')}
if(which=='raid')return fieldMenu();if(which=='log')body=book()+'<p>点山峰议事，点修士看详情。村外自动战斗胜利可得灵草。灵石只能通过灵脉采集入库。</p><article>灵石制后日常消费记录 <b>'+G.sales+' 灵石</b><br>完成 '+G.wins+' 次讨妖 · '+Math.floor(G.time)+' 秒</article><div class=group>'+pill('存档管理',false,'saveManager14()')+pill('重新开局',false,"openPanel('reset')")+'</div>'+G.log.slice(0,25).map(l=>'<p><small>'+l[0]+'s　</small>'+l[1]+'</p>').join('')
if(which=='reset')body='<p>当前进度将被新村覆盖，建议先导出存档。</p><div class=group>'+pill('取消',false,'closePanel()')+pill('确认重开',true,'if(!checkSaveConflict14()){backupSave14(saveBaseline14,true);particles=[];fresh();syncTown();closePanel();draw();save(true)}')+'</div>'
renderPanel14(title,body,which)
}
function manualSave(){save(true);try{let s=JSON.stringify(G);note(localStorage.getItem(key)===s?'进度已保存在此浏览器':'存档不可用')}catch{note('浏览器未开放本地存档')}}
function heal(){if(!alive().length||G.herb<3)return note('需要出征队伍和 3 灵草');G.herb-=3;alive().forEach(h=>patchHP13(h,40));closePanel();note('回春散已使用')}
