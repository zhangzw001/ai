// 私产：以入门弟子序号和轮回世代分账。只允许从持有者钱包划转，不凭空增加灵石。
function personalKey24(h){return h&&Number.isInteger(h.i)?'disciple:'+h.i+':'+lifeGen14(h):null}
function personalState24(){return G.personal24??={accounts:{},lastYear:-1,cursor:0}}
function personalResolve24(keyOrHero){
 let key=typeof keyOrHero==='string'?keyOrHero:personalKey24(keyOrHero),m=/^disciple:(\d+):(\d+)$/.exec(key||'');if(!m)return null;
 let h=G.people[Number(m[1])],gen=Number(m[2]);if(!h||!Number.isSafeInteger(gen)||gen>lifeGen14(h)||key!=='disciple:'+h.i+':'+gen)return null;
 return {key,h,current:gen===lifeGen14(h)&&!h.fallen,gen}
}
function personalAccount24(keyOrHero){
 let r=personalResolve24(keyOrHero);if(!r)return null;
 let a=personalState24().accounts[r.key];
 if(!a){a=personalState24().accounts[r.key]={name:r.gen===lifeGen14(r.h)?names(r.h.i):'弟子 '+(r.h.i+1)+' 前世',wallet:[0,0,0,0],items:[],log:[],runs:r.h.life?.runs||0,battles:r.h.battles||0}}
 a.wallet??=[0,0,0,0];a.items??=[];a.log??=[];return a
}
function personalWallet24(keyOrHero){return personalAccount24(keyOrHero)?.wallet||[0,0,0,0]}
function personalItems24(keyOrHero){return personalAccount24(keyOrHero)?.items||[]}
function personalGear24(keyOrHero){return personalItems24(keyOrHero)}
function personalAccountName24(key){let r=personalResolve24(key),a=personalAccount24(key);return a?a.name+' · 第'+(r.gen+1)+'世'+(r.current?'':'（遗产）'):'未知账户'}
function personalValidAmount24(grade,qty){return Number.isInteger(grade)&&grade>=0&&grade<4&&Number.isSafeInteger(qty)&&qty>0}
function personalRecord24(a,grade,delta,why){a.log.unshift({year:G.year,grade,delta,why});a.log.length=Math.min(40,a.log.length)}
function personalDebit24(keyOrHero,grade,qty,why='私产支出'){
 let r=personalResolve24(keyOrHero);if(!r?.current||!personalValidAmount24(grade,qty))return false;
 let a=personalAccount24(r.key);if(a.wallet[grade]<qty)return false;a.wallet[grade]-=qty;personalRecord24(a,grade,-qty,why);return true
}
function personalCredit24(keyOrHero,grade,qty,why='私产入账'){
 let a=personalAccount24(keyOrHero);if(!a||!personalValidAmount24(grade,qty)||!Number.isSafeInteger(a.wallet[grade]+qty))return false;
 a.wallet[grade]+=qty;personalRecord24(a,grade,qty,why);return true
}
function personalTotal24(){return Object.values(personalState24().accounts).reduce((n,a)=>n+(a.wallet||[]).reduce((s,q,j)=>s+q*stoneValues14[j],0),0)}
function personalReserve24(grade){
 let req=G.people.filter(h=>!h.fallen&&h.sub<2).map(subCost14).filter(r=>r.grade===grade).reduce((m,r)=>Math.max(m,r.qty),0);
 return Math.max([40,12,6,1][grade],req)
}
function personalSectCredit24(grade,qty){G.stoneWallet14[grade]+=qty;G.cash=G.stoneWallet14.reduce((s,n,j)=>s+n*stoneValues14[j],0)}
function personalGrant24(h,grade,qty,why='宗门拨付'){
 if(!personalResolve24(h)?.current||!personalValidAmount24(grade,qty))return false;
 syncStoneWallet14();if(G.stoneWallet14[grade]-qty<personalReserve24(grade))return false;
 if(!takeSubStone14({grade,qty}))return false;
 if(!personalCredit24(h,grade,qty,why)){personalSectCredit24(grade,qty);return false}return true
}
function personalReturn24(h,grade,qty){
 syncStoneWallet14();if(!personalDebit24(h,grade,qty,'自愿回缴宗门'))return false;personalSectCredit24(grade,qty);return true
}
function personalClaim24(key){
 let r=personalResolve24(key),a=personalAccount24(key);if(!r||r.current||!a)return false;
 syncStoneWallet14();let did=false;
 for(let j=0;j<4;j++){let q=a.wallet[j];if(!q)continue;a.wallet[j]=0;personalSectCredit24(j,q);personalRecord24(a,j,-q,'遗产归宗');did=true}return did
}
function personalAnnual24(){
 let p=personalState24();if(p.lastYear===G.year)return;p.lastYear=G.year;
 let living=G.people.filter(h=>!h.fallen),budget=24;if(!living.length)return;
 syncStoneWallet14();let reserve=Math.max(personalReserve24(0),Math.min(200,Math.ceil(veinReserve14(0)*.15)),fundingGoal29());budget=Math.min(budget,Math.max(0,G.stoneWallet14[0]-reserve));
 for(let k=0;k<living.length;k++){
  let h=living[(p.cursor+k)%living.length],a=personalAccount24(h),runs=h.life?.runs||0,battles=h.battles||0;
  let contribution=Math.max(0,runs-a.runs)+Math.max(0,battles-a.battles)+Number(veinGuardBusy14(h)||puppetBusy14(h));
  a.runs=runs;a.battles=battles;
  let qty=Math.min(budget,4,1+Math.min(3,contribution));if(qty&&personalGrant24(h,0,qty,contribution?'年度贡献津贴':'年度弟子津贴'))budget-=qty
 }
 p.cursor=(p.cursor+1)%living.length
}
function personalStoneText24(wallet){return stoneNames14.map((n,i)=>n+' ×'+(wallet[i]||0)).join(' · ')}
function personalHandIn24(key,id){
 let r=personalResolve24(key),a=personalAccount24(key);if(!r||!a)return false;
 let at=a.items.findIndex(e=>e.id===id);if(at<0||G.bag.length>=72)return false;
 let e=a.items[at];if(!e||e.bound||e.lock||pending(e))return false;
 a.items.splice(at,1);delete e.personalOwner24;G.bag.push(e);G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q);return true
}
function personalHandInUI24(key,id){
 if(!personalHandIn24(key,id))return note('法器锁定、绑定或宗门宝库已满；未移动或熔炼');
 save(true);let r=personalResolve24(key);if(r.current)personalMenu24(r.h.i);else personalEstates24();note('法器已原样归入宗门宝库')
}
// Personal purchases are usable equipment, not just merchandise. Removing/replacing
// equipped private items returns them to their same-generation account.
function returnPersonalGear24(h,e){
 if(!e)return;
 if(e.personalOwner24===personalKey24(h)){let items=personalGear24(h);if(!items.some(v=>v.id===e.id))items.push(e)}
 else{delete e.personalOwner24;G.bag.push(e)}
}
function equipPersonalGear24(i,id){
 let h=G.people[i],items=personalItems24(h),j=items.findIndex(e=>e.id===id),e=items[j];
 if(!h||!e||!canWear(h,e)||!canChangeGear22(h)||e.lock||e.bound||pending(e))return note('须归峰、法器合阶且未锁定');
 let old=h.gear?.[e.k];if(old&&(old.lock||pending(old)))return note('原法器须先解锁或处理候选');
 if(old&&old.personalOwner24!==personalKey24(h)&&G.bag.length>=72)return note('宗门宝库已满，先腾出公库原法器的空间');
 items.splice(j,1);e.personalOwner24=personalKey24(h);h.gear[e.k]=e;returnPersonalGear24(h,old);
 if(h.keep15)delete h.keep15[e.k];h.hp=Math.min(h.hp,hpmax(h));save(true);personalMenu24(i);note('已装备私人法器；卸下将返还个人储物袋')
}
function personalGearCards24(key){
 let items=personalItems24(key),r=personalResolve24(key);
 return items.length?items.map(e=>card(itemText(e)+(r?.current?gearPreview33(r.h,e):'')+(e.lock||e.bound||pending(e)?para('锁定 / 绑定 / 待处理，保留原账户'):group((r?.current&&canWear(r.h,e)?btn('装备 · '+ratingDeltaText33(gearRatingDelta33(r.h,e)),'equipPersonalGear24('+r.h.i+','+e.id+')',true):'')+btn('交归宗门',"personalHandInUI24('"+key+"',"+e.id+")"))))).join(''):para('暂无私人法器')
}
function personalMenu24(i){
 let h=G.people[i];if(!h||h.fallen)return personalEstates24();
 let a=personalAccount24(h);syncStoneWallet14();panel(names(i)+' · 私人灵石',card('<b>独立个人账户</b>'+para(personalStoneText24(a.wallet))+para('第 '+(lifeGen14(h)+1)+' 世 · 宗门钱包与个人钱包分别记账。年度津贴按本年生产、历练与驻守贡献，从宗门矿石余额真实拨付。每人年度1–4初品、全宗最多24初品；自动多留一份经营储备，余额不足则不拨付。')+group(btn('拍卖会个人交易','marketPersonalMenu24('+i+','+lifeGen14(h)+')',true)+btn('遗产管理','personalEstates24()')+btn('返回人物','profile('+i+')')))+card('<b>宗门钱包</b>'+para(personalStoneText24(G.stoneWallet14))+para('拨付后保留突破所需各品阶最低库存，不拆高阶。')+stoneNames14.map((name,j)=>card('<b>'+name+'</b> · 宗门保留 '+personalReserve24(j)+group(btn('拨付 1','personalTransferUI24('+i+','+j+',1,true)',G.stoneWallet14[j]>personalReserve24(j))+btn('拨付 10','personalTransferUI24('+i+','+j+',10,true)',G.stoneWallet14[j]>=personalReserve24(j)+10)+btn('回缴 1','personalTransferUI24('+i+','+j+',1,false)',a.wallet[j]>=1)+btn('回缴 10','personalTransferUI24('+i+','+j+',10,false)',a.wallet[j]>=10)))).join(''))+card('<b>私人储物袋</b>'+personalGearCards24(personalKey24(h)))+card('<b>私人古宝</b>'+privateAncientCards24(personalKey24(h)))+card('<b>最近私产流水</b>'+(a.log.length?a.log.slice(0,15).map(x=>para(x.year+' 年 · '+x.why+' '+(x.delta>0?'+':'')+x.delta+' '+stoneNames14[x.grade])).join(''):para('暂无流水'))))
}
function personalTransferUI24(i,grade,qty,out){let h=G.people[i];if(!h||h.fallen)return;let ok=out?personalGrant24(h,grade,qty):personalReturn24(h,grade,qty);if(!ok)return note('余额不足或将低于宗门突破储备');save(true);personalMenu24(i);note(out?'已拨至个人钱包':'已回缴宗门')}
function personalRoster24(){
 syncStoneWallet14();let live=G.people.filter(h=>!h.fallen),wallet=[0,0,0,0];for(let h of live)personalWallet24(h).forEach((v,j)=>wallet[j]+=v);
 panel('弟子私产总览',card('<b>宗门公库</b>'+para(personalStoneText24(G.stoneWallet14))+para('在世个人账户合计：'+personalStoneText24(wallet))+para('全部世代私产折算 '+personalTotal24()+' 初品（不计托管竞价）；与宗门灵石独立。')+group(btn('私人遗产','personalEstates24()')+btn('拍卖会','auction()',true)+btn('返回宗门','hub()')))+live.sort((a,b)=>personalWallet24(b).reduce((n,q,j)=>n+q*stoneValues14[j],0)-personalWallet24(a).reduce((n,q,j)=>n+q*stoneValues14[j],0)).map(h=>card('<b>'+names(h.i)+' · '+stage(h)+' · '+planes[h.world||0]+'</b>'+para(personalStoneText24(personalWallet24(h)))+para('私人法器 '+personalItems24(h).length+' 件 · 私人古宝 '+Object.values(personalAccount24(h).ancients||{}).reduce((n,q)=>n+q,0)+' 件')+btn('管理私产','personalMenu24('+h.i+')',true))).join(''))
}
function personalEstates24(){
 let rows=Object.entries(personalState24().accounts).filter(([key,a])=>!personalResolve24(key)?.current&&(a.wallet.some(q=>q>0)||a.items?.length||Object.values(a.ancients||{}).some(n=>n>0)));
 panel('私人遗产 · 世代分账',para('转世、夺舍与后人不继承旧世余额。坐化或陨落后仍保留原世账户，拍卖未结款项可继续归入原账户。宗门可领取余额；未结算资金不会丢失。')+(rows.length?rows.map(([key,a])=>card('<b>'+personalAccountName24(key)+'</b>'+para(personalStoneText24(a.wallet))+para('私人法器 '+a.items.length+' 件')+personalGearCards24(key)+privateAncientCards24(key)+(a.wallet.some(n=>n>0)?btn('领取这笔遗产',"personalClaimUI24('"+key+"')",true):''))).join(''):para('暂无遗产'))+group(btn('返回宗门','hub()')))
}
function personalClaimUI24(key){if(personalClaim24(key)){save(true);note('已归宗，未结款仍保留原世账户')}personalEstates24()}
