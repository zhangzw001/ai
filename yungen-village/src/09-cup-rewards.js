// One scheduled competition per fifty game years. Rewards are optional, selected
// from real treasury stock and reserved exactly once at registration.
let cupPrizeDraft24={stones:[0,0,0,0],ancients:[]};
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
function cupResetPrize24(){cupPrizeDraft24={stones:[0,0,0,0],ancients:[]};tourney()}
function cupStonePrize24(grade,qty){
 if(G.cup||!cupDue24()||!Number.isInteger(grade)||grade<0||grade>3||!Number.isSafeInteger(qty)||qty<0)return;
 syncStoneWallet14();if(qty>G.stoneWallet14[grade])return note('所选灵石超过宗门实际余额');
 cupPrizeDraft24.stones[grade]=qty;tourney()
}
function cupStoneInput24(grade){let raw=$('cupPrizeQty24'+grade)?.value??'',qty=Number(raw);if(typeof raw==='string'&&!/^\d+$/.test(raw.trim()))return note('请输入非负整数');cupStonePrize24(grade,qty)}
function cupAncientFree24(id){let a=catalog[id];return a?.t===0?Math.max(0,(G.hoard[id]||0)-owner11(id).length):0}
// Old v14 saves contain a single "ancient"; new pools hold ordered real copies.
function cupAncients25(p){return Array.isArray(p?.ancients)?p.ancients:(p?.ancient!=null?[p.ancient]:[])}
function cupAncientPick24(id){
 if(G.cup||!cupDue24())return;
 let a=cupPrizeDraft24.ancients;
 if(id===-1){a.length=0;tourney();return}
 if(!Number.isInteger(id)||a.filter(v=>v===id).length>=cupAncientFree24(id))return note('该古宝没有更多闲置份数');
 if(a.length>=Math.min(8,cupDraft14?.length||0))return note('每位参赛修士最多一件古宝奖品');
 a.push(id);tourney()
}
function cupAncientRemove25(slot){if(G.cup||!cupDue24()||!Number.isInteger(slot)||slot<0||slot>=cupPrizeDraft24.ancients.length)return;cupPrizeDraft24.ancients.splice(slot,1);tourney()}
function cupPrizeText24(p){let a=[];for(let i=0;i<4;i++)if(p?.stones?.[i])a.push(stoneNames14[i]+' ×'+p.stones[i]);for(let id of cupAncients25(p))a.push(catalog[id]?.name||'古宝');return a.length?a.join(' · '):'无物资奖励'}
function cupPrizeValid24(p,n=cupDraft14?.length||0){
 if(!p||!Array.isArray(p.stones)||p.stones.length!==4||!p.stones.every((v,i)=>Number.isSafeInteger(v)&&v>=0&&v<=G.stoneWallet14[i]))return false;
 let a=cupAncients25(p);return a.length<=Math.min(8,n)&&a.every(id=>Number.isInteger(id)&&a.filter(v=>v===id).length<=cupAncientFree24(id))
}
function cupReserve24(p,n){
 syncStoneWallet14();if(!cupPrizeValid24(p,n))return null;
 let reserved={stones:[...p.stones],ancients:[...cupAncients25(p)]};
 for(let i=0;i<4;i++)G.stoneWallet14[i]-=reserved.stones[i];
 G.cash=G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0);
 for(let id of reserved.ancients)G.hoard[id]--;
 return reserved
}
// Bracket eliminations are tied by round, not by arbitrary fight order.
function cupTier25(round){return round===1?0:round===2?1:round<=4?2:3}
const cupTierNames25=['冠军','亚军','四强','参赛奖'],cupWeights25=[160,100,40,15];
function cupPreviewRanks25(n){
 if(n<2)return [];
 let r=[{tier:0},{tier:1}],rounds=[];while(n>2){rounds.push(n);n=Math.ceil(n/2)}
 for(let size of rounds.reverse())for(let k=0;k<Math.floor(size/2);k++)r.push({tier:cupTier25(size)});
 return r
}
function cupSplit25(p,ranks){
 let rows=ranks.map(r=>({...r,stones:[0,0,0,0],ancients:[]}));if(!rows.length)return rows;
 let weights=rows.map(r=>cupWeights25[r.tier]),den=weights.reduce((s,n)=>s+n,0);
 // Integer largest remainder per grade; BigInt also avoids rounding huge valid balances.
 for(let g=0;g<4;g++){
  let qty=BigInt(p?.stones?.[g]||0),d=BigInt(den),rem=[],used=0n;
  for(let i=0;i<rows.length;i++){let x=qty*BigInt(weights[i]);rows[i].stones[g]=Number(x/d);used+=x/d;rem.push({i,r:x%d})}
  rem.sort((a,b)=>a.r>b.r?-1:a.r<b.r?1:a.i-b.i);
  for(let k=0;k<Number(qty-used);k++)rows[rem[k].i].stones[g]++;
 }
 cupAncients25(p).forEach((id,i)=>{if(rows[i])rows[i].ancients.push(id)});
 // If indivisible items alone leave only the champion rewarded, give the runner-up
 // one lowest-grade stone when there is more than one item to share.
 const hasPrize=r=>r.ancients.length||r.stones.some(Boolean);
 if(rows.length>=2&&hasPrize(rows[0])&&!rows.slice(1).some(hasPrize)){
  let g=rows[0].stones.findIndex(Boolean);
  if(g>=0&&(rows[0].ancients.length||rows[0].stones.some((n,i)=>n>(i===g?1:0)))){rows[0].stones[g]--;rows[1].stones[g]++}
 }
 return rows
}
function cupRewardRows25(rows){
 return rows.map((r,i)=>'<div class=row><b>'+cupTierNames25[r.tier]+(r.name?' · '+r.name:' · 奖位 '+(i+1))+'</b><small>'+cupPrizeText24(r)+(r.returned?'（未能入账部分已归宗）':'')+'</small></div>').join('')
}
function cupLastResult25(){let r=G.cupResult25;return r?card('<b>第 '+r.cup+' 届 · 奖励发放名册</b>'+cupRewardRows25(r.rows)):''}
function cupPrizePanel24(){
 let p=cupPrizeDraft24,anc=p.ancients,n=cupDraft14?.length||0;
 return card('<b>掌门设置全员奖池 · '+cupPrizeText24(p)+'</b>'+para('免费报名。按实际淘汰轮次发奖：8人满额时冠军40%、亚军25%、两名四强各10%、首轮四人平分15%；人数不足时按实际名次权重归一化。各品阶整枚分配、余数按权重补齐，至少两份可分的物资不会全给冠军。')+
 stoneNames14.map((name,i)=>'<div class=row><b>'+name+' · 宗门余 '+G.stoneWallet14[i]+'</b><small>奖池 '+p.stones[i]+'</small></div>'+group(btn('＋1','cupStonePrize24('+i+','+(p.stones[i]+1)+')')+btn('＋10','cupStonePrize24('+i+','+(p.stones[i]+10)+')')+btn('清零','cupStonePrize24('+i+',0)'))+'<div class=row><input id="cupPrizeQty24'+i+'" type="number" min="0" max="'+G.stoneWallet14[i]+'" value="'+p.stones[i]+'" style="width:85px">'+btn('设置数量','cupStoneInput24('+i+')')+'</div>').join('')+
 para('古宝按加入奖池的顺序依次发放给冠军、亚军、四强及其他选手（同轮并列，按弟子编号安排各份古宝）。每人最多一件；绑定、预约、唯一通天/玄天宝不入池。')+
 anc.map((id,i)=>'<div class=row><small>奖位 '+(i+1)+' · '+catalog[id].name+'</small>'+btn('移除','cupAncientRemove25('+i+')')+'</div>').join('')+group(btn('不设古宝','cupAncientPick24(-1)',!anc.length))+catalog.filter(a=>cupAncientFree24(a.id)>anc.filter(id=>id===a.id).length).map(a=>group(btn('＋ '+a.name+' · 可选 '+(cupAncientFree24(a.id)-anc.filter(id=>id===a.id).length),'cupAncientPick24('+a.id+')'))).join('')+
 '<b>预计分配 · '+n+' 人</b>'+cupRewardRows25(cupSplit25(p,cupPreviewRanks25(n)))+(anc.length>n?para('古宝数量超过报名人数，请移除多余奖品。'):'')+group(btn('清空奖池','cupResetPrize24()')))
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
function privateAncientCards24(key){let a=personalAccount24(key),r=personalResolve24(key),items=Object.entries(a?.ancients||{}).filter(([id,n])=>n>0&&catalog[id]?.t===0);return items.length?items.map(([id,n])=>{let v=catalog[id],h=r?.h,eligible=r?.current&&!bindEligibility13(h,+id,-1);return card('<b>'+v.name+' ×'+n+'</b>'+para(schoolName[v.k]+'专属 · 私人古宝（不占宗门万宝录）')+(r?.current?relicPreview33(h,v):'')+group((eligible?btn('以私产结为本命','bindAsk13('+h.i+','+id+')',true):'')+btn('一件归宗',"privateAncientReturnUI24('"+key+"',"+id+")")))}).join(''):para('暂无私人古宝')}
// Upgrade an unfinished v14 bracket from its real recorded match history.
// Ambiguous duplicate names are never guessed; the final pair is known by ID.
function cupLosses25(q){
 if(Array.isArray(q.losses25))return q.losses25;
 let entries=Object.values(q.entrants||{}),r=entries.length,remaining=Math.floor(r/2),loss=[];
 for(let l of [...(q.log||[])].reverse()){
  if(r<2)break;
  let candidates=entries.filter(b=>entries.some(a=>a.i!==b.i&&l.endsWith(a.name+' 胜 '+b.name)));
  if(candidates.length===1&&!loss.some(x=>x.i===candidates[0].i))loss.push({i:candidates[0].i,round:r});
  if(--remaining===0){r=Math.ceil(r/2);remaining=Math.floor(r/2)}
 }
 if(q.done&&q.duo?.length===2){let b=q.duo.find(x=>x.i!==q.ids[0]);if(b){loss=loss.filter(x=>x.i!==b.i&&x.round!==2);loss.push({i:b.i,round:2})}}
 return q.losses25=loss
}
function cupRankings25(q){
 let champion=q.ids[0],ranks=[{i:champion,tier:0}],used=new Set([champion]),loss=cupLosses25(q);
 // Even old saves without elimination IDs retain the registration list.
 for(let x of loss.slice().sort((a,b)=>a.round-b.round||a.i-b.i)){if(used.has(x.i)||!q.entrants?.[x.i])continue;used.add(x.i);ranks.push({i:x.i,tier:cupTier25(x.round)})}
 if(!ranks.some(r=>r.tier===1)&&q.duo?.length===2){let b=q.duo.find(x=>!used.has(x.i));if(b){ranks.splice(1,0,{i:b.i,tier:1});used.add(b.i)}}
 for(let i of Object.keys(q.entrants||{}).map(Number).sort((a,b)=>a-b))if(!used.has(i))ranks.push({i,tier:3});
 return ranks.map(r=>({...r,name:q.entrants?.[r.i]?.name??names(r.i)}))
}
function cupAwardPrivate24(q){
 let rows=cupSplit25(q.prize24,cupRankings25(q));
 for(let r of rows){
  let entry=q.entrants?.[r.i],h=G.people[r.i],key=entry?'disciple:'+r.i+':'+entry.gen:personalKey24(h);
  for(let i=0;i<4;i++){let qty=r.stones[i];if(qty&&!personalCredit24(key,i,qty,'宗门大比'+cupTierNames25[r.tier]+'奖励')){personalSectCredit24(i,qty);r.returned=true}}
  for(let id of r.ancients)if(!privateAncientCredit24(key,id)){G.hoard[id]=(G.hoard[id]||0)+1;r.returned=true}
 }
 // Legacy or malformed pools with more ancient prizes than participants return leftovers.
 for(let id of cupAncients25(q.prize24).slice(rows.length))G.hoard[id]=(G.hoard[id]||0)+1;
 G.cupResult25={cup:G.cups+1,rows};
 return ' · '+rows.length+' 人按名次结算奖池（'+cupPrizeText24(q.prize24)+'）'
}
function cupNext24(){let s=cupSchedule24();s.next=Math.max(s.next+50,(Math.floor(G.year/50)+1)*50);s.reminded=0;cupWorld14=null;cupPrizeDraft24={stones:[0,0,0,0],ancients:[]}}
