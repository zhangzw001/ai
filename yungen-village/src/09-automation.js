// ==== 灵脉自动采集 & 多轮自动寻访招募天骄 ====
function toggleVeinAuto14(){G.veinAuto14=(G.veinAuto14===false);save(true);veinMenu14();note(G.veinAuto14?'已开启灵脉驻守自动采集':'已关闭自动采集，仅保留手动')}
function autoMineTick14(){
  if(!G||G.veinAuto14===false)return;
  let gv=(G.veinGuards14||[]).filter(id=>riftEligible14(G.people?.[id])).length;
  let gp=(G.puppets14||[]).filter(p=>p.job==='vein').length;
  if(!gv&&!gp)return;
  syncStoneWallet14();
  let v=G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};
  let b=veinBonus14(),bonusCh=b.chance,cdScale=b.cdScale,yScale=b.yieldScale;
  let did=false;
  for(let i=3;i>=0;i--){
    if(!veinUnlocked14(i))continue;
    let cd=Math.max(2,veinCooldown14[i]*cdScale);
    if(G.time-(v.last[i]??-999)<cd)continue;
    v.last[i]=G.time;v.tries[i]=(v.tries[i]||0)+1;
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
  if(G.novices.length>=limitPeople())return note('弟子已满，请先提升宗门等级');
  let done=0,got=[],stopReason='';
  for(let r=0;r<rounds;r++){
    if(G.novices.length>=limitPeople()){stopReason='名额已满';break}
    if(r>0||!G.batch){
      if(!pay(10,0)){stopReason='灵石不足（刷新需 10）';break}
      G.batch=[birth(),birth(),birth()];
    }
    done++;
    let bestIdx=-1,bestG=-1;
    for(let i=0;i<G.batch.length;i++){
      let b=G.batch[i]?.bio;
      if(b&&b.grade>=minGrade&&b.grade>bestG){bestG=b.grade;bestIdx=i}
    }
    if(bestIdx>=0){
      if((G.cash||0)<45){stopReason='发现天骄但灵石不足 45，已保留当前候选';break}
      let candName=G.batch[bestIdx].bio.name,candGrade=gradesR[bestG];
      hire(bestIdx);
      got.push(candName+'（'+candGrade+'）');
      if(minGrade>=4)break;
    }
  }
  save(true);
  if(got.length){
    log('自动寻访 · '+done+' 轮召得：'+got.join('、'));
    panel('自动寻访战果',card('<b>完成 '+done+' 轮 · 召得 '+got.length+' 人</b>'+para(got.join('、'))+(stopReason?para('结束原因：'+stopReason):''))+group(btn('返回寻访','recruit()',true)+btn('弟子名册','roster()')));
  }else{
    recruit();
    note('自动寻访 '+done+' 轮未遇'+(minGrade>=4?'天灵根':'天骄')+(stopReason?'（'+stopReason+'）':''));
  }
}

