const clans=splitWords('青鸾 玄武 金乌 白泽 螭龙 苍鹿'),bloodEffects=['修行 +15%','气血 +25','攻击 +5','额外寿元 15 年','技能 +10','做工增产 1']
function soul(h){h.blood??=(h.bio.root+h.i)%6;h.rounds??=0;h.lineage??=[];h.extraYears??=0}
const spanYears=h=>[100,220,520,1000,2000,3200,5200,7600,8000,16000,32000,64000][h.lv]+(h.blood==3?15:0)+(h.extraYears||0),remaining=h=>spanYears(h)-h.bio.age
// 道侣由社会生活推进：本宗身份用弟子编号+世数，外宗身份用NPC编号+代数，避免继任者继承婚姻。
function lifeGen14(h){return h.i!=null?(h.rounds||0):(h.gen||0)}
function mateRef14(h){return {kind:h.i!=null?'home':'peer',id:h.i!=null?h.i:h.id,gen:lifeGen14(h)}}
function resolveMateRef14(ref){if(!ref)return null;let h=ref.kind==='home'?G.people[ref.id]:ref.kind==='peer'?G.npcs15?.[ref.id]:null;return h&&lifeGen14(h)===ref.gen?h:null}
function sameMateRef14(a,b){return !!a&&!!b&&a.kind===b.kind&&a.id===b.id&&a.gen===b.gen}
function rawMate14(h){if(h.partner14)return resolveMateRef14(h.partner14);return h.i!=null&&h.mate!=null?G.people[h.mate]:null}
function spouse14(h){if(!h||h.fallen)return null;let m=rawMate14(h);return m&&m!==h&&!m.fallen&&rawMate14(m)===h?m:null}
function spouseName14(h){return h.i!=null?names(h.i):h.name}
function spouseSect14(h){return h.i!=null?G.sect:h.sect}
function spouseText14(h){let m=spouse14(h);return m?'道侣 '+spouseName14(m)+' · '+(m.i!=null?'本宗':m.sect)+' · 同心 '+(h.bond||1):'未结缘 · 自主寻觅'}
function bondLog14(h,msg){if(h.i!=null)chapter(h,msg);else chron15(h,msg)}
function unlinkMate14(h,reason='情缘已尽'){
 let m=rawMate14(h),reciprocal=m&&rawMate14(m)===h;
 if(reciprocal){delete m.partner14;delete m.mate;delete m.bond;m.matchAfter14=G.year+8;if(!m.fallen)bondLog14(m,'与'+spouseName14(h)+' '+reason)}
 delete h.partner14;delete h.mate;delete h.bond;h.matchAfter14=G.year+8;
}
function reconcileMates14(){
 let all=[...G.people,...(G.npcs15||[])];
 // 旧档双方数值 mate 互认即保留；失效、孤立、跨世记录及时清理，不误认外宗继任者。
 for(let h of all)if(h.partner14||h.mate!=null){let m=spouse14(h);if(!m)unlinkMate14(h);else {h.partner14=mateRef14(m);if(h.i!=null&&m.i!=null)h.mate=m.i;else delete h.mate;h.bond=Math.max(1,Math.min(10,h.bond||1))}}
}
function socialReady14(h){return !!h&&!h.fallen&&h.hp>0&&!h.deep19&&!injured(h)&&!h.rolling&&!h.pillJob22&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&h.line==null&&h.mode!=='返村'}
function matchReady14(h){return !!h&&!h.fallen&&h.bio.age>=18&&remaining(h)>12&&!spouse14(h)&&G.year>=(h.matchAfter14||0)&&(h.i!=null?socialReady14(h):(h.rest||0)<=0&&h.study19==null)}
function closeKin14(a,b){let ar=mateRef14(a),br=mateRef14(b),ap=a.ancestors14||a.parents14||[],bp=b.ancestors14||b.parents14||[];return ap.some(ref=>sameMateRef14(ref,br))||bp.some(ref=>sameMateRef14(ref,ar))||ap.some(x=>bp.some(y=>sameMateRef14(x,y)))}
function matchCompatible14(a,b){return a!==b&&!closeKin14(a,b)&&matchReady14(a)&&matchReady14(b)&&(a.world||0)===(b.world||0)&&Math.abs(a.lv-b.lv)<=1&&Math.abs(a.bio.age-b.bio.age)<=Math.max(50,30+Math.max(a.lv,b.lv)*65,Math.min(spanYears(a),spanYears(b))*.18)}
function matchScore14(a,b){return 100-Math.abs(a.bio.age-b.bio.age)/(1+Math.max(a.lv,b.lv)*.4)-Math.abs(a.lv-b.lv)*12+(a.i!=null&&b.i!=null?((a.life.friends[b.i]||0)+(b.life.friends[a.i]||0))/2:0)+(a.i!=null&&b.i==null?(b.id>=288?realmAffinity23(a,b)*.6:G.treat14?.[b.id>>3]?30:0):0)}
function formMate14(a,b){if(!matchCompatible14(a,b))return false;
 a.partner14=mateRef14(b);b.partner14=mateRef14(a);a.bond=b.bond=1;a.mateYear14=b.mateYear14=G.year;
 if(a.i!=null&&b.i!=null){a.mate=b.i;b.mate=a.i}else{delete a.mate;delete b.mate}
 bondLog14(a,'与'+spouseSect14(b)+' · '+spouseName14(b)+'结为道侣');bondLog14(b,'与'+spouseSect14(a)+' · '+spouseName14(a)+'结为道侣');news15(spouseSect14(a)+' · '+spouseName14(a)+' 与 '+spouseSect14(b)+' · '+spouseName14(b)+'结缘');return true
}
function annualMates14(){
 reconcileMates14();if(G.year%5!==0)return;
 let living=G.people.filter(matchReady14),peers=G.npcs15||[],localArea=G.area14||0;
 // 每十年优先一次外宗结缘；同州或盟宗、无敌对恩怨。同门则择最相投者。
 if(G.year%10===5){let pair=null,score=-Infinity;for(let h of living)for(let n of peers)if(n.id>=288?(n.world||0)===(h.world||0):(n.id/48|0)===localArea||G.treat14?.[n.id>>3])if(grudge16(n.id>>3)<30&&matchCompatible14(h,n)){let q=matchScore14(h,n);if(q>score){pair=[h,n];score=q}}if(pair)formMate14(...pair)}
 let pair=null,score=-Infinity;for(let i=0;i<living.length;i++)for(let j=i+1;j<living.length;j++)if(matchCompatible14(living[i],living[j])){let q=matchScore14(living[i],living[j]);if(q>score){score=q;pair=[living[i],living[j]]}}if(pair)formMate14(...pair);
 // 外宗自身也自然结缘：每15年每州至多一对，允许跨宗但在同一州交往。
 if(G.year%15===0)for(let area=0;area<6;area++){let pool=peers.slice(area*48,area*48+48).filter(matchReady14),best=null,q=-Infinity;for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)if(matchCompatible14(pool[i],pool[j])){let v=matchScore14(pool[i],pool[j])+((pool[i].id>>3)!=(pool[j].id>>3)?8:0);if(v>q){q=v;best=[pool[i],pool[j]]}}if(best)formMate14(...best)}
 if(G.year%15===0)for(let world=1;world<=2;world++){let pool=peers.filter(n=>n.id>=288&&n.world===world&&matchReady14(n)),best=null,score=-Infinity;for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)if(matchCompatible14(pool[i],pool[j])){let q=matchScore14(pool[i],pool[j]);if(q>score){best=[pool[i],pool[j]];score=q}}if(best)formMate14(...best)}
 save()
}
function discipleRows14(sort=G.rosterSort14||'realm',pool=G.people){
 let a=pool.filter(h=>h&&!h.fallen);let cmp={realm:(a,b)=>step11(b)-step11(a)||b.xp/limit(b)-a.xp/limit(a),power:(a,b)=>combatRating33(b)-combatRating33(a),talent:(a,b)=>b.bio.grade-a.bio.grade||(b.bio.bone+b.bio.mind)-(a.bio.bone+a.bio.mind),age:(a,b)=>a.bio.age-b.bio.age,life:(a,b)=>remaining(a)-remaining(b),progress:(a,b)=>Number(trialReady(b))-Number(trialReady(a))||b.xp/limit(b)-a.xp/limit(a),join:(a,b)=>a.i-b.i}[sort];return a.sort((a,b)=>(cmp||((a,b)=>step11(b)-step11(a)))(a,b)||a.i-b.i)
}
function rosterSort14(sort,sectTab=false){if(!['realm','power','talent','age','life','progress','join'].includes(sort))return;G.rosterSort14=sort;save();return sectTab?sect(1):peopleMenu()}
function rosterControls14(sectTab=false){return group([['realm','境界↓'],['power','战力↓'],['talent','资质↓'],['age','道龄↑'],['life','剩余寿元↑'],['progress','修炼进度↓'],['join','入门顺序']].map(([k,v])=>btn(v,"rosterSort14('"+k+"',"+sectTab+")",(G.rosterSort14||'realm')===k)).join(''))}
function ageTick(dt){G.seasons+=dt;let newYear=false;if(G.seasons>=6){newYear=true;G.seasons-=6;G.year++;G.fortune19++;year17();season14();marketTick22()
for(let h of G.people)if(!h.fallen){h.bio.age++;if(puppetBusy14(h)){advancePuppet14();continue}if(h.deep19){year19(h);continue}autoLearn14(h);let baseIn14=h.bio.grade>=3?(h.lv<2?14:10):h.bio.grade===0?3:5,upkeep14=Math.max(1,h.lv+1);if(autoStoneAllowed29(upkeep14)&&marketCost22(upkeep14)){gain(h,baseIn14)}else{gain(h,Math.max(1,Math.floor(baseIn14*0.25)))}if(G.opts.storm&&(!G.safeStorm||h.lv<2)&&trialReady(h)&&h.line==null&&!h.path.length&&h.mode!=="做工"&&h.mode!=="返村")rollTrial(h);if(remaining(h)==10)log(names(h.i)+' 仅余十年寿元，可炼材延寿')}}
for(let h of G.people)if(!h.fallen&&remaining(h)<=0&&h.line==null)depart(h);if(newYear){reconcileTraining32();realmAffinityTick23();annualMates14();personalAnnual24();cupReminder24()}}
function depart(h){personalAccount24(h);if(h.pillJob22){delete h.pillJob22;log('丹炉 · 主持修士坐化，炼制中止')}delete h.bindPending13;if(puppetBusy14(h)){G.puppetJob14=null;log('机关阁 · 主持弟子坐化，铸造停止')}delete h.deep19;drop16(h,"坐化");
let i=h.i;G.focus=G.focus.filter(j=>j!=i);G.queue=G.queue.filter(j=>j!=i)
unlinkMate14(h,'此世终结')
h.lastRealm=stage(h);h.restUntil=0;delete h.riftRecovery14;h.rolling=null;h.fallen=true;h.departed=true;h.mode='坐化';h.hp=0;h.path=[];h.pending=null;h.delay=0;h.anim=0;h.line=null
h.lineage.push('第'+G.year+'年 · '+names(i)+' '+h.lastRealm+'坐化，享年'+h.bio.age+'岁');log(h.lineage.at(-1));save()}
function family(){panel('轮回殿',card('<b>开山 '+G.year+' 年</b>'+para('游戏内每 6 秒过一年，暂停和离线不计时。突破可增长寿元。寿尽时自动坐化，出战者归队结算。')+group(btn('炼材延寿','resources()')+btn('寻访','recruit()')))+G.people.slice().sort((a,b)=>Number(!!b.departed)-Number(!!a.departed)||remaining(a)-remaining(b)).map(h=>card('<div class=row>'+avatar(faces[h.i],'mini')+'<div style="flex:1"><b>'+names(h.i)+' · '+clans[h.blood]+'</b>'+para(h.fallen?h.mode:stage(h)+'　余 '+remaining(h)+' 年')+'</div>'+btn(h.departed?'重修':'命簿','fateBook('+h.i+')',h.departed)+'</div>')).join(''))}
function fateBook(i){let h=G.people[i];if(h.fallen&&!h.departed)return memorial(i)
panel('命簿 · '+names(i),card('<b>'+clans[h.blood]+'血脉　'+bloodEffects[h.blood]+'</b>'+para('第 '+(h.rounds+1)+' 世 · '+(h.lastRealm&&h.departed?h.lastRealm:stage(h))+'　'+h.bio.age+' / '+spanYears(h)+' 岁')+track(h.bio.age,spanYears(h))+para('本命 '+traits[h.feat]+' · '+gradesR[h.bio.grade]))+
(h.departed?card('<b>转世轮回</b>'+para('免费转世。重随机姓名、根骨、天命与灵根，保留血脉和一项旧天命。回到练气初期。')+btn('转世投胎','reborn('+i+',0)',true))+card('<b>夺舍重修</b>'+para('消耗 3 仙晶，夺取无主灵躯。保留天命、灵根和记忆，回退两个大境界。')+btn('夺舍 · 3 仙晶','reborn('+i+',1)')):group(btn('传承血脉','descend('+i+')',true)+btn('延寿','resources()')+btn('主动坐化','askEnd('+i+')')))+
para('重修保留本命、根基伤势、功法与百业熟练度。越境功法暂时封存。')+h.lineage.slice(-8).reverse().map(para).join('')+btn('轮回殿','family()'))}
function askEnd(i){let h=G.people[i];if(h.line!=null||modal==="cup"&&G.cup&&!G.cup.done)return note('需先结束战斗和大比')
panel('主动坐化',card('<b>'+names(i)+' · '+stage(h)+'</b>'+para('立即结束此世，解除道侣、编队关系。重修会损失境界，无法撤销。')+group(btn('继续此世','fateBook('+i+')',true)+btn('确认坐化','endNow('+i+')'))))}
function endNow(i){let h=G.people[i];if(!h.fallen&&h.line==null){depart(h);fateBook(i)}}
function reborn(i,v){
let h=G.people[i];if(!h.departed)return;personalAccount24(h);delete h.bindPending13
if(v&&G.over.shard<3)return note('仙晶不足，可交付行会订单')
unlinkMate14(h,'转世重修');
if(v)G.over.shard-=3
let old=names(i),oldPeer=personalKey24(h),past=h.bio,b=makeBio(past.trade)
if(v){b={...past,color:b.color,hat:b.hat,hair:b.hair};h.lv=Math.max(0,h.lv-2)}else{b.luck=[...new Set([past.luck[0],...b.luck])].slice(0,5);h.lv=0;h.feat=roll(6)}
b.age=18;h.bio=b;h.rounds++;delete h.parents14;delete h.ancestors14;h.seed14=false;delete h.riftRecovery14;h.pins14={};h.marks14={};h.fallen=h.departed=false;h.sub=h.xp=h.extraYears=0;h.warned=null;h.world=h.lv>=9?2:h.lv>=5?1:0;h.borrow=false;h.mount=h.lv>=3?-3:h.lv>=1?-1:null
if(i>=6){let p=G.novices[i-6];p.bio=b;if(!h.sigil?.bound)h.model=p.id=roll(12);syncHeroes()}else h.alias=b.name
resetSoul(h);h.mp=maxi15(h);h.sp=mind15(h);auto14(h,true);h.hp=hpmax(h);h.x=180;h.y=290;h.timer=.3;h.mode='闲逛';h.life.energy=h.life.food=100
h.life.friends={};delete h.affinityNext23;delete h.affinityBookAt23;delete h.marketGreet24;delete h.marketGreetLast24;for(let u of G.people){delete u.life.friends[i];if(u.marketGreetLast24?.peer===oldPeer)delete u.marketGreetLast24}
h.lineage.push(old+(v?' 夺舍重修':' 转世为 '+b.name));log(h.lineage.at(-1));save();profile(i)}
function descend(i){let h=G.people[i];panel('血脉传承',card('<b>'+names(i)+' · '+clans[h.blood]+'</b>'+para('花费 120 灵石迎入一位后人，必定继承本族血脉及一项天命。若已有道侣，后人从双亲各继承一项天命，血脉随机随一方。每世一人。')+group(btn('返回','fateBook('+i+')')+btn('迎入后人','heir('+i+')',true))))}
function heir(i){let h=G.people[i],mate=spouse14(h);if(!socialReady14(h)||remaining(h)<=20||mate&&((mate.world||0)!==(h.world||0)||remaining(mate)<=20||(mate.i!=null?!socialReady14(mate):mate.rest>0)))return note('双方需健康且余寿二十年以上');if(h.fallen||h.childAt===h.rounds||mate&&mate.childAt===lifeGen14(mate))return note('此世已传承');if(occupiedNovices14()>=limitPeople())return note('需提升宗门等级');if(!pay(120,0))return
let {id,bio}=birth();bio.name=names(i)[0]+bio.name.slice(1);bio.age=18;bio.origin='世家';bio.luck=[...new Set([h.bio.luck[0],...(mate?[mate.bio.luck[0]]:[]),...bio.luck])].slice(0,5)
let p={id,bio,gift:id%3,teacher:i,job:id%3,xp:0,rank:0};G.novices.push(p);addFighter(p);let u=person(G.people.at(-1),bio);birthGem(u);initBag15(u);auto14(u,true);u.parents14=[mateRef14(h),...(mate?[mateRef14(mate)]:[])];u.ancestors14=[...u.parents14,...(h.ancestors14||h.parents14||[]),...(mate?.ancestors14||mate?.parents14||[])].slice(0,14);u.blood=mate&&roll(2)?(mate.blood??(mate.bio.root+mate.id)%6):h.blood;u.hp=hpmax(u);h.childAt=h.rounds;u.lineage.push('传自 '+names(i)+(mate?' 与 '+spouseName14(mate):''));h.lineage.push('后人 · '+bio.name);if(mate){mate.childAt=lifeGen14(mate);if(mate.i!=null)mate.lineage.push('后人 · '+bio.name);else chron15(mate,'后人 · '+bio.name)}
log(bio.name+' 承袭'+clans[u.blood]+'血脉入宗');save();profile(u.i)}

function squadHP(f){return f.team.reduce((n,i)=>n+G.people[i].hp,0)/Math.max(1,f.team.reduce((n,i)=>n+hpmax(G.people[i]),0))}
function warRoom(){
panel('出征调度',card('<b>'+rankPatrolText25()+'</b>'+btn('晋升驻地与优先设置','regions()',true))+group(btn('巡山','difficulty(0)',!G.challengeLevel)+btn('天骄挑战','difficulty(1)',G.challengeLevel==1))+
para('普通修士只能攻击同境及以下妖兽。天骄仅可在同一大境界内多跨一个小境界，挑战模式优先寻找此类猎物。野外同时保留低、中、高阶妖兽与两只妖王，1–3人按实际境界选择合阶目标。三人阵法仍需齐阵。无人破境则全队撤离。同境妖兽更强，请结队出战。')+
group(btn(G.auto?'暂停出征':'恢复出征','G.auto=!G.auto;warRoom()')+btn(G.autopull?'自动撤退 22%':'仅手动撤退','G.autopull=!G.autopull;warRoom()',G.autopull))+
G.fronts.slice(0,capacity()).map(f=>card('<b>'+titles[f.id]+'队 · '+f.phase+'</b>　'+(f.team.length?f.team.map(names).join('、')+' · '+roleTeamText31(f.team):'等待可出战修士')+(f.phase=='交战'?track(squadHP(f),1)+para('阵法 '+forms20[f.form20||0].name+' · 敌方 '+level11(f.enemyRank)+(f.tier?' · 天骄越境':'')+(f.help!=null?'　支援 '+titles[f.help]:'') )+group(btn('定位','watch('+f.id+')')+btn('求援','assist('+f.id+')')+btn('撤退','retreat('+f.id+')')):''))).join('')+
'<details><summary>流派协作与自动搭配</summary>'+roleDescription31()+'</details>'+group(btn('三界独立历练','patrolOverview23()',true)+btn('双王引妖','lure()')+btn('编队','formationMenu()')+btn('秘境与守村','fieldMenu()')))}
function difficulty(n){G.challengeLevel=n;save();warRoom()}
function retreat(i,auto=false){let f=G.fronts[i];if(f.phase!='交战')return;F=f;f.escaped=true;endFight(false);f.escaped=false;F=G.fronts[0];log(titles[i]+'队'+(auto?'气血告急，自动撤离':'已撤离'));if(!auto){closePanel();draw()}}
function assist(i){let f=G.fronts[i],g=G.fronts.filter(v=>v!=f&&v.phase=='交战'&&squadHP(v)>.25).sort((a,b)=>squadHP(b)-squadHP(a))[0]
if(!g)return note('需另一支交战且气血高于 25% 的队伍')
g.help=i;g.aidCD=0;closePanel();watch(i);note(titles[g.id]+'队正在驰援')}
function aidTick(dt){
for(let f of G.fronts){
if(f.phase!='交战')continue
if(G.autopull&&squadHP(f)>0&&squadHP(f)<.22){retreat(f.id,true);continue}
let g=G.fronts[f.help]
if(!g||g.phase!='交战'){f.help=null;g=G.fronts.filter(v=>v!==f&&v.phase=='交战'&&squadHP(f)>.55&&(squadHP(v)<.55||v.tier>f.tier)).sort((a,b)=>squadHP(a)-squadHP(b))[0];if(!g)continue;f.help=g.id}
if((f.aidCD-=dt)>0)continue
let h=f.team.map(i=>G.people[i]).find(h=>h.hp&&strikeOK(h,g)),m=g.mob.find(m=>m.hp),u=g.team.map(i=>G.people[i]).filter(h=>h.hp).sort((a,b)=>a.hp-b.hp)[0];if(!m||!h||!u)continue
f.aidCD=2.8;f.aidAt=G.time;f.arc=[h.x,h.y-20,m.x,m.y-15];f.shield=Math.max(0,f.shield-.4)
injure(m,18+4*h.lv,h);patchHP13(u,12);effect(u,titles[f.id]+'援护','#8affec');animate(h,3,.6)
}}
function aidArt(){
for(let f of G.fronts){if(!f.arc||G.time-f.aidAt>.65)continue
let [x,y,X,Y]=f.arc,t=(G.time-f.aidAt)/.65
c.save();c.globalCompositeOperation='lighter';for(let j=0;j<16;j++){let v=Math.max(0,t-.016*j);c.globalAlpha=(1-j/16)*.94;orb(x+(X-x)*v,y+(Y-y)*v-54*sin(v*P),5-.23*j,j?'#18d7bb':cream)}c.restore()}}
function wing(h,x,y,light){
let p=h.path[0];if(!p)return
let a=Math.atan2(p[1]-h.y,p[0]-h.x),f=colors[root(h)],t=G.time*10
c.save();c.translate(x,y);c.rotate(a)
c.save();c.globalCompositeOperation='lighter'
for(let j=0;j<3;j++){c.beginPath();let g=c.createLinearGradient(-78,0,5,0);g.addColorStop(0,f+'00');g.addColorStop(.78,f+'c0');g.addColorStop(1,'white')
c.strokeStyle=g;c.lineWidth=light?5-j:2.2-j*.5
for(let k=0;k<=36;k++)c.lineTo(-k*(light?2.3:1.65),sin(t+k*.33+j*2)*(k*.21+1)+(j-1)*2);c.stroke()}
for(let k=0;k<12;k++){let v=(t*4+k*13)%72;c.globalAlpha=1-v/72;box(-v,cos(k*8+t*.4)*(5+v*.15),4,1.4,cream)}
c.restore()
if(light){let g=c.createRadialGradient(0,0,1,0,0,20);g.addColorStop(0,'white');g.addColorStop(.38,f);g.addColorStop(1,f+'00');orb(0,0,20,g);c.scale(1.9,.65);orb(0,0,6,'white');for(let j=0;j<2;j++)stroke(0,0,11+j*3,t*.5+j*P,t*.5+j*P+2,f,1.5)}
else{c.beginPath();c.moveTo(-14,-3);c.lineTo(14,-2);c.lineTo(25,0);c.lineTo(14,2);c.lineTo(-14,3);c.closePath();c.fillStyle='#eaffff';c.fill();c.strokeStyle='#276981';c.stroke();box(-22,-1,10,2,gold);box(-15,-6,2,12,gold);box(-12,0,27,1,'#51b9dc')}
c.restore();if(light)label(names(h.i),x,y-23,9,f)}

