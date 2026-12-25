// ==== 开局天赐灵宝（自动配给灵根品阶最高的角色，老存档亦仅补发一次） ====
function grantStarterTreasure14(){
  if(!G||G.starterTreasure14||!G.people?.length)return;
  let cand=G.people.filter(h=>!h.fallen).sort((a,b)=>(b.bio?.grade||0)-(a.bio?.grade||0)||((b.bio?.bone||0)+(b.bio?.mind||0))-((a.bio?.bone||0)+(a.bio?.mind||0)))[0];
  if(!cand)return;
  G.starterTreasure14=true;
  let s=dropSet(),v=[3,12,5,6,2,1,3,7,1,4][0]*5;
  let e=stats({k:0,q:4,v,name:'太初护道灵宝',set:s,id:++G.gid,lock:true,starter14:true});
  e=fitWeapon(e,school(cand));
  cand.gear??=[];
  if(cand.gear[0])G.bag.push(cand.gear[0]);
  cand.gear[0]=e;
  G.star=cand.i;
  chapter(cand,'开局天降「'+e.name+'」护道');
  log('开局天赐 · 极品灵根 '+names(cand.i)+' 自动获赐灵宝「'+e.name+'」');
  try{note('天赐灵宝已配给 '+names(cand.i))}catch{}
  save(true);
}

try{G=JSON.parse(localStorage.getItem(key))}catch{}
if(!G)try{G=JSON.parse(localStorage.getItem('yun_seek18')||localStorage.getItem('yun_peak17')||localStorage.getItem('yun_feud16')||localStorage.getItem('yun_contend15')||localStorage.getItem('yun_scroll14')||localStorage.getItem('yun_script13')||localStorage.getItem('yun_fate12')||localStorage.getItem('yun_heir11')||localStorage.getItem('yun_hills10')||localStorage.getItem('yun_chronicles9')||localStorage.getItem('yun_lives8')||localStorage.getItem('yun_sky7')||localStorage.getItem('yungen_crafts_6')||localStorage.getItem('yungen_empires_5')||localStorage.getItem('yungen_legends_4'))}catch{};if(!G)loadLegacy();if(!G||!G.people)fresh();if(!G.fronts)upgrade();initialize();populate();migrateSky();awakenWorld();startStory();initRoam();syncTown();migrate13();F=G.fronts[0];syncHeroes();syncTown();init14();reconcileMates14();grantStarterTreasure14();home();restoreRift17();if(!spar15)restoreRiftBattle14();setInterval(save,4000);addEventListener('pagehide',()=>save(true));requestAnimationFrame(loop)
