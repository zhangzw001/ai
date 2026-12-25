// Combined build: every adjacent major realm gap, maximized unlocked sect perks,
// highest legal ordinary equipment, all three learned scriptures and a bound high treasure.
// No test bypasses the same production combat adapters that field, cup, duel and rift use.
const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(2037);
g.run('G.auto=false;G.grade=5;G.maxGrade12=5;G.link14=true;G.tech=[8,8,8];G.relic=[6,6,6];G.pages.forEach(d=>{if(d){d.grade=5;d.tech=[8,8,8];d.relic=[6,6,6]}});G.people.forEach(h=>{h.fallen=false;h.rolling=null;h.restUntil=0;h.deep19=null;h.line=null;h.path=[]});var lo=G.people[0],hi=G.people[1],qarand_28=Math.random;Math.random=()=>.99;');
for(let lv=0;lv<11;lv++){
 g.run(`lo.lv=${lv};lo.sub=2;lo.world=lo.lv<5?0:lo.lv<9?1:2;hi.lv=${lv+1};hi.sub=0;hi.world=hi.lv<5?0:hi.lv<9?1:2;lo.bio.grade=4;lo.bio.bone=99;lo.bio.mind=99;lo.skills={};hi.skills={};
 for(let k=0;k<3;k++){let a=codex13.filter(a=>a.slot===k&&a.rank<=step11(lo)).sort((a,b)=>b.rank-a.rank)[0];G.shelf14[a.id]='测试图鉴';lo.skills[a.id]=5;set14(lo,k,a.id)}
 var qabestQ_28=[0,1,2,3,4,5,6].filter(q=>gearMinLv22({q})<=lo.lv).at(-1);lo.gear=Array.from({length:10},(_,k)=>createItem(k,qabestQ_28));hi.gear=[];
 var qarelic_28=catalog.find(a=>a.t===2&&a.k===school(lo))||catalog.find(a=>a.t===1&&a.k===school(lo));
 lo.ancient=qarelic_28.id;G.hoard[qarelic_28.id]=1;lo.sigil={bound:true,dur:100,heat:100,days:180,loss:0};hi.ancient=null;lo.hp=hpmax(lo);hi.hp=hpmax(hi);lo.mp=maxi15(lo);lo.sp=mind15(lo);hi.mp=maxi15(hi);hi.sp=mind15(hi);
 F=G.fronts[0];F.kind=0;F.enemyLv=hi.lv;F.enemyRank=step11(hi);F.team=[0];F.mob=[{type:2,hp:hpmax(hi),max:hpmax(hi)}];F.stun=F.break=F.shield=0;lo.next15=4;var qaOldMp28=lo.mp,qaOldSp28=lo.sp,qaAct28=invoke15(lo)`);
 assert(g.run('builds14(lo).every(id=>lo.skills[id]===5&&codex13[id].rank<=step11(lo))'));
 assert(g.run('qaAct28.power===0&&lo.mp===qaOldMp28&&lo.sp===qaOldSp28&&F.stun===0&&F.break===0&&!strikeOK(lo,F)'));
 assert(g.run('outgoing13(lo,Number.MAX_SAFE_INTEGER,F)===0'));
 assert(g.run('riftAttackPower14(lo,riftZones14.find(z=>z.baseLv===hi.lv))===0'));
 g.run('var d=duelState15(local14(0),local14(1));d.cmd=4;d.turn=0;var qaTargetHp28=d.hp[1],qaCasterMp28=d.pair[0].mp,qaCasterSp28=d.pair[0].sp;strike15(d)');
 assert(g.run('d.hp[1]===qaTargetHp28&&d.pair[0].mp===qaCasterMp28&&d.pair[0].sp===qaCasterSp28&&d.last.n===0'));
 g.run('G.cup={ids:[0,1],next:[],log:[],index:0};match();G.cup.turn=0;cupStep(.3)');
 assert(g.run('G.cup.duo[1].hp===G.cup.duo[1].max'));
 // At the same actual realm the fully grown build is allowed to cast and deal real damage.
 g.run('F.enemyLv=lo.lv;F.enemyRank=step11(lo);F.stun=F.break=F.shield=0;lo.mp=maxi15(lo);lo.sp=mind15(lo);lo.next15=4;qaOldMp28=lo.mp;qaOldSp28=lo.sp;qaAct28=invoke15(lo)');
 assert(g.run('qaAct28.power>0&&lo.mp<qaOldMp28&&lo.sp<qaOldSp28&&outgoing13(lo,60,F)>0'));
 assert(g.run('riftAttackPower14(lo,riftZones14.find(z=>z.baseLv===lo.lv))>0'));
}
console.log('PASS 满宗门+满三卷+最高可用装备+本命高阶宝组合，全部11个相邻大境界在野外、切磋、大比、秘境零越境伤害/扣费/控制，同境实效正常');