function guide22(){
 let living=G.people.filter(h=>!h.fallen),next=attention(),tasks22=living.filter(h=>dutyLabel22(h)!=='空闲');
 panel('掌门手册 · 从这里开始',card('<b>当前优先事项</b>'+para(next?next[0]:'宗门运转正常，可查看进阶考核。')+(next?btn('马上前往',next[1],true):btn('宗门进阶','sect()',true)))+card('<b>一、灵石与修士</b>'+para('新宗门没有现成灵石，只有灵脉开采产生灵石。进入灵脉→开采浅层，返回宗门推进模拟，冷却后再采。安排驻守可自动采集。')+group(btn('灵脉采集','veinMenu14()',true)+btn('驻守管理','veinGuardMenu14()')+btn('弟子名册','peopleMenu()')))+card('<b>二、修炼与结契</b>'+para('按弟子境界、天赋安排功法和任务；修为圆满也需满足丹药、灵石等条件。绑定预约需弟子空闲后执行。')+group(btn('修行路线','stagesGuide()')+btn('藏经阁','manual()')+btn('本命与任务','peopleMenu()')))+card('<b>三、晋升与破界</b>'+para('宗门晋升按真实境界、战绩和经营年数考核；元婴圆满后试采极品灵脉，用一枚极品灵石购买太初露再赐给弟子。化神后探索空间节点。')+group(btn('晋升考核','sect()')+btn('太初露','sectShop14()')+btn('空间节点','node14()')))+card('<b>四、运行状态 · '+tasks22.length+' / '+living.length+' 人有任务</b>'+tasks22.slice(0,12).map(h=>para(names(h.i)+' · '+dutyLabel22(h))).join('')+group(btn('查看全部','peopleMenu()')+btn('掌门令','ordersMenu()')))+card('<b>五、存档与画质</b>'+para('面板内时间暂停；关闭后继续。进度保存在浏览器内，请定期导出。省电模式只降低画面刷新，不改变寿元、战斗和收益。')+group(btn('存档管理','saveManager14()')+btn(G.lowPower22?'省电模式 · 开':'省电模式 · 关','toggleLowPower22()',!!G.lowPower22)))+btn('返回宗门','closePanel()',true))
}
function toggleLowPower22(){G.lowPower22=!G.lowPower22;document.body.classList.toggle('lowPower22',G.lowPower22);save();guide22()}
function hub(){
let next=attention(),dew=G.people.find(needsDew14);panel('宗门事务',group(btn('掌门决策中心','decisionCenter34()',true)+btn('音乐设置','musicMenu34()'))+group(btn('三界宗门经营','realmLifeMenu34()',true)+btn('百年千年机缘','realmEventsMenu34()')+btn('仙盟讨伐','allianceMenu34()'))+group(btn('弟子私产总览','personalRoster24()',true)+btn('私人遗产','personalEstates24()'))+group(btn('掌门手册 · 新手指引','guide22()',true))+(next?card('<b>掌门当前目标</b>'+para(next[0])+btn('前往处理',next[1],true)):'')+(dew&&next?.[1]!=='dewGuide14('+dew.i+')'?card('<b>化神机缘 · '+names(dew.i)+'</b>'+btn('准备太初露','dewGuide14('+dew.i+')',true)):'')+group(btn('材料获取图鉴','sourceBook14()',true)+btn('机关阁傀儡','puppetMenu14()',true))+group(btn('闭关 · '+G.people.filter(h=>h.deep19).length,'deepMenu19()',true)+btn('寻访 · '+G.fortune19+' 气运','recruit()'))+links16()+rankLinks15()+group(btn('妖兽图鉴 · 分境界','bestiary15()'))+group(btn('灵脉采集','veinMenu14()',true)+btn('珍材商店','sectShop14()')+btn('古宝商店','shopAncient14()',true)+btn('六州论道','provinces14()',true)+btn('空间节点','node14()')+btn('藏经阁','manual(0)'))+gateStrip()+group(btn('掌门令','ordersMenu()',true)+btn('宗门仙史','historyPage()',true))+card('<b>'+G.sect+' · '+grades[G.grade]+'</b>　声望 '+G.fame+para('典籍 '+G.scroll+'　仙晶 '+G.over.shard+'　灵草 '+G.herb+'　灵石 '+G.cash+'（'+stoneSummary14()+'）'))+[
['经营',['三峰议事','summits17()'],['异虫榜','bugs17()'],['百业工坊','industry()'],['听涛钓鱼台','fishingMenu()'],['行会订单','orderBoard()'],['珍材炼化','resources()']],
['修士',['开山收徒','recruit()'],['道侣','ties()'],['轮回殿','family()']],
['修炼',['渡劫','work(4)'],['飞升台','sky()'],['功法','manual(0)'],['驯兽','work(3)']],
['天下',['宗门外交','diplomacy()'],['拍卖','auction()'],['奇遇','fortune()'],[cupBadge24(),'tourney()']],
['管理',['宗门升级','sect()'],['任务奖励','sect(3)'],['分灵', "openPanel(\'qi\')"],['记录存档',"openPanel(\'log\')"]]
].map(([s,...items])=>'<h3>'+s+'</h3>'+group(items.map(([name,fn])=>btn(name,fn)).join(''))).join(''))}
function attention(){
if(!G.people.some(h=>!h.fallen)&&G.people.some(h=>h.departed))return ['宗门无人 · 立即转世重修','family()'];
if(G.hunt16&&!plane())return ['追杀令 · '+sects14[G.hunt16.d],'ledger16()']
if(G.bags16?.length&&G.bags16.some(b=>!b.expire))return ['遗落储物袋 ×'+G.bags16.length,'ledger16()']

if(G.cup||cupDue24())return [cupBadge24(),'tourney()'];
if(G.veinAuto14!==false&&guardAutoQuota14()>G.veinGuards14.length&&!(G.puppets14||[]).some(p=>p.job==='vein'&&(p.dur14??100)>0))return ['灵脉缺驻守 · 正等待空闲弟子','veinGuardMenu14()']
if(!G.cash)return ['灵石告罄 · 前往灵脉采集','veinMenu14()']
let readyDew=G.people.find(needsDew14);if(readyDew)return [names(readyDew.i)+' · 元婴圆满 '+(G.seeds?'可赐太初露':canSubStone14(taichuPrice14)?'可购买太初露':'太初露缺1枚极品灵石 · 核心裂隙已开'),'dewGuide14('+readyDew.i+')']
if(rankRequirements14().ready)return ['宗门条件已达成 · 可晋升','sect()'];let funding=fundingTarget29();if(funding?.kind==='rank'&&funding.p!==plane()&&G.stoneWallet14[0]>=funding.fee)return [planes[funding.p]+' · '+grades[funding.n]+'条件已齐，进驻提交','shiftTo('+funding.p+')'];
if(G.newUnlock)return ['新解锁 · '+grades[G.grade]+'特权','unlocks()']

let living=G.people.filter(h=>!h.fallen),old=living.find(h=>remaining(h)<=10),next=living.find(h=>normal(h)||borrowable(h)),n=living.filter(trialReady).length
if(G.alarm&&G.alarm.engaged)return ["山门交战 · 前往支援","warRoom()"];if(G.alarm)return ['山门遇袭 · '+Math.ceil(G.alarm.left)+' 秒','siegeMenu()']
if(!G.node14&&G.pieces&&enough14()&&G.people.some(qual17))return ['碎片集齐 · 探明空间节点','node14()']
if(!G.link14&&G.seeds&&living.some(h=>h.lv===3&&!h.seed14))return ['化神机缘 · 分配太初露','node14()']
if(G.people.some(h=>h.departed))return ['有修士坐化 · 选择重修','family()']
if(next)return [names(next.i)+' · '+'可飞升','sky()']
if(old)return [names(old.i)+' · 余寿 '+remaining(old)+' 年','fateBook('+old.i+')']
if(n&&(!G.opts.storm||G.safeStorm))return [n+' 人可渡劫','work(4)']
if(G.people.some(injured))return ['养伤 '+G.people.filter(injured).length+' 人 · 查看','work(4)'];if(G.choice.length)return ['秘宝待选 × '+G.choice.length,'sect(3)']
if(G.archive.length&&clock<(showing?.at??-10)+6)return ['新异象 · '+G.archive[0].type,'historyPage()'];if(G.archive.length&&G.ack!==G.archive[0].id)return ['仙史 · '+G.archive[0].title,'historyPage()'];if(!G.novices.length)return ['开山收徒 · 三选一','recruit()']
if(fulfilled())return ['行会订单可交付','orderBoard()']
return ['修士 '+living.length+'　出征 '+G.fronts.filter(f=>f.team.length).length+' 队','warRoom()']}
function strip(){
let [s,fn]=attention(),str=btn(s+'  ›',fn,true)+btn('江湖','wild16()')+btn('全图','home()')+btn('出征','warRoom()')
if(lastTabs!=str){$('paths').innerHTML=str;lastTabs=str}
$('paths').hidden=edit;$('hint').hidden=!edit
}
let rosterTerm22='',rosterDuty22='all',rosterRealm22=-1;
function dutyLabel22(h){
 if(h.fallen)return h.mode;if(h.realmJourney34)return '机缘远行';if(h.pillJob22)return '丹炉';if(h.bindPending13)return '本命预约';if(h.deep19)return '闭关';if(h.rolling)return '渡劫';if(injured(h))return '疗伤';if(puppetBusy14(h))return '傀儡铸造';if(veinGuardBusy14(h))return '灵脉驻守';if(h.line!=null)return '出征';if(h.mode==='做工'||h.mode==='赴工')return '生产';return '空闲'
}
function rosterFilter22(){rosterTerm22=$('rosterTerm22').value.trim();rosterDuty22=$('rosterDuty22').value;rosterRealm22=Number($('rosterRealm22').value);peopleMenu()}
function rosterRows22(){return discipleRows14().filter(h=>(rosterDuty22==='all'||dutyLabel22(h)===rosterDuty22)&&(rosterRealm22<0||h.lv===rosterRealm22)&&(!rosterTerm22||(names(h.i)+' '+stage(h)+' '+trades[h.bio.trade]+' '+dutyLabel22(h)).includes(rosterTerm22)))}
function rosterSearch22(){return '<div class="filter22"><input id="rosterTerm22" placeholder="姓名 / 职业 / 境界" onchange="rosterFilter22()"><select id="rosterDuty22" onchange="rosterFilter22()">'+['all','空闲','丹炉','本命预约','闭关','渡劫','疗伤','傀儡铸造','灵脉驻守','出征','生产'].map(x=>'<option value="'+x+'" '+(rosterDuty22===x?'selected':'')+'>'+(x==='all'?'全部任务':x)+'</option>').join('')+'</select><select id="rosterRealm22" onchange="rosterFilter22()">'+['全部境界',...realm].map((x,i)=>'<option value="'+(i-1)+'" '+(rosterRealm22===i-1?'selected':'')+'>'+x+'</option>').join('')+'</select>'+btn('清除筛选',"rosterTerm22='';rosterDuty22='all';rosterRealm22=-1;peopleMenu()")+'</div>'}
function peopleMenu(){let rows=rosterRows22();panel('弟子名册 · '+rows.length+' 人',rankLinks15()+group(btn('开山收徒','recruit()',true)+btn('轮回殿','family()')+btn('道侣','ties()')+btn('培养总览','cultivationPlan34()',true))+rosterControls14()+rosterSearch22()+para('仅显示在世弟子。坐化、陨落记录见轮回殿。')+(!rows.length?para('没有符合筛选条件的在世弟子。'):'')+rows.map(h=>'<button class="personRow" onclick="profile('+h.i+')">'+avatar(faces[h.i],'mini')+'<span><b>'+(G.star===h.i?'★ ':'')+badge11(h.bio)+names(h.i)+'</b>　'+stage(h)+'<small>'+gradesR[h.bio.grade]+' · '+trades[h.bio.trade]+'　'+remaining(h)+' 年寿元</small><small>'+ratingLine33(h)+'</small><small>修为 '+Math.floor(h.xp*100/limit(h))+'%　法力 '+Math.floor(h.mp*100/maxi15(h))+'%</small>'+track(h.xp,limit(h))+(spouse14(h)?'<small>'+spouseText14(h)+'</small>':'')+'</span><em>'+(trialReady(h)&&dutyLabel22(h)==='空闲'?'可渡劫':dutyLabel22(h))+' ›</em></button>').join(''));$('rosterTerm22').value=rosterTerm22}

const mainStat=[0,1,2,1,0,3,2,1,4,2],gradesLoot=['凡品','良品','上品','极品','灵宝','仙器','神器'],oldLabel=quality.slice()
quality.splice(0,4,...gradesLoot);qcolor.splice(0,4,'#ced9d4','#7de4a4','#7bcaff','#d394ff','#ffb350','#ff6973','#fff397')
kinds.push('头冠','护腕','战靴','护符','项链','戒指','法宝')
affixes.splice(0,3,...mainStat.map(k=>attrs[k]))
function gearPic(k,q=0,more=''){return '<span class="gem '+more+'" style="--t:'+qcolor[q]+';background-position:'+((k%4)*100/3)+'% '+(Math.floor(k/4)*50)+'%"></span>'}
const toolVariant22=['','·炽锋','·归元'];
function titleItem(k,s,alt=false){return sets[s]+tools15[k]+toolVariant22[Number(alt)||0]}
function createItem(slot,level){let k=slot??roll(10),q=Math.min(6,level),s=slot==null?dropSet():G.forgeSet,v=[3,12,5,6,2,1,3,7,1,4][k]*(q+1)+G.zone+plane()*2
let variant22=roll(3);let e=stats({k,q,v,name:titleItem(k,s,variant22),variant22,set:s,id:++G.gid});return k===0?fitWeapon(e,slot==null?roll(8):school(G.people[focusId]||G.people[0])):e}
function gearScore(e){if(!e)return 0;let w=(k,n,a)=>Number.isInteger(k)&&a[k]&&Number.isFinite(n)?Math.max(0,n)*a[k]:0;return Math.round((e.etch||[]).reduce((x,v)=>x+(v?w(v.k,v.v,[6,1,4,6,5,6]):0),0)+[...(e.base||[]),...(e.mods||[])].filter(Array.isArray).reduce((v,[k,n])=>v+w(k,n,[6,1,4,6,4,7]),0))}
function resonance(a){let v=0;for(let s=0;s<6;s++){let n=a.filter(e=>e?.set===s).length;v+=n>=3?115:n==2?35:0}return v}
function strength(h){return Math.round(hpmax(h)+hitPower13(h)*4+scaled13(h,Math.min(180,mastery(h)*3+bonus(h,2)+gear(h,2))))}
function legacyStrength(h){let a=h.gear||[];return 135+h.lv*84+h.sub*25+boon(h,0)*5+boon(h,1)+boon(h,2)*4+boon(h,3)*4+mastery(h)*14+a.reduce((n,e)=>n+gearScore(e),0)+resonance(a)}
function diff(h,e){let a=h.gear||[],b=a.slice();b[e.k]=e;return Math.round(1000*(multiplier15({},e)-(a[e.k]?multiplier15({},a[e.k]):0)))}
function setOf(){return -1}
function bonus(h,k){return k===2?sectBuff13(h,2):0}
function storeGear(e){
if(G.bag.length>=72){let a=[...G.bag,e].filter(x=>!x.marketProtected22&&!x.lock&&!pending(x)&&!x.etch&&x.q<3).sort((a,b)=>gearScore(a)-gearScore(b))[0]
if(a){G.ore+=a.q+1;if(a===e)return;G.bag.splice(G.bag.indexOf(a),1)}
else if(e.q<3&&!e.marketProtected22&&!e.lock&&!pending(e)&&!e.etch){G.ore+=e.q+1;return}}
G.bag.unshift(e);G.catalog[e.name]=Math.max(G.catalog[e.name]??0,e.q)}
function swap(h,j){let e=G.bag[j];if(!e||!canWear(h,e)||!canChangeGear22(h)||e.lock||pending(e))return;h.gear??=[];let old=h.gear[e.k];G.bag.splice(j,1);h.gear[e.k]=e;if(old)returnPersonalGear24(h,old);delete e.personalOwner24;h.hp=Math.min(h.hp,hpmax(h))}
function optimize(h){
if(!canChangeGear22(h)||planControlsGear34(h))return;let gain=0
for(let k=0;k<10;k++){if(planKeepsGear34(h,k)||h.keep15?.[k]||h.gear?.[k]?.etch||h.gear?.[k]?.lock||pending(h.gear?.[k]))continue
let e=G.bag.filter(e=>canWear(h,e)&&e.k==k&&!e.lock&&!pending(e)).sort((a,b)=>diff(h,b)-diff(h,a))[0]
if(e&&diff(h,e)>0){gain+=diff(h,e);swap(h,G.bag.indexOf(e))}}
return gain}
function best(i){let h=G.people[i],before=combatRating33(h),v=optimize(h);profile(i);note(v?'整理完成 · '+ratingDeltaText33(combatRating33(h)-before):'当前搭配已合适')}
function equipParty(){let list=priority(),before=list.reduce((n,h)=>n+combatRating33(h),0);for(let h of list)optimize(h);save();vault();note('全员整理 · 总'+ratingDeltaText33(list.reduce((n,h)=>n+combatRating33(h),0)-before))}
function priority(){return G.people.filter(h=>!h.fallen).sort((a,b)=>Number(b.i==G.star)-Number(a.i==G.star)||strength(a)-strength(b))}
function lockAt(i,k){let e=G.people[i].gear[k];e.lock=!e.lock;save();slotView(i,k,chosenMod)}
function unwear(i,k){let h=G.people[i],e=h.gear[k];if(!e||!canChangeGear22(h))return note('须归峰后调整法器');if(e.lock||pending(e))return tell('请先解锁并处理候选');returnPersonalGear24(h,e);h.gear[k]=null;(h.keep15??={})[k]=true;save();h.hp=Math.min(h.hp,hpmax(h));profile(i)}
function putOn(i,j){let h=G.people[i],e=G.bag[j];if(!canWear(h,e)||!canChangeGear22(h)||e.lock||pending(e))return note("法器境界不足、锁定或弟子忙碌");if(h.gear?.[e.k]?.lock||pending(h.gear?.[e.k]))return popup().open?tell('请先解锁并处理候选'):note('请先解锁并处理候选');let before=combatRating33(h);swap(h,j);if(h.keep15)delete h.keep15[e.k];save();let message=names(i)+'已入袋 '+e.name+' · '+ratingDeltaText33(combatRating33(h)-before);if(trail.at(-1)?.key==="inspectItem"&&trail.length>1){stepBack();note(message)}else {profile(i);note(message)}}
function vault(filter=-1){panel('宝库 · '+G.bag.length+' 件',group(btn('万宝录','collection()',true)+btn('八脉寻宝','hunt12()')+btn('灵兽榜','petRank()'))+group(btn('丹药 '+G.pills.reduce((a,b)=>a+b,0),'work(1)')+btn('炼器','work(2)')+btn('灵兽','work(3)')+btn('珍材','resources()'))+group(btn('全部','vault()',filter<0)+btn('极品以上','vault(3)',filter===3)+btn('全员优化','equipParty()')+btn('拍卖','auction()')+btn('拍卖待领取 '+market22().claims.length,'marketClaimsMenu22()',market22().claims.length>0))+para('战力对比以 '+(G.people[focusId]&&!G.people[focusId].fallen?names(focusId):'当前弟子不可用')+' 为参考；点击单件可看其他弟子。超过 72 件自动熔炼低分法器。极品、已淬炼、锁定及拍卖交割法器保留。')+'<div class=bagGrid>'+G.bag.filter(e=>e.q>=filter).sort((a,b)=>b.q-a.q).map(e=>btn(token15(e.k,e.q)+'<small>'+e.name+'</small><small>'+ratingDeltaTag33(gearRatingDelta33(G.people[focusId],e))+'</small>','inspectItem('+G.bag.indexOf(e)+')')).join('')+'</div>'+(!G.bag.length?card('弟子会自动收取合适的法器。每类可收一件，点击弟子查看。'):'')+group(btn('自动化设置','ordersMenu()')+btn('仙史图鉴','historyPage()')))}
function inspectItem(j){let e=G.bag[j];if(!e)return vault();normalizeGear30(e);panel(e.name,card(token15(e.k,e.q)+itemText(e)+detail(e))+perf15(G.people[focusId]||G.people[0],e)+group(btn(e.lock?'解锁':'锁定','G.bag['+j+'].lock=!G.bag['+j+'].lock;save();inspectItem('+j+')')+btn('回宝库','vault()'))+para('分配法器 · 替换后的战力变化')+priority().filter(v=>canWear(v,e)).sort((a,b)=>gearRatingDelta33(b,e)-gearRatingDelta33(a,e)).map(h=>btn(names(h.i)+' · '+ratingDeltaTag33(gearRatingDelta33(h,e)),'putOn('+h.i+','+j+')',gearRatingDelta33(h,e)>0)).join(' '))}

