// Personal, generation-scoped acquaintances in all three worlds.
// Progress and cooldowns are per disciple across all contacts, not per menu/visit. No new stones are created.
function realmAffinityRef23(h,n){return lifeGen14(h)+':'+n.id+':'+lifeGen14(n)}
function realmAffinityRecord23(h,n,create=false){
 if(!h||!n||!Number.isInteger(n.id)||n.id<0||G.npcs15[n.id]!==n)return null;
 if(!h.affinity23||typeof h.affinity23!=='object'||Array.isArray(h.affinity23)){if(!create)return null;h.affinity23={}}
 let key=realmAffinityRef23(h,n),r=h.affinity23[key];
 if(!r&&create)r=h.affinity23[key]={score:0,next:0,visits:0,last:'尚未谋面'};
 return r||null
}
function realmAffinity23(h,n){return Math.max(0,Math.min(100,Number(realmAffinityRecord23(h,n)?.score)||0))}
function realmAffinityLabel23(score){return score>=90?'生死之交':score>=70?'莫逆之交':score>=40?'知己':score>=15?'相识':score>0?'初识':'陌生'}
function realmAffinityMax23(n){return Math.max(0,...G.people.filter(h=>!h.fallen).map(h=>realmAffinity23(h,n)))}
function realmAffinityBlock23(h,n,context='visit'){
 if(!h||!n||h.fallen||n.fallen||G.npcs15[n.id]!==n||remaining(h)<=0||remaining(n)<=0)return '此世已终结';
 if((h.world||0)!==(n.world||0)||plane()!==(n.world||0)||G.open<(n.world||0))return '须亲临同一界域';
 if(context==='auction'&&(typeof marketAttends24!=='function'||!marketAttends24(n)))return '对方已离开本场拍卖会';
 if(context==='auction'&&(typeof marketLocalAttends24==='function'&&!marketLocalAttends24(h)))return '本宗弟子尚未报名或已离席';
 if(h.realmJourney34||h.deep19||h.rolling||injured(h)||h.hp<=0||n.rest>0||n.study19!=null)return '双方须健康且非闭关，待出关或疗伤后再访';
 if(riftActive14||spar15||modal==='cup')return '须先结束当前斗法页面';
 let r=realmAffinityRecord23(h,n);
 if(context==='auction'){
  if(realmAffinity23(h,n)>=marketGreetCap24(h,n))return Math.abs(h.lv-n.lv)>2?'境界悬殊，仅可礼貌相识至15好感；缩小境界差后再深交':'好感已满';
  if(G.year<(r?.auctionNext24||0))return '本人与其的会场结交冷却：第 '+r.auctionNext24+' 年';
  if(marketGreetLeft24(h)<=0)return '本场结交次数已用完（每名弟子2次）';
  return '';
 }
 if(Math.abs(h.lv-n.lv)>2)return '境界相差过大，暂无机缘';
 let until=Math.max(h.affinityNext23||0,r?.next||0);
 if(G.year<until)return '下次寻访：第 '+until+' 年';
 return '';
}
// Auction courtesies do not spend ordinary seeking cooldown or award cultivation/books.
function marketGreetState24(h){
 let s=typeof marketSession24==='function'?marketSession24():null,round=s?.round??Math.floor(G.year/10),gen=lifeGen14(h),world=plane(),r=h.marketGreet24;
 return r&&r.round===round&&r.gen===gen&&r.world===world?r:{round,gen,world,used:0};
}
function marketGreetLeft24(h){return Math.max(0,2-(marketGreetState24(h).used||0))}
function marketGreetUse24(h){let r=marketGreetState24(h);r.used=(r.used||0)+1;h.marketGreet24=r}
function marketGreetGain24(h,n){return [10,8,5][Math.abs(h.lv-n.lv)]??3}
function marketGreetCap24(h,n){return Math.abs(h.lv-n.lv)>2?15:100}
function marketGreetIncrease24(h,n,score,amount=marketGreetGain24(h,n)){return Math.max(score,Math.min(marketGreetCap24(h,n),score+amount))}
function auctionAffinitySuccess24(h,n,kind='会场结交',amount=marketGreetGain24(h,n)){
 let r=realmAffinityRecord23(h,n,true),before=realmAffinity23(h,n);
 r.score=marketGreetIncrease24(h,n,before,amount);r.auctionNext24=G.year+10;r.visits=(r.visits||0)+1;marketGreetUse24(h);
 let msg=kind+'成功 · '+names(h.i)+' 与 '+n.name+' · 好感 +'+(r.score-before)+'（'+before+' → '+r.score+'/100）';
 r.last='第'+G.year+'年 · '+msg;chapter(h,msg);chron15(n,msg);return msg;
}
function affinityBusy24(h){return !socialReady14(h)||!free19(h)||h.bindPending13||h.mode==='做工'||h.path?.length}
function realmAffinityChance23(h,n){let d=Math.abs(h.lv-n.lv),score=realmAffinity23(h,n);return Math.min(95,[75,48,18][d]+Math.floor(score/4)+(h.bio.grade>=3?5:0))}
function realmAffinityVisit23(i,id,gen,gift=false,automatic=false,heroGen=undefined,context='visit'){
 let h=G.people[i],n=G.npcs15[id];
 if(!n||lifeGen14(n)!==gen||!h||(heroGen!=null&&lifeGen14(h)!==heroGen))return automatic?false:note('缘分已变，请重新查看生平');
 let block=realmAffinityBlock23(h,n,context);if(block)return automatic?false:note(block);
 if(context==='auction'){
  if(gift)return note('会场只需当面或传讯结交，无需馈赠');
  let msg=auctionAffinitySuccess24(h,n);save(true);if(!automatic){auctionAffinityMenu24(id,gen);note(msg)}return true;
 }
 let cost=3+h.lv;
 if(gift&&(!realmAffinity23(h,n)||G.scroll<cost||realmAffinity23(h,n)>=100))return note('须已相识且好感未满，并备足典籍');
 let r=realmAffinityRecord23(h,n,true),before=realmAffinity23(h,n),gap=Math.abs(h.lv-n.lv);
 h.affinityNext23=G.year+5;r.next=G.year+10;r.visits=(r.visits||0)+1;
 let ok=gift||roll(100)<realmAffinityChance23(h,n),msg;
 if(!ok){msg='寻访未遇或无缘论道';}
 else{
  if(gift)G.scroll-=cost;
  let add=gift?8:[12,8,4][gap]+roll(4);
  r.score=Math.min(100,before+add);msg=(gift?'赠典籍':'机缘论道')+' · 好感 +'+(r.score-before)+'（'+r.score+'/100）';
  if(!gift&&gap<=1&&!affinityBusy24(h)){
   // Modest progress, strictly capped at the disciple's current cultivation limit.
   let xp=Math.min(Math.max(0,limit(h)-h.xp),Math.max(1,Math.floor(limit(h)*(r.score>=40?.012:.005))));
   h.xp+=xp;if(xp)msg+=' · 修为 +'+xp;
   // Learning comes from the NPC's real library; never above the recipient's actual realm.
   if(r.score>=70&&G.year>=(h.affinityBookAt23||0)){
    let ids=n.scrolls.filter(j=>codex13[j]&&!known14(j)&&codex13[j].rank<=step11(h)&&codex13[j].rank<=step11(n));
    let j=ids.sort((x,y)=>codex13[y].rank-codex13[x].rank)[0];
    if(j!=null&&receive14(j,{source:'知己授法',rank:Math.min(step11(h),step11(n)),peer:n.id,gen:lifeGen14(n)})){h.affinityBookAt23=G.year+30;msg+=' · 获授《'+books[j]+'》'}
   }
  }
 }
 r.last='第'+G.year+'年 · '+msg;
 chapter(h,'与'+n.name+' · '+msg);chron15(n,'与'+names(h.i)+' · '+msg);
 save(true);if(!automatic){if(context==='auction')auctionAffinityMenu24(id,gen);else if(id<288)outsider15(id,i);else realmPeerBio14(id);note(msg)}return ok;
}
function realmAffinityTick23(){
 // Preserve actual contacts through ascension, but discard old lives/retired NPC generations.
 for(let h of G.people)if(h.affinity23&&typeof h.affinity23==='object'){
  for(let k of Object.keys(h.affinity23)){let [hg,id,ng]=k.split(':').map(Number),n=G.npcs15[id];if(hg!==lifeGen14(h)||!n||ng!==lifeGen14(n))delete h.affinity23[k]}
 }
 if(G.year%5!==0)return;
 let candidates=[];
 let peers=plane()?G.npcs15.filter(n=>n.world===plane()):G.npcs15.slice((G.area14||0)*48,((G.area14||0)+1)*48);
 for(let h of G.people)for(let n of peers)if(!realmAffinityBlock23(h,n))candidates.push([h,n]);
 if(!candidates.length||roll(100)>=55)return;
 // Prefer familiar contacts sometimes, also leave room for chance encounters.
 let known=candidates.filter(([h,n])=>realmAffinity23(h,n)>0&&realmAffinity23(h,n)<100);
 let pool=known.length&&roll(100)<65?known:candidates.filter(([h,n])=>realmAffinity23(h,n)<100);
 if(!pool.length)return;let [h,n]=pool[roll(pool.length)];realmAffinityVisit23(h.i,n.id,lifeGen14(n),false,true,lifeGen14(h));
}
function realmAffinityPanel23(n,context='visit'){
 if(context==='auction')return auctionGreetRows24(n);
 let same=G.people.filter(h=>!h.fallen&&((h.world||0)===(n.world||0)||realmAffinity23(h,n)>0));
 return card('<b>机缘结交 · 好感度</b>'+para('0 陌生 · 15 相识 · 40 知己 · 70 莫逆 · 90 生死之交。每名弟子5年寻访一次，同一人10年一次；相差两个大境界只能结交；相差不超过一个大境界且空闲才可论道增修为，70好感有机会获授合阶功法。健康忙碌者可通过传讯建立情谊，不打断工作、历练或扣战斗资源。')+(!same.length?para('尚无弟子亲临此界。'):'')+
 same.map(h=>{let score=realmAffinity23(h,n),r=realmAffinityRecord23(h,n),block=realmAffinityBlock23(h,n,context),args=[h.i,n.id,lifeGen14(n)],hg=lifeGen14(h),suffix=context==='auction'?",\'auction\'":'',cmd='realmAffinityVisit23('+args+',false,false,'+hg+suffix+')';
 return '<div class=row><b>'+names(h.i)+' · '+stage(h)+'</b><small>'+realmAffinityLabel23(score)+' '+score+'/100</small></div>'+track(score,100)+(r?.last?para(r.last):'')+para(Math.abs(h.lv-n.lv)===2?'当前仅可结交；境界差缩至一境后解锁修为与授法。':Math.abs(h.lv-n.lv)<=1&&affinityBusy24(h)?'当前正在忙碌，本次只结交，不获得修为或授法。':Math.abs(h.lv-n.lv)<=1&&score===100?'好感已满，手动寻访仍有论道、合阶授法机会。':Math.abs(h.lv-n.lv)<=1?'当前境界符合论道条件。':'境界相差过大。')+(block?para(block):group(btn((affinityBusy24(h)?'传讯结交 · ':'寻访论道 · ')+realmAffinityChance23(h,n)+'%',''+cmd,true)+(score>0&&score<100?btn('馈赠典籍 ×'+(3+h.lv),'realmAffinityVisit23('+args+',true,false,'+hg+suffix+')') :'')));
 }).join(''))
}

