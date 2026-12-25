// ==== 灵脉自动采集 & 多轮自动寻访招募天骄 ====
function toggleVeinAuto14(){G.veinAuto14=(G.veinAuto14===false);save(true);veinMenu14();note(G.veinAuto14?'已开启灵脉驻守自动采集':'已关闭自动采集，仅保留手动')}
function veinReserve14(i){let living=G.people.filter(h=>!h.fallen),need=living.filter(h=>h.lv>=i+1&&h.sub<2).length;return [Math.max(1200,living.length*150),Math.max(100,need*44),Math.max(36,need*24),Math.max(8,need*12)][i]}
function autoMineTick14(){
  if(!G||G.veinAuto14===false)return;
  let gv=(G.veinGuards14||[]).filter(id=>canGuard14(G.people?.[id])).length;
  let gp=(G.puppets14||[]).filter(p=>p.job==='vein'&&(p.dur14??100)>0).length;
  if(!gv&&!gp)return;
  syncStoneWallet14();
  let v=G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};
  let b=veinBonus14(),bonusCh=b.chance,cdScale=b.cdScale,yScale=b.yieldScale;
  let did=false;
  for(let i=3;i>=0;i--){
    if(!veinUnlocked14(i)||G.stoneWallet14[i]>=veinReserve14(i))continue;
    let cd=Math.max(2,veinCooldown14[i]*cdScale);
    if(G.time-(v.last[i]??-999)<cd)continue;
    v.last[i]=G.time;v.tries[i]=(v.tries[i]||0)+1;did=true;
    let ch=Math.min(98,veinChances14[i]+bonusCh);
    if(Math.random()*100>=ch)continue;
    let rng=[[50,80],[8,12],[2,4],[1,2]][i];
    let rawQty=rng[0]+Math.floor(Math.random()*(rng[1]-rng[0]+1));
    let qty=Math.max(1,Math.floor(rawQty*yScale+0.5));
    G.stoneWallet14??=[0,0,0,0];
    G.stoneWallet14[i]=(G.stoneWallet14[i]||0)+qty;
    G.cash=G.stoneWallet14.reduce((n,q,j)=>n+Math.max(0,q||0)*stoneValues14[j],0);
    syncStoneWallet14();
    v.total[i]=(v.total[i]||0)+qty;
    did=true;
  }
  if(did)save();
}
function autoRecruit14(rounds=10,minGrade=3){
 let required=minGrade>=4?2:1,cost=required===2?200:50,done=0,got=[],stopReason='';
 for(let r=0;r<Math.min(20,rounds);r++){
   if(occupiedNovices14()>=limitPeople()){stopReason='名额已满';break}
   if(G.cash<45){stopReason='灵石不足 45，保留候选';break}
   let candidates=(G.batch||[]).map((x,i)=>({i,t:geniusTier14(x.bio),sum:x.bio.bone+x.bio.mind})).filter(x=>x.t>=required).sort((a,b)=>b.t-a.t||b.sum-a.sum);
   // 已经出现的合格候选不重复收取气运；每次新的定向寻访只使用原50/200气运机制。
   if(!candidates.length){if(G.fortune19<cost){stopReason='气运不足 '+cost;break}seek19(cost);candidates=(G.batch||[]).map((x,i)=>({i,t:geniusTier14(x.bio),sum:x.bio.bone+x.bio.mind})).filter(x=>x.t>=required).sort((a,b)=>b.t-a.t||b.sum-a.sum)}
   if(!candidates.length){stopReason='未得到合格候选';break}
   let idx=candidates[0].i,b=G.batch[idx].bio,old=G.people.length;
   hire(idx);if(G.people.length<=old){stopReason='纳徒失败';break}
   done++;got.push(b.name+'（'+(geniusTier14(b)===2?'极品天骄':'天骄')+' · '+(b.bone+b.mind)+'）');
 }
 save(true);
 if(got.length){log('自动纳徒 · '+got.join('、'));panel('自动寻访战果',card('<b>召得 '+done+' 人</b>'+para(got.join('、'))+para('定向寻访每次 '+cost+' 气运；纳徒另需 45 灵石。')+(stopReason?para('停止：'+stopReason):''))+group(btn('返回寻访','recruit()',true)+btn('弟子名册','roster()')))}
 else{recruit();note(stopReason||'暂未寻得合格候选')}
}
