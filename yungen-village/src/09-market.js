// Persistent market: actual NPC mineral wallets, goods, escrow and one-time settlement.
function market22(){
 G.market22??={seq:0,npcs:{},lots:[],history:[],mined:[0,0,0,0],lastMine:G.year-5,lastRound:-1,shop:{}};
 G.market22.shop??={};G.market22.claims??=[];G.market22.stats??={rounds:0,sold:0,unsold:0,bids:0,refunds:0};return G.market22;
}
function marketLog22(kind,lot,extra={}){let m=market22();m.history.unshift({kind,id:lot?.id,year:G.year,...extra});m.history.length=Math.min(240,m.history.length);if(kind==='成交')m.stats.sold++;if(kind==='流拍退货')m.stats.unsold++;if(kind==='竞价托管')m.stats.bids++;if(kind==='退款')m.stats.refunds++}
function marketNpc22(id){let m=market22();return m.npcs[id]??={wallet:[0,0,0,0],goods:{ore:0,jade:0,core:0,scroll:0},books:[],ancient:{},gear:[]}}
function marketNpcName22(id){let p=Math.floor(id/36),idx=id%36;return p?charts[p][2][idx%3]+' · '+['外门','内门'][Math.floor(idx/3)%2]:sects14[idx]||('外宗 '+(idx+1))}
function marketNpcLv22(id){let p=Math.floor(id/36),idx=id%36;return p?[0,5+idx%3,9+idx%3][p]:Math.max(0,...(G.npcs15||[]).slice(idx*8,idx*8+8).map(h=>h.lv||0))}
function marketCredit22(grade,qty){syncStoneWallet14();G.stoneWallet14[grade]+=qty;G.cash=G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0)}
function marketCost22(qty){return qty?takeSubStone14({grade:0,qty}):true}
function marketChange22(grade,qty=1){if(!Number.isInteger(grade)||grade<1||grade>3||![1,10,50].includes(qty))return;syncStoneWallet14();if(grade===3&&G.stoneWallet14[3]-qty<1)return note('需保留最后一枚极品灵石用于化神机缘');if(!takeSubStone14({grade,qty}))return note('该品阶不足，未扣费');marketCredit22(grade-1,10*qty);save(true);veinMenu14();note('已拆分 '+qty+' 枚'+stoneNames14[grade]+' → '+10*qty+' 枚'+stoneNames14[grade-1])}
function marketMine22(){
 let m=market22();if(G.year<m.lastMine+5)return;
 let periods=Math.min(20,Math.floor((G.year-m.lastMine)/5));m.lastMine=G.year;
 for(let id=0;id<108;id++){if(id>=36&&id%36>=6)continue;
  let lv=worldMineRank28(id);if(lv<0)continue;let n=marketNpc22(id);
  for(let j=0;j<periods;j++)for(let g=0;g<=Math.min(3,lv>=4?3:lv>=3?2:lv>=2?1:0);g++)if(roll(100)<veinChances14[g]&&n.wallet[g]<[1200,120,36,8][g]){
   let qty=Math.max(1,Math.floor([50+roll(31),8+roll(5),2+roll(3),1+roll(2)][g]*worldMineFactor28(id)));n.wallet[g]+=qty;m.mined[g]+=qty;
  }
  if(n.goods.ore<80)n.goods.ore=Math.min(80,n.goods.ore+periods*3);if(n.goods.core<60)n.goods.core=Math.min(60,n.goods.core+periods*2);
  if(lv>=3&&n.goods.jade<24)n.goods.jade=Math.min(24,n.goods.jade+periods);
  if(n.goods.scroll<100)n.goods.scroll=Math.min(100,n.goods.scroll+periods*4);
 }
}
function marketAdd22(seller,type,data,grade,price){let m=market22(),a={id:++m.seq, seller,type,data,grade,price,bidder:null,end:G.year+5,world:plane(),status:'open',sellerRef24:marketActorRef24(seller)};m.lots.push(a);return a}
function marketName22(a){let d=a.data;return a.type==='mat'?({ore:'玄铁',jade:'灵髓',core:'妖核',scroll:'典籍'}[d.key])+' ×'+d.qty:a.type==='book'?books[d.id]:a.type==='ancient'?catalog[d.id].name:quality[d.item.q]+d.item.name}
function marketRelease22(a){if(a.bidder!=null)marketLog22('退款',a,{buyer:a.bidder,actor:a.bidderRef24,grade:a.grade,qty:a.price});if(a.bidder!=null)marketAccountCredit24(a.bidder,a.grade,a.price);a.bidder=null}
function marketAward22(a,owner){let d=a.data;if(marketPersonal24(owner)){if(a.type==='gear')marketPersonalReceive24(owner,d.item);return}let n=owner==='player'?null:marketNpc22(owner);
 if(a.type==='mat'){if(n)n.goods[d.key]=(n.goods[d.key]||0)+d.qty;else{let target=a.world!==plane()&&['ore','core'].includes(d.key)?G.pages?.[a.world]:G;if(!target)target=G;target[d.key]=(target[d.key]||0)+d.qty}}
 if(a.type==='book'){if(n){if(!n.books.includes(d.id))n.books.push(d.id)}else if(!known14(d.id))receive14(d.id,{source:'拍卖'})}
 if(a.type==='ancient'){if(n)n.ancient[d.id]=(n.ancient[d.id]||0)+1;else G.hoard[d.id]=(G.hoard[d.id]||0)+1}
 if(a.type==='gear'){if(n)n.gear.push(d.item);else marketGearReceive22(a,d.item)}
}
// A paid or returned artifact is never sent through the ordinary loot auto-smelter.
function marketGearReceive22(a,e){
 let m=market22();if(m.claims.some(c=>c.lot===a.id))return;
 if(G.bag.length>=72){m.claims.push({lot:a.id,item:e,world:a.world,year:G.year});marketLog22('法器待领取',a,{name:marketName22(a)});return}
 marketPlaceGear22(e);
}
function marketPlaceGear22(e){e.marketProtected22=true;G.bag.unshift(e);G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q)}
function marketClaimsMenu22(){
 let list=market22().claims;panel('拍卖交割 · 待领取',card(para('宝库 '+G.bag.length+' / 72 件 · 待领取 '+list.length+' 件。已成交或退回法器永久保管，不另收费，不自动熔炼，不挤出其他法器。空出宝库位置后领取。')+group(btn('宝库管理','vault()')+btn('返回拍卖','auction()')))+list.map(c=>card(itemText(c.item)+gearShopPreview33(c.item)+para('拍号 #'+c.lot+' · '+planes[c.world]+' · '+c.year+' 年交割')+(G.bag.length<72?btn('领取法器','marketClaim22('+c.lot+')',true):para('宝库已满，暂不可领取')))).join('')+(!list.length?para('暂无待领取法器'):''));
}
function marketClaim22(id){let m=market22(),j=m.claims.findIndex(c=>c.lot===id);if(j<0)return note('此法器已领取');if(G.bag.length>=72)return note('宝库已满，请先腾出位置；法器继续保管');let c=m.claims[j];m.claims.splice(j,1);marketPlaceGear22(c.item);marketLog22('已领取',{id:c.lot},{name:c.item.name});save(true);marketClaimsMenu22()}
function marketSettle22(a){
 if(a.status!=='open')return;
 if(a.bidder==='player'&&a.type==='book'&&known14(a.data.id))marketRelease22(a);
 let buyer=a.bidder;delete a.proxy;
 if(buyer==null){marketAward22(a,a.seller);a.status='unsold';marketLog22('流拍退货',a);return}
 marketAccountCredit24(a.seller,a.grade,a.price);
 marketAward22(a,buyer);a.status='sold';marketLog22('成交',a,{buyer,seller:a.seller,grade:a.grade,qty:a.price,name:marketName22(a),actor:a.bidderRef24});
 if(buyer==='player'||a.seller==='player'||marketPersonal24(buyer)||marketPersonal24(a.seller))log('万宝拍卖 · '+marketName22(a)+' 成交 '+a.price+' '+stoneNames14[a.grade]);
}
function marketOffer22(a,buyer,price){
 if(!a||a.status!=='open'||G.year>=a.end||a.seller===buyer||a.bidder===buyer||a.world!==plane()||!Number.isSafeInteger(price)||price<a.price+(a.bidder==null?0:1))return false;
 if(typeof buyer==='number'&&!marketNpcSeat24(buyer))return false;
 if(marketPersonal24(buyer)&&!marketPersonalMayBuy24(buyer,a))return false;
 if(buyer==='player'&&a.type==='book'&&(known14(a.data.id)||codex13[a.data.id].rank>bookMaxRank14()))return false;
 let same=a.bidder===buyer,cost=price-(same?a.price:0);
 if(!marketAccountDebit24(buyer,a.grade,cost))return false;
 if(!same&&a.bidder!=null)marketRelease22(a);
 a.bidder=buyer;a.bidderRef24=marketActorRef24(buyer);a.price=price;marketLog22('竞价托管',a,{buyer,actor:a.bidderRef24,grade:a.grade,qty:price});return true;
}
function marketTick22(){
 if(!G.over||!G.npcs15)return;let m=market22();marketMine22();
 for(let a of m.lots)if(a.status==='open'&&G.year>=a.end)marketSettle22(a);
 let round=Math.floor(G.year/10),area=plane()?0:(G.area14||0),base=plane()*36+area*6;
 m.roundByWorld??={0:m.lastRound};if(m.roundByWorld[plane()]!==round||(!m.firstLotRepair22?.[plane()]&&!m.lots.some(a=>a.world===plane()&&a.seller!=='player'&&a.end>round*10))){
  m.firstLotRepair22??={};m.firstLotRepair22[plane()]=true;
  m.roundByWorld[plane()]=round;m.lastRound=round;m.stats.rounds++;marketNewSession24(round);
  for(let i=0;i<6;i++){
   let id=base+i;if(!marketNpcSeat24(id))continue;let n=marketNpc22(id),lv=marketNpcLv22(id),key=['ore','core','scroll','jade'][i%4],qty={ore:12,core:8,scroll:20,jade:4}[key],grade=key==='jade'?2:0,price={ore:80,core:100,scroll:100,jade:4}[key];
   if(n.goods[key]>0&&(key!=='jade'||highestLivingLv14()>=3)){let actual=Math.min(qty,n.goods[key]);n.goods[key]-=actual;marketAdd22(id,'mat',{key,qty:actual},grade,Math.max(1,Math.ceil(price*actual/qty)))}
   if(i===0&&lv>=1){let owned=new Set((G.npcs15||[]).slice(id*8,id*8+8).flatMap(h=>h.scrolls||[]));let candidates=pool14(2).filter(b=>(owned.has(b.id)||(plane()&&b.rank>=([0,5,9][plane()]*3)))&&Math.floor(b.rank/3)<=lv&&!n.books.includes(b.id));let book=candidates[roll(candidates.length)]?.id;if(book!=null&&n.goods.scroll>=8){n.goods.scroll-=8;n.books.push(book);marketLog22('外宗抄录孤本',null,{seller:id,book})}if(n.books.length){let book=n.books.shift();marketAdd22(id,'book',{id:book},0,100+Math.floor(book/30)*30)}}
   marketNpcCraft24(id);if(n.gear.length&&i%2===0){let item=n.gear.shift();marketAdd22(id,'gear',{item},0,Math.max(10,Math.floor(sale(item)*.7)))}
   if(i===1&&G.grade>=1&&lv>=[2,5,9][plane()]){let a=catalog.filter(a=>a.t===0&&a.p===plane())[roll(catalog.filter(a=>a.t===0&&a.p===plane()).length)];if(a&&n.goods.core>=6&&n.goods.ore>=8&&roll(100)<65){n.goods.core-=6;n.goods.ore-=8;n.ancient[a.id]=(n.ancient[a.id]||0)+1;marketLog22('外宗寻得古宝',null,{seller:id,item:a.id});n.ancient[a.id]--;let req=shopAncientPrice14(a);marketAdd22(id,'ancient',{id:a.id},req.grade,req.qty)}}
  }
 }
 marketEnsureSession24();m.bidByWorld??={0:m.lastBidYear};if(m.bidByWorld[plane()]!==G.year){m.bidByWorld[plane()]=G.year;m.lastBidYear=G.year;for(let a of m.lots.filter(a=>a.status==='open'&&a.world===plane())){
  let id=base+roll(6),n=marketNpc22(id);if(a.seller===id||a.bidder===id||!marketNpcSeat24(id)||roll(100)>=40)continue;
  if(a.type==='book'&&(n.books.includes(a.data.id)||marketNpcLv22(id)<Math.floor(codex13[a.data.id].rank/3)))continue;
  if(a.type==='gear'&&(n.gear.length>=8||a.data.item.q>marketNpcLv22(id)+2))continue;
  let price=a.price+(a.bidder==null?0:Math.max(1,Math.ceil(a.price*.05)));
  if(price<=Math.floor(n.wallet[a.grade]*.25)&&price<=marketValue22(a,id)){marketOffer22(a,id,price);marketProxyTick22(a)}
 }}
 marketAuto24();procureTick35();m.lots=m.lots.filter(a=>a.status==='open'||a.end>=G.year-20);save();
}
function marketValue22(a,id){
 let n=marketNpc22(id),d=a.data;
 if(a.type==='mat'){let b=sectShopItems14.find(x=>x.key===d.key);return Math.max(1,Math.ceil(b.qty*stoneValues14[b.grade]/stoneValues14[a.grade]*d.qty/b.amount*1.2*(n.goods[d.key]>40?.7:1)))}
 if(a.type==='gear')return Math.max(10,Math.floor(sale(d.item)*1.1));
 if(a.type==='ancient'){if(catalog[d.id].p!==a.world||marketNpcLv22(id)<[2,5,9][a.world])return 0;return Math.ceil(shopAncientPrice14(catalog[d.id]).qty*1.2)}
 return 200+Math.floor(d.id/30)*35;
}
function marketNext22(a){return a.price+(a.bidder==null?0:Math.max(1,Math.ceil(a.price*.05)))}
function marketProxyTick22(a){if(!a.proxy||a.bidder==='player'||a.status!=='open')return false;let price=marketNext22(a);if(price>a.proxy.max||!marketOffer22(a,'player',price))return false;return true}
function setMarketProxy22(id,max){let a=market22().lots.find(a=>a.id===id);if(!a||a.status!=='open'||a.world!==plane()||a.seller==='player'||!Number.isSafeInteger(max)||max<marketNext22(a))return note('委托上限无效');syncStoneWallet14();if(max>G.stoneWallet14[a.grade]+(a.bidder==='player'?a.price:0))return note('指定品阶余额不足以设定委托上限');a.proxy={max};marketProxyTick22(a);save(true);auction()}
function cancelMarketProxy22(id){let a=market22().lots.find(a=>a.id===id);if(a)delete a.proxy;save(true);auction()}
function marketBidReason22(a){
 if(a.type==='book'&&(known14(a.data.id)||codex13[a.data.id].rank>bookMaxRank14()))return '已掌握或本境暂不能购买此功法';
 if(a.bidder!=='player'&&(G.stoneWallet14[a.grade]||0)<marketNext22(a))return '需要 '+marketNext22(a)+' '+stoneNames14[a.grade]+'，持有 '+(G.stoneWallet14[a.grade]||0)+'（其他品阶不抵价）';
 return '';
}
function auction(){
 marketTick22();let m=market22();syncStoneWallet14();let rows=m.lots.filter(a=>a.status==='open'&&a.world===plane()).map(a=>card('<b>'+marketName22(a)+'</b>'+marketRating33(a)+para('卖家 '+(marketAccountLabel24(a.seller,a.sellerRef24))+' · 截止 '+a.end+' 年')+para(a.price+' '+stoneNames14[a.grade]+' · '+(a.bidder==null?'尚无人出价':a.bidder==='player'?'宗门最高出价':marketAccountLabel24(a.bidder,a.bidderRef24)))+(a.seller==='player'?(!a.bidder&&a.bidder==null?btn('撤回寄售','cancelMarket22('+a.id+')'):''):(a.bidder==='player'?para('你已领先，无需加价 · 已托管 '+a.price+' '+stoneNames14[a.grade]):marketBidReason22(a)?para(marketBidReason22(a)):btn('竞价 '+(marketNext22(a)),'marketBid22('+a.id+')',true))+(!marketBidReason22(a)?group([1.2,1.5,2].map(r=>{let cap=Math.max(marketNext22(a),Math.ceil(a.price*r));return btn('委托≤'+cap,'setMarketProxy22('+a.id+','+cap+')')}).join('')):'')+(a.proxy?para('委托上限 '+a.proxy.max+'，只托管实际出价；余额不足时停止')+btn('取消委托（已出价仍有效）','cancelMarketProxy22('+a.id+')'):''))+group(btn('查看竞价记录','marketHistory22('+a.id+')')))).join('');
 let next=(Math.floor(G.year/10)+1)*10;
 panel('万宝拍卖行 · 拍卖会',marketSessionCard24()+card(para('每10年开场，5年后截止。竞价托管实际品阶灵石；外宗真实矿产钱包参与。流拍退货，被超价退款。面板打开时游戏时间暂停，请返回宗门推进时间。')+para('当前 '+G.year+' 年 · 下次开场 '+next+' 年')+para(stoneSummary14())+group(btn('稀材求购','procureMenu35()',true)+btn('宗门寄售法器','marketSell22()')+btn('待领取 '+m.claims.length+' 件','marketClaimsMenu22()',m.claims.length>0)+btn('返回宗门 · 等待结算','closePanel()',true)))+(rows||card('<b>本界本场已结束 / 暂无库存拍品</b>'+para('下次开场 '+next+' 年；可继续寄售法器或返回宗门让时间推进。')))+card('<b>近期记录</b>'+m.history.filter(x=>x.kind!=='竞价托管').slice(0,10).map(x=>para(x.year+'年 · #'+x.id+' '+x.kind+' '+(x.name||''))).join('')));
}
function marketHistory22(id){let a=market22().lots.find(a=>a.id===id);panel('竞价流水 · #'+id,card(a?marketName22(a):'历史拍品')+market22().history.filter(x=>x.id===id).map(x=>card(para(x.year+'年 · '+x.kind+' · '+(x.buyer!=null?marketAccountLabel24(x.buyer,x.actor):'')+' '+(x.qty||'')+' '+(stoneNames14[x.grade]||'')))).join('')+btn('返回拍卖','auction()'))}
function marketBid22(id){let a=market22().lots.find(a=>a.id===id);if(!a||a.bidder==='player'||!marketOffer22(a,'player',marketNext22(a)))return note('不能竞价或指定品阶余额不足');save(true);auction()}
function marketSell22(){let count=market22().lots.filter(a=>a.status==='open'&&a.seller==='player').length;panel('寄售法器',card('<b>已寄售 '+count+' / 4</b>'+group(btn('返回拍卖','auction()')+btn('待领取 '+market22().claims.length+' 件','marketClaimsMenu22()')))+G.bag.map((e,j)=>!e.lock&&!pending(e)&&!e.bound&&!e.etch?card(itemText(e)+btn('寄售起价 · '+Math.max(10,Math.floor(sale(e)*.6))+' 初品','sellMarketItem22('+e.id+')')):'').join('')+btn('返回拍卖','auction()'))}
function sellMarketItem22(id){let j=G.bag.findIndex(e=>e.id===id);if(j<0)return note('该法器已寄售或移出宝库');return sell(j)}
function sell(j){let e=G.bag[j];if(!e||e.lock||pending(e)||e.bound||e.etch)return note('法器已锁定、淬炼或绑定');if(market22().lots.filter(a=>a.status==='open'&&a.seller==='player').length>=4)return note('最多同时寄售四件');G.bag.splice(j,1);marketAdd22('player','gear',{item:e},0,Math.max(10,Math.floor(sale(e)*.6)));save(true);marketSell22();note('已寄售 · 可继续选择其他法器')}
function cancelMarket22(id){let a=market22().lots.find(a=>a.id===id);if(!a||a.status!=='open'||a.seller!=='player'||a.bidder!=null)return;marketSettle22(a);save(true);auction()}
// Work contribution is a separate non-monetary reward. Existing accumulated contribution remains historical.
const contributionGoods22=[
 {name:'灵草 ×25',key:'herb',qty:25,cost:120,cap:3,lv:0},
 {name:'玄铁 ×12',key:'ore',qty:12,cost:180,cap:3,lv:0},
 {name:'妖核 ×8',key:'core',qty:8,cost:220,cap:2,lv:1},
 {name:'典籍 ×20',key:'scroll',qty:20,cost:200,cap:2,lv:1},
 {name:'功法券（本境功法一卷）',key:'coupon',qty:1,cost:600,cap:1,lv:1},
 {name:'灵髓 ×2',key:'jade',qty:2,cost:600,cap:1,lv:3}
];
function contributionBalance22(){return Math.max(0,(G.salesL||0)-(G.contributionSpent22||0))}
function contributionMenu22(){panel('宗门贡献兑换',card('<b>可用贡献 '+contributionBalance22()+' 点</b>'+para('累计贡献 '+(G.salesL||0)+' · 累计已用 '+(G.contributionSpent22||0)+'；不兑换灵石，每十年补货。')+para('功法券 '+(G.bookCoupons22||0)+' 张')+(G.bookCoupons22?btn('使用功法券','useBookCoupon22()',true):''))+contributionGoods22.map((a,i)=>{let slot=shopStock22('contrib'+i,a.cap,10);return card('<b>'+a.name+'</b>'+para(a.cost+' 贡献 · 本期 '+slot.left+'/'+a.cap+' · 需'+realm[a.lv])+(slot.left&&contributionBalance22()>=a.cost&&highestLivingLv14()>=a.lv?btn('兑换','redeemContribution22('+i+')',true):'') )}).join('')+btn('产销簿','ledger()'))}
function redeemContribution22(i){let a=Number.isInteger(i)?contributionGoods22[i]:null;if(!a||highestLivingLv14()<a.lv)return note('兑换条件不足');let slot=shopStock22('contrib'+i,a.cap,10);if(!slot.left||contributionBalance22()<a.cost)return note('贡献不足或本期库存已空');G.contributionSpent22=(G.contributionSpent22||0)+a.cost;slot.left--;if(a.key==='coupon')G.bookCoupons22=(G.bookCoupons22||0)+a.qty;else G[a.key]=(G[a.key]||0)+a.qty;save(true);contributionMenu22()}
function useBookCoupon22(){if(!(G.bookCoupons22>0))return note('没有功法券');let rank=Math.min(bookMaxRank14(),highestLivingLv14()*3+2),id=pick14(3,rank);if(id==null)return note('本境可兑换功法已收齐，保留功法券');if(!receive14(id,{source:'宗门传承 · 贡献兑换',rank}))return;G.bookCoupons22--;save(true);contributionMenu22()}