let sheetPage=0,showUntil=0,originX=0
const school=h=>h.i==null?h.k:h.i<6?[0,1,6,3,4,5][h.i]:[6,0,2,4,1,2,5,0,6,7,3,7][h.model],schoolName=splitWords('剑修 体修 法修 符修 阵修 御兽师 医修 魔修')
function slot(h,k){let e=h.gear?.[k],up=G.bag.some(x=>x.k==k&&canWear(h,x)&&!x.lock&&diff(h,x)>0)
return '<button class="socket '+(e?'':'vacant')+'" onclick="slotView('+h.i+','+k+')">'+(k===0&&e?icon11(e.job,e.q):gearPic(k,e?.q))+'<small style="color:'+(e?qcolor[e.q]:'#b4c6be')+'">'+(e?e.name:kinds[k])+'</small>'+(e?.lock?'<i>锁</i>':up?'<i>↑</i>':'')+'</button>'}
function flip(d){let rows=discipleRows14();if(!rows.length)return peopleMenu();let i=rows.findIndex(h=>h.i===focusId);return profile(rows[(i+d+rows.length)%rows.length].i,sheetPage)}
function profile(i,t=0){hideItem();
let h=G.people[i],b=h.bio,u=h.life;if(h.fallen)return memorial(i)
sheetPage=t;focusId=i;let s=group(['储物袋','修炼','天命','生平'].map((x,j)=>btn(x,'profile('+i+','+j+')',t===j)).join(''))
s+='<div class=who>'+btn('‹','flip(-1)')+'<div><b>'+(G.star===i?'★ ':'')+badge11(b)+names(i)+'</b>　'+schoolName[school(h)]+'<small>'+stage(h)+' · '+rootLine(b)+' · '+(injured(h)?(h.riftRecovery14?'闭关疗伤 ':'养伤 ')+leftYears(h)+' 年':h.mode)+'</small></div>'+btn('›','flip(1)')+'</div>'
s+=ratingCard33(h)+planProfile34(h)+group(btn(titles14(i)||'切磋争榜','peers14('+(G.area14||0)+','+i+')',true)+btn('风云榜','hall14()'))
s+=para(spouseText14(h))+group(btn('结交录','realmContacts23('+i+')')+btn('私人灵石 · '+personalWallet24(h).reduce((n,q,j)=>n+q*stoneValues14[j],0)+(Object.values(personalAccount24(h).ancients||{}).some(n=>n>0)?' · 有私人古宝':''),'personalMenu24('+i+')',true));if(h.deep19)s+=progress19(h);if(!t)s+=pouch15(h)
if(t==1)s+=senseCard19(h)+group(btn('境界数值与压制','balance13('+i+')'))+active12(h)+card('<b>'+stage(h)+' · '+planes[h.world]+'</b>'+vitals15(h)+para('本界宗门加成：'+rankHeroText27(h))+para(h.xp+' / '+limit(h)+'　'+trialInfo(h))+card('<div class=row><b>主修功法 · '+books[slot14(h,0)]+'</b>'+btn('本命法宝','shrine('+i+')',true)+'</div>'+para('辅修/神通：'+builds14(h).slice(1).map(j=>books[j]).join(' · '))+(h.sub<2?para('下阶小境界突破需 '+subCostText14(h)):para('已至'+realm[h.lv]+'后期，可准备大境界渡劫')))+para(ageText14(h))+group(btn('功法','manual('+i+')')+btn('服丹','work(1,'+i+')')))+card('<b>'+trades[b.trade]+'　熟练度 '+u.xp[b.trade]+'</b>'+para('饱腹 '+u.food+'　精力 '+u.energy+'　心情 '+u.joy)+group(['自由','生产','出征'].map((x,j)=>btn(x,'policy('+i+','+j+')',j==u.policy)).join('')+btn('转职','industry('+i+')')))
if(t==2)s+=card(rootExplain(b))+card('<b>'+clans[h.blood]+'血脉 · '+bloodEffects[h.blood]+'</b>'+para('根骨 '+b.bone+'　悟性 '+b.mind+'　'+roots[root(h)]+'主修')+para(ways[b.type]+' · '+effects[b.type])+'天赋 '+traits[h.feat]+' · '+talents[h.feat])+b.luck.map(v=>card('<b>'+luck[v]+'</b>　'+benefits[v]+(v===0?para('当前攻击 '+pretty13(hitPower13(h))+' · 天命贡献约 '+pretty13(Math.round(hitPower13(h)*.12/1.12))+'，不突破境界压制。'):''))).join('')+btn('传承与轮回','fateBook('+i+')')
if(t==3)s+=card('<b>第 '+(h.rounds+1)+' 世　'+b.age+' 岁 · '+b.origin+'</b>'+para('历战 '+(h.battles||0)+' 场　渡劫 '+(h.passed||0)+' 次　'+spouseText14(h))+group(btn('命簿','fateBook('+i+')')+btn('道侣','ties()')+btn('仙史','historyPage()')))+[...(h.chapters||[]),...h.lineage].map(x=>card(x)).join('')+para('近日行踪')+u.notes.slice(0,4).map(para).join('')
s+='<div class="group actions">'+btn('整理储物袋','best('+i+')')+btn(G.star===i?'★ 已关注':'重点培养','favorite('+i+')',G.star===i)+btn(injured(h)?'疗伤':normal(h)||borrowable(h)?'飞升台':'渡劫','destiny('+i+')',true)+'</div>'
let rows=discipleRows14();panel('弟子 · '+(rows.findIndex(h=>h.i===i)+1)+' / '+rows.length,s);save()
if(!t){modal='actor';showUntil=0;let e=$('man');e.onpointerdown=ev=>{originX=ev.clientX;e.setPointerCapture(ev.pointerId)};e.onpointerup=ev=>{let d=ev.clientX-originX;if(Math.abs(d)>30)flip(d<0?1:-1);else showUntil=clock+1.2};manDraw()}}
function favorite(i){G.star=G.star===i?-1:i;profile(i,sheetPage);note(G.star===i?'优先分宝、服丹，修行加速 20%':'已取消重点培养')}
function manDraw(){let h=G.people[focusId],e=$('man');if(!e)return
let old=c;c=e.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,200,270);let t=clock,f=colors[root(h)],v=showUntil>clock
c.save();c.translate(100,209);c.scale(1,.3);sigil(80,t*.5,f);c.restore()
for(let j=0;j<26;j++){let a=(j*9+t*24)%205;c.globalAlpha=sin(a/205*P);box(96+82*cos(j*3.19+t*.4),218-a,2,3,j%3?f:gold)}c.globalAlpha=1
if(h.lv>=3){c.save();c.globalAlpha=.19;doll(h.i,110,146,0,3,t%1,4.2);c.restore()}
feathers(h,100,204,4.8,clock);doll(h.i,100,204+2*sin(t*2),0,v?3:0,v?1-(showUntil-clock)/1.2:(t*.65)%1,4.8)
let petId=h.mount!=null&&h.mount>=0?h.mount:G.pet;if(petId>=0)beastlet(petId,153,233,1.95,t)
if(h.lv||h.gear?.[0]){c.save();c.translate(100+68*cos(t*1.7),158+56*sin(t*1.7));c.rotate(t*1.7+P/2);tile(-2,-17,4,32,f);box(0,-17,1,31,cream);tile(-6,10,12,2,gold);c.restore()}
c=old}

const policyNames=splitWords('稳健发展 全力培养 征战天下'),illYears=[2,5,10,18,30,45,65,90,120,155,200,260]
const injured=h=>(h.restUntil||0)>G.time,leftYears=h=>Math.max(0,Math.ceil(((h.restUntil||0)-G.time)/6))
function startStory(){
ensurePills21();let old=!G.story9;G.gid??=0;G.star??=-1;G.rule??=0;G.opts??={dan:true,make:true,dress:true,storm:true,sell:true,sound:true,food:true}
G.archive??=[];G.medals??={};G.catalog??={};G.crafted??=[0,0];G.dry??=[0,0];G.reserve??=1;G.nextCare??=G.time+3;G.tallies??=Array(22).fill(0)
for(let h of G.people){h.gear??=[];h.chapters??=[]}
for(let e of [...G.bag,...G.people.flatMap(h=>h.gear)].filter(Boolean)){normalizeGear30(e);if(old&&e.q==3)e.q=5;e.id??=++G.gid;G.catalog[e.name]=e.q}
G.opts.food??=true;G.opts.dan??=true;G.story9=true;announces=[];showing=null;$('prizeBanner').hidden=true}
function ordersMenu(){panel('掌门令 · 自主经营',group(policyNames.map((v,i)=>btn(v,'G.rule='+i+';ordersMenu()',G.rule==i)).join(''))+card(['优先补库存，按需补充丹药和法器。','额外分派炼丹任务，按修为与伤势实际需求服丹。','额外分派炼器任务，优先补齐护具。'][G.rule]+para('自动炼制保留 '+(5*G.reserve)+' 草、'+(2*G.reserve)+' 铁、'+G.reserve+' 核、'+50*G.reserve+' 灵石。缺料时继续制作中间品。')+group([0,1,2].map((v,j)=>btn(['不留存','常规','高储备'][j],'G.reserve='+v+';ordersMenu()',G.reserve==v)).join('')))+
'<div class=grid>'+Object.entries({dan:'自动炼丹',make:'自动炼器',dress:'自动分宝',storm:'自动渡劫',sell:'出售余货',food:'自动服丹',catch:'自动捕兽',sound:'异象音效'}).map(([k,v])=>btn(v+' · '+(G.opts[k]?'开':'关'),"G.opts."+k+"=!G.opts."+k+";ordersMenu()",G.opts[k])).join('')+'</div>'+para('自动分宝跳过锁定物品。自动渡劫仅在回村休整后进行，有护劫丹时优先服用。自动服丹按修为、气血/普通伤势、法力、神识与同境首领需要服用，药力冷却期间不重复使用；秘境重伤禁止缩短。自动捕兽使用 1 份足迹和 1–2 枚诱灵丸。</p><p style="color:#ffac86">金丹起失败可能永久陨落，最后一名在世弟子免死。')+group(btn(G.safeStorm?'金丹起 · 手动确认 ⇄':'金丹起 · 自动冒险 ⇄','G.safeStorm=!G.safeStorm;save();ordersMenu()',G.safeStorm))+group(btn('百业 '+G.tallies.filter(Boolean).length+'/22','industry()')+btn('丹药 '+G.crafted[0],'work(1)')+btn('法器 '+G.crafted[1],'work(2)')));save()}
function rankRoll(h,z){
let xp=h?.life.xp[z+1]||0,r=roll(10000),luck=Math.min(1200,xp*35+G.lv[z?3:2]*45+(h&&has(h,z?17:1)?450:0))
let q=r<5+plane()*7?6:r<55+plane()*50?5:r<280+Math.floor(luck*.16)?4:r<780+luck||G.dry[z]>=11||z&&G.crafted[1]===1&&!G.firstRare?3:r<4600?2:1
G.dry[z]=q>=3?0:G.dry[z]+1;G.crafted[z]++;if(q>=3)G.firstRare=true;return q}
function mix(h,j,auto=true){
ensurePills21();if(!pillRecipeOpen21(j))return false;let need=herbs(j),n=pillRecipes21[j].core,res=auto?G.reserve:0,cap=auto?pillGoals21()[j]-G.pills[j]:Infinity;if(cap<=0||auto&&G.people.some(u=>!u.fallen&&u.pillJob22?.j===j))return false
if(G.herb<need+res*5||G.core<n+res)return false
G.herb-=need;G.core-=n;return finishMix22(h,j,cap)}
function finishMix22(h,j,cap=Infinity){let q=rankRoll(h,0),num=Math.min(cap,1+(q>=3?q-2:0)+(h&&has(h,1)?1:0));addPill22(j,num,q);civil12(h,4,j)
let msg=quality[q]+pills[j]+' ×'+num
if(q>=3){G.bestPill=Math.max(G.bestPill||0,q);wonder(h,msg,q,11,'丹成异象','本炉额外凝丹，已收入宝库。上品药效+12%，极品+25%（护劫丹与诱灵丸固定效力）。')}else log((h?names(h.i):'掌门')+' 炼成 '+msg);return true}
function smith(h,k,auto=true){
if(!G.blank18)return false;let r=auto?G.reserve:0;if(G.ore<5+2*r||G.core<2+r||!canSubStone14({grade:0,qty:30+50*r}))return false
if(auto&&!autoStoneAllowed29(30,Math.max(50*r,lifeReserve29()))||!marketCost22(30))return false;G.blank18--;G.ore-=5;G.core-=2
let raw=rankRoll(h,1),makerLv=h?.lv??Math.max(0,...G.people.filter(u=>!u.fallen).map(u=>u.lv)),q=Math.min(raw,makerLv<1?2:makerLv<2?3:makerLv<5?4:makerLv<9?5:6),e=createItem(k,q);if(q<3&&raw>=3)G.dry[1]=Math.min(11,(G.dry[1]||0)+1);if(k===0&&auto)fitWeapon(e,school(priority()[0]));e.maker=h?names(h.i):'掌门';e.source18=e.maker+" · 妖器胚炼制";G.lastForge=e;storeGear(e);civil12(h,5)
if(q>=3){G.bestForge=Math.max(G.bestForge||0,q);wonder(h,quality[q]+' · '+e.name,q,e.k,'法器出炉','锻造者 '+e.maker,e)}else log(e.maker+' 炼成 '+e.name)
return true}
function practiceCraft(h,j){
G.tallies[j]++
if(j===1&&G.opts.dan){autoCraftPill21(h)}
if(j===2&&G.opts.make){let u=priority()[0],v=Array.from({length:10},(_,k)=>k).sort((a,b)=>gearScore(u.gear?.[a])-gearScore(u.gear?.[b]));smith(h,v[0])}

if(j==16&&G.bag.length){let e=G.bag.find(v=>!v.graded);if(e){e.graded=true;e.mods[0][1]++}}
if(j==19&&!h.fallen)gain(h,8)
if(G.opts.dress&&[2,10,15,17].includes(j))for(let v of priority())optimize(v)}
function odds(h){let v=[87,74,68,57,50,44,39,34,28,23,17][h.lv]??0
return Math.min(97,v+sectBuff13(h,10)-Math.ceil((h.sigil?.loss||0)/2)+Math.floor((h.bio.bone-60)/6)+Math.min(12,(h.scars||0)*3)+Math.min(5,G.lv[4])+pillTrialBonus21())}
function trialInfo(h){return injured(h)?(h.riftRecovery14?'闭关疗伤 · 剩 ':'养伤中 · 剩 ')+leftYears(h)+' 年':h.rolling?'正在渡劫':sealed(h)?block14(h):'雷劫 '+odds(h)+'%'+(G.pills[2]?'（含护劫丹）':'')+(h.lv==2?' · 另判结婴 '+chance(h)+'%':'')+' · '+warning(h)}
function destiny(i){let h=G.people[i];if(normal(h)||borrowable(h))return sky()
panel('天劫 · '+names(i),card('<b>'+stage(h)+'</b>'+track(h.xp,limit(h))+para(trialInfo(h))+para('自动渡劫'+(!G.opts.storm?'已关闭':G.safeStorm&&h.lv>=2?'需手动确认':'已开启')+'，失败保留六成修为。每个游戏年为 6 秒，养伤期间停止修炼、工作和出征。')+group(injured(h)?(h.riftRecovery14?btn('查看闭关疗伤','deepMenu19('+i+')',true):btn('服用血菩丹 · 疗伤','medicate('+i+')',true)):trialReady(h)?btn('引动天劫','checkRisk('+i+')',true):needsDew14(h)?btn('化神机缘 · 太初露','dewGuide14('+i+')',true):btn('服丹','work(1,'+i+')')))+group(btn('掌门令','ordersMenu()')+btn('回人物','profile('+i+')')))}
function medicate(i){let h=G.people[i];if(!h||!injured(h))return note('当前没有需要疗养的伤势');if(!usePill21(i,1,false,true))return;save(true);if(trail.length>1)stepBack();else profile(i,1)}
function beginStorm(i){let h=G.people[i];if(realmWorkBusy34(h)||h.deep19||h.rolling||h.line!=null||h.path.length||h.mode=='做工')return note('请等修士完成当前任务')
if(!trialReady(h))return note('尚未圆满');rollTrial(h);closePanel();zoom=1.35;cam=340+(h.y-340)*compact-280/zoom;left=180+(h.x-180)*compact-180/zoom;draw()}
function rollTrial(h){if(!trialReady(h)||!canTakeTask14(h))return;G.queue=G.queue.filter(i=>i!==h.i);h.rolling={p:odds(h),end:G.time+4.2};if(G.pills[2]>0){consumePill22(2);countPill21(2);log(names(h.i)+' 引动天劫，消耗护劫丹 ×1')}h.mode='渡劫';h.timer=6;h.dir=0;animate(h,3,4.2)}
function resolveStorm(h){
let p=h.rolling.p;h.rolling=null
if(roll(100)<p&&roll(10000)<chance(h)*100){
civil12(h,9);h.lv++;(h.marks14??={})[h.lv]=h.bio.age;h.sub=h.xp=h.scars=0;h.mp=maxi15(h);h.sp=mind15(h);h.warned=null;auto14(h,true);h.passed=(h.passed||0)+1;let rd=rankRegion27(h.world||0);if(rd)rd.fame=(rd.fame||0)+8*h.lv;h.hp=hpmax(h);if(h.lv==1)h.mount=-1;if(h.lv==3){h.mount=-3;try{wonder(h,names(h.i)+' 碎丹成婴',5,12,'元婴异象','霞光贯日，百里灵潮倒灌山门，宗门上下共睹大修士诞生。');if(rd)rd.fame+=20}catch{}}
wonder(h,stage(h),h.lv>=4?5:h.lv>=3?4:3,9,'渡劫成功',h.lv==1?'御剑与御兽已解锁':h.lv==3?'解锁化光飞行':'寿元增长至 '+spanYears(h)+' 岁');lifeStart(h)
}else{if(doom12(h))return extinct(h);harm13(h,30);h.xp=Math.floor(limit(h)*.6);h.restUntil=G.time+6*years12(h);h.scars=(h.scars||0)+1;h.mode='养伤';h.hp=1;h.anim=0;chapter(h,'渡劫失败，养伤 '+years12(h)+' 年');delete h.lampRest21;effect(h,'天劫受伤','#ff9977')}
}
function healStorm(h){h.restUntil=0;delete h.riftRecovery14;h.hp=hpmax(h);chapter(h,'伤势痊愈，重返山门');lifeStart(h)}
function autoCare(dt){
if(G.time<G.nextCare)return;G.nextCare=G.time+3
autoPeakPills21();
for(let h of priority()){
autoPillCare21(h);
if(h.deep19||injured(h)||h.rolling||h.line!=null||h.path.length||(h.mode=='做工'||h.mode==='炼丹备药')||h.mode=='返村')continue
if(G.opts.storm&&(!G.safeStorm||h.lv<2)&&trialReady(h))rollTrial(h)}
if(G.opts.dress&&G.bag.length)for(let h of priority())optimize(h)
autoCatch();honors()}

let announces=[],showing=null,toneCtx
addEventListener('pointerdown',()=>{try{toneCtx??=new AudioContext();if(toneCtx.state=='suspended')toneCtx.resume()}catch{}},{passive:true})
function chime(q){if(!toneCtx||!G.opts.sound)return
for(let [i,hz] of [523,784,1046,1318,1568].slice(0,q>=5?5:3).entries()){let a=toneCtx,o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.105;o.type='sine';o.frequency.value=hz;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+1);o.start(t);o.stop(t+1.1)}}
function chapter(h,s){if(h){h.chapters??=[];h.chapters.unshift(h.bio.age+'岁 · '+s);h.chapters.length=Math.min(60,h.chapters.length)}log((h?names(h.i)+' · ':'')+s)}
function wonder(h,title,q,k,type,desc,e){let v={id:++G.gid,hero:h?.i,who:h?names(h.i):G.sect,title,q,k,type,desc,e:e?.id,year:G.year,x:h?.x??180,y:h?.y??210}
chapter(h,type+' · '+title);G.archive.unshift(v);G.archive.length=Math.min(100,G.archive.length)
if(patrolContext23===null&&(announces.length<4||q>=5||h?.i===G.star)){announces.push(v);announces.sort((a,b)=>b.q-a.q);announces.length=Math.min(6,announces.length)}}
function feed(){
let el=$('prizeBanner')
if(showing&&clock-showing.at>4.6){el.hidden=true;showing=null}
if(!showing&&announces.length){let v=showing=announces.shift();v.at=clock;el.hidden=false;el.style.setProperty('--t',qcolor[v.q]);el.innerHTML=gearPic(v.k,v.q)+'<span><b>'+v.title+'</b><small>'+v.who+' · '+v.type+'　查看 ›</small></span>';chime(v.q)}
if(!showing)return
let {x,y,q,at}=showing,t=clock-at;if(t>3.5)return
c.save();if(y<340)shrink();c.translate(x,y);c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,sin(t/3.5*P))*.8
let col=qcolor[q],g=c.createLinearGradient(-34,0,34,0);g.addColorStop(0,col+'00');g.addColorStop(.45,col+'b0');g.addColorStop(.5,'white');g.addColorStop(.55,col+'b0');g.addColorStop(1,col+'00');box(-34,-280,68,280,g)
for(let i=0;i<38;i++){let u=(t*65+i*18)%145;orb(32*sin(i*13+t*2),-u,1+i%3,i%3?col:cream)}
c.scale(1,.35);sigil(45+t*10,t,col);c.restore()}
function prizeDetail(id){let v=G.archive.find(a=>a.id===id);if(!v)return historyPage();G.ack=id
let j=G.bag.findIndex(e=>e.id===v.e),u=v.e&&G.people.find(h=>h.gear?.some(e=>e?.id===v.e)),e=u?u.gear.find(e=>e?.id===v.e):G.bag[j]
let h=priority().filter(h=>!e||canWear(h,e)).sort((a,b)=>e?diff(b,e)-diff(a,e):0)[0]
panel(v.type,'<div class=celebrate style="--t:'+qcolor[v.q]+'">'+gearPic(v.k,v.q)+'<h2>'+v.title+'</h2>'+para('第 '+v.year+' 年 · '+v.who)+v.desc+'</div>'+(e?card(detail(e)+(u?'已由 '+names(u.i)+' 入袋':h?'推荐 '+names(h.i)+' · '+ratingDeltaText33(gearRatingDelta33(h,e)):'')):'')+group((v.type.includes('现世')&&catalog.some(a=>a.name===v.title)?btn('查看特性','review('+catalog.findIndex(a=>a.name===v.title)+')',true):v.type==='宗门解锁'?btn('查看解锁','unlocks()',true):u?btn('查看入袋','profile('+u.i+')',true):j>=0?btn('分分宝备','inspectItem('+j+')',true):v.hero!=null?btn('查看弟子','profile('+v.hero+')',true):'')+btn('宗门仙史','historyPage()')))}
const honorsList=['初入仙途','丹道宗师','神兵天降','逆天改命','一剑破万法','百兽之主','千年长生','举宗飞升','万世传承','三界至尊','百业兴旺'],goals=['一人筑基','炼成极品丹药','锻造仙器','双灵根成功结婴','天骄越一小境获胜','集齐六只灵兽','一人年满千岁','十人飞升灵界','一人历经十世','三界共占二十七域','二十二业全部开工']
function honors(){let a=G.people;let marks=[a.some(h=>h.lv>=1),G.bestPill>=3,G.bestForge>=5,a.some(h=>h.lv>=3&&h.bio.grade===2),G.challengeWon,Object.keys(G.pets).length>=6,a.some(h=>h.bio.age>=1000),a.filter(h=>h.world).length>=10,a.some(h=>h.rounds>=9),G.pages.every(d=>(d||G.over).owners.every(r=>!r)),G.tallies.every(n=>n>0)]
marks.forEach((yes,j)=>{if(yes&&!G.medals[j]){G.medals[j]=G.year;G.over.shard+=2;wonder(null,honorsList[j],4,11,'仙史留名','仙晶 +2 · 永久全宗气血 +2')}})}
function historyPage(t=0){G.ack=G.archive[0]?.id;panel('宗门仙史',group(['大事记','成就','图鉴'].map((s,i)=>btn(s,'historyPage('+i+')',i==t)).join(''))+(t===0?(G.archive.map(v=>'<button class=personRow onclick="prizeDetail('+v.id+')">'+gearPic(v.k,v.q)+'<span><b style="color:'+qcolor[v.q]+'">'+v.title+'</b><small>'+v.who+' · '+v.type+'</small></span>第 '+v.year+' 年</button>').join('')||para('极品出炉、越阶胜利、渡劫和飞升将收录于此。')):t===1?card('永久加成　全宗气血 +'+2*Object.keys(G.medals).length)+goals.map((s,i)=>card('<b>'+honorsList[i]+'</b>　'+(G.medals[i]?'第 '+G.medals[i]+' 年达成':'未达成')+para(s))).join(''):card('已收录 '+Object.keys(G.catalog).length+' 件 · 显示最高品质')+Object.entries(G.catalog).map(([n,q])=>'<p style="color:'+qcolor[q]+'">'+quality[q]+' · '+n+'</p>').join('')+para('百业图鉴 · 累计生产批次')+trades.map((s,j)=>btn(s+' ×'+G.tallies[j],'showTrade('+j+')')).join(' ')))}

