// Three realm administration. Regional inventories remain on their original
// page object; common scrolls, insight, stones and relics are never duplicated.
const realmFocusNames34=['均衡经营','产业优先','历练优先'];
function realmLifeState34(){
 let s=G.realmLife34;
 if(!s||!Array.isArray(s.realms)){
  s=G.realmLife34={realms:Array.from({length:3},(_,p)=>({focus:0,chiefs:p===plane()?(G.staff||[]).map(i=>({i,g:G.people[i]?lifeGen14(G.people[i]):0})):[],made:0,last:'',majorNext:Math.ceil((G.year+1)/100)*100,major:null,majorDone:0,majorLost:0})),lastYear:-1};
 }
 return s;
}
function realmResidents34(p){return G.people.filter(h=>!h.fallen&&(h.world||0)===p&&remaining(h)>0)}
function realmChief34(hOrP,j){
 let p=typeof hOrP==='object'?(hOrP.world||0):hOrP;
 let ref=G.realmLife34?.realms?.[p]?.chiefs?.[j],good=h=>h&&!h.fallen&&(h.world||0)===p&&peak17(h)===j&&remaining(h)>0;
 let h=ref&&G.people[ref.i];
 if(good(h)&&lifeGen14(h)===ref.g)return h.i;
 if(!ref&&p===plane()&&good(G.people[G.staff?.[j]]))return G.staff[j];
 return realmResidents34(p).filter(good).sort((a,b)=>step11(b)-step11(a)||a.i-b.i)[0]?.i??-1;
}
function syncRealmChiefs34(){
 let cfg=realmLifeState34().realms[plane()];G.staff=[0,1,2].map(j=>realmChief34(plane(),j));
 cfg.chiefs=G.staff.map(i=>({i,g:G.people[i]?lifeGen14(G.people[i]):0}));
}
function setRealmChief34(p,j,i,g){
 let h=G.people[i];if(![0,1,2].includes(p)||p>G.open||![0,1,2].includes(j)||!h||h.fallen||(h.world||0)!==p||peak17(h)!==j||lifeGen14(h)!==g)return false;
 realmLifeState34().realms[p].chiefs[j]={i,g};if(p===plane())syncRealmChiefs34();save(true);return true;
}
function realmLifeChiefMenu34(p,j){
 if(p>G.open)return note('该界尚未开放');
 panel(planes[p]+' · '+peaks17[j][2]+'任峰主',realmResidents34(p).filter(h=>peak17(h)===j).map(h=>card(names(h.i)+' · '+stage(h)+btn(realmChief34(p,j)===h.i?'现任':'任命','realmLifeChiefPick34('+[p,j,h.i,lifeGen14(h)]+')',realmChief34(p,j)===h.i))).join('')+btn('返回','realmLifeMenu34('+p+')'));
}
function realmLifeChiefPick34(p,j,i,g){if(!setRealmChief34(p,j,i,g))return note('修士身份、界域或峰籍已变更');realmLifeMenu34(p)}
function realmLifeFocus34(p,n){if(![0,1,2].includes(p)||p>G.open||![0,1,2].includes(n))return;realmLifeState34().realms[p].focus=n;save();realmLifeMenu34(p)}
function realmHousekeeping34(){
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let d=rankRegion27(p),living=realmResidents34(p);if(!d||!living.length)continue;
  // Same twelve-second administrative cycle as the original visible realm.
  G.scroll+=2+(d.zone===2?4:0);d.herb+=d.zone===0?2:0;
  for(let j of [0,2]){
   let h=G.people[realmChief34(p,j)];if(!canTakeTask14(h))continue;
   if(j===0)G.scroll+=1+h.lv;else d.herb+=1+Math.floor(h.lv/2);
  }
  for(let [j,n] of G.novices.entries()){
   let h=G.people[j+6];if(!h||(h.world||0)!==p||!canTakeTask14(h))continue;
   let good=v=>v!==h&&canTakeTask14(v)&&step11(v)>step11(h)&&G.novices.filter((q,k)=>q.teacher===v.i&&k!==j&&!G.people[k+6]?.fallen&&(G.people[k+6]?.world||0)===p&&step11(G.people[k+6])<step11(v)).length<3;
   let m=G.people[n.teacher];if(!living.includes(m)||!good(m))m=living.filter(good).sort((a,b)=>step11(b)-step11(a)||a.i-b.i)[0];
   if(m){n.teacher=m.i;n.xp+=3+m.lv+(n.gift===m.i%3?2:0);m.merit=(m.merit||0)+2;gain(m,1)}else{n.teacher=-1;n.xp++}
   let count=1+n.rank+(n.job===n.gift?1:0);if(n.job===0)G.scroll+=count;if(n.job===2)d.herb+=count;
  }
 }
}
function realmTerritory34(){
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let d=rankRegion27(p),owners=p===plane()?G.over.owners:d?.owners;if(!d||!owners||!realmResidents34(p).length)continue;
  owners.forEach((n,i)=>{if(n)return;d.goods[i%3]++;switch(i){case 0:G.scroll+=5;break;case 1:G.insight+=3;break;case 2:G.over.shard+=3;break;case 3:d.fame+=3;break;case 5:d.herb+=10;break;case 6:d.ore+=6;break;case 7:d.herb+=6;break;case 8:d.core+=3}});
 }
}
function realmWorkSupply34(d,j){
 if(!Number.isInteger(j)||j<0||j>=trades.length)return -1;
 let seen=new Set();while(!seen.has(j)){seen.add(j);let miss=needs[j].find(k=>!(d.stock?.[k]>0));if(miss==null)return j;j=miss}
 return -1;
}
function realmWorkBusy34(h){return !!h?.realmWork34||!!h?.realmJourney34}
function realmWorkRecord34(h,p,j,end){h.realmWork34={p,j,end,g:lifeGen14(h)};h.task=j;h.mode='做工';h.path=[];h.pending=null;h.timer=Math.max(.05,end-G.time);G.queue=G.queue.filter(i=>i!==h.i);}
function captureRealmWork34(p){
 for(let h of realmResidents34(p))if(h.mode==='做工'&&!h.realmWork34&&!h.realmJourney34&&Number.isInteger(h.task)&&h.task>=0&&h.task<trades.length&&h.line==null)
  realmWorkRecord34(h,p,h.task,G.time+Math.max(.05,h.timer||.05));
}
function startRealmWork34(h){
 let p=h.world||0,d=rankRegion27(p),cfg=realmLifeState34().realms[p];if(!d||p===plane()||!canTakeTask14(h)||h.life?.policy===2||G.focus.includes(h.i)||trialReady(h))return false;
 // Reserve an actual available expedition pool. Producers and extra residents
 // can work; healthy combat candidates aren't removed before their next hunt.
 let explicit=h.life?.locked||h.life?.policy===1;
 let candidates=realmResidents34(p).filter(u=>patrolEligible23(u,p)&&G.time-(u.lastPatrol22??-999)>=20);
 if(!explicit&&G.auto&&(cfg.focus===2||candidates.includes(h)&&candidates.length>=3))return false;
 if(!explicit&&G.auto&&cfg.focus===0&&realmResidents34(p).filter(u=>!u.life?.locked&&u.life?.policy!==1&&cap11(u)>=[0,12,25][p]).length>=3&&G.time-(h.lastPatrol22??-999)>=17)return false;
 let life=h.life;if(life.energy<35){life.energy=100;life.food=Math.max(70,life.food);h.remoteIdleAt23=G.time+3;return false;}
 let want=life.locked?h.bio.trade:cfg.focus===1?[0,8,10,19][life.runs%4]:h.bio.trade;
 let j=realmWorkSupply34(d,want);if(j<0)return false;
 for(let k of needs[j])if(!(d.stock[k]>0))return false;
 needs[j].forEach(k=>d.stock[k]--);let duration=5.6-(life.joy>=85?.5:0)-(temper(h)===0?1:0)-Math.min(1,life.xp[j]*.08);
 realmWorkRecord34(h,p,j,G.time+duration);save();return true;
}
function realmCraftCivil34(h,d){
 if(!wearing(h,h.ancient)||catalog[h.ancient]?.t)return;
 let a=catalog[h.ancient].gift;if(a.war||a.j!==0)return;
 let n=a.amount;switch(a.k){case 0:G.insight+=n;break;case 1:d.herb+=n;break;case 2:G.quench+=n;break;case 3:d.core+=n;break;case 4:G.scroll+=n;break;case 5:h.sigil.heat=Math.min(100,h.sigil.heat+n);h.life.energy=Math.min(100,h.life.energy+n);break;case 6:G.pills[3]+=n;break;case 7:G.runes[roll(4)]+=n;break;case 8:G.jade+=n;break;case 9:d.ore+=n;break}
 G.echo12??={};G.echo12[h.ancient]=(G.echo12[h.ancient]||0)+1;
}
function finishRealmWork34(h,jb){
 let p=jb.p,j=jb.j,d=rankRegion27(p),u=h.life;
 if(!d||!Number.isInteger(j)||j<0||j>=trades.length)return;
 let n=qty[j]+(peak17(h)===1?Math.ceil(G.peaks17[1]/2):0)+(h.blood===5?1:0)+Math.min(3,Math.floor(u.xp[j]/4))+(has(h,17)?1:0);
 if(has(h,({0:12,1:1,5:4,9:19,10:18,12:13,20:23})[j]))n*=2;
 realmCraftCivil34(h,d);if(special13(h,"万窍织念录"))G.insight++;if(roll(100)<sectBuff13(h,9))n*=2;n=rankCraftYield27(h,n);
 u.xp[j]++;u.runs++;u.energy=Math.max(0,u.energy-18);u.joy=Math.max(0,u.joy-6);u.food=Math.max(0,u.food-22);d.stock[j]+=n;d.made[j]+=n;
 initLifeStone14();G.salesL+=7+Math.min(10,u.xp[j])+(has(h,20)?5:0);G.tallies[j]++;
 if(has(h,5)&&!roll(6))G.over.shard++;
 let actions=[()=>d.herb+=3,()=>d.herb+=2,()=>d.ore+=2,()=>G.runes[roll(4)]++,()=>d.gate=Math.min(100,d.gate+5),()=>G.pills[3]++,()=>u.food=100,()=>u.joy=100,()=>d.ore+=3,()=>d.ore+=2,()=>d.core++,()=>d.core++,()=>G.insight+=3,()=>realmResidents34(p).forEach(v=>{if(v.hp)patchHP13(v,15)}),()=>G.insight+=2,()=>G.quench+=2,()=>G.insight+=2,()=>G.quench+=2,()=>G.insight++,()=>G.scroll+=5,()=>{d.tracks??=[];let k=p*10+d.zone;d.tracks[k]=(d.tracks[k]||0)+1},()=>G.scroll+=8];
 actions[j]();if(j===19)gain(h,8);if(j===10&&roll(100)<(has(h,18)?15:3))G.jade++;
 let cfg=realmLifeState34().realms[p];cfg.made++;cfg.last='第 '+G.year+' 年 · '+names(h.i)+' '+goodsL[j]+' +'+n;u.notes.unshift(Math.floor(G.time)+'秒　'+cfg.last);u.notes.length=Math.min(8,u.notes.length);d.workLog??=[];d.workLog.unshift(cfg.last);d.workLog.length=Math.min(18,d.workLog.length);
 delete h.realmWork34;h.mode=p===plane()?'闲逛':'本界休整';h.timer=.2;h.remoteIdleAt23=G.time+2;
 if(p===plane())practiceCraft(h,j); // local automatic recipes use their own actual inventory; background produces workshop goods.
 save();
}
function realmWorkTick34(){
 for(let h of G.people){let j=h.realmWork34;if(!j)continue;
  if(h.fallen||lifeGen14(h)!==j.g||(h.world||0)!==j.p||h.deep19||h.rolling||injured(h)||h.line!=null||h.pillJob22){delete h.realmWork34;if(!h.fallen&&h.mode==='做工')h.mode=j.p===plane()?'闲逛':'本界休整';continue;}
  if(G.time>=j.end)finishRealmWork34(h,j);else{h.mode='做工';h.path=[];h.timer=Math.max(.05,j.end-G.time)}
 }
}
function realmLifeMenu34(p=plane()){
 if(![0,1,2].includes(p))p=plane();let s=realmLifeState34().realms[p],d=rankRegion27(p),living=realmResidents34(p);
 panel('三界宗门经营 · '+planes[p],group(planes.map((v,j)=>btn(v+(j>G.open?' · 未开':''),'realmLifeMenu34('+j+')',j===p)).join(''))+
 card('<b>'+d.sect+' · '+grades[d.grade]+'</b>'+para(living.length+' 名本界在世修士 · '+charts[p][0][d.zone]+' · '+(p===plane()?'当前视角':'独立后台经营'))+para('本界库存：灵草 '+d.herb+' · 玄铁 '+d.ore+' · 妖核 '+d.core+'；典籍 '+G.scroll+' · 参悟 '+G.insight+' · 灵髓 '+G.jade+' · 淬砂 '+G.quench+' · 灵石 '+G.cash+' 为三界共有。')+para('后台按实际本界修士、已扣原料和工期产出，行会/矿产不新生灵石；切换视角也不会重复产出。峰设施等级沿用全宗已升级记录。'))+
 (p>G.open?para('待修士真正飞升后开设此界分宗。'):group(realmFocusNames34.map((n,j)=>btn(n,'realmLifeFocus34('+p+','+j+')',s.focus===j)).join(''))+
 [0,1,2].map(j=>card('<b>'+peaks17[j][2]+' · '+(G.people[realmChief34(p,j)]?names(realmChief34(p,j)):'暂无峰主')+'</b>'+para('本界峰籍弟子 '+living.filter(h=>peak17(h)===j).length)+btn('任命本界峰主','realmLifeChiefMenu34('+p+','+j+')'))).join('')+
 card('<b>晋升目标</b>'+para(rankPatrolText25(p))+group(btn('本界历练','patrolOverview23()')+btn('查看本界晋升资料','realmLifeRank34('+p+')',true)))+
 card('<b>实际工坊流水 · 后台累计 '+s.made+' 批</b>'+para(s.last||'暂未完成后台批次')+living.filter(h=>h.realmWork34).map(h=>para(names(h.i)+' · '+goodsL[h.realmWork34.j]+' · 剩余 '+Math.max(0,Math.ceil(h.realmWork34.end-G.time))+'秒')).join('')+'<details><summary>本界百业库存</summary>'+goodsL.map((n,j)=>para(n+' × '+(d.stock?.[j]||0)+' · 累计 '+(d.made?.[j]||0))).join('')+'</details>')+
 group(btn('百年千年机缘','realmEventsMenu34('+p+')',true)+btn('前往此界地图','shiftTo('+p+')')+btn('弟子排班','peopleMenu()')))+btn('返回宗务','hub()'));
}
function realmLifeRank34(p){if(p!==plane()){shiftTo(p);return}sect()}
// Ordinary opportunities now advance on each opened realm's game clock.
function realmOrdinaryState34(p=plane()){
 G.worldEvents14??={};
 return G.worldEvents14[p]??={next:G.year,active:null};
}
function realmEventPeer34(p,rank){
 let pool=G.npcs15.filter(n=>(n.world||0)===p&&!n.fallen&&remaining(n)>0&&step11(n)<=rank&&(!p||n.id>=288));
 if(!p){let local=pool.filter(n=>Math.floor(n.id/48)===G.area14);if(local.length)pool=local;}
 return pool[roll(pool.length)]||null;
}
function realmEventPeerWin34(p,e,title){
 let n=G.npcs15[e.peer];if(!n||n.fallen||lifeGen14(n)!==e.gen||(n.world||0)!==p||remaining(n)<=0)return;
 let ids=codex13.filter(a=>a.rank<=Math.min(step11(n),e.rank)&&!n.scrolls.includes(a.id));if(ids.length)peerLearn15(n,ids[roll(ids.length)].id);
 chron15(n,'先得'+title+'机缘');news15(planes[p]+' · '+n.name+'取得'+title+'遗宝');
}
function realmOrdinaryTick34(){
 let old=G.over.event;
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let existed=!!G.worldEvents14?.[p],s=realmOrdinaryState34(p),d=rankRegion27(p),e=s.active;
  if(e&&G.year>=e.until){if(stories[e.kind])realmEventPeerWin34(p,e,stories[e.kind][0]);s.active=null;s.next=G.year+30+roll(51)}
  let residents=realmResidents34(p);
  if(!s.active&&G.year>=s.next&&residents.length){
   let rank=Math.min([14,26,35][p],Math.max(...residents.map(step11))),n=realmEventPeer34(p,rank),kind=!existed&&p===plane()&&Number.isInteger(old)&&stories[old]?old:roll(stories.length);
   s.active={kind,world:p,zone:d?.zone||0,rank,peer:n?.id,gen:n?lifeGen14(n):0,who:n?.name||'本界古遗址',start:G.year,until:G.year+8+roll(8)};
   news15(planes[p]+' · '+s.active.who+'传来'+stories[kind][0]+'消息');
  }
 }
 G.over.event=realmOrdinaryState34().active?.kind??null;
}
const realmMajorKinds34=[
 {name:'古仙遗府',paths:['参悟石壁','深入藏宝室'],book:true},
 {name:'异虫秘巢',paths:['寻灵髓泉','追踪异虫巢'],bug:true},
 {name:'沉星灵矿',paths:['勘测矿脉','探险古矿井'],mineral:true},
 {name:'外宗求援',paths:['护送受伤者','共破残阵'],friend:true}
];
function realmMajorType34(e){return realmMajorKinds34[e.kind]||realmMajorKinds34[0]}
function realmMajorName34(e){return (e.grand?'千年 · ':'百年 · ')+realmMajorType34(e).name}
function realmMajorEligible34(h,p,e){return !!h&&!h.fallen&&(h.world||0)===p&&remaining(h)>10&&step11(h)>=e.rank&&canTakeTask14(h)&&free19(h)&&!G.focus.includes(h.i)&&h.hp>=hpmax(h)*.65&&!trialReady(h)}
function realmJourneyHero34(p,e){let h=G.people[e.i];return h&&!h.fallen&&lifeGen14(h)===e.g&&(h.world||0)===p&&step11(h)>=e.rank?h:null}
function realmReleaseJourney34(h,e){
 if(h?.realmJourney34?.id!==e.id)return;
 delete h.realmJourney34;if(!h.fallen&&!injured(h)&&['机缘远行','机缘待命'].includes(h.mode)){h.mode=(h.world||0)===plane()?'闲逛':'本界休整';h.timer=.3;h.remoteIdleAt23=G.time+.3;}
}
function realmMajorFinish34(p,s,e,win,msg){
 let h=G.people[e.i];realmReleaseJourney34(h,e);s.major=null;s.majorNext=Math.max(s.majorNext||0,Math.ceil((G.year+1)/100)*100);
 if(win)s.majorDone++;else s.majorLost++;s.majorLast='第 '+G.year+' 年 · '+realmMajorName34(e)+' · '+msg;
 news15(planes[p]+' · '+s.majorLast);
 if(h&&!h.fallen&&lifeGen14(h)===e.g)chapter(h,s.majorLast);
 save();
}
function realmMajorReward34(p,s,e,h){
 let d=rankRegion27(p),a=realmMajorType34(e),lv=Math.floor(e.rank/3),x=e.grand?3:1,path=e.route===1,scale=(1+lv)*x;
 let success=!path||roll(100)<Math.min(95,58+Math.floor(h.bio.mind/5)+Math.min(20,(step11(h)-e.rank)*5));
 if(!success){h.hp=Math.max(1,Math.round(hpmax(h)*.2));h.restUntil=G.time+6*(2+lv);h.mode='养伤';realmEventPeerWin34(p,e,realmMajorName34(e));return realmMajorFinish34(p,s,e,false,'冒险失败 · 归峰疗伤 '+(2+lv)+' 年，外宗先得遗藏')}
 // Every reward is paid once by the actual expedition result. No stones are
 // minted, no direct breakthrough, no duplicate unique named treasure.
 let text=[];d.herb+=5*scale;d.ore+=3*scale;d.core+=2*scale;G.jade+=scale;G.quench+=2*scale;G.insight+=4*scale;G.scroll+=8*scale;
 text.push('灵草 '+5*scale+' · 玄铁 '+3*scale+' · 妖核 '+2*scale+' · 灵髓 '+scale+' · 淬砂 '+2*scale+' · 典籍 '+8*scale);
 if(a.book||e.grand){
  let id=pick14(1,e.rank,Math.max(0,lv*3-3));if(id!=null&&receive14(id,{source:realmMajorName34(e),rank:e.rank}))text.push('功法 '+books[id]);
 }
 if(a.bug&&path){let k=p*10+roll(10),v=G.bugs17[k]||0;if(v<5){G.bugs17[k]=v+1;text.push('异虫 '+insects17[k]+' +1星')}else{G.jade+=scale;text.push('满星异虫转化额外灵髓 '+scale)}}
 if(a.mineral&&path){d.goods[2]+=scale; text.push(charts[p][4][2]+' ×'+scale)}
 if(a.friend){let n=G.npcs15[e.peer];if(n&&lifeGen14(n)===e.gen&&(n.world||0)===p){let msg=realmEventFriend34(p,n,h);if(msg)text.push(msg.replace(/^；/,''))}}
 if(path&&e.grand&&roll(100)<25){let tier=lv>=8&&roll(100)<12?2:1,idList=catalog.filter(a=>a.t===tier&&a.p===p&&!worldUniqueOwned28(a.id));if(idList.length){let a=idList[roll(idList.length)];G.hoard[a.id]=1;text.push(a.name);wonder(h,a.name,3+tier,9,'千年重宝出世','由实名修士取回，万宝录唯一')}}
 realmMajorFinish34(p,s,e,true,text.join(' · '));
}
function realmMajorTick34(){
 let state=realmLifeState34();
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  let s=state.realms[p],e=s.major,people=realmResidents34(p);
  if(e){
   let h=realmJourneyHero34(p,e);
   if(G.year>=e.until||e.phase!=='offer'&&!h){realmEventPeerWin34(p,e,realmMajorName34(e));realmMajorFinish34(p,s,e,false,'限期未完成 · 外宗取走机缘');continue;}
   if(e.phase==='scout'&&G.year>=e.end){h.mode='机缘待命';e.phase='choice';e.end=0; s.majorLast='第 '+G.year+' 年 · '+names(h.i)+' 勘察完成，待选择路线';save();continue;}
   if(e.phase==='venture'&&G.year>=e.end){realmMajorReward34(p,s,e,h);continue;}
  }else if(people.length&&G.year>=s.majorNext){
   let milestone=Math.floor(G.year/100)*100||100,grand=milestone%1000===0;
   let maxRank=Math.min([14,26,35][p],Math.max(...people.map(step11))),rank=Math.max(Math.floor(maxRank/3)*3,maxRank-1),n=realmEventPeer34(p,rank);
   s.majorNext=Math.ceil((G.year+1)/100)*100;
   s.major={id:p+':'+G.year,kind:roll(realmMajorKinds34.length),grand,rank,phase:'offer',start:G.year,until:G.year+(grand?48:28),peer:n?.id,gen:n?lifeGen14(n):0,who:n?.name||'无人占得'};
   news15(planes[p]+' · '+realmMajorName34(s.major)+' 出现，须派遣合阶弟子勘察');save();
  }
 }
}
function realmMajorSend34(p,i,g,id,path=-1){
 let s=realmLifeState34().realms[p],e=s?.major,h=G.people[i],d=rankRegion27(p);
 let held=h&&h.realmJourney34?.id===id&&e?.phase==='choice'&&path>=0&&!h.fallen&&(h.world||0)===p&&!injured(h)&&!h.rolling&&!h.deep19&&h.line==null&&step11(h)>=e.rank;
 if(!e||e.id!==id||G.year>=e.until||!held&&!realmMajorEligible34(h,p,e)||lifeGen14(h)!==g||!d)return note('机缘、界域或修士状态已改变');
 let lv=Math.floor(e.rank/3),scale=e.grand?2:1,years,cost;
 if(path===-1){if(e.phase!=='offer')return;years=2+Math.floor(lv/3);cost=(4+lv)*scale}
 else{if(e.phase!=='choice'||e.i!==i||e.g!==g||![0,1].includes(path))return;years=(path===0?3:6)+Math.floor(lv/2);cost=(path===0?5+lv:10+2*lv)*scale}
 if(d.herb<cost||remaining(h)<=years||G.year+years>=e.until)return note('本界灵草、剩余寿元或机缘限期不足');
 d.herb-=cost;e.i=i;e.g=g;e.end=G.year+years;e.phase=path===-1?'scout':'venture';e.route=path;
 h.realmJourney34={id,p,g};h.mode='机缘远行';h.path=[];h.pending=null;h.timer=1;G.queue=G.queue.filter(j=>j!==i);save(true);realmEventsMenu34(p);
}
function realmEventsMenu34(p=plane()){
 if(![0,1,2].includes(p)||p>G.open)return note('本界尚未开放');
 realmOrdinaryTick34();realmMajorTick34();
 let s=realmLifeState34().realms[p],e=s.major,normal=realmOrdinaryState34(p).active,a=e&&realmMajorType34(e);
 let details=e?card('<b>'+realmMajorName34(e)+'</b>'+para(level11(e.rank)+'期及以上合阶修士 · 第 '+e.until+' 年失效 · 对手 '+e.who)+
 (e.phase==='offer'?para('第一阶段：派遣实名修士勘察，消耗本界灵草 '+(4+Math.floor(e.rank/3))*(e.grand?2:1)+'，耗时 '+(2+Math.floor(Math.floor(e.rank/3)/3))+' 年。')+
 realmResidents34(p).filter(h=>step11(h)>=e.rank).map(h=>card(names(h.i)+' · '+stage(h)+(realmMajorEligible34(h,p,e)?btn('派遣勘察','realmMajorSend34('+[p,h.i,lifeGen14(h),"'"+e.id+"'"].join(',')+')',true):para('需健康空闲、余寿充足且境界相符')))).join(''):
 e.phase==='scout'||e.phase==='venture'?para('实名执行：'+names(e.i)+' · '+(e.phase==='scout'?'勘察':'深入机缘')+' · 剩 '+Math.max(0,e.end-G.year)+' 年'):
 para('第二阶段：'+names(e.i)+' 已完成勘察，选择保守或冒险路线。保守收获基础材料，冒险耗更多灵草和时间，可能失手受伤；千年冒险有极小概率发现本界唯一重宝。')+group(a.paths.map((n,j)=>btn(n+' · '+(j?'冒险':'保守'),'realmMajorSend34('+[p,e.i,e.g,"'"+e.id+"'",j].join(',')+')',j===0)).join('')))):card('尚无百年/千年机缘 · 下一次约第 '+s.majorNext+' 年');
 panel(planes[p]+' · 百年千年机缘',group(planes.map((v,j)=>j<=G.open?btn(v,'realmEventsMenu34('+j+')',p===j):'').join(''))+card('<b>普通奇遇</b>'+para(normal?stories[normal.kind][0]+' · 余 '+(normal.until-G.year)+' 年':'暂无普通奇遇 · 第 '+realmOrdinaryState34(p).next+' 年后')+(normal?btn('查看本界普通奇遇',p===plane()?'fortune()':'realmOrdinaryMenu34('+p+')',true):''))+details+para('已完成 '+s.majorDone+' 次 · 失去 '+s.majorLost+' 次')+para(s.majorLast||'')+group((e?btn('放弃本次机缘',"realmMajorAbandon34("+p+",'"+e.id+"')"):'')+btn('返回三界经营','realmLifeMenu34('+p+')')+btn('返回宗门','closePanel()')));
}
function realmOrdinaryMenu34(p=plane()){
 if(![0,1,2].includes(p)||p>G.open)return note('本界尚未开放');realmOrdinaryTick34();
 let s=realmOrdinaryState34(p),e=s.active,a=e&&stories[e.kind],eligible=e&&realmResidents34(p).some(h=>step11(h)>=e.rank);
 panel(planes[p]+' · 山野奇遇',(a?card('<b>'+a[0]+'</b>'+para(charts[p][0][e.zone]+' · '+e.who+' · '+level11(e.rank)+'期')+para('第 '+e.until+' 年失效（余 '+(e.until-G.year)+' 年）。若失约外宗先取。任选一项，另有机会获同境功法。')+(eligible?a.slice(1).map((v,k)=>group(btn(v,p===plane()?'resolveLuck('+k+')':'resolveRealmLuck34('+p+','+k+','+e.start+')',!k))).join(''):para('须本界实际在世合阶弟子'))):para('下一次奇遇约第 '+s.next+' 年。'))+btn('百年千年机缘','realmEventsMenu34('+p+')',true));
}
function resolveRealmLuck34(p,k,start=null){
 if(![0,1].includes(k)||p>G.open)return;
 let st=realmOrdinaryState34(p),e=st.active,d=rankRegion27(p);
 if(!e||e.world!==p||G.year>=e.until||start!=null&&start!==e.start||!realmResidents34(p).some(h=>step11(h)>=e.rank))return note('奇遇已失效，或本界无合阶修士');
 switch(e.kind){case 0:if(k)d.herb+=8;else{if(d.herb<3)return note('本界灵草不足');d.herb-=3;d.tracks[p*10]=(d.tracks[p*10]||0)+1}break;case 1:k?G.scroll+=12:G.insight+=6;break;case 2:k?G.runes[0]+=3:d.ore+=9;break;case 3:if(k)d.herb+=12;else{if(!pay(100,0))return;G.over.shard+=4}break;case 4:k?d.core+=5:G.jade+=2;break;
 case 5:k?G.scroll+=20:G.insight+=15;break;case 6:if(k)d.ore+=8;else{if(d.herb<5)return note('本界灵草不足');d.herb-=5;d.fame+=15}break;case 7:if(k)G.quench+=4;else pages14()[Math.floor(e.rank/3)]+=2;break;case 8:k?d.core+=8:d.fame+=10;break;case 9:if(k)d.tracks[p*10]=(d.tracks[p*10]||0)+2;else d.herb+=10;break;}
 let n=G.npcs15[e.peer],friend='';if(n&&lifeGen14(n)===e.gen&&(n.world||0)===p&&!n.fallen){chron15(n,'与本宗分享'+stories[e.kind][0]);friend=realmEventFriend34(p,n)}
 if(roll(100)<35)unlock14(1,e.rank,'奇遇');shard14(1,p);
 st.active=null;st.next=G.year+30+roll(51);if(p===plane()){G.over.event=null;$('luck').textContent='奇遇'}save(true);closePanel();note('奇遇奖励已入库'+friend);
}
function realmEventFriend34(p,n,chosen=null){
 if(!n||n.fallen||G.npcs15[n.id]!==n||(n.world||0)!==p||n.rest>0||n.study19!=null||remaining(n)<=0)return '';
 if(p===plane()&&!chosen)return realmAffinityEvent23(n);
 let h=chosen||realmResidents34(p).filter(h=>!h.deep19&&!injured(h)&&!h.rolling&&h.hp>0&&Math.abs(h.lv-n.lv)<=2&&realmAffinity23(h,n)<100&&G.year>=(h.affinityNext23||0)&&G.year>=(realmAffinityRecord23(h,n)?.next||0)).sort((a,b)=>Math.abs(a.lv-n.lv)-Math.abs(b.lv-n.lv))[0];
 if(!h||h.fallen||Math.abs(h.lv-n.lv)>2||G.year<(h.affinityNext23||0)||G.year<(realmAffinityRecord23(h,n)?.next||0))return '';
 let r=realmAffinityRecord23(h,n,true),old=realmAffinity23(h,n);r.score=Math.min(100,old+Math.max(4,12-Math.abs(h.lv-n.lv)*4));r.visits=(r.visits||0)+1;r.next=G.year+10;h.affinityNext23=G.year+5;
 let msg='奇遇结交 · 好感 +'+(r.score-old)+'（'+r.score+'/100）';r.last='第'+G.year+'年 · '+msg;chapter(h,'与'+n.name+' · '+msg);chron15(n,'与'+names(h.i)+' · '+msg);return '；'+names(h.i)+'结交'+n.name;
}
function realmMajorAbandon34(p,id){
 let s=realmLifeState34().realms[p],e=s?.major;if(!e||e.id!==id)return;
 realmEventPeerWin34(p,e,realmMajorName34(e));realmMajorFinish34(p,s,e,false,'主动放弃，已投入材料不返还');realmEventsMenu34(p);
}
function realmLifeTick34(){
 let s=realmLifeState34();
 for(let h of G.people){let j=h.realmJourney34;if(j&&(!s.realms[j.p]?.major||s.realms[j.p].major.id!==j.id||lifeGen14(h)!==j.g||h.fallen)){delete h.realmJourney34;if(!h.fallen&&['机缘远行','机缘待命'].includes(h.mode))h.mode='闲逛'}
  if(!h.fallen&&(h.world||0)!==plane()&&h.mode==='做工'&&!h.realmWork34&&!h.realmJourney34&&Number.isInteger(h.task)&&h.line==null)realmWorkRecord34(h,h.world||0,h.task,G.time+Math.max(.05,h.timer||.05));
  if(!h.fallen&&(h.world||0)!==plane()&&h.mode==='赴工'&&!h.realmWork34){h.mode='本界休整';h.path=[];h.pending=null;}
 }
 realmWorkTick34();
 if(s.lastYear!==G.year){s.lastYear=G.year;realmOrdinaryTick34();realmMajorTick34()}
}
