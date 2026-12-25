// Commissioned ordinary tools / bounded tool spirits and live-stock procurement.
// All operations use existing gear slots, currencies, study clocks and market wallets.
const workshopRecipes35={
 3:{years:8,ore:30,core:12,jade:1,quench:8,scroll:16,blank18:2,grade:1,qty:4,minLv:1},
 4:{years:16,ore:90,core:36,jade:12,quench:36,scroll:60,blank18:3,grade:2,qty:3,minLv:2},
 5:{years:32,ore:220,core:80,jade:35,quench:90,scroll:180,blank18:5,grade:2,qty:8,minLv:5},
 6:{years:64,ore:460,core:160,jade:70,quench:220,scroll:450,blank18:8,grade:3,qty:2,minLv:9}
};
const workshopMatNames35={ore:'玄铁',core:'妖核',jade:'灵髓',quench:'淬砂',scroll:'典籍',blank18:'妖器胚'};
function workshopState35(){let s=G.workshop35??={seq:0,orders:[],claims:[],history:[]};s.orders??=[];s.claims??=[];s.history??=[];s.finished??={};s.seq??=0;return s}
function workshopLog35(msg){let s=workshopState35();s.history.unshift({year:G.year,msg});s.history.length=Math.min(60,s.history.length);log('天工阁 · '+msg)}
function workshopMats35(r){return Object.keys(workshopMatNames35).filter(k=>r[k]>0).map(k=>workshopMatNames35[k]+' '+r[k]+' / 持有 '+(G[k]||0)).join(' · ')}
function workshopHas35(r){return Object.keys(workshopMatNames35).every(k=>(G[k]||0)>=(r[k]||0))&&canSubStone14(r)}
function workshopPay35(r){if(!workshopHas35(r)||!takeSubStone14(r))return false;for(let k of Object.keys(workshopMatNames35))G[k]=(G[k]||0)-(r[k]||0);return true}
function workshopValidSpec35(q,k,set,variant){return Number.isInteger(q)&&!!workshopRecipes35[q]&&Number.isInteger(k)&&k>=0&&k<10&&Number.isInteger(set)&&set>=0&&set<sets.length&&Number.isInteger(variant)&&variant>=0&&variant<3}
function workshopYears35(h,r){return Math.max(4,Math.ceil(r.years*(h.bio.trade===2?.85:1)*(1-Math.min(.25,(h.life?.xp?.[2]||0)/200))))}
function workshopReady35(h,n){return !!h&&canTakeTask14(h)&&free19(h)&&h.mode!=='赴工'&&remaining(h)>n&&!riftActive14}
function workshopBusyWorld35(p){return G.people.some(h=>!h.fallen&&h.deep19?.kind==='workshop35'&&(h.world||0)===p)}
function workshopMakers35(q){let r=workshopRecipes35[q];return r?G.people.filter(h=>!h.fallen&&(h.world||0)===plane()&&h.lv>=r.minLv&&(h.bio.trade===2||(h.life?.xp?.[2]||0)>=6)).map(h=>({h,years:workshopYears35(h,r)})).sort((a,b)=>Number(workshopReady35(b.h,b.years))-Number(workshopReady35(a.h,a.years))||a.years-b.years||b.h.lv-a.h.lv):[]}
function workshopItem35(q,k,set,variant){
 let v=[3,12,5,6,2,1,3,7,1,4][k]*(q+1),second=(k+1)%3;
 // Fixed moderate runes: this buys certainty, not max-rolled/unique treasure.
 return {k,q,set,variant22:variant,v,name:titleItem(k,set,variant),base:[[mainStat[k],v],[second,(q+1)*(second===1?5:1)],[3,1]],mods:[[0,1+Math.floor(q/2)],[3,2]],source18:'天工阁定向炼制 · 普通法器'};
}
function workshopCard35(){
 let s=workshopState35(),jobs=G.people.filter(h=>!h.fallen&&h.deep19?.kind==='workshop35');
 return card('<b>天工阁 · 定向炼器与器灵</b>'+para('每界最多一位主持弟子闭关；付费即入关，实际年月推进，寿元照常消耗。无法撤销，坐化则任务中止、不产出。定向法器非古宝或唯一灵宝。')+para('待领取 '+s.claims.length+' 件 · 铸造/祭炼中 '+jobs.length+' 项')+group(btn('定向炼器','workshopMenu35()',true)+btn('器灵祭炼','spiritMenu35()')+btn('材料求购','procureMenu35()')));
}
function workshopMenu35(q=4,k=0,set=0,v=0){
 if(!workshopValidSpec35(q,k,set,v))return workshopMenu35(4,0,0,0);
 let r=workshopRecipes35[q],e=workshopItem35(q,k,set,v),h=G.people[focusId],s=workshopState35(),jobs=G.people.filter(h=>!h.fallen&&h.deep19?.kind==='workshop35');
 const nav=(a,b,c,d)=>'workshopMenu35('+[a,b,c,d].join(',')+')';
 panel('天工阁 · 定向炼器',card(para('普通炼器依旧随机。这里保底指定品质、器型、系列、词缀与预设器纹。出炉后单独存放，手动领取，不自动出售。')+group(btn('自由炼器','work(2)')+btn('器灵祭炼','spiritMenu35()')+btn('材料求购','procureMenu35()')))+card(group([3,4,5,6].map(a=>btn(quality[a],nav(a,k,set,v),a===q)).join(''))+group(kinds.map((n,b)=>btn(n,nav(q,b,set,v),b===k)).join(''))+group(sets.map((n,c)=>btn(n,nav(q,k,c,v),c===set)).join(''))+group(['均衡','炽锋','归元'].map((n,d)=>btn(n,nav(q,k,set,d),d===v)).join(''))+para(itemText(e))+gearShopPreview33(e,h)+para('最低主持 '+realm[r.minLv]+' · 炼器师或器道熟练 ≥6 · 基础工期 '+r.years+' 年')+para(workshopMats35(r))+para('炉费 '+shopPriceText14(r)+' · 不跨品阶支付'))+card('<b>本界主持人</b>'+workshopMakers35(q).map(({h,years})=>para(names(h.i)+' · '+stage(h)+' · '+years+' 年 · '+(workshopReady35(h,years)?'可开工':'当前任务或寿元不足'))+(workshopReady35(h,years)&&workshopHas35(r)&&!workshopBusyWorld35(plane())?btn('确认开炉','startWorkshop35('+[h.i,lifeGen14(h),q,k,set,v].join(',')+')',true):'')).join('')+para(workshopBusyWorld35(plane())?'本界已有天工任务。':'支付全部材料及费用后真实开工。'))+card('<b>三界在制</b>'+jobs.map(h=>para(names(h.i)+' · '+planes[h.world||0]+' · '+(h.deep19.workshop35?.name||'天工任务')+' · 第 '+h.deep19.end+' 年完成')).join('')+(!jobs.length?para('暂无任务'):'')+'<b>成品待领取</b>'+s.claims.map(x=>card(itemText(x.item)+gearShopPreview33(x.item)+(G.bag.length<72?btn('领取','claimWorkshop35('+x.id+')',true):para('宝库已满，成品安全存放')))).join('')+(!s.claims.length?para('暂无'):'') )+card('<b>天工记录</b>'+s.history.slice(0,10).map(x=>para(x.year+'年 · '+x.msg)).join('')));
}
function startWorkshop35(i,gen,q,k,set,v){
 let h=G.people[i],r=workshopRecipes35[q];
 if(!workshopValidSpec35(q,k,set,v)||!h||lifeGen14(h)!==gen||h.lv<r.minLv||(h.world||0)!==plane()||!(h.bio.trade===2||(h.life?.xp?.[2]||0)>=6)||workshopBusyWorld35(plane()))return note('主持资格或天工任务已变化');
 let years=workshopYears35(h,r);
 if(!workshopReady35(h,years)||!workshopHas35(r))return note('当前任务、剩余寿元、材料或指定品阶灵石不足');
 if(!workshopPay35(r))return note('支付失败');
 let item=workshopItem35(q,k,set,v);let s=workshopState35();
 start19(h,'workshop35',years,0,false,true);h.deep19.workshop35={id:++s.seq,kind:'craft',name:item.name,item,gen,world:plane()};
 workshopLog35(names(i)+' 开始定向炼制 '+quality[q]+'·'+item.name+'，工期 '+years+' 年');save(true);workshopMenu35(q,k,set,v);
}
function claimWorkshop35(id){
 let s=workshopState35(),j=s.claims.findIndex(x=>x.id===id);if(j<0||G.bag.length>=72)return note('成品已领取或宝库已满');
 let x=s.claims[j];s.claims.splice(j,1);marketPlaceGear22(x.item);workshopLog35('已领取 '+x.item.name);save(true);workshopMenu35();
}
function spiritLevel35(e){return Number.isInteger(e?.spirit35)&&e.q>=4?Math.max(0,Math.min(3,e.spirit35)):0}
function spiritRecipe35(e){let level=spiritLevel35(e)+1,q=e?.q;
 if(!Number.isInteger(q)||q<4||q>6||level>3)return null;
 let tier=q-3;return {years:(8+4*tier)*level,ore:20*tier*level,core:10*tier*level,jade:8*tier*level,quench:24*tier*level,scroll:50*tier*level,grade:Math.min(3,tier+1),qty:level*tier,level};
}
function spiritEligible35(h,e){let r=spiritRecipe35(e);return !!r&&!!h&&h.gear?.[e.k]===e&&canWear(h,e)&&!e.lock&&!e.bound&&!pending(e)&&(h.world||0)===plane()&&workshopReady35(h,r.years)&&!workshopBusyWorld35(plane())}
function spiritMenu35(){
 let rows=G.people.filter(h=>!h.fallen&&(h.world||0)===plane()).flatMap(h=>(h.gear||[]).filter(e=>e&&e.q>=4).map(e=>{
  let r=spiritRecipe35(e),l=spiritLevel35(e),delta=r?gearRatingDelta33(h,{...e,spirit35:r.level}):0;
  return card('<b>'+names(h.i)+' · '+itemText(e)+'</b>'+para('器灵 '+l+'/3 · 催动强度额外 +'+(l*2.5)+'% · 神识消耗额外 −'+(l*2)+'%（仍受境界及催动条件限制）')+(r?para(workshopMats35(r))+para(shopPriceText14(r)+' · '+r.years+' 年 · '+ratingDeltaTag33(delta))+(spiritEligible35(h,e)&&workshopHas35(r)?btn('确认祭炼','startSpirit35('+[h.i,lifeGen14(h),e.k,e.id].join(',')+')',true):para('须本人归峰、合阶、法器未锁且无待选词条，本界天工任务空闲，备足材料')):para('已达三阶器灵上限')));
 }));
 panel('天工阁 · 器灵祭炼',card(para('仅在本人已装备的灵宝、仙器、神器普通法器上祭炼，上限3层。每阶增加真实催动强度2.5%、减少神识消耗2%，不会增加境界或提供永久被动攻击。出关时才生效，原法器及器纹全部保留。')+group(btn('定向炼器','workshopMenu35()')+btn('材料求购','procureMenu35()')))+(rows.join('')||para('本界暂无装备的高阶普通法器')));
}
function startSpirit35(i,gen,k,id){
 let h=G.people[i],e=h?.gear?.[k],r=spiritRecipe35(e);
 if(!h||lifeGen14(h)!==gen||!e||e.id!==id||!spiritEligible35(h,e)||!workshopPay35(r))return note('器灵祭炼条件或材料不足，未开工');
 start19(h,'workshop35',r.years,0,false,true);h.deep19.workshop35={id:++workshopState35().seq,kind:'spirit',name:e.name,gen,world:plane(),k,itemId:id,level:r.level};
 workshopLog35(names(i)+' 祭炼 '+e.name+' · '+r.level+'阶');save(true);spiritMenu35();
}
function finishWorkshop35(h,d){
 let x=d.workshop35,s=workshopState35();
 if(!x||!Number.isSafeInteger(x.id)||x.id<=0||x.id>s.seq||s.finished[x.id]||x.gen!==lifeGen14(h)||h.fallen||x.world!==(h.world||0))return;
 if(x.kind==='craft'&&x.item&&workshopValidSpec35(x.item.q,x.item.k,x.item.set,x.item.variant22)){
  if(s.claims.some(a=>a.id===x.id))return;let e={...x.item,id:++G.gid,maker:names(h.i),marketProtected22:true};s.claims.push({id:x.id,item:e,world:x.world,year:G.year});s.finished[x.id]=true;G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q);G.crafted[1]++;G.bestForge=Math.max(G.bestForge||0,e.q);G.lastForge=e;workshopLog35(names(h.i)+' 炼成 '+quality[e.q]+'·'+e.name+'，等待领取');wonder(h,e.name,e.q,e.k,'定向炼成','天工阁成品安全待领',e);
 }else if(x.kind==='spirit'){
  let e=h.gear?.[x.k];if(e?.id!==x.itemId||x.level!==spiritLevel35(e)+1||x.level>3)return;let before=combatRating33(h);e.spirit35=x.level;s.finished[x.id]=true;workshopLog35(names(h.i)+' '+e.name+' 器灵升至 '+x.level+'阶 · '+ratingDeltaText33(combatRating33(h)-before));wonder(h,e.name+' · 器灵'+x.level+'阶',e.q,e.k,'器灵觉醒','祭炼完成，原器纹保留',e);
 }
}