function sigil(r,t,f){c.save();c.rotate(t);for(let j of [1,.82])stroke(0,0,r*j,0,2*P,f,1.4);c.strokeStyle=f;c.lineWidth=1.3;c.beginPath();for(let j=0;j<=8;j++)c.lineTo(r*.92*cos(j*P*.75),r*.92*sin(j*P*.75));c.stroke();for(let j=0;j<8;j++){c.rotate(P/4);box(r-2,-1,4,3,gold)}c.restore()}
function heavens(h){let t=4.2-h.rolling.end+G.time;c.save();c.translate(h.x,h.y)
for(let j=0;j<8;j++)orb(15*cos(j*4)*2,-84+6*sin(j*8+t),15,'#262443da')
if(t%1.3>.65){c.beginPath();c.moveTo(0,-84);for(let j=0;j<9;j++)c.lineTo(sin(j*17+t*46)*9,-80+j*8);c.strokeStyle='#9765ff';c.lineWidth=6;c.stroke();c.strokeStyle='white';c.lineWidth=2;c.stroke()}
label('渡劫 '+h.rolling.p+'%',0,-111,12,gold);c.scale(1,.45);sigil(30,t,'#e7c1ff');c.restore()}
function castArt(h,m,t){let a=school(h),f=colors[root(h)],x=m.x,y=m.y-15
c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,sin(P*t))*.88
if([1,4,6].includes(a)){x=h.x;y=h.y-10}
c.translate(x,y)
for(let j=0;j<10;j++)orb(30*cos(j*4+t),-t*35+15*sin(j*9),1+j%2,f)
if(a==0||a==3){for(let j=-2;j<=2;j++){c.save();c.rotate(j*.41);c.translate(0,-(1-ease((t-.1)/.65))*72);box(-2,-25,4,27,f);box(-1,-24,2,27,cream);box(-6,-24,12,2,gold);if(a==3){box(-5,-17,10,16,gold);box(0,-15,2,11,'#ac2324')}c.restore()}}
if(a==1){for(let j=0;j<3;j++)stroke(0,0,9+((t+j/3)%1)*35,-P, P,gold,2)}
if(a==2||a==7){for(let j=-1;j<=1;j++){c.beginPath();c.moveTo(j*24,-74);for(let n=0;n<10;n++)c.lineTo(j*(22-n*2)+sin(t*32+j+n*13)*8,-72+n*8);c.strokeStyle=a==7?'#bd51ff':f;c.lineWidth=4;c.stroke();c.strokeStyle='white';c.lineWidth=1;c.stroke()}}
if(a==4)sigil(38,4*t,f)
if(a==5){for(let j=-1;j<=1;j++)stroke(0,0,18+j*5,-3+t*4,-.7+t*4,'#ffb473',3)}
if(a==6){for(let j=0;j<7;j++){c.rotate(2*P/7);box(29,-4,3,10,'#6af692');box(26,0,9,2,cream)}}
c.restore()}
function signatureSkill(h,m,party,dmg){return schoolField31(h,m,party,dmg)}