// A successfully resolved existing regional encounter can create a real relationship with its named NPC.
function realmAffinityEvent23(n){
 if(!n||G.npcs15[n.id]!==n)return '';
 let h=G.people.filter(h=>!realmAffinityBlock23(h,n)&&realmAffinity23(h,n)<100).sort((a,b)=>Math.abs(a.lv-n.lv)-Math.abs(b.lv-n.lv)||realmAffinity23(b,n)-realmAffinity23(a,n))[0];
 if(!h)return '';
 let r=realmAffinityRecord23(h,n,true),old=realmAffinity23(h,n);
 r.score=Math.min(100,old+Math.max(4,12-Math.abs(h.lv-n.lv)*4));r.visits=(r.visits||0)+1;r.next=G.year+10;h.affinityNext23=G.year+5;
 let msg='奇遇结交 · 好感 +'+(r.score-old)+'（'+r.score+'/100）';r.last='第'+G.year+'年 · '+msg;
 chapter(h,'与'+n.name+' · '+msg);chron15(n,'与'+names(h.i)+' · '+msg);return '；'+names(h.i)+'结交'+n.name
}
function realmContacts23(i){
 let h=G.people[i];if(!h||h.fallen)return peopleMenu();
 let rows=G.npcs15.filter(n=>realmAffinity23(h,n)>0).sort((a,b)=>realmAffinity23(h,b)-realmAffinity23(h,a));
 panel(names(i)+' · 结交录',para('同一人跨界飞升仍保留情谊；坐化、转世或继任后不继承前世好感。')+(rows.length?rows.map(n=>{let score=realmAffinity23(h,n);return card('<b>'+n.name+' · '+n.sect+'</b>'+para(planes[n.world]+' · '+stage(n)+' · '+realmAffinityLabel23(score)+' '+score+'/100')+track(score,100)+para(realmAffinityRecord23(h,n).last)+btn('生平 / 寻访',(n.id<288?'outsider15(':'realmPeerBio14(')+n.id+')'))}).join(''):para('尚无三界知交，可前往本界寻访，也可能于山野奇遇结识。'))+group(btn('人界六州','provinces14()')+btn('本界外宗','realmPeers14('+(h.world||0)+')')+btn('弟子详情','profile('+i+',3)')))
}