// A purchase commission matches REAL remaining inventory of a living local
// auction representative, at the displayed fixed unit price. No synthetic goods,
// free credits, escrow minting, hidden conversions, or purchases of unique items.
const procureKinds35=[{key:'ore',grade:1,unit:1,sizes:[12,24,48],minLv:0},{key:'core',grade:1,unit:2,sizes:[8,24,48],minLv:0},{key:'scroll',grade:1,unit:1,sizes:[20,40,80],minLv:1},{key:'jade',grade:2,unit:1,sizes:[4,12,24],minLv:3}];
function procureRow35(t){return Number.isInteger(t)?procureKinds35[t]:null}
function procureEligible35(a,p=plane()){return G.people.some(h=>!h.fallen&&(h.world||0)===p&&h.lv>=a.minLv)}
function procureLimit35(a){let budget=G.stoneWallet14[a.grade]||0,reserve=personalReserve24(a.grade);return Math.max(0,Math.floor((budget-reserve)/a.unit))}
function procureStock35(seat,a){let n=marketNpc22(seat);return Math.max(0,Math.floor(n.goods[a.key]||0))}
function procureMenu35(){
 syncStoneWallet14();let s=workshopState35();
 panel('万宝拍卖会 · 稀材求购',card(para('登记最多20年，以同界在场外宗代表的真实库存逐批成交。按标示单价扣指定品阶，收到实物后才支付，最多支出目标数量×单价；已付不可退，撤销仅取消剩余数量。保持突破储备，不自动拆分灵石。')+para(stoneSummary14())+group(btn('拍卖','auction()')+btn('天工阁','workshopMenu35()')))+card('<b>本界定价求购</b>'+procureKinds35.map((a,t)=>{let old=s.orders.find(x=>x.world===plane()&&x.t===t&&x.status==='open');return card('<b>'+workshopMatNames35[a.key]+' · '+a.unit+' '+stoneNames14[a.grade]+'/份</b>'+para('本宗现有 '+(G[a.key]||0)+' · 当期扣除储备后最多可买 '+procureLimit35(a))+(old?para('已有求购'):procureEligible35(a)?group(a.sizes.map(q=>btn('求购 '+q+' · 最高 '+(q*a.unit)+'枚','startProcure35('+t+','+q+')',procureLimit35(a)>0)).join('')):para('本界需'+realm[a.minLv]+'修士')))}).join(''))+card('<b>三界采购单与历史</b>'+s.orders.slice().reverse().slice(0,30).map(x=>{let a=procureRow35(x.t);return !a?'':card('<b>'+planes[x.world]+' · '+workshopMatNames35[a.key]+' '+(x.qty-x.left)+' / '+x.qty+'</b>'+para('已支出 '+(x.paid||0)+' / '+(x.qty*a.unit)+' '+stoneNames14[a.grade]+' · 到期 '+x.end+' 年 · '+({open:'等待成交',filled:'全部成交',expired:'到期结束',cancelled:'已撤销'}[x.status]||x.status))+(x.status==='open'?btn('撤销剩余','cancelProcure35('+x.id+')'):'') )}).join('')+(!s.orders.length?para('暂无采购单'):''))
 );
}
function startProcure35(t,qty){
 let a=procureRow35(t),s=workshopState35();syncStoneWallet14();
 if(!a||!a.sizes.includes(qty)||!procureEligible35(a)||procureLimit35(a)<=0||s.orders.some(x=>x.world===plane()&&x.t===t&&x.status==='open'))return note('条件、指定品阶余款不足或已有采购单');
 let x={id:++s.seq,t,world:plane(),qty,left:qty,paid:0,year:G.year,end:G.year+20,last:-1,status:'open'};s.orders.push(x);s.orders=s.orders.filter(x=>x.status==='open'||x.end>=G.year-50);workshopLog35('挂牌求购 '+workshopMatNames35[a.key]+' ×'+qty);save(true);procureMenu35();
}
function cancelProcure35(id){let x=workshopState35().orders.find(x=>x.id===id&&x.status==='open');if(!x)return;x.status='cancelled';save(true);procureMenu35()}
function procureTick35(){
 let s=G.workshop35;if(!s?.orders?.length)return;
 for(let x of s.orders)if(x.status==='open'&&G.year>=x.end)x.status='expired';
 // Other realms' orders keep time and expiration, but only trade at real current
 // realm's operational auction session; do not simulate absent sellers.
 let session=marketSession24();if(!session||G.year>=session.end)return;
 for(let x of s.orders){
  if(x.status!=='open'||x.world!==plane()||x.last===G.year)continue;
  let a=procureRow35(x.t);if(!a||!procureEligible35(a))continue;
  x.last=G.year;syncStoneWallet14();let cap=Math.min(x.left,12,procureLimit35(a));
  if(cap<=0)continue;
  for(let r of session.npcs){let seat=r.seat;if(Math.floor(seat/36)!==x.world||!marketNpcSeat24(seat)||worldMineRank28(seat)<a.minLv)continue;
   let n=marketNpc22(seat),count=Math.min(cap,procureStock35(seat,a));if(!count)continue;let price=count*a.unit;
   if(!takeSubStone14({grade:a.grade,qty:price}))break;
   n.goods[a.key]-=count;n.wallet[a.grade]+=price;G[a.key]=(G[a.key]||0)+count;x.left-=count;x.paid+=price;cap-=count;
   workshopLog35('向'+marketNpcName22(seat)+'实际采购 '+workshopMatNames35[a.key]+' ×'+count+' · '+price+' '+stoneNames14[a.grade]);marketLog22('求购成交',null,{buyer:'player',seller:seat,grade:a.grade,qty:price,name:workshopMatNames35[a.key]+' ×'+count});
   if(x.left===0){x.status='filled';break}if(cap<=0)break;
  }
 }
}