const compact=.72,mapTop=340-770*compact,mapEnd=mapTop+1080
const fit=(v,l,r)=>Math.min(r,Math.max(l,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function shrink(){c.translate(180,340);c.scale(compact,compact);c.translate(-180,-340)}
function ground(){
if(backdrop.naturalWidth)c.drawImage(backdrop,((G.zone+plane()+(plane()?0:G.area14||0))%3)*512+2,0,508,1024,-180,edit?-430:mapTop,720,edit?800:340-mapTop)
c.save();shrink();summitDraw17();c.restore()
if(fieldImage.naturalWidth){let k=(G.zone+plane()+(plane()?0:G.area14||0))%3,d=fieldImage.height/3;c.drawImage(fieldImage,0,k*d+3,fieldImage.width,d-6,-180,340,720,mapEnd-340)}
if(!plane())land14(c);let gm=c.createLinearGradient(0,292,0,388);gm.addColorStop(0,'#1a3d3300');gm.addColorStop(.45,'#1d4235cc');gm.addColorStop(.55,'#1d4235cc');gm.addColorStop(1,'#193f2400');box(-180,292,720,96,gm);if(!plane())drawSectGate14(c)

}
function randomSite(){
let used=[...G.herds,...G.fronts.filter(f=>f.team.length&&f.cx!=null).map(f=>({x:f.cx,y:f.cy}))]
let p
for(let tries=0;tries<40;tries++){p={x:-85+roll(530),y:438+roll(plane()?343:238)+(!plane()?((G.area14||0)%3)*50:0)};if(used.every(g=>dist(g,p)>Math.max(112,177-tries*2)))break}
return p}
function hatch(type,rank=null,form=null){let p=randomSite(),a=Math.random()*P*2,group={...p,a,rank:rank==null?beastRank(type):fit(rank,...wildBounds20()),form:type===2?(form??(G.herds.some(g=>g.type===2&&g.form===0)?roll(3):0)):0,type,id:++G.wildId,born:G.time,tx:p.x,ty:p.y,next:G.time+2}
group.mob=Array.from({length:type===2?1:3},(_,n)=>{let r=type===2?0:26;return {x:p.x+r*cos(a+n*2.094),y:p.y+r*sin(a+n*2.094),type,hp:1,max:1,cd:1.25+n*.52,hurt:0,attack:0,turn:n}})
G.herds.push(group);return group}
function resetWild(){
G.herds=[];G.wildId=0;G.mark=null;G.refill=G.time+5;G.wildMap=plane()*3+G.zone;G.wildRankSerial20=[0,0,0];G.wildBands20=true
for(let n of [0,1,2,0,1,2,0])hatch(n)}
function initRoam(){
prepareWorld();if(!G.herds)resetWild();else if(!G.wildBands20){G.wildBands20=true;G.wildRankSerial20=[0,0,0];for(let p of G.herds)p.rank=beastRank(p.type);while(G.herds.length<7)hatch(refillType20())}
G.opts.catch??=true;G.opts.blink=true;G.opts.wings=true
G.safeStorm??=G.time>0
for(let f of G.fronts)if(f.team.length){f.angle??=Math.random()*P*2;f.cx??=180;f.cy??=570;if(['集结','出村'].includes(f.phase)&&!f.pack)takeHerd(f)}
}
function roam(dt){
if(G.wildMap!==plane()*3+G.zone)resetWild()
if(G.time>=G.refill&&G.herds.length<7){hatch(refillType20());G.refill=G.time+6}
for(let p of G.herds){if(p.next<G.time){p.next=G.time+4+roll(4);p.tx=fit(p.x+roll(151)-75,-93,455);p.ty=fit(p.y+roll(121)-60,422,790)}
slide(p,p.tx,p.ty,dt*11)
p.mob.forEach((m,n)=>{let a=p.a+n*2.094+sin(G.time*.5)*.7,r=p.type==2?0:27;slide(m,p.x+r*cos(a),p.y+r*sin(a),dt*18)})}}
function wildArt(){
let before=F
for(let p of [...G.herds,...G.fronts.filter(f=>f.pack).map(f=>f.pack)]){
F={kind:0,id:p.form||0,stun:0};let marked=p.id===G.mark
c.save();c.globalAlpha=fit((G.time-p.born)*2,.38,1)
for(let m of p.mob)beast(m)
label((marked?'追猎 · ':'')+level11(p.rank)+(p.type===2?' '+bossName(F):zoom>.8?' '+wild()[p.type]:''),p.x,p.y-(p.type===2?70:51),zoom<.7?16:10,marked?ink:cream,marked?gold:p.type===2?'#822638eb':'#132735cb')
if(marked||zoom>1.1){let v=beast15(p.rank,p.type);label("血 "+pretty13(v.hp)+" · 攻 "+pretty13(v.atk),p.x,p.y-(p.type===2?84:65),10,gold)}if(marked){c.save();c.translate(p.x,p.y);c.scale(1,.55);sigil(53,G.time,gold);c.restore()}
c.restore()}
F=before}
function chooseHerd(x,y){
let p=G.herds.find(g=>g.mob.some(m=>Math.hypot(x-m.x,y-m.y+19)<32)||Math.hypot(x-g.x,y-g.y+68)<28)
if(!p)return
G.mark=G.mark===p.id?null:p.id;if(G.mark)G.auto=true
note(G.mark?'下一支巡山队追猎'+(p.type===2?bossName({id:p.form||0}):wild()[p.type]):'取消追猎');draw()}
function takeHerd(f){
 let q=f.rankHunt25, p=q?G.herds.filter(v=>v.type===q.type&&v.rank===q.floor&&canHunt20(f,v.rank)&&(!q.boss||v.form===0)).sort((a,b)=>a.rank-b.rank||a.born-b.born)[0]:!f.kind&&!f.forceBoss&&G.herds.find(v=>v.id===G.mark&&canHunt20(f,v.rank));
 if(q&&!p)p=hatch(q.type,q.floor,q.boss?0:null)
 // Marked prey is retained for a later capable team; an inappropriate team chooses legal prey.
 if(!p)p=G.herds.filter(v=>v.type===f.type&&canHunt20(f,v.rank)).sort((a,b)=>huntScore(f,a)-huntScore(f,b)||a.born-b.born)[0];
 // Generate a legal local target if all visible groups of the required kind are too high.
 if(!p)p=hatch(f.type,huntGoal20(f))
 if(p.id===G.mark)G.mark=null
 G.herds.splice(G.herds.indexOf(p),1);G.refill=G.time+3;f.enemyRank=p.rank;f.pack=p;f.formWild=p.form||0;f.type=p.type;f.cx=p.x;f.cy=p.y;f.angle=p.a;enterRace16(f,p)
}
function nest(f){return [f.cx??180,f.cy??590]}
function stance(f,j){let t=f.angle+j*2*P/3;return [f.cx+cos(t)*65,f.cy+sin(t)*54]}
function situate(){
let p=F.pack;F.pack=null
if(!p)return
F.mob=F.mob.map((m,j)=>Object.assign(p.mob[j],m,{x:p.mob[j].x,y:p.mob[j].y,homeX:p.mob[j].x,homeY:p.mob[j].y}))
}
function circle(dt){
for(let f of G.fronts){if(f.phase!='交战')continue
let foes=f.mob.filter(m=>m.hp),team=f.team.map(i=>G.people[i]).filter(h=>h.hp)
if(!team.length||!foes.length)continue
f.cx=foes.reduce((n,m)=>n+m.x,0)/foes.length;f.cy=foes.reduce((n,m)=>n+m.y,0)/foes.length
for(let [j,m] of foes.entries())if(!f.stun||f.stun<0){
if(m.type==2)continue
let h=team[(m.turn+j)%team.length],a=f.angle+j*2+G.time*.65
slide(m,fit(h.x+32*cos(a),-112,475),fit(h.y+28*sin(a),408,803),dt*22)}
for(let [j,h] of team.entries()){
let m=foes[(h.slot+Math.floor(h.strike/3))%foes.length],a=f.angle+h.slot*2.094+sin(G.time*.83+j)*.6+(G.time-f.started)*.24
let r=([0,1,7].includes(school(h))?40:69)+(m.type===2?11:0)
let x=fit(m.x+r*cos(a),-145,508),y=fit(m.y+.84*r*sin(a),395,828)
if(!h.anim&&dist(h,m)>98)blink(h,x,y,true)
slide(h,x,y,dt*(h.anim?15:86));h.dir=Math.abs(m.x-h.x)>Math.abs(m.y-h.y)*.65?(m.x<h.x?3:1):(m.y<h.y?2:0)
}
}}
function meet(pack){
 let lv=pack[0].enemyLv,ids=pack.map(f=>f.id+':'+f.started).join('-'),spots=G.linkSpots20??={};
 if(spots[lv]?.ids!==ids)spots[lv]={ids,x:pack.reduce((s,f)=>s+f.mob[0].x,0)/pack.length,y:pack.reduce((s,f)=>s+f.mob[0].y,0)/pack.length,a:Math.random()*P*2};
 return spots[lv]
}

const riskDeath=[0,0,3,5,8,12,16,20,24,28,32,36]
function deathRate(h){return G.people.filter(v=>!v.fallen).length<=1?0:riskDeath[h.lv]}
function warning(h){return '失败养伤 '+years12(h)+' 年'+(h.lv>=2?' · 失败后陨落 '+deathRate(h)+'%':'')}
function extinct(h){
let i=h.i;h.fallen=true;drop16(h,'雷劫');h.cause='雷劫';h.mode='陨落';h.hp=0;h.path=[];h.line=null;h.mortality=G.time;h.anim=0;h.pending=null;G.queue=G.queue.filter(j=>j!=i);G.focus=G.focus.filter(j=>j!=i)
unlinkMate14(h,'此世终结')
chapter(h,realm[h.lv]+'后期未渡过雷劫，身陨道消');wonder(h,'天劫陨落',5,6,'雷劫','英魂已入册。可在江湖恩怨中寻回储物袋。');save()}
function checkRisk(i){let h=G.people[i];if(!deathRate(h))return beginStorm(i)
panel('生死天劫',card('<b>'+names(i)+' · '+stage(h)+'</b>'+para(trialInfo(h))+'<p class=warning>若陨落，本世终止，无法在轮回殿转世。此版无广告复活。</p>')+group(btn('暂缓','stepBack()',true)+btn('确认引雷','beginStorm('+i+')')))}
function returnGear(i){let h=G.people[i];if(!h.fallen)return;for(let e of h.gear||[])if(e){e.lock=true;storeGear(e)}h.gear=[];save();memorial(i)}
function autoCatch(){
if(!G.opts.catch||G.time<(G.catchAt||0))return
G.catchAt=G.time+7
let list=G.tracks.map((n,j)=>j).filter(j=>G.tracks[j]>0&&(G.pets[j]?.lv||0)<5&&G.pills[3]>=(petBoss(j)?2:1))
list.sort((a,b)=>(G.pets[a]?.lv||0)-(G.pets[b]?.lv||0)||b-a);let j=list[0]
if(j==null)return
G.tracks[j]--;consumePill22(3,petBoss(j)?2:1);countPill21(3,petBoss(j)?2:1);G.pets[j]??={lv:0,trust:0}
let p=G.pets[j];p.lv++;p.trust=Math.max(1,p.trust||0);caught12(j);let n=G.bonds.indexOf(-1)
if(n>=0&&!G.bonds.includes(j))G.bonds[n]=j
if(G.pet<0)G.pet=j
let s=familiars[j]+' · '+p.lv+' 星';if(p.lv===1||p.lv===5)wonder(null,s,j>=3?4:3,9,'御兽堂捕获','已自动驯服，空闲队伍优先随行。');else log('自动捕获 '+s)
}
const styles=['流火金羽','青鸾灵翼','太虚星翼']
function leapKind(h){return h.lv>=4||h.bio.grade===4||has(h,10)||has(h,11)}
function wingsOf(h){return h.lv>=1||leapKind(h)?h.i%3:-1}
function blink(h,x,y,combat=false){
if(!leapKind(h)||h.nextBlink>G.time||dist(h,{x,y})<(combat?65:112)||h.delay>0)return false
h.flashStep={x:h.x,y:h.y,toX:x,toY:y,t:G.time};h.x=x;h.y=y;h.nextBlink=G.time+6;h.shifts=(h.shifts||0)+1;return true}
function echo(h){
let p=h.flashStep;if(!p)return
let t=(G.time-p.t)/.55;if(t>=1)return
let col=colors[root(h)];for(let [x,y] of [[p.x,p.y],[p.toX,p.toY]]){
c.save();if(y<340)shrink();c.translate(x,y-16);c.globalCompositeOperation='lighter';c.globalAlpha=1-t;sigil(8+24*t,5*t,col)
for(let j=0;j<14;j++){c.rotate(2*P/14);box(12+29*t,-1,12*(1-t),1.5,j%3?col:cream)}
c.restore()}}
function feathers(h,x,y,k,t){
if(!G.opts.wings||!h||wingsOf(h)<0||h.fallen)return
let n=wingsOf(h),[a,b,d]=[['#fff7bd','#ffb539','#dd4638'],['#e3ffff','#47f4e0','#2367aa'],['#f5e6ff','#d593fe','#6256cc']][n]
c.save();c.translate(x,y-12*k);c.scale(k,k)
for(let r of [-1,1]){c.save();c.scale(r,1);c.rotate(-.14+.21*sin(5*t+h.i))
for(let j=0;j<5;j++){
let len=16-j*1.45,yy=-15+j*5
for(let u=1;u<=len;u++){let v=u/len,z=yy*v+sin(v*P)*1.6;box(3+u,z,2,3.2,d);box(3+u,z,1.5,1.8,b);if(j<3)box(3+u,z-.5,1,1,a)}
box(len+4,yy,1.5,1.5,a)}
for(let j=0;j<4;j++)box(7+j*4,-10+sin(j*4+t*3)*7,1,1,a)
c.restore()}c.restore()}

const tierName=['普通','精良','稀有','绝品','天赐'],tierColor=['#c0d4d6','#82e7ac','#76caff','#e49fff','#ffcf66']
function affixRoll(q){
let r=roll(100),k=r<25?0:r<50?1:r<70?2:r<85?3:r<95?4:5
let n=roll(1000),s=n<10?4:n<60?3:n<200?2:n<500?1:0
let v=Math.floor(([1,3,5,8,12][s]+roll([2,2,3,4,5][s])+Math.floor(q/2))*[1,5,1.25,.85,.65,.55][k])
return [k,Math.max(1,v),s]}
let slotI=0,slotK=0,chosenMod=0
const currentItem=()=>slotK===10?G.people[slotI].sigil.gem13:G.people[slotI]?.gear?.[slotK],popup=()=>$('rinse')
function hideItem(){if(popup().open)popup().close()}
function closeSlot(){hideItem();if(slotK===10)return shrine(slotI);profile(slotI)}
function slotView(i,k,j=0){
let changed=!popup().open||slotI!==i||slotK!==k||chosenMod!==j
slotI=i;slotK=k;chosenMod=j
let h=G.people[i],e=currentItem(),s=chosenMod,trial=e?.rolls?.[s],at=popup().scrollTop,detailOpen=!changed&&Array.from(popup().querySelectorAll('details')).some(d=>d.open&&d.querySelector('summary')?.textContent.includes('基础词条洗练'))
let content='<div class="row rinseHead"><b>'+names(i)+' · '+kinds[k]+'</b>'+btn('完成','closeSlot()',true)+'</div>'
if(!e)content+=card('此处尚无法宝'+para('随队讨妖并夺得战利品，优先放入参战弟子的空位。也可用妖器胚炼制。')+btn('前往讨妖','hideItem();fieldMenu()',true))
if(e){
if(k<10)normalizeGear30(e);let r=charts[plane()][4][2]
content+=(k<10?perf15(h,e)+toolPanel15(h,e):'')+'<div class=row>'+(k<10?token15(k,e.q):gearPic(k,e.q))+'<div style="flex:1">'+itemText(e)+'<small style="display:block">'+e.base.map(fmt).join(' · ')+'</small></div>'+btn(e.lock?'解锁':'锁定','lockAt('+i+','+k+')')+'</div>'+
polishView(e)+'<details '+(trial?.length||detailOpen?'open':'')+'><summary>基础词条洗练 · 另选一条</summary>'+group(e.mods.map((a,n)=>btn('词条 '+(n+1)+'　'+fmt(a)+(e.rolls?.[n]?.length?' ◆':''),'slotView('+i+','+k+','+n+')',s===n)).join(''))+
'<div class=stockline>玄铁 '+G.ore+'　妖核 '+G.core+'　仙晶 '+G.over.shard+'　'+r+' '+G.goods[2]+'</div>'+
(e.lock?para('法器已锁定，解锁后才可洗练或替换。'):trial?.length?'<p>选择一条替换「'+fmt(e.mods[s])+'」，其余候选将消失。<br><b>保存消耗 1 仙晶 + 1 '+r+'</b></p>'+trial.map(([k,v,t],n)=>'<button class=offer onclick="adopt('+n+')"><span style="color:'+tierColor[t]+'">'+tierName[t]+'</span><b>'+fmt([k,v])+'</b><span>'+ratingDeltaTag33(washRating33(h,e,s,[k,v,t]))+' · 保存 ›</span></button>').join('')+group(btn('放弃本批，保留原词条','discardAsk()')):para('每次消耗 2 玄铁、1 妖核。选定时另需 1 仙晶和 1 '+r+'。')+group([1,5,10].map(n=>btn('洗 '+n+' 次','batchRoll('+n+')',n===5)).join('')))+
'<details><summary>概率、数值与材料来源</summary>'+para('锋、岩、炎、玄、星、月六类器纹影响催动倍率、资源消耗、暴击与附加效果；不提供常驻属性。普通 50% · 精良 30% · 稀有 14% · 绝品 5% · 天赐 1%。')+para('仙晶来自行会订单或珍材炼化。'+r+'来自本界第三驻地讨妖或九域领地产出。候选随法器保存，关闭后仍可选择。')+'</details></details>'
}
let list=G.bag.filter(v=>v.k===k&&canWear(h,v)).sort((a,b)=>gearRatingDelta33(h,b)-gearRatingDelta33(h,a))
content+=group((e?btn('放回宝库 · '+ratingDeltaText33(gearRatingDelta33(h,null,k)),'unwear('+i+','+k+')'):'')+btn('前往炼器','hideItem();work(2,'+i+')'))+para('可替换法器 · 综合战力变化 · '+list.length+' 件')+list.map(v=>card(itemText(v)+detail(v)+perf15(h,v)+group(btn('入袋 · '+ratingDeltaText33(gearRatingDelta33(h,v)),'putOn('+i+','+G.bag.indexOf(v)+')',gearRatingDelta33(h,v)>0)))).join('')
popup().innerHTML=content+'<p id=advice hidden></p>';if(!popup().open)popup().showModal();popup().scrollTop=changed?0:at
}
function tell(s){$('advice').hidden=false;$('advice').textContent=s}
function batchRoll(n){
let e=currentItem();if(!e||e.lock||![1,5,10].includes(n)||e.rolls?.[chosenMod]?.length)return
if(G.ore<2*n||G.core<n)return tell('本批需要 '+2*n+' 玄铁和 '+n+' 妖核')
G.ore-=2*n;G.core-=n;e.rolls??={};e.rolls[chosenMod]=Array.from({length:n},()=>affixRoll(e.q));save();slotView(slotI,slotK,chosenMod)
}
function discardAsk(){tell('本批材料不退回。');$('advice').innerHTML+=btn('确认放弃','discardRolls()')}
function discardRolls(){delete currentItem().rolls[chosenMod];save();slotView(slotI,slotK,chosenMod)}
function adopt(n){
let h=G.people[slotI],e=currentItem(),v=e?.rolls?.[chosenMod]?.[n];if(!v||e.lock)return
if(G.over.shard<1||G.goods[2]<1)return tell('材料不足，候选已保留。需要 1 仙晶和 1 '+charts[plane()][4][2])
let before=combatRating33(h);G.over.shard--;G.goods[2]--;e.mods[chosenMod]=v.slice(0,2);delete e.rolls[chosenMod];h.hp=Math.min(h.hp,hpmax(h))
chapter(h,e.name+' 洗得'+tierName[v[2]]+' · '+fmt(v))
if(v[2]>=3)wonder(h,fmt(v),v[2]+1,e.k,tierName[v[2]]+'词条',e.name,e)
save();slotView(slotI,slotK,chosenMod);tell('已保存 '+fmt(v)+' · '+ratingDeltaText33(combatRating33(h)-before))}
function pending(e){return !!e?.try11||Object.values(e?.rolls||{}).some(a=>a?.length)}

const arms=splitWords('剑 拳套 法杖 符笔 阵盘 驭铃 药鼎 魔镰')
function roots11(b){
if(b.elements){if(b.elements.length===1&&b.grade>=3)b.grade=b.bone+b.mind>=165?4:3;return b.elements}
if(b.grade>=3)b.grade=b.bone+b.mind>=165?4:3
let a=[b.root],pool=[0,1,2,3,4].filter(j=>j!==b.root)
while(a.length<Math.max(1,4-b.grade))a.push(pool.splice(roll(pool.length),1)[0])
return b.elements=a}
function geniusTier14(b){if(!b)return 0;let e=roots11(b),sum=(b.bone||0)+(b.mind||0);return e.length===1&&b.grade>=3?(sum>=182?2:sum>=165?1:0):0}
function badge11(b){let t=geniusTier14(b);return t?'<span class="glint g4">✦'+(t===2?'极品天骄':'天骄')+'</span> ':''}
function rootLine(b){return roots11(b).map(n=>roots[n]).join('')+' · '+gradesR[b.grade]}
function rootExplain(b){return '<b>'+badge11(b)+rootLine(b)+'</b>'+para('潜力 '+(b.bone+b.mind)+'/200　修炼倍率 ×'+[.085,.65,1,1.42,1.7][b.grade])+para('单属性天灵根，根骨与悟性合计 165 为天骄、182 为极品天骄，只可在同一大境界内越一个小境界。四属性伪灵根修行缓慢，止于筑基后期。')}
function fitWeapon(e,k){return convert15(e)}
function gearMinLv22(e){return [0,0,0,1,2,5,9][e?.q??0]??Infinity}
function canWear(h,e){return !!h&&!h.fallen&&!!e&&Number.isInteger(e.k)&&e.k>=0&&e.k<10&&h.lv>=gearMinLv22(e)}
function canChangeGear22(h){return h&&!h.realmJourney34&&!h.fallen&&!h.deep19&&!h.rolling&&!injured(h)&&h.line==null&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&!spar15&&!riftActive14}
function prepareWorld(){
G.maxGrade12=Math.max(sect12(),...(G.pages||[]).map(d=>d?.grade||0))
G.hoard??=[];while(G.hoard.length<catalog.length)G.hoard.push(0);G.jade??=3;G.quench??=12;G.challengeLevel=Math.min(1,G.challengeLevel||0)
G.tracks=Array.from({length:30},(_,j)=>G.tracks[j]||0)
for(let h of G.people){birthGem(h);if(h.gear?.[0]?.job==null&&h.gear?.[0])fitWeapon(h.gear[0],school(h))}
for(let e of [...G.bag,G.over.auction?.item].filter(Boolean))if(e.k===0&&e.job==null)fitWeapon(e,({剑:0,刃:7,弓:5,枪:1,戟:1})[e.name.at(-1)]??0)
for(let p of G.herds||[])p.rank??=0
for(let f of G.fronts){if(f.pack)f.pack.rank??=0;f.enemyRank??=f.enemyLv*3||0}}
function daily(){
initLifeStone14();
let d=Math.floor(G.time*6)
if(G.day11===d)return;G.day11=d
for(let k=0;k<G.people.length;k++){let h=G.people[(k+d)%G.people.length];if(h.fallen)continue;birthGem(h)
let b=h.sigil;if(!b.bound||b.last>=d)continue
if(b.auto&&!injured(h)&&!h.rolling&&(b.left>0||spendLifeStone14(1))){if(!(b.left>0)){b.left=3;G.sales++}b.left--;b.heat=Math.min(100,b.heat+.25);b.days+=10;if(b.days%30===0)civil12(h,10)}
else b.heat=Math.max(0,b.heat-.12)
if(!b.heat&&d%36===0)harm13(h,5);h.hp=Math.min(h.hp,hpmax(h));b.last=d}}
function toggleDay(i){let s=G.people[i].sigil;s.auto=!s.auto;save();shrine(i)}
function warm(i){let s=G.people[i].sigil;if(s.heat>=100)return note('灵性已满');if(!pay(0,3))return;s.heat=Math.min(100,s.heat+20);save();shrine(i)}
const gateNeed={diplomacy:2},gates=['本命温养 · 古宝 · 灵兽榜 · 基础拍卖 · 宗门大比','灵宝以上淬炼 · 古宝竞拍','锁定词条 · 外交','通天灵宝认主','十连淬炼','玄天至宝认主']
function gateStrip(){return group(btn(grades[G.grade]+' · 晋升','sect()',true)+btn('解锁路线','unlocks()'))+para(G.grade<5?'下阶 · '+gates[G.grade+1]:'圣地 · 全部开放')+group(btn('万宝录','collection()')+btn('灵兽榜','petRank()'))}
function unlocks(n=-1){G.newUnlock=false;panel('宗门 · 解锁预告',group(btn('宗门晋升','sect()',true)+btn('驻地行旅','regions()')+btn('万宝录','collection()'))+gates.map((s,k)=>{let q=rankPlan14(k);return card('<b class="'+(G.grade>=k?'glint g3':'')+'">'+(G.grade>=k?'◆ 已开':'◇ 待开')+'　'+grades[k]+(n==k?'　← 所需':'')+'</b>' +para(s)+(q?rankPreview27(k):'')+(q&&k>G.grade?para('自动核实三界在世修士：主峰 '+rankStage14(q.prime)+'，辅佐 '+q.supportCount+' 名'+rankStage14(q.support)+'及以上 · 在世弟子 '+q.live+' / 新增 '+q.novices)+para('经营满 '+q.dwell+' 年 · '+q.zoneName+' 巡猎 '+q.wins+' 胜 / 首领 '+q.bosses+' 胜 · 声望 '+q.fame+' · 初品灵石 '+q.cash)+(k===5&&!plane()?para('须首次偷渡打通人界灵脉'):''):''))}).join(''))}
function wakeGate(n){unlock14(3);G.maxGrade12=sect12();G.newUnlock=true;wonder(null,grades[n]+' · '+gates[n],5,9,'宗门解锁',gates[n]);save()}

const relicTitles=['古宝','通天灵宝','玄天至宝'],minSect=[0,3,5]
const prefixes=splitWords('栖鹭 雾帆 桐雨 澄弦 松烬 碎萤 逐汐 眠砂 叠岫 鲛泪 藏虹 霁野 流瓷 渡鸦 霜鹿 栖曜 归雁 溯夜 织云 青冥 落鲸 回澜 苍桐 隐鳞 浮岚 晦朔')
const supreme=splitWords('问潮斩夜剑 崩岳擂天臂 雨歇悬河杖 执白绘世毫 七宿照墟盘 逐魂听海铃 岁木衔春炉 暮鸦摘辰镰 寒渊栖日剑 归雁引霄杖')
const catalog=Array.from({length:210},(_,i)=>{
let t=i>=200?2:i>=100?1:0,k=t==2?[0,1,2,3,4,5,6,7,0,2][i-200]:i%8
let p=i<50||i>=100&&i<108?0:i<83||i>=108&&i<148||i===201||i===204?1:2
let n=t==2?supreme[i-200]:prefixes[Math.floor(i/8)]+['裁风剑','裂石臂','流霞杖','点烟毫','定川盘','啼音铃','凝芳炉','采月镰'][k]
return {id:i,t,k,p,name:n,fx:(i+Math.floor(i/8))%6,v:[6,19,46][t]+p*3+Math.floor(i/8)%4}})
// Append rather than renumber the original unique treasures.
const addedAncientNames22=splitWords('青霞 寒岫 琉光 暮云 澜息 雪魄 赤霜 清漪 苍梧 枕月 流萤 烟篆 凝露 尘星 紫竹 逐潮 岩泉 悬露 霜翎 归泉 云阙 烛幽 碧岚 幽汐')
for(let j=0;j<24;j++){let k=j%8,p=Math.floor(j/8);catalog.push({id:210+j,t:0,k,p,name:addedAncientNames22[j]+['灵剑','护臂','星杖','符毫','阵盘','引铃','丹炉','灵镰'][k],fx:j%6,v:8+p*3,added22:true})}
const isSupreme22=id=>catalog[id]?.t===2,isUnique22=id=>!!catalog[id]?.t
const attr11=splitWords('锋纹 岩纹 炎纹 玄纹 星纹 月纹'),stat11=(k,v)=>attr11[k]+' '+v+'阶'
function extra11(a){return Math.round(a.v*[.65,4,.9,.22,.25,.2][a.fx])}
function boon(){return 0}
function owner11(id){return G.people.filter(h=>((!h.fallen||h.sigil?.bound)&&h.ancient===id)||(!h.fallen&&h.bindPending13?.id===id&&h.bindPending13.rounds===(h.rounds||0)&&!privateAncientCount24(h,id)))}
function bind11(id,i){
let h=G.people[i],a=catalog[id];if(h.fallen||h.deep19)return
if(h.sigil.bound||h.bindPending13)return note('本命不可更改；待结契可在本命页取消')
if(h.ancient===id){delete h.ancient}else return bindAsk13(i,id)
h.hp=Math.min(h.hp,hpmax(h));h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h));save();review(id,i)}
function review(id,i=-1){
let a=catalog[id],used=owner11(id),free=G.hoard[id]-used.length
panel(relicTitles[a.t]+' · 认主',card('<div class=crest>'+icon11(a.k,4+a.t)+'<div><b class="glint g'+(2+a.t)+'">'+a.name+'</b>'+para(realmTag(a)+' · '+schoolName[a.k]+'专属 · '+(a.t?'本存档唯一':'可重复获得'))+'</div></div>'+para('认主后按特性条件触发')+record12(a)+relicShopPreview33(a)+para('持有 '+G.hoard[id]+'　闲置 '+free+'　'+grades[minSect[a.t]]+'认主')+para(a.t?(worldRelicOwner28(id)?'当前由'+worldFactionName28(worldRelicOwner28(id).world,worldRelicOwner28(id).faction)+'持有，全存档唯一，可前往争霸争夺。':'击败对应界域的妖王或空间节点首领有机会获得。'):'本界巡山、妖王掉落或宗门商店选购。'))+priority().filter(h=>school(h)===a.k).sort((u,v)=>(v.i===i)-(u.i===i)).map(h=>card('<b>'+names(h.i)+'</b>　'+(catalog[h.ancient]?.name||'未配宝')+para(soulText15(h,a))+relicPreview33(h,a)+group(h.sigil?.bound?btn(h.ancient===id?'本命 · 查看':'已有本命','shrine('+h.i+')'):h.ancient===id||privateAncientCount24(h,id)||free&&sect12()>=minSect[a.t]?btn('结为本命','bindAsk13('+h.i+','+id+')',true):''))).join('')+group(btn('返回上页','stepBack()')+btn('同门宝物','collection('+a.t+','+i+')')+btn('开山收徒','recruit()')))}
let relicTerm22='',relicPage22=0,relicSig22='';
function relicSearch22(t,i,p,have,kind){relicTerm22=$('relicWord22').value.trim();relicPage22=0;collection(t,i,p,have,kind)}
function collection(t=0,i=-1,p=-1,have=false,kind=0,page=null){
if(t>0||!t&&kind===3)kind=0
let sig=[t,i,p,have,kind].join(',');if(sig!==relicSig22){relicPage22=0;relicSig22=sig}
if(page!==null)relicPage22=page;
let h=G.people[i],list=catalog.filter(a=>(!relicTerm22||(a.name+' '+a.gift.title+' '+schoolName[a.k]+' '+realmTag(a)).includes(relicTerm22))&&a.t===t&&(!kind||a.gift.type===["","战斗","百业","专属"][kind])&&(p<0||source12(a,p))&&(!h||a.k===school(h))&&(!have||G.hoard[a.id]))
let show=(a,b=i,d=p,g=have)=>'collection('+[a,b,d,g,kind].join(',')+')'
let count=Math.max(1,Math.ceil(list.length/18));relicPage22=Math.max(0,Math.min(count-1,relicPage22));
let args=[t,i,p,have,kind].join(','),pager=group(btn('上一页','collection('+args+','+Math.max(0,relicPage22-1)+')')+para('第 '+(relicPage22+1)+' / '+count+' 页')+btn('下一页','collection('+args+','+Math.min(count-1,relicPage22+1)+')'));

panel('万宝录',group(btn('八脉寻宝 · 人界每脉双宝','hunt12()',true))+group(relicTitles.map((s,j)=>btn(s,show(j),t===j)).join(''))+group([...planes,'三界'].map((s,j)=>btn(s,show(t,i,j===3?-1:j),p===(j===3?-1:j))).join(''))+group(btn(h?schoolName[school(h)]+' · 看全部':'按当前弟子筛选',show(t,h?-1:focusId),!!h)+btn(have?'已拥有':'只看持有',show(t,i,p,!have),have))+giftList12(t,i,p,have,kind)+para((t?'本存档每件仅一份':'古宝可重复掉落')+' · '+grades[minSect[t]]+'认主 · 永久绑定，认主资格跨界保留')+
'<div class="filter22"><input id="relicWord22" placeholder="搜索宝物名称 / 特效 / 流派" onchange="relicSearch22('+args+')">'+btn('搜索','relicSearch22('+args+')')+btn('清除',"relicTerm22='';relicPage22=0;collection("+args+")")+'</div>'+pager+'<div class="book11">'+list.slice(relicPage22*18,(relicPage22+1)*18).map(a=>'<button class="'+(G.hoard[a.id]?'lit11':'')+'" onclick="review('+a.id+','+i+')">'+icon11(a.k,4+a.t)+'<small>'+realmTag(a)+' · '+schoolName[a.k]+'</small><b>'+a.name+'</b><small class=gift12>'+a.gift.title+'</small>'+relicListRating33(a)+'<small>'+(G.hoard[a.id]?'◆ ×'+G.hoard[a.id]:worldRelicOwner28(a.id)?'外宗持有':'未得')+'</small></button>').join('')+'</div>'+(list.length?pager:para('暂无匹配宝物，试试其他筛选。')));$('relicWord22').value=relicTerm22}
function drop11(t,p,sure=false){
let list=catalog.filter(a=>a.t===t&&source12(a,p)&&(!t||!worldUniqueOwned28(a.id)))
if(!list.length)return false
let a=(sure&&list.find(v=>v.k===G.seek12))||list[roll(list.length)];G.hoard[a.id]++
if(t||G.hoard[a.id]===1)wonder(null,a.name,3+t,9,relicTitles[t]+'现世',planes[p]+' · '+schoolName[a.k]+'专属，前往宝库万宝录认主。')
else log('古宝 · '+a.name+' ×'+G.hoard[a.id])
return true}
function loot11(boss){
let p=plane(),lv=F.enemyLv??0;G.quench+=boss?6:2;if(boss||roll(10)===0)G.jade++
if(boss&&p===0&&lv>=2&&humanLoot12())return
if(boss&&p&&lv>=(p===1?5:9)&&roll(100)<(p===1?2:6)&&drop11(2,p))return
if(boss&&p&&lv>=(p===1?5:9)&&roll(100)<[10,19,27][p]&&drop11(1,p))return
if(roll(100)<(boss?45:F.type===1?20:10)||!G.wins)drop11(0,p)}
familiars.push(...splitWords('玉耳兔 灵火鸦 玄冰貂 青翼虎 云海鲸 赤霄隼 星纹豹 九色鹿 天河鲲 金睛猿 雷鸣鹏 月影蛟 玄武 灵虚凤 仙露白泽 太阳金乌 太阴玉蟾 九霄应龙 紫电狻猊 混沌饕餮 瑶池青鸾 焚世朱雀 镇天麒麟 太初神龙'))
const petZone=j=>j%10%3,petBoss=j=>j%10>=3&&j%10<=5||j%10===9
function track11(b){let a=familiars.map((_,j)=>j).filter(j=>Math.floor(j/10)===plane()&&petZone(j)===G.zone&&petBoss(j)===b);return a[roll(a.length)]}
function petPlace(j){return planes[Math.floor(j/10)]+' · '+charts[Math.floor(j/10)][0][petZone(j)]+(petBoss(j)?'妖王':'野怪')}
function petSkill(j){return ['群疗','灼烧','定身'][j%3]+([' · 护盾',' · 破甲',' · 引雷'][j%6-3]||'')+'　灵力 +'+petAmp(j)}
function petAmp(j){return Math.floor(j/10)*4+Math.floor(j%10/3)+(petBoss(j)?2:0)}
function petRank(p=plane()){
panel('灵兽榜 · '+Object.keys(G.pets).length+'/30',group(btn('随行修仙','spirit17()',true)+btn('异虫榜','bugs17()'))+group(planes.map((s,n)=>btn(s,'petRank('+n+')',n===p)).join(''))+para('每界十席 · 按基础灵力排序。捕获后可驯服、升星和随行。')+familiars.map((_,j)=>j).sort((a,b)=>petAmp(b)-petAmp(a)||b-a).map((j,r)=>Math.floor(j/10)===p?card('<div class=row><b>'+(r+1)+'</b><canvas data-pet="'+j+'" width=108 height=88 style="width:52px"></canvas><div style="flex:1">'+familiars[j]+' '+('★'.repeat(G.pets[j]?.lv||0))+'<br><small>'+petPlace(j)+'</small></div>'+btn(G.tracks[j]&&G.pets[j]?.lv!==5?'捕捉':'御兽',G.tracks[j]&&G.pets[j]?.lv!==5?'huntPet('+j+')':'work(3)')+'</div>'+para(petSkill(j)+' · 足迹 '+G.tracks[j])):'').join(''));petIcons()}
const mandateText=['斩界剑鸣 · 每三击增伤 42%，并对同阶敌群追加该击基础攻击的 16%','山岳镇身 · 每三击恢复自身 35 基础气血','悬河星坠 · 神通对同阶活敌追加 36 基础伤害','白毫封疆 · 神通定身 1.5 秒','七宿结界 · 神通施展全队护盾 3.5 秒','听海引灵 · 每三击重置灵兽冷却，并增伤 24%','春木回天 · 神通回复全队各 42 基础气血','摘辰断魂 · 目标半血以下增伤 48%','寒渊问道 · 普攻增伤 36%','引霄雷歌 · 神通增伤 34%，天雷充能 +25']
function mandate(h,m,n,skill,party){
if(!wearing(h,h.ancient)||!awakened(h)||!isSupreme22(h.ancient)||!strikeOK(h))return n
let j=h.ancient-200,fire=[h.strike%3===0,h.strike%3===0,skill,skill,skill,h.strike%3===0,skill,m.hp<m.max*.5,!skill,skill][j]
if(!fire||h.mandate21>G.time)return n
h.mandate21=G.time+5
if(j===0){for(let v of F.mob)if(v!==m&&v.hp)injure(v,n*.16,h);n*=1.42}
if(j===1)patchHP13(h,35)
if(j===2)for(let v of F.mob)if(v.hp)injure(v,36,h)
if(j===3)F.stun=Math.max(F.stun,1.5)
if(j===4)F.shield=Math.max(F.shield,3.5)
if(j===5){F.petCD=0;n*=1.24}
if(j===6)heal12(party,42)
if(j===7)n*=1.48
if(j===8)n*=1.36
if(j===9){n*=1.34;F.charge=Math.min(100,F.charge+25)}
effect(h,mandateText[j].split(' ')[0],gold)
return n}
const mark11=[
['0000000000aa','000000000aca','00000000acb','0000000acb','000000acb','00d00acb','00ddacb','000ddb','000bdd','00b00dd','0b','d'],
['00000dd0dd','0000dcddcad','00dddbddbad','0dcbdbddbad','0dbbbbbbbbd','0dbbdaaadbd','0dbdacadabd','00dbdaaabd','000dbbbbd','000dddddd','000dbbbbd','000dddddd'],
['00000aa','0000adca','0000accaa','0000adaada','00000daaba','000000dd','00000dd','0000dd','000dd','00dd','0dd','d'],
['000000000dd','00000000dd','0000000dbd','000000dbd','00000dbd','0000dbd','000ddd','00dedd','00acd','0acc','0ab','b'],
['0000dddd','00ddaaaadd','0daabddb aad'.replace(' ',''),'0dadbaabd ad'.replace(' ',''),'dabdcaaadb ad'.replace(' ',''),'dadaccccadad','dadaccccadad','dabdaaacdbad','0dadbaabdad','0daabddbaad','00ddaaaadd','0000dddd'],
['00000dd','0000daad','00000dd','000ddddd','00dacaaad','00dacbbbd','00dbbcaad','0dacaaaabd','ddbbbbbbbdd','0000ddd','00000d','0000aa'],
['000cc00cc','0d0acceca0d','0ddbbbbbddd','ddaaaaaaaaadd','d0dbbbbbbd0d','dddacccaaddd','00dacbbbad','00dbbaabbd','000dddddd','000d0000d','00dd0000dd'],
['00dddddd','0daccccadd','daabbbbbbdd','b000000dd0dd','000000dd000b','00000dd','0000dd','000dd','00dd','0dd','dd']]
const pix11={}
function icon11(j,q){
if(j==null||!mark11[j])return gearPic(0,q)
let key=j+'_'+q
if(!pix11[key]){
let a=document.createElement('canvas');a.width=a.height=18;let t=a.getContext('2d')
let s=mark11[j];for(let edge of [true,false])s.forEach((r,y)=>[...r].forEach((v,x)=>{if(v==='0')return
t.fillStyle=edge?'#071921':({c:'#fffad3',a:qcolor[q],b:'#43829c',d:'#efb353',e:'#ff8552'})[v]
t.fillRect(x+3-edge,y+3-edge,edge?3:1,edge?3:1)}));pix11[key]=a.toDataURL()}
return '<span class="gem" style="--t:'+qcolor[q]+';background-image:url('+pix11[key]+');background-size:100%;image-rendering:pixelated"></span>'}

