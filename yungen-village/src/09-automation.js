// ==== 灵脉自动采集 & 多轮自动寻访招募天骄 ====
function toggleVeinAuto14(){G.veinAuto14=(G.veinAuto14===false);save(true);veinMenu14();note(G.veinAuto14?'已开启灵脉驻守自动采集':'已关闭自动采集，仅保留手动')}
function veinReserve14(i){if(i===3&&pioneerCore14())return 1;let living=G.people.filter(h=>!h.fallen),need=living.filter(h=>h.lv>=i+1&&h.sub<2).length;let planned=living.filter(h=>h.sub<2).map(subCost14).filter(r=>r.grade===i).reduce((n,r)=>n+r.qty,0);return Math.max(planned*2,[Math.max(1200,living.length*150,rankReserve27()+Math.max(240,living.length*45)),Math.max(100,need*44),Math.max(36,need*24),Math.max(8,need*12)][i])}
function autoMineTick14(){
  if(!G||G.veinAuto14===false)return;
  let guards=(G.veinGuards14||[]).filter(id=>canGuard14(G.people?.[id])).slice(0,4).map(id=>({id:'h'+id,kind:'hero'}));
  let machines=(G.puppets14||[]).map((p,j)=>({p,j})).filter(({p})=>p.job==='vein'&&(p.dur14??100)>0).slice(0,4).map(({p,j})=>({id:'p'+(p.uid14??j),kind:'puppet',realm:puppetRealm14(p)}));
  let workers=[...guards,...machines];syncStoneWallet14();
  // A depleted clan cannot permanently spare a miner. One idle member may briefly mine between excursions.
  if(!workers.length&&G.veinGuardTarget14>0&&G.people.filter(h=>!h.fallen).length<=3){
   let need=G.stoneWallet14[0]<90||G.people.some(h=>!h.fallen&&h.xp>=limit(h)&&(h.sub<2&&!canSubStone14(subCost14(h))||needsDew14(h)&&G.stoneWallet14[3]<1));
   let h=need&&G.people.find(h=>canGuard14(h)&&h.line==null&&!h.path.length&&h.mode!=='做工'&&h.mode!=='候队'&&!h.pillJob22);
   if(h)workers=[{id:'h'+h.i,kind:'hero',temporary:true}];
  }
  if(!workers.length)return;
  let v=G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};v.jobs22??={};
  for(let id of Object.keys(v.jobs22))if(!workers.some(w=>w.id===id)&&v.jobs22[id].until<=G.time)delete v.jobs22[id];
  let did=false,available=workers.filter(w=>(v.jobs22[w.id]?.until||0)<=G.time),cursor=v.cursor22??3;
  let baseShort=G.stoneWallet14[0]<Math.max(120,G.people.filter(h=>!h.fallen).length*35),priorityBase=baseShort&&((v.shift22||0)%3!==2);
  let layers=[0,1,2,3].filter(i=>veinUnlocked14(i)&&G.stoneWallet14[i]<veinReserve14(i)).sort((a,b)=>(pioneerCore14()&&G.stoneWallet14[3]<1?Number(b===3)-Number(a===3):0)||(priorityBase?Number(b===0)-Number(a===0):0)||((cursor-a+4)%4)-((cursor-b+4)%4));
  for(let i of layers){
    if(!available.length)break;
    let at=available.findIndex(w=>w.kind==='hero'||w.realm>=[0,1,3,pioneerCore14()?3:4][i]);if(at<0)continue;let worker=available[at],t=veinMiningTerms14(i,veinBonus14(worker.kind==='hero'?1:0,worker.kind==='puppet'?1:0));
    if(G.time-(v.last[i]??-999)<t.cd)continue;
    available.splice(at,1);v.shift22=(v.shift22||0)+1;v.jobs22[worker.id]={layer:i,until:G.time+t.cd};v.cursor22=(i+3)%4;
    v.last[i]=G.time;v.tries[i]=(v.tries[i]||0)+1;did=true;
    if(!veinMiningSuccess14(i,t,v))continue;
    let qty=veinMiningQty14(t);
    G.stoneWallet14??=[0,0,0,0];
    G.stoneWallet14[i]=(G.stoneWallet14[i]||0)+qty;
    G.cash=G.stoneWallet14.reduce((n,q,j)=>n+Math.max(0,q||0)*stoneValues14[j],0);
    syncStoneWallet14();
    v.total[i]=(v.total[i]||0)+qty;
  }
  if(did)save();
}
function autoRecruit14(rounds=10,minGrade=3){
 let required=minGrade>=4?2:1,cost=required===2?200:50,done=0,got=[],stopReason='';
 for(let r=0;r<Math.min(20,rounds);r++){
   if(occupiedNovices14()>=limitPeople()){stopReason='名额已满';break}
   if(!canSubStone14({grade:0,qty:45})){stopReason='初品灵石不足45，保留候选';break}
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
