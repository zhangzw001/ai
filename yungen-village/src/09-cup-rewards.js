// One scheduled competition per fifty game years. Rewards are optional, selected
// from real treasury stock and reserved exactly once at registration.
let cupPrizeDraft24={stones:[0,0,0,0],ancient:null};
function cupSchedule24(){
 if(!G.cupSchedule24||!Number.isInteger(G.cupSchedule24.next)){let y=Math.max(1,G.year||1);G.cupSchedule24={next:y<50?50:Math.floor(y/50)*50,reminded:0}}
 return G.cupSchedule24
}
function cupDue24(){return G.year>=cupSchedule24().next&&!G.cup}
function cupReminder24(){
 let s=cupSchedule24();if(!cupDue24()||s.reminded===s.next)return;
 s.reminded=s.next;log('宗门大比 · 五十年一届，已开放报名，请掌门选定奖池');note('宗门大比已开放 · 请选择奖品与参赛修士');save(true)
}
function cupBadge24(){return G.cup?.done?'大比 · 待领奖':G.cup?'大比 · 待续赛':cupDue24()?'🔴 大比 · 待选奖励':'大比'}
function cupResetPrize24(){cupPrizeDraft24={stones:[0,0,0,0],ancient:null};tourney()}
function cupStonePrize24(grade,qty){
 if(G.cup||!cupDue24()||!Number.isInteger(grade)||grade<0||grade>3||!Number.isSafeInteger(qty)||qty<0)return;
 syncStoneWallet14();if(qty>G.stoneWallet14[grade])return note('所选灵石超过宗门实际余额');
 cupPrizeDraft24.stones[grade]=qty;tourney()
}
function cupStoneInput24(grade){let raw=$('cupPrizeQty24'+grade)?.value??'',qty=Number(raw);if(typeof raw==='string'&&!/^\d+$/.test(raw.trim()))return note('请输入非负整数');cupStonePrize24(grade,qty)}
function cupAncientFree24(id){let a=catalog[id];return a?.t===0?Math.max(0,(G.hoard[id]||0)-owner11(id).length):0}
function cupAncientPick24(id){if(G.cup||!cupDue24())return;if(id===-1){cupPrizeDraft24.ancient=null;tourney();return}if(!Number.isInteger(id)||cupAncientFree24(id)<1)return note('仅可选择宗门真实闲置的一件普通古宝');cupPrizeDraft24.ancient=id;tourney()}
function cupPrizeText24(p){let a=[];for(let i=0;i<4;i++)if(p?.stones?.[i])a.push(stoneNames14[i]+' ×'+p.stones[i]);if(p?.ancient!=null)a.push(catalog[p.ancient]?.name||'古宝');return a.length?a.join(' · '):'仅固定宗门贡献与冠军荣誉'}
function cupPrizeValid24(p){return !!p&&Array.isArray(p.stones)&&p.stones.length===4&&p.stones.every((n,i)=>Number.isSafeInteger(n)&&n>=0&&n<=G.stoneWallet14[i])&&(p.ancient==null||Number.isInteger(p.ancient)&&cupAncientFree24(p.ancient)>0)}
function cupReserve24(p){
 syncStoneWallet14();if(!cupPrizeValid24(p))return null;
 let reserved={stones:[...p.stones],ancient:p.ancient??null};
 for(let i=0;i<4;i++)G.stoneWallet14[i]-=reserved.stones[i];
 G.cash=G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0);
 if(reserved.ancient!=null)G.hoard[reserved.ancient]--;
 return reserved
}
function cupPrizePanel24(){
 let p=cupPrizeDraft24;
 return card('<b>掌门设置冠军奖池 · '+cupPrizeText24(p)+'</b>'+para('无需报名费。确认开赛时一次扣除指定品阶灵石并封存古宝，直到结算才拨给冠军的本世个人账户。允许完全不选物资；每届只奖励一次。')+stoneNames14.map((name,i)=>'<div class=row><b>'+name+' · 宗门余 '+G.stoneWallet14[i]+'</b><small>奖 '+p.stones[i]+'</small></div>'+group(btn('＋1','cupStonePrize24('+i+','+(p.stones[i]+1)+')')+btn('＋10','cupStonePrize24('+i+','+(p.stones[i]+10)+')')+btn('清零','cupStonePrize24('+i+',0)'))+'<div class=row><input id="cupPrizeQty24'+i+'" type="number" min="0" max="'+G.stoneWallet14[i]+'" value="'+p.stones[i]+'" style="width:85px">'+btn('设置数量','cupStoneInput24('+i+')')+'</div>').join('')+para('普通古宝任选一件（已有本命、预约和私产不参与；通天、玄天唯一宝不设为奖品）。冠军获得真实私产，即使流派不符仍可收藏或归宗。')+group(btn('不设古宝','cupAncientPick24(-1)',p.ancient==null))+catalog.filter(a=>cupAncientFree24(a.id)>0).map(a=>group(btn((p.ancient===a.id?'✓ ':'＋ ')+a.name+' · 闲置 '+cupAncientFree24(a.id),'cupAncientPick24('+a.id+')',p.ancient===a.id))).join('')+group(btn('清空奖池','cupResetPrize24()')))
}
function privateAncientCount24(keyOrHero,id){let a=personalAccount24(keyOrHero);return a?.ancients?.[id]||0}
function privateAncientCredit24(key,id){let a=personalAccount24(key);if(!a||catalog[id]?.t!==0)return false;a.ancients??={};a.ancients[id]=(a.ancients[id]||0)+1;return true}
function privateAncientConsume24(h,id){let a=personalAccount24(h);if(!a?.ancients?.[id])return false;a.ancients[id]--;G.hoard[id]=(G.hoard[id]||0)+1;return true}
function privateAncientReturn24(key,id){
 let a=personalAccount24(key),r=personalResolve24(key);if(!a||!r||!a.ancients?.[id]||catalog[id]?.t!==0)return false;
 if(r.current&&r.h.bindPending13?.id===id)return false;
 a.ancients[id]--;G.hoard[id]=(G.hoard[id]||0)+1;save(true);return true
}
function privateAncientReturnUI24(key,id){if(!privateAncientReturn24(key,id))return note('该古宝已被结契预约或库存不足');let r=personalResolve24(key);if(r?.current)personalMenu24(r.h.i);else personalEstates24();note('私人古宝已归还宗门')}
function privateAncientCards24(key){let a=personalAccount24(key),r=personalResolve24(key),items=Object.entries(a?.ancients||{}).filter(([id,n])=>n>0&&catalog[id]?.t===0);return items.length?items.map(([id,n])=>{let v=catalog[id],h=r?.h,eligible=r?.current&&!bindEligibility13(h,+id,-1);return card('<b>'+v.name+' ×'+n+'</b>'+para(schoolName[v.k]+'专属 · 私人古宝（不占宗门万宝录）')+group((eligible?btn('以私产结为本命','bindAsk13('+h.i+','+id+')',true):'')+btn('一件归宗',"privateAncientReturnUI24('"+key+"',"+id+")")))}).join(''):para('暂无私人古宝')}
function cupAwardPrivate24(q,h,entry){
 let p=q.prize24;if(!p)return '';let key=entry&&h?'disciple:'+h.i+':'+entry.gen:personalKey24(h),a=key&&personalAccount24(key);
 for(let i=0;i<4;i++){let qty=p.stones?.[i]||0;if(qty&&!personalCredit24(key,i,qty,'宗门大比冠军奖励'))personalSectCredit24(i,qty)}
 if(p.ancient!=null&&!privateAncientCredit24(key,p.ancient))G.hoard[p.ancient]=(G.hoard[p.ancient]||0)+1;
 return a?' · 私产奖励：'+cupPrizeText24(p):' · 无法识别本世账户，物资原样归宗'
}
function cupNext24(){let s=cupSchedule24();s.next=Math.max(s.next+50,(Math.floor(G.year/50)+1)*50);s.reminded=0;cupWorld14=null;cupPrizeDraft24={stones:[0,0,0,0],ancient:null}}