const step11=h=>h.lv*3+(h.sub||0),cap11=h=>Math.min(3*h.lv+2,step11(h)+(h.bio.grade===4?1:0)),level11=r=>realm[Math.floor(r/3)]+['初','中','后'][r%3]
function wildBounds20(){return [[0,12,25][plane()],[G.link14?14:12,26,35][plane()]]}
function refillType20(){
 let target=[3,2,2],counts=[0,0,0];for(let p of G.herds)counts[p.type]++;
 return [0,1,2].sort((a,b)=>(target[b]-counts[b])-(target[a]-counts[a])||a-b)[0]
}
function beastRank(type){
 let [base,max]=wildBounds20(),ranks=G.people.filter(h=>!h.fallen&&patrolWorld23(h)===plane()).map(step11).filter(r=>r>=base).sort((a,b)=>a-b);
 let high=fit((ranks.at(-1)??base)+(type===2?1:0),base,max),spread=high-base,serial=G.wildRankSerial20??=[0,0,0],n=serial[type]++;
 // Cycle distinct rank bands, not just a random sample of the four highest disciples.
 // Bosses alternate lower and upper first, so both types remain represented from map entry.
 let band=(type===2?[0,2,1,0,2,1]:[0,1,2,0,2,1])[n%6];
 let lo=base+Math.floor(spread*band/3),hi=band===2?high:base+Math.floor(spread*(band+1)/3);
 return fit(lo+roll(Math.max(1,hi-lo+1)),base,max)
}
function canHunt20(f,rank){return f.team.length>0&&f.team.every(i=>{let h=G.people[i];return h&&!h.fallen&&h.hp>0&&cap11(h)>=rank})}
function huntGoal20(f){
 let ranks=f.team.map(i=>G.people[i]).filter(h=>h&&!h.fallen&&h.hp>0).sort((a,b)=>step11(a)-step11(b)),[base,max]=wildBounds20();
 let mid=ranks[Math.floor(ranks.length/2)],goal=mid?(G.challengeLevel?cap11(mid):step11(mid)):base;
 let cap=ranks.length?Math.min(...ranks.map(cap11)):base;return fit(goal,base,Math.min(max,cap))
}
function huntScore(f,v){
 let goal=huntGoal20(f),eligible=f.team.map(i=>G.people[i]).filter(h=>h&&!h.fallen&&h.hp>0&&cap11(h)>=v.rank).length;
 return (canHunt20(f,v.rank)?0:1000)+Math.abs(v.rank-goal)+(v.rank>goal?10:0)+(3-eligible)*4
}
function strikeOK(h,f=F){return !!h&&!h.fallen&&h.lv>=f.enemyLv&&cap11(h)>=f.enemyRank}
function groupOK(f){return f.team.some(i=>G.people[i].hp&&strikeOK(G.people[i],f))}

const rarity11=splitWords('凡火 灵焰 紫霄 金曜 赤极'),max11=[5,24,6,3,3,3],etchSum=a=>a.reduce((s,v)=>s+(v?.pct||0),0)
function roll11(e){
let r=roll(1000),tier=r<12?4:r<80?3:r<240?2:r<540?1:0
let low=[1,26,51,76,94,101],pct=low[tier]+roll(low[tier+1]-low[tier]),v=roll(100),k=v<24?0:v<47?1:v<67?2:v<83?3:v<93?4:5
return {k,v:Math.max(1,Math.ceil(max11[k]*(1+e.q*.1)*pct/100)),tier,pct}}
function etchCost(e){return 2+(e.pins||[]).filter(Boolean).length}
function polishView(e){
if(e.q<4)return para('灵宝、仙器、神器可淬炼。当前为'+quality[e.q]+'，可洗练基础词条。')
let pins=e.pins||[],old=e.etch||[],all=e.try11,idx=e.pos11||0,data=all?.[idx]||old
let points=etchSum(data),diff=points-etchSum(old),h=G.people[slotI],soul=slotK===10,change=all?etchRating33(h,e,data,soul):0
return '<div class=forge11><div class=top11><span>◆ 神兵淬炼 '+data.length+'/5</span><span>灵韵 '+points+(all?'<em style="color:'+(diff>=0?'#9fe8af':'#ff997d')+'">'+(diff>=0?' ↑ +':' ↓ ')+diff+'</em>':'')+'</span></div>'+
para('当前淬炼贡献 '+ratingDeltaTag33(currentEtchRating33(h,e,soul)))+(all?para('保存后 '+ratingDeltaTag33(change)+' · '+ratingNum33(combatRating33(h))+' → '+ratingNum33(combatRating33(h)+change))+ratingExactPreview33(h,change):para('随机淬炼完成后显示本组战力增减；未保存不生效。'))+Array.from({length:5},(_,j)=>{let a=data[j],pre=old[j];return '<div class="line11 '+(pins[j]?'pinned':'')+'">'+(a?'<span class="glint g'+a.tier+'">◆ '+rarity11[a.tier]+'</span><span><b class="g'+a.tier+'">'+stat11(a.k,a.v)+'</b>'+(all&&pre&&!pins[j]?'<small>原 '+stat11(pre.k,pre.v)+'</small>':'')+(all&&!pins[j]?'<small>单行 '+ratingDeltaTag33(etchRating33(h,e,Array.from({length:5},(_,k)=>k===j?a:old[k]).filter(Boolean),soul))+'</small>':'')+'</span><small>'+a.pct+'%</small>':'<small>◇ '+(j+1)+'</small><span>待淬炼</span><small>—</small>')+'<button '+(all||!a?'disabled':'')+' onclick="pin11('+j+')">'+(pins[j]?'解锁':'锁定')+'</button></div>'}).join('')+
'<div class=stock11>淬砂 '+G.quench+'　妖核 '+G.core+'　灵髓 '+G.jade+'</div>'+(!all&&G.grade?'<div class=stock11>每次 '+etchCost(e)+' 砂 1 核　保存另需 1 灵髓</div>':'')+
(e.lock?para('法器已锁定，解锁后可淬炼。'):G.grade<1?group(btn('晋升山门后开启 ›','hideItem();unlocks(1)',true)):all?group(btn('‹','page11(-1)')+btn((idx+1)+' / '+all.length+' · '+(change===Math.max(...all.map(v=>etchRating33(h,e,v,soul)))?'最高战力':'看最高战力'),'page11(0)')+btn('›','page11(1)'))+group(btn('放弃本批','tellDrop11()')+btn('保存本组 · '+ratingDeltaText33(change)+' · 1 灵髓','use11()',true)):group(btn('淬炼一次','fire11(1)',true)+btn('五连','fire11(5)')+btn(G.grade>=4?'十连':'仙宗 · 十连','fire11(10)')))+'</div>'+
'<details><summary>淬炼规则 · 材料与概率</summary>'+para('每次 '+etchCost(e)+' 淬砂、1 妖核，同时刷新所有未锁行。每锁一行多花 1 砂，最多四锁。名门开启锁定，仙宗开启十连。保存一整组消耗 1 灵髓。巡山得砂，击败妖王必得灵髓。')+para('百分数为该行灵韵，五行相加为总灵韵，并非实际增伤。凡火 46% · 灵焰 30% · 紫霄 16% · 金曜 6.8% · 赤极 1.2%。')+para('锋纹 24% · 岩纹 23% · 炎纹 20% · 玄纹 16% · 星纹 10% · 月纹 7%。器纹按实际催动倍率、法力神识消耗、暴击与对应器型特效结算，不是旧版的常驻攻击、气血或攻速属性。具体数值见单次催动面板。')+'</details>'}
function rerender11(){save();if(slotK===10)return polishSoul13(slotI);slotView(slotI,slotK,chosenMod)}
function pin11(j){
let e=currentItem();if(e.q<4||e.lock||e.try11||!e.etch?.[j])return
if(G.grade<2)return tell('晋升名门后可以锁定')
e.pins??=Array(5).fill(false)
if(!e.pins[j]&&e.pins.filter(Boolean).length>=4)return tell('至少保留一行用于淬炼')
e.pins[j]=!e.pins[j];rerender11()}
function fire11(n){
let e=currentItem();if(!e||![1,5,10].includes(n))return;let v=etchCost(e)*n
if(e.q<4||e.lock||e.try11||G.grade<1)return
if(n===10&&G.grade<4)return tell('仙宗开启十连')
if(G.quench<v||G.core<n)return tell('需要 '+v+' 淬砂、'+n+' 妖核')
G.quench-=v;G.core-=n;e.try11=Array.from({length:n},()=>Array.from({length:5},(_,j)=>e.pins?.[j]?e.etch[j]:roll11(e)));e.pos11=0;page11(0);chime(3)}
function page11(d){let e=currentItem(),a=e.try11;let scores=a.map(v=>etchRating33(G.people[slotI],e,v,slotK===10));e.pos11=d?(e.pos11+d+a.length)%a.length:scores.reduce((best,v,i)=>v>scores[best]||v===scores[best]&&etchSum(a[i])>etchSum(a[best])?i:best,0);rerender11()}
function tellDrop11(){tell('淬砂和妖核不退回。');$('advice').innerHTML+=btn('确认放弃','delete currentItem().try11;rerender11()')}
function use11(){
let e=currentItem(),h=G.people[slotI]
if(!e||e.q<4||!e.try11||e.lock||G.grade<1)return
if(!G.jade)return tell('灵髓不足，候选已保存')
let before=combatRating33(h);G.jade--;let a=e.try11[e.pos11];e.etch=a;delete e.try11;h.hp=Math.min(h.hp,hpmax(h))
let top=a.filter((v,i)=>!e.pins?.[i]).sort((a,b)=>b.pct-a.pct)[0]
if(top?.tier>=3)wonder(h,rarity11[top.tier]+' · '+stat11(top.k,top.v),top.tier+2,e.k,'神兵淬炼',e.name,e)
rerender11();tell('已保存 · 灵韵 '+etchSum(a)+' · '+ratingDeltaText33(combatRating33(h)-before))}

const combatWhen=['每场首次出手','每第三次出手','施法时','普攻时','攻击半血以下目标','对妖王出手','自身气血低于七成时出手','攻击满血目标','攻击已破甲或被定身目标','队友气血低于七成时出手','灵兽随行时出手','战至第六击起出手']
const lifeWhen=['完成一次生产','完成一次修炼','与同门交谈','进店消费','完成炼丹','完成炼器','参战获胜','随队击退妖王','突破小境界','渡劫成功','温养满每三十日','宗门成功捕兽']
const strokeTags=splitWords('初锋 三叠 引法 平澜 断潮 镇妖 残照 破晓 追风 守望 同心 久战')
const townTags=splitWords('巧手 静坐 清谈 行商 丹火 炉心 凯旋 猎王 悟道 飞雷 温玉 驯灵')
const warTags=splitWords('甘露 冰魄 铁壁 破军 星雷 疾风 归元 流火')
const homeTags=splitWords('聚财 采芝 玄砂 凝核 传经 养魂 招兽 绘符')
// High-grade named treasures use real percentage attributes and battle-only traits.
const relicTriggers26=['每场首次出手','每第三次出手','施法时','普攻时','目标气血低于一半时出手','自身气血低于七成时出手'];
const noRelicStats26=Object.freeze({atk:0,hp:0,mp:0,sp:0,mit:0});
function relicStats26(a,awake=true){
 if(!a||!a.t)return noRelicStats26;
 if(a.combat26)return a.combat26[Number(!!awake)];
 const v=a.id%4,k=a.k,hi=a.t===2;
 const base=hi?[.26,.22,.24,.22,.10]:[.12,.10,.11,.10,.045];
 const role=[[.045,0,0,.015,0],[0,.06,0,0,.035],[.025,0,.05,0,0],[.02,0,0,.045,0],[0,.04,0,.015,.025],[.025,.02,0,.02,0],[0,.045,.035,0,.015],[.05,0,.02,0,0]][k];
 const f=hi&&!awake?.74:1;
 return Object.fromEntries(['atk','hp','mp','sp','mit'].map((key,i)=>[key,Math.round((base[i]+role[i]+v*(i===4?.005:.008))*f*1000)/1000]))
}
function relicLiveStats26(h){let a=catalog[h?.ancient];return a?.t&&wearing(h,a.id)?relicStats26(a,awakened(h)):relicStats26(null)}
function relicPct26(v){return +(v*100).toFixed(1)+'%'}
function relicStatLine26(a,awake=true){
 let b=relicStats26(a,awake);
 return '攻击 +'+relicPct26(b.atk)+'　气血上限 +'+relicPct26(b.hp)+'　法力上限 +'+relicPct26(b.mp)+'　神识上限 +'+relicPct26(b.sp)+'　同境承伤 −'+relicPct26(b.mit)
}
function relicBaseSoul26(a){return a.t===2?.63+a.v*.015:a.t===1?.38+a.v*.014:.16+a.v*.012}
function highGift26(a){
 let hi=a.t===2,i=a.id-100,k=hi?[7,2,8,1,3,5,6,0,7,9][a.id-200]:i%10,
 j=hi?[1,2,2,2,2,1,2,4,3,2][a.id-200]:Math.floor(i/20),v=hi?(a.id-200)%3:i%20>=10?1:0;
 // Stronger than ordinary ancient effects; no economy, cultivation, trial or revival effect.
 let amount=Number(((hi?[38,1.45,3.5,3.6,32,.70,24,40,28,26]:[18,.85,2.1,2.4,20,.34,12,24,16,14])[k]*(1+v*.08)).toFixed(2));
 let what=['最低相对气血的存活队员回复 '+amount+' 基础气血','定身群敌 '+amount+' 秒','全队护盾至少持续 '+amount+' 秒','破甲至少持续 '+amount+' 秒','天雷充能 +'+amount,'全队攻击冷却缩短 '+amount+' 秒','全队存活者各回复 '+amount+' 基础气血','本次基础伤害提高 '+amount+'%','自身回复 '+amount+'% 法力','自身回复 '+amount+'% 神识'];
 return {war:true,j,k,s:hi?3:2,amount,title:(hi?'至宝·':'灵印·')+a.name+'·'+relicWar21[k],desc:relicTriggers26[j]+'，'+what[k]+'。冷却 '+(hi?3:4)+' 秒。',type:'战斗',high26:true}
}
function source12(a,p){return a.p===p||p===0&&a.t===2&&a.id<208}
function realmTag(a){return a.t===2&&a.id<208?'人界 / '+planes[a.p]:planes[a.p]}
function wearing(h,id){let a=catalog[id];return !!a&&h&&(h.sigil?.dur==null||h.sigil.dur>0)&&!h.fallen&&h.ancient===id&&school(h)===a.k&&(h.i==null&&Number.isInteger(h.id)?worldRelicHolder28(worldRelicOwner28(id))===h:sect12()>=minSect[a.t])}
function awakened(h){return (h.world||0)>=1}
// Each tier has distinct trigger-and-effect pairings; all values reflect real handlers.
const relicWar21=['疗伤','定身','护盾','破甲','雷引','疾行','群愈','强击','回灵','凝神']
const relicHome21=['悟道','采芝','玄砂','凝核','传经','养魂','招兽','绘符','灵髓','玄铁']
const relicCombatTriggers21=[0,1,2,4,5],relicCivilTriggers21=[0,1,4,5,6,7,8,9,10,11]
function describe12(a){
let id=a.id
if(a.t)return highGift26(a)
let pos=id<100?id:id-108,idx=id-210,war=a.added22?idx%3!==2:pos<50,j=a.added22?(war?[0,1,2,4,5][Math.floor(idx/3)%5]:[0,4,5,7,8,10,9,11][Math.floor(idx/3)]):war?relicCombatTriggers21[Math.floor(pos/10)]:relicCivilTriggers21[Math.floor((pos-50)/5)],k=a.added22?(idx+Math.floor(idx/3))%10:war?pos%10:((pos-50)%5+(Math.floor((pos-50)/5)%2)*5),s=a.t?2:a.added22?1.25:1
let amount=Number(((war?[10,0.6,1.2,1.5,10,.18,6,12,7,4]:[1,2,2,1,2,6,1,1,1,2])[k]*s).toFixed(2))
if(!war)amount=Math.ceil(amount);
let what=war?['最低相对气血的存活队员回复 '+amount+' 基础气血','定身群敌 '+amount+' 秒','全队护盾至少持续 '+amount+' 秒','破甲至少持续 '+amount+' 秒','天雷充能 +'+amount,'全队攻击冷却缩短 '+amount+' 秒','全队存活者各回复 '+amount+' 基础气血','本次基础伤害提高 '+amount+'%','自身回复 '+amount+'% 法力','自身回复 '+amount+'% 神识']:['获得 '+amount+' 参悟','采得 '+amount+' 灵草','获得 '+amount+' 淬砂','凝结 '+amount+' 妖核','得到 '+amount+' 典籍','本命法宝灵性及自身精力各 +'+amount,'得到 '+amount+' 枚诱灵丸','随机一种符箓 +'+amount,'得到 '+amount+' 灵髓','得到 '+amount+' 玄铁']
let title=(war?strokeTags:townTags)[j]+'·'+(war?relicWar21:relicHome21)[k]
return {war,j,k,s,amount,title:(a.added22?'新藏·'+a.name+'·':a.t?'灵印·':'古纹·')+title,desc:(war?combatWhen:lifeWhen)[j]+'，'+what[k]+(war?'。冷却 '+(a.t?4:5)+' 秒。':'。'),type:war?'战斗':'百业'}}
for(let a of catalog){a.gift=describe12(a);if(a.t)a.combat26=[relicStats26(a,false),relicStats26(a,true)]}
function spark12(h){let a=catalog[h.ancient];G.echo12??={};G.echo12[a.id]=(G.echo12[a.id]||0)+1
if(G.time>=(h.glimmer12||0)){effect(h,a.gift.title,a.t===2?'#ffe184':a.t?'#a1f8f4':'#edbbff');h.glimmer12=G.time+2}}
function recover12(h,years=1){if(h.riftRecovery14)return;h.restUntil=Math.max(G.time,h.restUntil-years*6);if(!injured(h))healStorm(h)}
function civil12(h,j,x){
if(!h||!wearing(h,h.ancient)||catalog[h.ancient].t)return;
let a=catalog[h.ancient].gift
if(a.war===false&&a.j===j){
let n=a.amount
switch(a.k){case 0:G.insight+=n;break;case 1:G.herb+=n;break;case 2:G.quench+=n;break;case 3:G.core+=n;break;case 4:G.scroll+=n;break;case 5:h.sigil.heat=Math.min(100,h.sigil.heat+n);h.life.energy=Math.min(100,h.life.energy+n);break;case 6:G.pills[3]+=n;break;case 7:G.runes[roll(4)]+=n;break;case 8:G.jade+=n;break;case 9:G.ore+=n;break}
}else return
spark12(h)}
function caught12(j){for(let h of G.people)civil12(h,11,j)}
function quick12(party,n){for(let u of party)u.cd=Math.max(0,u.cd-n)}
function heal12(party,n){for(let u of party)if(u.hp>0)patchHP13(u,n)}
function war12(h,m,n,skill,party){
if(!wearing(h,h.ancient)||!strikeOK(h)||h.proc12>G.time)return n
let a=catalog[h.ancient].gift
if(a.war){
let fire=a.high26?[h.strike===1,h.strike%3===0,skill,!skill,m.hp<m.max/2,h.hp<hpmax(h)*.7]:[h.strike===1,h.strike%3===0,skill,!skill,m.hp<m.max/2,m.type===2]
if(!fire[a.j])return n
let v=a.amount
switch(a.k){case 0:heal12([...party].filter(u=>u.hp>0).sort((a,b)=>a.hp/hpmax(a)-b.hp/hpmax(b)).slice(0,1),v);break;case 1:F.stun=Math.max(F.stun,v);break;case 2:F.shield=Math.max(F.shield,v);break;case 3:F.break=Math.max(F.break,v);break;case 4:F.charge=Math.min(100,F.charge+v);break;case 5:quick12(party,v);break;case 6:heal12(party,v);break;case 7:n*=1+v/100;break;case 8:h.mp=Math.min(maxi15(h),(h.mp||0)+maxi15(h)*v/100);break;case 9:h.sp=Math.min(mind15(h),(h.sp||0)+mind15(h)*v/100);break}
}else return n
h.proc12=G.time+([5,4,3][catalog[h.ancient].t]);spark12(h);return n}
// Rift encounters use turn-based combat, not the normal field cooldown clock.
// Return only realm-safe attack/mitigation adjustments, with no save mutation.
function riftRelic21(h,z){
let a=catalog[h.ancient];if(!a||!wearing(h,a.id)||!riftCanStrike14(h,z))return {attack:1,mit:0}
let g=a.gift,attack=1,mit=relicLiveStats26(h).mit;
if(g.war){let s=a.t?1.5:1;attack+=([.025,.035,.015,.045,.035,.035,.025,.06,.025,.025][g.k])*s;mit+=([.025,.025,.04,0,0,.015,.035,0,.025,.015][g.k])*s}
if(a.t===2&&awakened(h)){attack+=.04;mit+=.02}
return {attack,mit:Math.min(.22,mit)}}
function hit12(h,dmg){
if(!Number.isFinite(dmg)||dmg<=0)return;
dmg=Math.max(1,Math.round(dmg*(1-relicLiveStats26(h).mit)));
if(special13(h,"镇岳铜身"))dmg=Math.max(1,Math.round(dmg*.82));if(h.hp>0&&h.hp<=dmg&&special13(h,"魂灯替命术")&&!h.ghost13){h.ghost13=true;h.hp=Math.ceil(hpmax(h)*.2);effect(h,"魂灯续命",gold);return}
h.hp=Math.max(0,h.hp-dmg)}
function doom12(h){return roll(100)<deathRate(h)}
function years12(h){return Math.ceil(illYears[h.lv])}
function relicScale(a,h){return a.t===2&&!awakened(h)?.55:1}
function relicAttributes26(a){
 if(!a.t)return '';
 return '<div class=spec15><b>认主战斗属性'+(a.t===2?' · 飞升解封后':'')+'</b>'+para(relicStatLine26(a))+para('神通共击：额外自身攻击 × '+relicPct26(relicBaseSoul26(a))+'（未含温养与淬炼）')+(a.t===2?para('人界未解封：'+relicStatLine26(a,false)+'；共击 × '+relicPct26(relicBaseSoul26(a)*.55)):'')+para('认主完好且达到宗门阶位才生效；同境减伤，不能跨大境界破防。')+'</div>'
}
function active12(h){let a=catalog[h.ancient]
if(!a)return ''
return '<div class="trait12"><b>'+a.name+' · '+a.gift.title+'</b>'+para(wearing(h,a.id)?a.gift.desc:'法宝破损或宗门阶位不足，效果暂停。')+para('当前认主贡献 '+ratingDeltaTag33(relicContribution33(h)))+(a.t?para((wearing(h,a.id)?'生效：':'未生效，预览：')+relicStatLine26(a,awakened(h))):'')+(a.t===2?para(awakened(h)?mandateText[a.id-200]+'；冷却 5 秒':'持有者飞升灵界后解封第二特性。'):'')+btn('查看法宝','review('+a.id+','+h.i+')')+'</div>'}
function record12(a){
let p=a.t===2&&a.id<208?'人界妖王亦可掉落，与上界共用唯一名额。':''
return relicAttributes26(a)+'<div class="trait12"><b class="glint g'+(a.t+2)+'">'+a.gift.title+'</b>'+para(a.gift.desc)+(a.gift.war||a.id>=100&&a.id<108||a.t===2?para('野外按秒触发；切磋、大比与秘境按回合折算，控制与加速转换为有上限的攻防效果，严格服从境界压制。'):'')+(a.t===2?'<b>飞升解封</b>'+para(mandateText[a.id-200]+'；冷却 5 秒，不突破境界压制。')+para('人界修士仅激活第一特性，共击威力按 55% 折算。持有者飞升灵界后恢复全部属性和共击加成。'+p):'')+'</div>'}
function hunt12(k){
if(k!=null){G.seek12=k;save()}
let s=G.seek12??-1
panel('人界 · 八脉寻宝',card('<b>已击退人界妖王 '+(G.kings12||0)+' 次</b>'+para('首胜必得一件通天灵宝，此后每次 10%。玄天至宝每次 1%，第 10 胜及第 40、80、120… 胜保底一次。只从未持有的宝物中抽取。')+para('仙府可佩灵宝，圣地可佩至宝。保底优先掉落所选流派。选择不影响普通随机掉率。')+group(btn('随缘','hunt12(-1)',s<0)+schoolName.map((n,j)=>btn(n,'hunt12('+j+')',s===j)).join('')))+schoolName.map((name,j)=>'<div class="pair12"><b>'+name+'</b>'+[100+(j+4)%8,200+j].map(id=>{let a=catalog[id];return '<button onclick="review('+id+')">'+icon11(j,a.t+4)+'<span>'+(G.hoard[id]?'◆ ':'')+a.name+'<small>'+a.gift.title+'</small></span></button>'}).join('')+'</div>').join('')+para('左列通天灵宝，右列玄天至宝。◆ 表示已获得。'))}
function humanLoot12(){
let n=G.kings12=(G.kings12||0)+1
let first=n===1,rare=n===10||n%40===0
let normal=(first||roll(100)<10)&&drop11(1,0,first)
let higher=(rare||roll(100)===0)&&drop11(2,0,rare)
return normal||higher}
function sect12(){return Math.max(G.grade,G.maxGrade12||0)}
function power12(a,h){return soulText15(h,a)}
function giftList12(t,i,p,have,kind){
return t>0?para('本阶全部为战斗特性'):group(['全部特性','战斗','百业','专属'].map((v,j)=>j===3&&!t?'':btn(v,'collection('+[t,i,p,have,j].join(',')+')',j===kind)).join(''))}