function auctionGreetRows24(n){
 let rows=G.people.filter(h=>!h.fallen&&((h.world||0)===(n.world||0)||realmAffinity23(h,n)>0));
 return card('<b>本场结交 · 每名弟子2次</b>'+para('合法会面必定增加好感，同一对修士十年一次。境界相差超过两个大境界仅可礼貌相识（好感上限15），其余可正常结交，但只增情谊，不赠修为或功法。与寻访共用好感记录，普通寻访概率及冷却独立。')+(!rows.length?para('本宗尚无本界在世弟子。'):'')+rows.map(h=>{
  let score=realmAffinity23(h,n),r=realmAffinityRecord23(h,n),block=realmAffinityBlock23(h,n,'auction'),gain=marketGreetIncrease24(h,n,score)-score,args=[h.i,n.id,lifeGen14(n)];
  return '<div class=row><b>'+names(h.i)+' · '+stage(h)+'</b><small>'+realmAffinityLabel23(score)+' '+score+'/100</small></div>'+track(score,100)+(r?.last?para(r.last):'')+para('本场剩余 '+marketGreetLeft24(h)+' 次 · '+(affinityBusy24(h)?'传讯委托':'本人参与'))+(block?para('暂不可结交：'+block):btn('确认结交 · 好感 +'+gain,'realmAffinityVisit23('+args+',false,false,'+lifeGen14(h)+",'auction')",true))
 }).join(''))
}

// Auction uses the same generation, world and cooldown record, never a separate farm.
function auctionAffinityPanel24(n){
 if(!n||G.npcs15[n.id]!==n||typeof marketAttends24!=='function'||!marketAttends24(n))return '';
 return btn('结交 / 选弟子 · 最高好感 '+realmAffinityMax23(n),'auctionAffinityMenu24('+n.id+','+lifeGen14(n)+')',true)
}
function auctionAffinityMenu24(id,gen){
 let n=G.npcs15[id];if(!n||lifeGen14(n)!==gen||typeof marketAttends24!=='function'||!marketAttends24(n))return note('对方已离开本场拍卖会');
 panel('拍卖会结交 · '+n.name,card('<b>'+n.sect+' · '+stage(n)+'</b>'+para('本场修士传讯相识；确认结交必定提升好感，不因重新打开会场重置。'))+realmAffinityPanel23(n,'auction')+group(btn('返回出席名册','marketAttendees24()')+btn('返回拍卖','auction()')))
}
function auctionAffinityTrade24(h,n){
 if(!h||!n||realmAffinityBlock23(h,n,'auction'))return false;
 auctionAffinitySuccess24(h,n,'公平交易',3);return true;
}
