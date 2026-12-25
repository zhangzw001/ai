// Individual attendants, separate personal property and actual identity-bound transactions.
function marketPersonal24(key){return typeof key==='string'&&key.startsWith('disciple:')}
function marketHero24(key){if(!marketPersonal24(key))return null;let h=G.people[Number(key.split(':')[1])];return h&&!h.fallen&&personalKey24(h)===key?h:null}
function marketAccountLabel24(key,ref){
 if(key==='player')return G.sect+'（宗门）';
 if(marketPersonal24(key))return personalAccountName24(key)+'（个人）';
 return ref?.name?ref.name+' · '+marketNpcName22(key)+'代表':marketNpcName22(key);
}
function marketAccountCredit24(key,g,q){if(key==='player')marketCredit22(g,q);else if(marketPersonal24(key))personalCredit24(key,g,q,'拍卖 / 私下交易入账');else marketNpc22(key).wallet[g]+=q}
function marketAccountDebit24(key,g,q){if(key==='player')return takeSubStone14({grade:g,qty:q});if(marketPersonal24(key))return personalDebit24(key,g,q,'拍卖 / 私下交易托管');let w=marketNpc22(key).wallet;if(w[g]<q)return false;w[g]-=q;return true}
function marketLocalReady24(h){return !!h&&!h.fallen&&h.hp>0&&(h.world||0)===plane()&&!h.deep19&&!h.rolling&&!injured(h)&&remaining(h)>0}
function marketLocalMode24(h){return h.line!=null||h.path?.length||h.mode==='做工'||h.pillJob22||puppetBusy14(h)||veinGuardBusy14(h)?'传讯委托（不打断当前任务）':'本人参与'}
function marketNpcReady24(n){return !!n&&G.npcs15[n.id]===n&&!n.fallen&&!n.rest&&n.study19==null&&(n.world||0)===plane()&&remaining(n)>0}
function marketNpcPool24(seat){let p=Math.floor(seat/36),idx=seat%36;if(p===0)return (G.npcs15||[]).slice(idx*8,idx*8+8).filter(marketNpcReady24);return (G.npcs15||[]).filter(n=>n.homeWorld14===p&&n.code===idx%3&&Math.floor(n.k/4)===Math.floor(idx/3)&&marketNpcReady24(n))}
function marketSession24(){return market22().sessions24?.[plane()]||null}
function marketNewSession24(round){
 let m=market22();m.sessions24??={};let base=plane()*36+(plane()?0:(G.area14||0))*6;
 let participants=G.people.filter(marketLocalReady24).slice(0,8),near=n=>Math.min(...participants.map(h=>Math.abs(h.lv-n.lv)));
 let refs=[];for(let seat=base;seat<base+6;seat++){let pool=marketNpcPool24(seat),n=pool.sort((a,b)=>(seat-base)%2===0&&participants.length?near(a)-near(b)||step11(b)-step11(a):step11(b)-step11(a))[0];if(n)refs.push({seat,id:n.id,gen:lifeGen14(n),name:n.name})}
 let local=G.people.filter(marketLocalReady24).slice(0,8).map(h=>({key:personalKey24(h),name:names(h.i)}));
 let s={round,world:plane(),start:G.year,end:G.year+5,npcs:refs,local};m.sessions24[plane()]=s;return s;
}
function marketSocialGuest24(s){
 if(!s||G.year>=s.end)return;
 let locals=s.local.map(r=>marketHero24(r.key)).filter(marketLocalReady24);
 if(!locals.length)return;
 let refs=[...s.npcs,...(s.guests24||[])],valid=r=>{let n=G.npcs15[r.id];return n&&lifeGen14(n)===r.gen&&marketNpcReady24(n)?n:null};
 if(refs.some(r=>{let n=valid(r);return n&&locals.some(h=>Math.abs(h.lv-n.lv)<=2)}))return;
 // A social guest cannot place bids or handle the representative's wallet. Existing
 // seller/bidder identities and escrow remain unmodified.
 let pool=G.npcs15.filter(n=>marketNpcReady24(n)&&!refs.some(r=>r.id===n.id&&r.gen===lifeGen14(n))&&locals.some(h=>Math.abs(h.lv-n.lv)<=2)).sort((a,b)=>Math.min(...locals.map(h=>Math.abs(h.lv-a.lv)))-Math.min(...locals.map(h=>Math.abs(h.lv-b.lv)))||a.id-b.id);
 let n=pool[0];if(!n)return;s.guests24=(s.guests24||[]).filter(r=>valid(r));if(s.guests24.length>=2)return;s.guests24.push({id:n.id,gen:lifeGen14(n),name:n.name});
}
function marketEnsureSession24(){let m=market22(),s=marketSession24(),r=Math.floor(G.year/10);if(s&&s.round===r){marketSocialGuest24(s);return s;}let next=marketNewSession24(r),lots=m.lots.filter(a=>a.world===plane()&&a.status==='open'&&a.seller!=='player');if(lots.length){next.end=Math.max(...lots.map(a=>a.end));next.start=next.end-5}else next.end=Math.min(next.end,r*10+5);marketSocialGuest24(next);return next}
function marketNpcSeat24(seat){let s=marketSession24();if(!s||G.year>=s.end)return null;let r=s.npcs.find(v=>v.seat===seat),n=r&&G.npcs15[r.id];return n&&lifeGen14(n)===r.gen&&marketNpcReady24(n)?r:null}
function marketAttends24(n){let s=marketSession24();return !!s&&G.year<s.end&&marketNpcReady24(n)&&[...s.npcs,...(s.guests24||[])].some(r=>r.id===n.id&&r.gen===lifeGen14(n))}
function marketLocalAttends24(h){let s=marketSession24();return !!s&&G.year<s.end&&marketLocalReady24(h)&&s.local.some(r=>r.key===personalKey24(h))}
function marketActorRef24(key){if(key==='player')return null;if(marketPersonal24(key)){let h=marketHero24(key);return h?{key,name:names(h.i),gen:lifeGen14(h)}:null}return marketNpcSeat24(key)}
function marketPersonalReceive24(key,e){let items=personalItems24(key);if(!items.some(x=>x.id===e.id))items.push(e)}
function marketPersonalMayBuy24(key,a){let h=marketHero24(key);return !!h&&marketLocalAttends24(h)&&a.type==='gear'&&canWear(h,a.data.item)}
function marketTradeable24(e){return !!e&&Number.isSafeInteger(e.id)&&!e.lock&&!pending(e)&&!e.bound&&!e.etch&&!e.unique&&!e.isUnique}
function marketNpcCraft24(seat){
 let n=marketNpc22(seat),r=marketNpcSeat24(seat);if(!r||n.gear.length>=3||n.goods.ore<5||n.goods.core<2)return;
 // An actual workshop consumes raw materials, not a disciple's equipped gear.
 let h=G.npcs15[r.id],q=Math.min([2,4,6][plane()],Math.max(0,[2,2,4,4,4,5,5,5,5,6,6,6][h.lv]||0),roll(3)+plane()*2);
 n.goods.ore-=5;n.goods.core-=2;let e=createItem(roll(10),q);e.maker=h.name;e.source18=h.sect+' · 外宗工坊';n.gear.push(e);marketLog22('外宗炼器',null,{seller:seat,name:e.name});
}
function marketSessionCard24(){let s=marketSession24();return card('<b>'+planes[plane()]+' · 万宝拍卖会</b>'+para(s?'第 '+(s.round+1)+' 场 · '+s.start+' 至 '+s.end+' 年 · 实名出席席位 '+(s.npcs.length+s.local.length+(s.guests24||[]).length)+' 人':'尚无场次')+group(btn('参加者 / 结交','marketAttendees24()',true)+btn('弟子个人拍卖','marketPersonalMenu24()',true)))}
function marketGreetingStatus24(s){
 if(!s||G.year>=s.end)return '';
 let locals=s.local.map(r=>marketHero24(r.key)).filter(marketLocalAttends24),peers=[...s.npcs,...(s.guests24||[])].map(r=>G.npcs15[r.id]).filter(marketAttends24);
 if(!locals.length)return para('暂无本宗健康同界出席者，可报名其他弟子；闭关、渡劫或疗伤结束后再参加。');
 if(!peers.length)return para('本场外宗修士均已离席，暂无可结交的外宗真人。');
 if(!peers.some(n=>locals.some(h=>Math.abs(h.lv-n.lv)<=2)))return para('本场尚无境界相近的外宗修士；目前只可礼貌相识，不能深交。');
 return para('本场有境界相近的外宗修士，选中真人再确认结交即可提升好感。');
}
function marketAttendees24(){marketTick22();let s=marketSession24();panel('拍卖会 · 出席名册',marketSessionCard24()+group(btn('返回拍卖','auction()'))+marketGreetingStatus24(s)+para('出席为当前世代实名；在世健康同界者可本人或传讯委托交易，历练、生产不被打断；闭关、渡劫、重伤、坐化或换界者暂停。外宗代表实际使用所属门派驻地钱包。')+(s&&G.year<s.end?s.npcs.map(r=>{let n=G.npcs15[r.id];return card('<b>'+r.name+'</b>'+para(marketNpcName22(r.seat)+'代表 · '+(marketNpcSeat24(r.seat)&&n?stage(n):'已离席'))+(marketAttends24(n)?(typeof auctionAffinityPanel24==='function'?auctionAffinityPanel24(n):'')+btn('私下交易','marketPrivateChoose24('+[r.seat,r.id,r.gen].join(',')+')',true):''))}).join('')+(s.guests24||[]).map(r=>{let n=G.npcs15[r.id];return card('<b>'+r.name+' · 交流宾客</b>'+para(marketAttends24(n)?stage(n)+' · 仅社交，不占原竞价席位':'已离席')+(marketAttends24(n)?auctionAffinityPanel24(n):''))}).join('')+s.local.map(r=>{let h=marketHero24(r.key);return card('<b>'+r.name+' · 本宗</b>'+para(h&&marketLocalAttends24(h)?stage(h)+' · '+marketLocalMode24(h):'已离席')+(h?btn('个人储物袋 / 竞价','marketPersonalMenu24('+[h.i,lifeGen14(h)].join(',')+')')+(marketLocalAttends24(h)?btn('同门私下交易','marketLocalPrivateChoose24('+[h.i,lifeGen14(h)].join(',')+')')+btn('同门结交','marketLocalGreetMenu24('+[h.i,lifeGen14(h)].join(',')+')'):''):'') )}).join('')+group(btn('报名其他健康弟子','marketEnrollMenu24()')):para('本场已经结束，请返回宗门等待下一场。')))}
function marketEnrollMenu24(){let s=marketSession24();panel('拍卖会 · 弟子报名',para('仅本界健康在世且未参会的弟子可以参加，忙碌者可传讯委托；本场共8席。')+G.people.filter(h=>marketLocalReady24(h)&&!marketLocalAttends24(h)).map(h=>card(names(h.i)+btn('报名','marketEnroll24('+[h.i,lifeGen14(h)].join(',')+')',true))).join('')+btn('返回名册','marketAttendees24()'))}
function marketEnroll24(i,gen){let h=G.people[i],s=marketSession24();if(!s||G.year>=s.end||!h||lifeGen14(h)!==gen||!marketLocalReady24(h)||marketLocalAttends24(h)||s.local.filter(r=>marketHero24(r.key)?.world===plane()).length>=8)return note('报名条件不足或名额已满');s.local.push({key:personalKey24(h),name:names(i)});save(true);marketAttendees24()}
function marketPersonalMenu24(i=-1,gen=0){
 marketTick22();let h=i>=0?G.people[i]:null,s=marketSession24();
 if(!h||h.fallen||lifeGen14(h)!==gen){panel('拍卖会 · 弟子个人交易',para('个人钱包、储物袋与宗门宝库完全独立。弟子可以自行购买同境界可用法器，也会寄售个人闲置物品。')+group(btn('返回拍卖','auction()')+btn('出席名册','marketAttendees24()'))+G.people.filter(x=>!x.fallen&&x.world===plane()).map(x=>card('<b>'+names(x.i)+'</b>'+para((marketLocalAttends24(x)?'出席':'未出席')+' · 个人法器 '+personalItems24(x).length+' 件')+btn('查看个人账户','marketPersonalMenu24('+[x.i,lifeGen14(x)].join(',')+')'))).join(''));return}
 let key=personalKey24(h),args=[i,gen].join(','),ready=marketLocalAttends24(h),wallet=personalWallet24(key);
 let items=personalItems24(key),lots=market22().lots.filter(a=>a.status==='open'&&a.world===plane()&&a.type==='gear');
 panel('拍卖会 · '+names(i)+'个人交易',card(para(wallet.map((q,j)=>stoneNames14[j]+' '+q).join(' · '))+para(ready?'本场已出席 · '+marketLocalMode24(h):'未出席、闭关、渡劫、重伤或不在本界；仅可查看')+group(btn('返回拍卖','auction()')+btn('其他弟子','marketPersonalMenu24()')+btn('出席名册','marketAttendees24()')+btn(h.marketAuto24===false?'个人自主交易 · 关':'个人自主交易 · 开','marketToggleAuto24('+args+')',h.marketAuto24!==false)))+'<h3>个人储物袋 · '+items.length+' 件</h3>'+items.map(e=>card(itemText(e)+gearPreview33(h,e)+para('个人闲置法器 · 不占用宗门宝库')+(ready&&marketTradeable24(e)?btn('个人寄售','marketPersonalSell24('+[i,gen,e.id].join(',')+')',true):''))).join('')+'<h3>个人可竞买法器</h3>'+lots.map(a=>card(marketName22(a)+marketRating33(a,h)+para('卖家 '+marketAccountLabel24(a.seller,a.sellerRef24)+' · '+marketNext22(a)+' '+stoneNames14[a.grade])+(a.seller===key?(a.bidder==null?btn('撤回个人寄售','marketPersonalCancel24('+[i,gen,a.id].join(',')+')'):'已有出价'):a.bidder===key?para('本人最高出价 · 已托管 '+a.price):ready&&marketPersonalMayBuy24(key,a)&&wallet[a.grade]>=marketNext22(a)?btn('以个人灵石竞价','marketPersonalBid24('+[i,gen,a.id].join(',')+')',true):para('未出席、境界或个人余额不足')))).join(''));
}
function marketToggleAuto24(i,gen){let h=G.people[i];if(!h||h.fallen||lifeGen14(h)!==gen)return;h.marketAuto24=h.marketAuto24===false;save(true);marketPersonalMenu24(i,gen)}
function marketPersonalList24(key,id){let h=marketHero24(key),s=marketSession24(),items=personalItems24(key),j=items.findIndex(e=>e.id===id);if(!h||!marketLocalAttends24(h)||j<0||!marketTradeable24(items[j])||market22().lots.some(a=>a.status==='open'&&a.seller===key))return false;let item=items.splice(j,1)[0],a=marketAdd22(key,'gear',{item},0,Math.max(10,Math.floor(sale(item)*.6)));a.end=s.end;return true}
function marketPersonalSell24(i,gen,id){let h=G.people[i];if(!h||lifeGen14(h)!==gen||!marketPersonalList24(personalKey24(h),id))return note('不能寄售：须本人出席且为尚未挂单的个人闲置法器');save(true);marketPersonalMenu24(i,gen)}
function marketPersonalBid24(i,gen,id){let h=G.people[i],a=market22().lots.find(a=>a.id===id);if(!h||lifeGen14(h)!==gen||!marketOffer22(a,personalKey24(h),a?marketNext22(a):0))return note('不能以个人账户竞价');save(true);marketPersonalMenu24(i,gen)}
function marketPersonalCancel24(i,gen,id){let h=G.people[i],a=market22().lots.find(a=>a.id===id);if(!h||lifeGen14(h)!==gen||!marketLocalAttends24(h)||a?.seller!==personalKey24(h)||a.bidder!=null||a.status!=='open')return note('不能撤回');marketSettle22(a);save(true);marketPersonalMenu24(i,gen)}
function marketAuto24(){
 let s=marketSession24();if(!s||G.year>=s.end||s.autoYear===G.year)return;s.autoYear=G.year;
 // New idle disciples can join after opening; old-generation records remain visible but cannot act.
 let seats=s.local.filter(r=>marketHero24(r.key)?.world===plane()).length;
 for(let h of G.people.filter(marketLocalReady24)){if(seats>=8)break;let key=personalKey24(h);if(h.marketAuto24!==false&&!s.local.some(r=>r.key===key)){s.local.push({key,name:names(h.i)});seats++}}
 // One action per disciple per session; only real personal property and funds.
 for(let r of s.local){let h=marketHero24(r.key);if(!h||!marketLocalAttends24(h)||h.marketAuto24===false||r.autoDone)continue;
  let goods=personalItems24(r.key),extra=goods.find(e=>marketTradeable24(e)&&(goods.filter(v=>v.k===e.k).length>1||goods.length>=3));
  if(extra&&marketPersonalList24(r.key,extra.id)){r.autoDone=true;continue}
  if(goods.length>=8)continue;let a=market22().lots.find(a=>a.seller!==r.key&&a.bidder!==r.key&&marketPersonalMayBuy24(r.key,a)&&a.status==='open'&&!goods.some(e=>e.k===a.data.item.k)&&marketNext22(a)<=personalWallet24(r.key)[a.grade]*.35);
  if(a&&marketOffer22(a,r.key,marketNext22(a)))r.autoDone=true;
 }
}
// Face-to-face exchange from real inventories. No listing can be sold twice, and a trade
// uses only a live named attendee's wallet (or a seated external representative's sect).
function marketPrivateReady24(i,gen,seat,id,nGen){
 let h=G.people[i],r=marketNpcSeat24(seat),n=G.npcs15[id];
 return h&&lifeGen14(h)===gen&&marketLocalAttends24(h)&&r?.id===id&&r.gen===nGen&&marketAttends24(n)&&Math.abs(h.lv-n.lv)<=2?{h,n,key:personalKey24(h),seat}:null
}
function marketPrivateChoose24(seat,id,gen){
 let n=G.npcs15[id],r=marketNpcSeat24(seat);if(!r||r.id!==id||r.gen!==gen||!marketAttends24(n))return note('对方已离席');
 let s=marketSession24();panel('拍卖会 · 私下交易',card('<b>'+n.name+' · '+stage(n)+'</b>'+para(marketNpcName22(seat)+'代表 · 对方使用实际门派钱包，个人须使用本人钱包；只交易境界相近的真实闲置法器。'))+s.local.map(v=>{let h=marketHero24(v.key);return h&&marketPrivateReady24(h.i,lifeGen14(h),seat,id,gen)?card(names(h.i)+btn('选择交易弟子','marketPrivate24('+[h.i,lifeGen14(h),seat,id,gen].join(',')+')',true)):''}).join('')+btn('返回名册','marketAttendees24()'))
}
function marketPrivateKey24(v){return v.key+':'+v.n.id+':'+lifeGen14(v.n)}
function marketPrivatePrice24(e,buy){return Math.max(10,Math.floor(sale(e)*(buy ? .9 : .55)))}
function marketPrivate24(i,gen,seat,id,nGen){
 let v=marketPrivateReady24(i,gen,seat,id,nGen);if(!v)return note('双方须当前场次、同界且境界相近');
 let m=market22();m.privateCooldown24??={};let left=(m.privateCooldown24[marketPrivateKey24(v)]||0)-G.year,args=[i,gen,seat,id,nGen],n=marketNpc22(seat),wallet=personalWallet24(v.key);
 panel('私下交易 · '+v.n.name,card(para(names(i)+'（个人） · 初品 '+wallet[0]+'；'+v.n.sect+' 钱包 · 初品 '+n.wallet[0])+para(left>0?'本次面谈已成交，'+left+'年后才能再次交易':'明码标价，每对修士5年内限一次，已竞拍、装备、绑定、锁定法器不参与。'))+'<h3>对方可出售的库存</h3>'+n.gear.filter(marketTradeable24).map(e=>card(itemText(e)+gearPreview33(v.h,e)+para(marketPrivatePrice24(e,true)+' 初品')+(left<=0&&canWear(v.h,e)&&wallet[0]>=marketPrivatePrice24(e,true)?btn('个人买入','marketPrivateDeal24('+[...args,e.id,1].join(',')+')',true):para('冷却、境界或余额不足')))).join('')+'<h3>本人可出售的库存</h3>'+personalItems24(v.key).filter(marketTradeable24).map(e=>card(itemText(e)+para(marketPrivatePrice24(e,false)+' 初品')+(left<=0&&canWear(v.n,e)&&n.wallet[0]>=marketPrivatePrice24(e,false)?btn('个人卖出','marketPrivateDeal24('+[...args,e.id,0].join(',')+')',true):para('冷却、境界或对方资金不足')))).join('')+btn('更换交易弟子','marketPrivateChoose24('+[seat,id,nGen].join(',')+')')+btn('出席名册','marketAttendees24()'));
}
function marketPrivateDeal24(i,gen,seat,id,nGen,itemId,buy){
 let v=marketPrivateReady24(i,gen,seat,id,nGen),m=market22();if(!v)return note('双方身份或出席状态已变化');m.privateCooldown24??={};let pair=marketPrivateKey24(v);if(G.year<(m.privateCooldown24[pair]||0))return note('本次私下交易已结束');
 let n=marketNpc22(seat),from=buy?n.gear:personalItems24(v.key),j=from.findIndex(e=>e.id===itemId),e=from[j],price=marketPrivatePrice24(e||{q:0,v:0},!!buy),payer=buy?v.key:seat,receiver=buy?seat:v.key;
 if(j<0||!marketTradeable24(e)||!canWear(buy?v.h:v.n,e)||!marketAccountDebit24(payer,0,price))return note('物品已售出、锁定、境界或余额不足');
 from.splice(j,1);marketAccountCredit24(receiver,0,price);if(buy)marketPersonalReceive24(v.key,e);else n.gear.push(e);
 m.privateCooldown24[pair]=G.year+5;marketLog22('私下交易',null,{seller:receiver,buyer:payer,grade:0,qty:price,name:e.name,actor:{name:v.n.name,gen:nGen}});
 if(typeof auctionAffinityTrade24==='function')auctionAffinityTrade24(v.h,v.n);save(true);marketPrivate24(i,gen,seat,id,nGen);note('私下交易成交 · '+e.name);
}
// Intra-sect private trades likewise use two real personal accounts, never the treasury.
function marketLocalDealReady24(i,ig,j,jg){
 let h=G.people[i],n=G.people[j];return h&&n&&i!==j&&lifeGen14(h)===ig&&lifeGen14(n)===jg&&marketLocalAttends24(h)&&marketLocalAttends24(n)&&Math.abs(h.lv-n.lv)<=2?{h,n,buyer:personalKey24(h),seller:personalKey24(n)}:null;
}
function marketLocalPrivateChoose24(j,jg){
 let n=G.people[j];if(!n||lifeGen14(n)!==jg||!marketLocalAttends24(n))return note('该弟子已离席');
 panel('同门私下交易 · '+names(j),para('选择用个人灵石购买该同门闲置法器的在场弟子。')+marketSession24().local.map(r=>{let h=marketHero24(r.key);return h&&marketLocalDealReady24(h.i,lifeGen14(h),j,jg)?card(names(h.i)+btn('选择买方','marketLocalPrivate24('+[h.i,lifeGen14(h),j,jg].join(',')+')')):''}).join('')+btn('返回名册','marketAttendees24()'))
}
function marketLocalPrivate24(i,ig,j,jg){
 let v=marketLocalDealReady24(i,ig,j,jg);if(!v)return note('双方须在场、同界且境界相近');
 let m=market22();m.privateCooldown24??={};let pair=[v.buyer,v.seller].sort().join('|'),left=(m.privateCooldown24[pair]||0)-G.year,args=[i,ig,j,jg];
 panel('同门私下交易',card(para(names(i)+'买方 · '+names(j)+'卖方 · 本人初品 '+personalWallet24(v.buyer)[0])+para(left>0?'还需 '+left+' 年冷却':'两位弟子之间五年限一次，物品和灵石双方独立结算。'))+personalItems24(v.seller).filter(marketTradeable24).map(e=>{let price=marketPrivatePrice24(e,true);return card(itemText(e)+gearPreview33(v.buyer,e)+para(price+' 初品')+(left<=0&&canWear(v.h,e)&&personalWallet24(v.buyer)[0]>=price?btn('以个人灵石买入','marketLocalDeal24('+[...args,e.id].join(',')+')',true):para('余额、境界或冷却不足')))}).join('')+btn('返回名册','marketAttendees24()'));
}
function marketLocalDeal24(i,ig,j,jg,id){
 let v=marketLocalDealReady24(i,ig,j,jg);if(!v)return note('双方身份已改变');
 let m=market22();m.privateCooldown24??={};let pair=[v.buyer,v.seller].sort().join('|'),items=personalItems24(v.seller),at=items.findIndex(e=>e.id===id),e=items[at];
 if(G.year<(m.privateCooldown24[pair]||0)||!marketTradeable24(e)||!canWear(v.h,e))return note('冷却中或物品已不在该存货');
 let price=marketPrivatePrice24(e,true);if(!marketAccountDebit24(v.buyer,0,price))return note('买方个人灵石不足');
 items.splice(at,1);marketAccountCredit24(v.seller,0,price);marketPersonalReceive24(v.buyer,e);m.privateCooldown24[pair]=G.year+5;
 marketLog22('同门私下交易',null,{seller:v.seller,buyer:v.buyer,grade:0,qty:price,name:e.name});save(true);marketLocalPrivate24(i,ig,j,jg);note('同门私下交易成交');
}
function marketLocalGreetBlock24(h,n,ig,jg){
 if(!h||!n||h===n||lifeGen14(h)!==ig||lifeGen14(n)!==jg||h.fallen||n.fallen)return '身份已变或此世已终结';
 if((h.world||0)!==plane()||(n.world||0)!==plane())return '双方须同处本界';
 if(!marketLocalAttends24(h)||!marketLocalAttends24(n))return '双方须健康且已经出席本场';
 let pair=[personalKey24(h),personalKey24(n)].sort().join('|'),until=market22().greetCooldown24?.[pair]||0;
 if(G.year<until)return '本对会场结交冷却：第 '+until+' 年';
 if(marketGreetLeft24(h)<=0||marketGreetLeft24(n)<=0)return '一方本场结交次数已用完（每名弟子2次）';
 let cap=marketGreetCap24(h,n);if((h.life.friends[n.i]||0)>=cap&&(n.life.friends[h.i]||0)>=cap)return cap===15?'境界悬殊，只能相识至15好感':'双方情谊已满';
 return '';
}
function marketLocalGreetMenu24(j,jg){
 let n=G.people[j];if(!n||lifeGen14(n)!==jg||!marketLocalAttends24(n))return note('该弟子已离席或身份已改变');
 panel('拍卖会 · '+names(j)+'同门结交',para('双方合法出席后，结交必定提高情谊，只增好感、不扣真实资源；境界悬殊仅可相识至15好感。每对五年一次，每名弟子本场最多2次。')+marketSession24().local.map(r=>{let h=marketHero24(r.key);if(!h||h===n)return '';let ig=lifeGen14(h),block=marketLocalGreetBlock24(h,n,ig,jg),a=h.life.friends[j]||0,b=n.life.friends[h.i]||0,gain=marketGreetGain24(h,n);return card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para('双方情谊 '+a+'/100 · '+b+'/100 · 本场剩余 '+marketGreetLeft24(h)+' / '+marketGreetLeft24(n)+' 次')+para(h.marketGreetLast24?.peer===personalKey24(n)?h.marketGreetLast24.text:'')+(block?para('暂不可结交：'+block):btn('确认论道 · 好感 +'+(marketGreetIncrease24(h,n,a)-a)+' / +'+(marketGreetIncrease24(n,h,b)-b),'marketLocalGreet24('+[h.i,ig,j,jg].join(',')+')',true))) }).join('')+btn('返回名册','marketAttendees24()'))
}
function marketLocalGreet24(i,ig,j,jg){
 let h=G.people[i],n=G.people[j],block=marketLocalGreetBlock24(h,n,ig,jg);if(block)return note(block);
 let m=market22();m.greetCooldown24??={};let pair=[personalKey24(h),personalKey24(n)].sort().join('|'),a=h.life.friends[j]||0,b=n.life.friends[i]||0,gain=marketGreetGain24(h,n);
 m.greetCooldown24[pair]=G.year+5;marketGreetUse24(h);marketGreetUse24(n);h.life.friends[j]=marketGreetIncrease24(h,n,a,gain);n.life.friends[i]=marketGreetIncrease24(n,h,b,gain);
 let msg='同门结交成功 · '+names(i)+' '+a+'→'+h.life.friends[j]+' / '+names(j)+' '+b+'→'+n.life.friends[i];
 h.marketGreetLast24={peer:personalKey24(n),text:msg};n.marketGreetLast24={peer:personalKey24(h),text:msg};chapter(h,msg);chapter(n,msg);save(true);marketLocalGreetMenu24(j,jg);note(msg)
}