const classic13=[
'雨芽生息谱 星雀点锋 雾汀踏波 岚篁流刃 岩鳞护脉',
'岚篁列宿式 万窍织念录 暮雪封川 三泉回照 凝露剑衣 归鸟分锋',
'镇岳铜身 夜轮六相 冥河悬灯 绯沙换影 枕星入梦 紫翎逐电 碧瞳寻隙',
'魂灯替命术 蚀月归泉诀 五曜碎罡 霜铃拘魂 荒鼎抱山 逐风踏叶',
'金身烬羽 玉髓引炉 星砂淬骨 落樱剑幕 雷池献印',
'百兽藏形 青囊化瘴 寒渊听魄 大力岩鳞护脉',
'织梦归识 五泉藏元 斗柄引辰',
'缀星环宇 月轮裁云',
'鹤影登霄 玄关封狱',
'梵铃转世 烟河渡梦 四季听澜',
'枯枝逢雨 星火停晷',
'苍穹绘世篇'].map(splitWords)
const secret13={
雨芽生息谱:[1,6,'宗门日常静修后恢复自身 8% 气血'],岚篁列宿式:[0,0,'野外每三击追加 18% 剑芒。自铸鹿鸣听雪剑时提高至 42%'],万窍织念录:[4,9,'生产结束额外积累 1 参悟'],暮雪封川:[2,7,'野外施法令敌群定身 0.55 秒'],镇岳铜身:[4,1,'野外受到同境妖兽直击时再减伤 18%'],魂灯替命术:[5,5,'每场野战可抵挡一次同境妖兽致命直击，保留 20% 气血'],蚀月归泉诀:[3,8,'野外战胜同境妖王额外获得 20 基础修为'],五曜碎罡:[0,3,'野外施法时破甲 2.5 秒，天雷充能 +10']}
const branches13=splitWords('剑意 炼体 真元 护体 疾行 回春 聚气 破甲 吸纳 百工 护劫 御灵')
const units13=['攻击','气血','术伤','防御','攻速','施法自疗','修炼效率','施法破甲','攻击回血','生产加倍概率','引雷率','灵兽伤害']
const inc13=[2,8,3,1,2,3,5,.25,1,4,1,6]
const codex13=[]
const stems13=splitWords('秋水 照影 归墟 听潮 九华 长夜 碧落 红莲 白虹 伏龙 云海 冥河 海月 长风 无尘 天璇 星罗 神霄 碎岳 一炁 玄冰 太素 扶摇 琉璃 玉衡 凌霄 岁寒 飞瀑 落霞 空山')
const suffix13=splitWords('吐纳篇 洗髓诀 凝元法 观想经 化神录 虚空道典 融天功 镇界真解 九劫天书 仙阙宝箓 混元经 太初道章')
for(let r=0;r<12;r++)for(let k=0;k<30;k++){
let id=30*r+k,base=id<6,ref=!base&&classic13[r][k-(r?0:6)],title=base?books[k]:ref||stems13[k]+suffix13[r],fix=secret13[title]
let el=base?k:fix?.[0]??(k+5*r)%6,main=fix?.[1]??(k+3*r)%12,aux=(main+1+Math.floor(k/6)+r)%12
if(main===aux)aux=(aux+1)%12
codex13.push({id,title,el,main,aux,rank:3*r+(base||fix?0:k%3),kind:base?'基础':'云根',extra:fix?.[2]||''})
if(!base)books.push(title)}
function cast13(h,skill,n){
let l=sectBuff13(h,8)+(skill?sectBuff13(h,5):0)
if(l)patchHP13(h,l)
if(skill){
F.break=Math.max(F.break,sectBuff13(h,7))
if(special13(h,'暮雪封川'))F.stun=Math.max(F.stun,.55)
if(special13(h,'五曜碎罡')){F.break=Math.max(2.5,F.break);F.charge=Math.min(100,F.charge+10)}}
if(special13(h,'岚篁列宿式')&&h.strike%3===0){let full=made13(h,3);n*=full?1.42:1.18;effect(h,full?'列宿回锋':'岚篁流刃',gold)}
n=synergies14(h,n);return skill?cast14(h,n):n}

function birthGem(h){roots11(h.bio);if(!h.sigil?.bound){h.sigil={bound:false,heat:0,days:0,last:Math.floor(G.time*6)}}}
function resetSoul(h){
if(!h.sigil?.bound)delete h.ancient
birthGem(h);h.sigil.last=Math.floor(G.time*6)
}
function made13(h,k){return h.sigil?.bound&&h.sigil.craft===k&&h.sigil.dur>0}
function foundation13(h){return 1-(h.sigil?.loss||0)/100}
function gemPower(h){let s=h.sigil;return s?.bound&&s.dur>0?Math.floor((5+Math.min(25,Math.sqrt(Math.max(0,s.days||0)/15)))*fit(s.heat||0,0,100)/100):0}
function harm13(h,n){
let s=h.sigil;if(!s?.bound||s.dur<=0||h.fallen)return
let old=s.dur;s.dur=Math.max(0,s.dur-n)
for(let b of [60,25,0])if(old>b&&s.dur<=b){s.loss+=b?8:14;chapter(h,s.name+' 受损，根基剩余 '+(100-s.loss)+'%');if(!b)wonder(h,s.name+' 破碎',4,9,'根基受创','法宝暂时失效，可在本命页修复，之后再重塑根基。')}
h.hp=Math.min(h.hp,hpmax(h));h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h))}
const recipes13=[
['星铸','神通附带星铸共击',6,2,1,0],
['磐山','神通共击时回复 8% 气血',8,2,1,0],
['玄心','神通共击时返还 8% 法力',10,4,2,1],
['鹿鸣听雪剑','剑修限定。神通共击，与岚篁列宿式共鸣，第三击激发列宿回锋',20,8,3,2]]
function recipeName(h,k){return k===3?recipes13[k][0]:recipes13[k][0]+roots[root(h)]+arms[school(h)]}
function recipeCost(k){let a=recipes13[k];return realm[a[5]]+'起 · '+a[2]+' 玄铁 '+a[3]+' 妖核 '+a[4]+' 灵髓'}
function relicStrip(h){birthGem(h);let s=h.sigil;return '<div class=gemline>'+btn(s.bound?'本命 · '+s.name+' '+s.dur+'%':h.bindPending13?'本命 · 已预约':'◇ 铸造 / 绑定本命','shrine('+h.i+')',!s.bound||s.loss>0)+btn('藏经阁','manual('+h.i+')')+'</div>'}
function design13(i){
let h=G.people[i];if(h.sigil.bound)return shrine(i)
panel('亲手铸造 · '+names(i),para('玄铁 '+G.ore+'　妖核 '+G.core+'　灵髓 '+G.jade+' · 讨妖获得')+recipes13.map((a,k)=>k===3&&school(h)!==0?'':card('<b>'+recipeName(h,k)+'</b>'+para(a[1])+para(recipeCost(k))+(relicRatingDelta33(h,-1,k)!=null?para('铸成 '+ratingDeltaTag33(relicRatingDelta33(h,-1,k))):para('尚未解锁 · 战力 +0点'))+group(btn('查看铸造','bindAsk13('+i+',-1,'+k+')',h.lv>=a[5])))).join(''))}
// 物权、流派、阶位与任务状态分离：符合条件的契约可以预约归峰，不会因为恰好出征或闭关而永久失败。
function bindEligibility13(h,id,k){
 if(!h||h.fallen)return '修士已坐化或陨落';
 if(h.sigil?.bound)return '已有永久本命，不可重复结契';
 if(h.deep19?.kind==='forge')return '正在闭关铸造本命';
 if(!Number.isInteger(id))return '无效宝物';
 if(id<0){
   let a=recipes13[k];if(!a||!Number.isInteger(k))return '无效铸造图谱';
   if(h.lv<a[5])return '铸造须达到'+realm[a[5]];
   if(k===3&&school(h)!==0)return '该法宝仅剑修可铸造';
   if(remaining(h)<=craftYears19(h,k))return '剩余寿元不足以完成铸造';
   let lack=[];if((G.ore||0)<a[2])lack.push('玄铁 '+((a[2])-G.ore));if((G.core||0)<a[3])lack.push('妖核 '+((a[3])-G.core));if((G.jade||0)<a[4])lack.push('灵髓 '+((a[4])-G.jade));if(lack.length)return '缺少材料：'+lack.join('、');
 }else{
   let a=catalog[id];if(!a)return '万宝录中无该宝物';
   if(school(h)!==a.k)return '流派不符：仅'+schoolName[a.k]+'可认主';
   if(sect12()<minSect[a.t])return '宗门须达到'+grades[minSect[a.t]]+'才可认主';
   if(h.ancient!==id&&!privateAncientCount24(h,id)&&(G.hoard[id]||0)<=owner11(id).filter(u=>u!==h).length)return '宝库无空闲该宝物：尚未获得、已认主或已被预约';
 }
 return ''
}
function bindBusy13(h){
 if(h.realmJourney34)return '机缘归峰后';
 if(h.deep19)return '闭关结束后';
 if(puppetBusy14(h))return '傀儡铸造完成后';
 if(veinGuardBusy14(h))return '撤离灵脉驻守后';
 if(injured(h)||h.restUntil||h.hp<=1)return '伤势痊愈后';
 if(h.rolling)return '渡劫结束后';
 if(h.line!=null||h.mode==='返村')return '出征归峰后';
 if(h.mode==='做工'||h.mode==='炼丹备药')return '当前生产完成后';
 if(modal==="cup"&&G.cup&&!G.cup.done||spar15||riftActive14)return '战斗或大比结束后';
 return ''
}
function canBind13(h,id,k){return !bindEligibility13(h,id,k)&&!bindBusy13(h)&&(!h.bindPending13||h.bindPending13.id===id&&h.bindPending13.k===k)}
function bindPendingText13(h){let p=h?.bindPending13;if(!p)return '';let a=p.id<0?recipeName(h,p.k):catalog[p.id]?.name||'宝物',why=bindEligibility13(h,p.id,p.k)||bindBusy13(h)||'已具备条件，恢复时间后执行';return '已预约「'+a+'」 · '+why}
function bindAsk13(i,id,k=-1){
 let h=G.people[i];if(!h||h.fallen)return note('修士已坐化或陨落');
 birthGem(h);if(h.sigil.bound)return shrine(i);
 let a=id>=0?catalog[id]:null,recipe=id<0?recipes13[k]:null;if(!a&&!recipe)return note('未找到该契约');
 let err=bindEligibility13(h,id,k),busy=bindBusy13(h),old=h.bindPending13,existing=old&&old.id===id&&old.k===k;
 panel('本命契约 · '+names(i),card('<h3>'+(!a?recipeName(h,k):a.name)+'</h3>'+(!a?para(recipe[1])+para(recipeCost(k)):record12(a))+(relicRatingDelta33(h,id,k)!=null?para('完成结契 '+ratingDeltaTag33(relicRatingDelta33(h,id,k))):'')+'<p class=warning>结契后无法更换、放回宝库或移交。转世和夺舍也会继承。法宝受损会伤及根基。</p>'+para(h.ancient!=null&&id!==h.ancient?'原先临时认主的宝物将在结契时回到万宝录。':'')+para(err?'暂不可结契：'+err:old?bindPendingText13(h):busy?'当前须'+busy+'执行，可预约；所选宝物将预留，归峰后自动结契。':'资格满足，可立即结契。')+(!a?para('自铸预留意向，开工时才扣材料，须闭关 '+craftYears19(h,k)+' 年。'):''))+group(btn('暂不决定','stepBack()')+(old?btn('取消预约','cancelBind13('+i+')'):!err?btn(busy?'确认预约 · 自动执行':id<0?'闭关铸造 '+craftYears19(h,k)+' 年':'确认永久绑定','bindFinal13('+i+','+id+','+k+')',true):'')))
}
function cancelBind13(i){let h=G.people[i];if(!h?.bindPending13)return;delete h.bindPending13;save(true);shrine(i);note('预约已取消，宝库预留已释放')}
function executeBind13(h,id,k,show=false){
 if(!canBind13(h,id,k))return false;
 delete h.bindPending13;
 if(id<0){let a=recipes13[k],years=craftYears19(h,k);G.ore-=a[2];G.core-=a[3];G.jade-=a[4];delete h.ancient;start19(h,'forge',years,k,false,!show);save(true);return true}
 if(h.ancient!==id&&privateAncientCount24(h,id))privateAncientConsume24(h,id);h.ancient=id;finishBond19(h,id,k);save(true);if(show)shrine(h.i);return true
}
function bindFinal13(i,id,k){
 let h=G.people[i],err=bindEligibility13(h,id,k);if(err)return note(err);
 if(h.bindPending13)return note('已有本命预约，请在本命页取消后更换');
 let busy=bindBusy13(h);
 if(!busy)return executeBind13(h,id,k,true);
 h.bindPending13={id,k,rounds:h.rounds||0,year:G.year};log('本命契约 · '+names(i)+' 已预约，'+busy+'自动结契');save(true);shrine(i);note('已预约，请返回宗门推进时间；宝物预留，不会被其他人重复绑定')
}
function processBinds13(){
 for(let h of G.people){let p=h.bindPending13;if(!p)continue;
  if(h.fallen||p.rounds!==(h.rounds||0)||h.sigil?.bound||h.deep19?.kind==='forge'){delete h.bindPending13;save(true);continue}
  let err=bindEligibility13(h,p.id,p.k);
  if(err){if(err.startsWith('缺少材料'))continue;delete h.bindPending13;log('本命预约取消 · '+names(h.i)+' '+err);save(true);continue}
  if(!bindBusy13(h)){if(executeBind13(h,p.id,p.k,false)){if(p.id>=0&&h.mode==='等待结契')lifeStart(h);note(names(h.i)+' 已按预约'+(p.id<0?'开工铸造本命':'完成本命结契'))}}
 }
}
function finishBond19(h,id,k){
 if(!h||h.fallen||h.sigil?.bound)return;
 h.sigil={bound:true,craft:id<0?k:-1,name:id<0?recipeName(h,k):catalog[id].name,heat:65,days:0,dur:100,loss:0,auto:true,last:Math.floor(G.time*6)};
 h.hp=Math.min(h.hp,hpmax(h));wonder(h,h.sigil.name,5,9,'本命初成','魂契已定，此后不可更换。')
}
function mend13(i){
let h=G.people[i],s=h.sigil;if(!s.bound||h.fallen||h.line!=null||h.rolling)return note('需归村且不在渡劫中')
if(s.dur<100){if(G.ore<5||G.core<2)return note('需 5 铁 2 核');G.ore-=5;G.core-=2;s.dur=100}
else if(s.loss){if(G.jade<2||G.herb<10)return note('需 2 灵髓 10 草');G.jade-=2;G.herb-=10;s.loss=0}
save();shrine(i)}
function shrine(i){
let h=G.people[i],s=h.sigil
if(!s.bound)return panel(names(i)+' · 未结本命',(h.bindPending13?card('<b>本命预约进行中</b>'+para(bindPendingText13(h))+group(btn('取消预约','cancelBind13('+i+')')+btn('返回宗门继续','closePanel()',true))):h.deep19?.kind==='forge'?progress19(h):'')+card(ratingLine33(h)+'<p><b>大道一契，不可更改</b></p>'+para('自铸专属法宝，或从万宝录选择符合流派的古宝、通天灵宝或玄天至宝。结契后不可更换，转世保留。')+group(btn('自行铸造','design13('+i+')',true)+btn('从万宝录绑定','collection(0,'+i+',-1,true)')))+(h.ancient!=null?card('旧档临时认主 · '+catalog[h.ancient].name+group(btn('转为永久本命','bindAsk13('+i+','+h.ancient+')')+btn('归还宝库','bind11('+h.ancient+','+i+')'))):'')+rootExplain(h.bio))
panel(names(i)+' · 本命法宝',card('<div class=crest>'+icon11(school(h),5)+'<div><b class="glint g4">'+s.name+'</b>'+para('永久绑定 · 温养 '+s.days+' 日')+'</div></div>'+para('耐久 '+s.dur+'/100　根基 '+(100-s.loss)+'%　灵性 '+Math.floor(s.heat)+'%')+track(s.dur,100)+ratingLine33(h)+para('本命当前贡献 '+ratingDeltaTag33(relicContribution33(h)))+para(soulText15(h))+(s.loss?'<p class=warning>气血、攻击和修行效率受损 '+s.loss+'%，引雷率降低 '+Math.ceil(s.loss/2)+' 个百分点。</p>':'')+
group((s.dur<100?btn('修复 · '+ratingDeltaText33(soulChange33(h,{dur:100}))+' · 5 铁 2 核','mend13('+i+')',true):s.loss?btn('重塑根基 · '+ratingDeltaText33(soulChange33(h,{loss:0}))+' · 2 灵髓 10 草','mend13('+i+')',true):'')+btn(s.auto?'每日温养 · 开':'恢复温养','toggleDay('+i+')')+btn('补养 · '+ratingDeltaText33(soulChange33(h,{heat:Math.min(100,s.heat+20)}))+' · 3 草','warm('+i+')'))+para('每日温养，30 天预付 1 初品灵石，由宗门灵石库支付；自动日常支出按在世人数保留至少 20 初品灵石用于突破，晋升或首次破界条件已齐时还会优先备足费用，不挪用高阶灵石。余额不足暂停温养。灵性归零每年损耗 5 耐久，重伤败阵损失 15，渡劫失败损失 30。耐久降至 60、25、0 时分别损伤 8、8、14 点根基。破碎后特性暂停。'))+(s.craft>=0?card(recipes13[s.craft][1]):active12(h))+(isUnique22(h.ancient)?group(btn('本命淬炼','polishSoul13('+i+')',true)):'')+group(btn('回人物','profile('+i+')')+btn('境界压制','balance13('+i+')')))}
function polishSoul13(i){
let h=G.people[i],s=h.sigil
if(!s.bound||!s.dur||!(isUnique22(h.ancient)))return note('需绑定完好的通天灵宝或玄天至宝')
s.gem13??={q:isSupreme22(h.ancient)?6:5,k:9,name:s.name,id:++G.gid}
let d=popup(),at=d.open&&slotI===i&&slotK===10?d.scrollTop:0;slotI=i;slotK=10;chosenMod=0
d.innerHTML='<div class="row rinseHead"><b>'+s.name+' · 本命淬炼</b>'+btn('完成','closeSlot()',true)+'</div>'+polishView(s.gem13)+'<p id=advice hidden></p>'
if(!d.open)d.showModal();d.scrollTop=at}

const unit13=lv=>16*8**lv,scaled13=(h,n)=>Math.round(unit13(h.lv)*n)
function pretty13(v){
let i=v>=1e12?3:v>=1e8?2:v>=1e4?1:0
return i?+(v/(10000**i)).toFixed(2)+['','万','亿','兆'][i]:Math.round(v).toLocaleString('en-US')}
function vitality13(h,source=h){
let raw=rawLife13(h)+sectBuff13(h,1)
let base=Math.max(90,Math.min(500,(raw>275?275+Math.sqrt(raw-275)*8:raw)*(1+(h.sub||0)*.12))*foundation13(h))
return Math.round(scaled13(h,base)*(1+rankHeroPerk27(source,1))*(1+relicLiveStats26(h).hp))}
function force13(h,n,source=h){
let base=Math.max(14,Math.min(104,(n>56?56+Math.sqrt(n-56)*3:n)*(1+(h.sub||0)*.12))*foundation13(h)*(has(h,0)?1.12:1))
return Math.round(scaled13(h,base)*(1+rankHeroPerk27(source,0))*(1+relicLiveStats26(h).atk))}
function hitPower13(h){return force13(h,24+h.lv*5+power(h))}
function patchHP13(h,n){if(!h||h.fallen||h.hp<=0)return;if(h.riftRecovery14&&injured(h)){h.hp=1;return}h.hp=Math.min(hpmax(h),h.hp+scaled13(h,n))}
function enemyHit13(h,n,f){
if(f.enemyLv<h.lv)return 0
if(f.enemyLv>h.lv)return hpmax(h)
return scaled13(h,Math.max(2,n))}
function outgoing13(h,n,f){
if(!strikeOK(h,f))return 0
if(h.lv>f.enemyLv)return unit13(h.lv)*200
let r=step11(h)<f.enemyRank?.78:step11(h)>f.enemyRank?1.24:.92
return Math.round(force13(h,n)*r)}
function duel13(h,u,base){
if(h.lv<u.lv||cap11(h)<step11(u))return 0
if(h.lv>u.lv)return hpmax(u)
return Math.round(force13(h,base)*(step11(h)<step11(u)?.75:1))}
function squadHit13(f,n,h){
if(!f||!groupOK(f))return 0
h??=f.team.map(i=>G.people[i]).filter(v=>v.hp&&strikeOK(v,f)).sort((a,b)=>b.lv-a.lv)[0]
return h&&strikeOK(h,f)?scaled13(h,n):0}
function balance13(i){
let h=G.people[i]
panel('境界压制 · '+names(i),card('<b>'+stage(h)+'　'+(h.bio.grade===4?'天骄':'修士')+'</b>'+para('气血 '+h.hp.toLocaleString()+' / '+hpmax(h).toLocaleString()+'　攻击 '+hitPower13(h).toLocaleString())+para('本界宗门及镇宗秘典永久加成：'+rankHeroText27(h))+para('最高可伤及 '+level11(cap11(h))+'期。高出一个大境界，低境攻击无效。高境命中可直接击败低境修士。')+para('组队只计算符合条件的出手者。灵兽、符箓、援军不能突破大境界。'))+para('每升一个大境界，换算倍率 ×8。功法已按境界折算，普通储物袋法器只影响催动效果；通天灵宝与玄天至宝认主后另乘战斗属性。下表为未计高阶本命宝的基础范围。金丹即结丹。')+realm.map((s,j)=>'<div class="row law13"><b>'+s+'</b><small>气血 '+pretty13(90*unit13(j))+'–'+pretty13(500*unit13(j))+'</small><small>攻 '+pretty13(14*unit13(j))+'–'+pretty13(104*unit13(j))+'</small></div>').join(''))}
function migrate13(){
if(G.v13)return
G.v13=true
for(let h of G.people){
h.hp=h.hp?Math.min(hpmax(h),scaled13(h,h.hp)):0
if(h.pending)h.pending.dmg=scaled13(h,h.pending.dmg)
for(let e of h.gear||[])if(e)legacy13(e)}
for(let e of G.bag)legacy13(e)
for(let f of G.fronts){for(let m of f.mob||[]){let k=unit13(f.enemyLv||0);m.hp*=k;m.max*=k;if(m.bolt)m.bolt.dmg=enemyHit13(G.people[m.bolt.id],m.bolt.dmg,f)}}
if(G.cup?.duo)for(let a of G.cup.duo){a.hp=scaled13(G.people[a.i],a.hp);a.max=hpmax(G.people[a.i])}}
function legacy13(e){
if(e.q>=4)return
if(e.try11){G.quench+=etchCost(e)*e.try11.length;G.core+=e.try11.length;delete e.try11}
if(e.etch){G.jade++;delete e.etch;delete e.pins}}

const roles14=['主修','辅修','神通'],sources14=['秘境','奇遇','拍卖','宗门传承']
const focus14=[[0,4,7],[1,3,8],[2,6,4],[7,2,10],[3,9,7],[11,6,9],[5,1,10],[8,0,2]]
const kinds14=['剑雨','灵焰','潮汐','护环','雷链','灵花','符阵','星落','裂空','飞羽','极光','游龙']
const skillTags14=splitWords('凝锋 固本 奔流 归藏 迅影 返生 问心 裂阵 取魄 巧炼 避劫 唤灵')
const entry14=Object.fromEntries(Array.from({length:18},(_,i)=>[i,'入门']))
for(let a of codex13){
let k=a.id%30,r=Math.floor(a.id/30)
a.slot=r?Math.floor(k/10):Math.floor(k/6)%3
a.trigger=(a.id*11+Math.floor(a.id/6))%5
a.bonus14=2+((a.id*23)%41)/10+r*.3
a.src=(r+k+Math.floor(k/8)*2)%4
a.pattern=(a.id*7+Math.floor(a.id/6))%12
a.form=(a.id*13+Math.floor(a.id/5))%7
a.family=(a.id+Math.floor(a.id/7))%8
a.spell=(a.id*7+Math.floor(a.id/12))%10
a.gain=1+Math.floor(a.id/30)*.09+(k%5)*.055
if(a.id<18){a.rank=0;a.el=k%6}
if(a.id<6){a.main=[0,6,5,2,3,4][k];a.aux=[4,1,3,7,10,2][k]}
if(a.id===6)a.el=1
if(a.id===7)a.el=0
if(a.id===31)a.slot=1
if(a.id===32||a.id===90||a.id===92)a.slot=2
if(a.id===30){a.src=0;a.el=0}
}
function study(h){h.skills??={};h.skills[root(h)]??=1;h.pins14??={}}
function known14(id){return !!(G?.shelf14?.[id]||entry14[id])}
function available13(h,id){return !!codex13[id]&&!h.fallen&&step11(h)>=codex13[id].rank&&(h.i==null?h.scrolls?.includes(id):known14(id))}
function slot14(h,k){
let j=h.i==null?h.focus?.[k]:[h.book,h.minor14,h.power14][k]
return h.skills?.[j]>0&&available13(h,j)&&codex13[j].slot===k?j:k?null:root(h)}
function depth14(h,j){return Math.max(1,Math.min(5,h.skills?.[j]||1))+Number((h.bio?.elements||[root(h)]).includes(codex13[j]?.el))}
function builds14(h){return [slot14(h,0),slot14(h,1),slot14(h,2)]}
function special13(h,name){return builds14(h).some(j=>j!=null&&books[j]===name)}
function raw14(a,k,l){
if(!a)return 0
let f=k===a.main?1:k===a.aux?.6:0
let z=inc13[k]*l*f*a.gain*[1,.75,.55][a.slot]
return k===7?Math.round(z*100)/100:f?Math.max(1,Math.round(z)):0}
const bookCaps14=[52,200,85,30,24,60,80,3,18,50,12,70];
function sectBuff13(h,k){
if(!h?.bio)return 0
let n=0
for(let j of builds14(h))if(j!=null)n+=raw14(codex13[j],k,depth14(h,j))
return Math.min(n,bookCaps14[k])}
function attributes14(h,a,l){
return [a.main,a.aux].map(k=>{
let n=Math.min(raw14(a,k,l),bookCaps14[k]),v=[0,1,2,3,5,8].includes(k)?pretty13(scaled13(h,n))+'（基础 '+n+'）':k===7?n+'秒':n+'%'
return units13[k]+' +'+v}).join('　')}
function score14(h,a){
let el=h.bio.elements.includes(a.el),jobs=focus14[school(h)]||[]
return (el?20:0)+(a.el===root(h)?6:0)+(jobs.includes(a.main)?17:0)+(jobs.includes(a.aux)?9:0)+(a.family===school(h)?14:0)+a.rank*2+(h.skills[a.id]||0)*3+(a.slot===2&&[0,2,5,6,7].includes(a.spell)?6:0)+(a.id===30&&made13(h,3)?36:0)+(a.main===9&&h.life.policy===1?13:0)+a.gain}
function set14(h,k,j){h[['book','minor14','power14'][k]]=j}
function auto14(h,force=false){
if(h.fallen||!G.shelf14)return
study(h);for(let k=0;k<3;k++)if(slot14(h,k)==null){let id=root(h)+6*k;h.skills[id]??=1;set14(h,k,id)}
let before=builds14(h);h.nextBooks19??=[]
let mark=[G.rev14,h.lv,h.sub,h.rounds,h.life.policy,h.sigil?.craft,h.bio.grade,school(h)].join('/')
if(mark!==h.chosen14||force){
h.nextBooks19=[];for(let k=0;k<3;k++){
if(h.pins14[k]&&slot14(h,k)===[h.book,h.minor14,h.power14][k]&&slot14(h,k)!=null)continue
let best=-1,id
for(let key of Object.keys(G.shelf14)){
let a=codex13[key];if(!a||a.slot!==k||!available13(h,a.id))continue
let v=score14(h,a);if(v>best){best=v;id=a.id}}
if(id!=null){if(h.skills[id])set14(h,k,id);else h.nextBooks19.push(id)}
}
h.chosen14=mark
if(before.join()!==builds14(h).join()&&h.bio.age&&G.time>2)chapter(h,'择法 · '+builds14(h).map(j=>books[j]).join(' / '))
h.hp=Math.min(h.hp,hpmax(h))}}
function autoLearn14(h){
auto14(h);if(!runPlan34(h))plan19(h)}
function init14(){
G.fortune19??=50;G.area14??=0;G.shelf14??={...entry14};G.rev14??=1;G.pieces??=[0,0,0];G.seeds??=0;G.vein14??={last:[-999,-999,-999,-999],tries:[0,0,0,0],total:[0,0,0,0]};G.veinEconomy14=true;initLifeStone14();G.stoneWallet14??=[Math.max(0,Math.floor(G.cash||0)),0,0,0];syncStoneWallet14()
if(!G.v14){for(let e of G.bag)if(e.job===0&&e.set!=null)fitWeapon(e,0);
G.v14=true;G.seasons=(G.seasons||0)/10
for(let h of G.people){
for(let j of Object.keys(h.skills||{}))if(h.skills[j])G.shelf14[j]??='旧藏'
if(h.gear?.[0]?.job===0&&h.gear[0].set!=null)fitWeapon(h.gear[0],0);if(h.sigil?.bound&&h.sigil.craft===3)h.sigil.name='鹿鸣听雪剑'
if(h.restUntil>G.time)h.restUntil=G.time+(h.restUntil-G.time)/10
if(h.lv>=4)h.seed14=true
}}
G.shelf14={...G.shelf14,...entry14}
for(let h of G.people)auto14(h,true);init15();migrateRankRewards27();reconcileGuards14()}
// Existing book IDs and shelf strings remain compatible. Source history records the actual acquisition.
const bookSources14=['秘境','奇遇','拍卖','宗门传承','野外残页','宗门大比','外宗交换','师承遗藏'];
function bookMaxRank14(){return Math.min([14,26,35][plane()],Math.max(2,...G.people.filter(h=>!h.fallen).map(step11))+2)}
function bookSourceNames14(a){return [...new Set([sources14[a.src],'野外残页','外宗交换',a.src===0?'宗门传承':'秘境'])]}
function pool14(src,maxRank=bookMaxRank14(),minRank=0,primaryOnly=false){
 return codex13.filter(a=>!known14(a.id)&&a.rank<=maxRank&&a.rank>=minRank&&(!primaryOnly||a.src===src));
}
function pick14(src,maxRank=bookMaxRank14(),minRank=0){
 let all=pool14(src,Math.min(35,maxRank),minRank),primary=all.filter(a=>a.src===src),a=primary.length&&roll(100)<75?primary:all;
 return a[roll(a.length)]?.id;
}
function receive14(j,source){
 if(!Number.isInteger(j)||!codex13[j]||known14(j))return false;
 let a=codex13[j],meta=typeof source==='string'?{source}:source||{};
 let from=meta.source||sources14[a.src];
 if(Number.isFinite(meta.rank)&&a.rank>meta.rank)return false;
 G.shelf14[j]=from;G.bookHistory14??={};G.bookHistory14[j]={...meta,source:from,year:G.year};G.rev14++;
 wonder(null,a.title,Math.min(6,3+Math.floor(j/90)),10,'藏经阁收录',roles14[a.slot]+' · '+level11(a.rank)+'期 · '+from);
 for(let h of G.people)auto14(h);return true;
}
function unlock14(n,maxRank=bookMaxRank14(),source=sources14[n]){let id=pick14(n,maxRank);if(!receive14(id,{source,rank:maxRank}))G.insight+=3;return id}
function pages14(){G.bookPages14??=Array(12).fill(0);return G.bookPages14}
function wildBook14(f){
 if(!f||f.kind||!Number.isInteger(f.enemyRank))return;
 let rank=f.enemyRank,lv=Math.floor(rank/3),p=pages14(),chance=[3,8,20][f.type]||0;
 G.wildBookPity14??=Array(12).fill(0);
 if(roll(100)<chance||++G.wildBookPity14[lv]>=30){G.wildBookPity14[lv]=0;p[lv]++;log(realm[lv]+'功法残页 +1')}
}
function riftBook14(r,z,add,firstClear=false){
 let rank=z.baseLv*3+2; r.bookPity14??=Array(12).fill(0); let i=z.baseLv;
 if(!firstClear&&roll(100)>=35&&++r.bookPity14[i]<3)return;
 r.bookPity14[i]=0;let id=pick14(0,rank,i*3)??pick14(0,rank);
 if(receive14(id,{source:'秘境',rank,zone:z.name}))add(books[id],1,'book',3);
 else{pages14()[i]+=2;add(realm[i]+'功法残页',2,'book',3)}
}
function exchangeBook14(lv){
 if(!Number.isInteger(lv)||lv<0||lv>11||pages14()[lv]<3)return note('残页不足');
 let rank=lv*3+2,id=pick14(4,rank,lv*3);if(id==null)return note('本境功法已集齐');
 pages14()[lv]-=3;receive14(id,{source:'野外残页',rank});save();manual(pupil13)
}
function lineage14(){
 if(G.grade<1)return note('需山门');let wait=(G.lineageNext14||0)-G.year;if(wait>0)return note('传承还需 '+wait+' 年');
 let rank=bookMaxRank14(),lv=Math.floor(rank/3),cost=lv<3?[4,15]:lv<7?[8,30]:[15,60];
 if(G.insight<cost[0]||G.scroll<cost[1])return note('需 '+cost[0]+' 参悟和 '+cost[1]+' 典籍');
 let options=G.lineageOptions14;if(!options||!options.every(id=>!known14(id)&&codex13[id]?.rank<=rank)){
  options=[];for(let slot=0;slot<3;slot++){let pool=pool14(3,rank).filter(a=>a.slot===slot);if(pool.length)options.push(pool[roll(pool.length)].id)}G.lineageOptions14=options;save();
 }
 if(!options.length)return note('当前可传承的功法已集齐');
 panel('祖师传法 · 三选一',para('传承消耗 '+cost[0]+' 参悟、'+cost[1]+' 典籍，间隔 '+(lv<3?10:20)+' 年。')+options.map(id=>card('<b>'+books[id]+'</b>'+para(roles14[codex13[id].slot]+' · '+level11(codex13[id].rank))+btn('选择此卷','claimLineage14('+id+')',true))).join(''))
}
function claimLineage14(id){
 let rank=bookMaxRank14(),lv=Math.floor(rank/3),cost=lv<3?[4,15]:lv<7?[8,30]:[15,60];
 if(G.grade<1||(G.lineageNext14||0)>G.year||!G.lineageOptions14?.includes(id)||known14(id)||!codex13[id]||codex13[id].rank>rank||G.insight<cost[0]||G.scroll<cost[1])return note('传承条件不符');
 if(!receive14(id,{source:'宗门传承',rank}))return;G.insight-=cost[0];G.scroll-=cost[1];G.lineageNext14=G.year+(lv<3?10:20);delete G.lineageOptions14;save();manual(pupil13)
}
function bookWays14(){return card('<b>功法残页兑换 · 同境三页一卷</b>'+pages14().map((v,lv)=>v?para(realm[lv]+' · '+v+' 页')+btn('兑换','exchangeBook14('+lv+')',v>=3):'').join('')+para('普通妖兽3%、精英8%、妖王20%，连续30胜必得一页；秘境首通一卷、后续35%且三胜保底。'))}
let pupil13=0,filter14=-1,own14=1,term14='',bookPage22=0,bookSig22=''
function manual(i=focusId){
let h=G.people[i];if(!h||h.fallen)h=G.people.find(u=>!u.fallen)
if(!h)return family()
pupil13=i=h.i;auto14(h,true)
panel('藏经阁 · '+Object.keys(G.shelf14).length+' / 360','<div class=row><b>'+names(i)+' · '+schoolName[school(h)]+' · '+stage(h)+'</b>'+btn('换人','chooseStudent()')+'</div>'+para(rootLine(h.bio)+'　'+h.bio.age+' 岁 · '+(h.auto19===false?'手动闭关':'自主闭关'))+progress19(h)+builds14(h).map((j,k)=>{let a=codex13[j];return '<button class="roll14" onclick="sutra13('+i+','+j+')"><em style="color:'+colors[a.el]+'">'+roles14[k]+'</em><span><b>'+a.title+' · '+h.skills[j]+'重</b><small>'+attributes14(h,a,depth14(h,j))+'</small></span>'+(h.pins14[k]?'锁定':'自主')+' ›</button>'}).join('')+group(btn('祖师传法 · 三选一','lineage14()',true)+btn('奇遇','fortune()')+btn('拍卖','auction()'))+bookWays14()+para('参悟 '+G.insight+'　典籍 '+G.scroll+'　新卷入藏、晋境后择优换法')+group(['全部',...roles14].map((v,k)=>btn(v,'filter14='+(k-1)+';manual('+i+')',filter14===k-1)).join(''))+group(['全图鉴','可修','未得'].map((s,k)=>btn(s,'own14='+k+';manual('+i+')',own14===k)).join(''))+'<input id="word14" placeholder="搜名称、五行、特性或来源" oninput="term14=this.value;list14()"><div id="list14"></div>')
$('word14').value=term14;list14()}
function list14(){
let h=G.people[pupil13],sig=[pupil13,filter14,own14,term14].join('|');if(sig!==bookSig22){bookPage22=0;bookSig22=sig}
let list=codex13.filter(a=>(filter14<0||a.slot===filter14)&&(!own14||(own14===1?available13(h,a.id):!known14(a.id)))&&(a.title+roots[a.el]+units13[a.main]+units13[a.aux]+a.extra+bookSourceNames14(a).join(' ')+kinds14[a.pattern]).includes(term14.trim()));let pages=Math.max(1,Math.ceil(list.length/24));bookPage22=Math.max(0,Math.min(pages-1,bookPage22));let pager=group(btn('上一页','bookPage22--;list14()')+para('第 '+(bookPage22+1)+' / '+pages+' 页')+btn('下一页','bookPage22++;list14()'));$('list14').innerHTML=list.length?pager+list.slice(bookPage22*24,(bookPage22+1)*24).map(a=>'<button class="roll14" onclick="sutra13('+h.i+','+a.id+')"><em style="color:'+colors[a.el]+'">'+roots[a.el]+'</em><span><b>'+a.title+'</b><small>'+level11(a.rank)+' · '+roles14[a.slot]+' · '+units13[a.main]+'</small></span>'+(known14(a.id)?available13(h,a.id)?'参悟':'待晋境':bookSourceNames14(a).join('/') )+' ›</button>').join('')+pager:para('未找到匹配功法，可切换全图鉴。')}
function sutra13(i,j){
let h=G.people[i],a=codex13[j],k=a.slot,l=h.skills[j]||0,now=slot14(h,k)===j,ok=available13(h,j),v=bookStudyCost14(h,j)
panel(a.title+' · '+roles14[k],'<canvas class="sky14" width=580 height=190 id="art14" data-id="'+j+'"></canvas>'+card('<b>'+roots[a.el]+'系 · '+level11(a.rank)+'期 · '+kinds14[a.pattern]+'</b>'+para('偏向'+schoolName[a.family]+'　'+(known14(j)?'已收录 · '+G.shelf14[j]:'未收录 · '+bookSourceNames14(a).join(' / ')+' 获得')) +para('获取途径：'+bookSourceNames14(a).join(' / '))+para(names(i)+' · '+stage(h)+'　'+(l?l+'重':'未习')+(h.bio.elements.includes(a.el)?' · 同根 +1重':''))+para(attributes14(h,a,depth14(h,j)))+para(perkText14(a,h))+(a.extra?para(a.extra):'')+para('以上按当前境界折算，是本卷当前重数的基础换算值；气血/攻击经过角色曲线软上限，百分比与同类功法合计封顶。神通与主辅触发也随重数提升。野外按秒、切磋/大比/秘境按回合折算；生产、引雷、御兽仅对应场景生效。'))+(ok?group(btn(now&&h.pins14[k]?'恢复自主':l?'切换并锁定':'初学 · '+studyYears19(h,j)+' 年（免典籍）','pin14('+i+','+j+')',true)+(l&&l<5?btn('精研 '+studyYears19(h,j)+' 年 · '+v+'卷','train('+i+','+j+')'):'')):para(known14(j)?'境界尚不足':'先取得此卷方可修炼'))+group(btn('返回藏经阁','manual('+i+')')+btn('境界规则','balance13('+i+')')))}
function pin14(i,j){let h=G.people[i];if(!h||!codex13[j]||!available13(h,j))return note('功法未收录或境界不足');let k=codex13[j].slot;
if(h.deep19)return note('出关后再切换功法');if(!h.skills[j])return learn19(h,j,true);if(slot14(h,k)===j&&h.pins14[k])delete h.pins14[k];else{h.pins14[k]=1;h.skills[j]??=1;set14(h,k,j)}auto14(h,true);save();manual(i)}
function train(i,j){let h=G.people[i];if(!h)return;let l=h.skills[j]||0,v=bookStudyCost14(h,j)
if(!available13(h,j)||l>=5||G.scroll<v)return note('典籍不足或无法精研')
if(l)learn19(h,j,false,v)}

