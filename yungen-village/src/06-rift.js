// 独立空间节点地图：全屏场景切换，暂停后台主循环并驱动裂隙动画。
// 原三个索引保持不变，绝不重置旧存档的首通、保底、冷却及未结算战斗。
const riftZones14=[
 {name:'灵泉窟',enemy:'泉眼妖王',baseLv:0,theme:0,drop:1,rate:22,pity:6,color:'#65d9c9'},
 {name:'幻影廊',enemy:'幻魇晶尊',baseLv:2,theme:1,drop:2,rate:18,pity:7,color:'#b89aff'},
 {name:'镇境兽巢',enemy:'镇境玄麟',baseLv:3,theme:2,drop:0,rate:14,pity:8,color:'#ffc46c'},
 {name:'寒霜古径',enemy:'霜牙兽王',baseLv:1,theme:5,drop:1,rate:25,pity:6,color:'#a0e7ff'},
 {name:'玄雷禁地',enemy:'裂雷荒君',baseLv:4,theme:1,drop:0,rate:28,pity:6,color:'#c9abff'},
 {name:'青冥幽谷',enemy:'苍木灵皇',baseLv:5,theme:3,drop:2,rate:30,pity:6,color:'#b6ef82'},
 {name:'烛霞宫',enemy:'烛霞炎圣',baseLv:6,theme:4,drop:0,rate:32,pity:5,color:'#ffae73'},
 {name:'雪寂天阶',enemy:'雪寂天猊',baseLv:7,theme:5,drop:1,rate:34,pity:5,color:'#8ccaff'},
 {name:'落日天阙',enemy:'劫烬尊皇',baseLv:8,theme:2,drop:2,rate:36,pity:5,color:'#ffd18a'},
 {name:'仙露灵境',enemy:'九霄碧龙',baseLv:9,theme:3,drop:0,rate:38,pity:4,color:'#afffd8'},
 {name:'紫辰星宫',enemy:'紫辰星君',baseLv:10,theme:1,drop:1,rate:40,pity:4,color:'#f0b1ff'},
 {name:'终墟神庭',enemy:'终墟玄祖',baseLv:11,theme:2,drop:2,rate:42,pity:4,color:'#ffe593'}
];
const riftBossHP14=[1800,2250,2900,3400,3800,4200,4700,4900,5100,5300,5450,5600],riftBossAtk14=[63,75,84,93,105,113,120,124,128,132,136,140];
const riftCooldown14=[6,12,18,9,22,24,26,28,30,32,34,36],riftRoundLimit14=16;
function riftRealmIndex14(lv){return lv<5?0:lv<9?1:2}
function riftLootTable14(lv){return {herb:48+16*lv,ore:18+8*lv,core:12+6*lv,jade:4+Math.floor(lv/2)*2,quench:12+5*lv,scroll:30+10*lv,insight:25+10*lv,xp:72+18*lv,gear4:lv<4?40:lv<9?50:56,gear5:lv<4?5:lv<9?13:23,gear6:lv<4?0:lv<9?2:6,unique:lv<4?12:lv<9?25:40,supreme:lv<4?.5:lv<9?2:6,bugs:Math.min(90,65+3*lv),void:lv>=3?3+.4*(lv-3):0,keyQty:1+Math.floor(lv/3),event:35}}
const riftWindow14=100,riftMaxEntries14=3,riftMaxPuppets14=2;
function riftState14(){
 let r=G.riftMap14??={zone:0,team:[],pity:[],wins:[],log:[],readyAt:[]};
 r.zone=Math.max(0,Math.min(riftZones14.length-1,Number.isInteger(r.zone)?r.zone:0));r.team??=[];r.log??=[];r.puppets??=[];r.entries14??=[];
 for(let k of ['pity','wins','readyAt','bugPity14']){r[k]??=[];while(r[k].length<riftZones14.length)r[k].push(0)}
 while(r.entries14.length<riftZones14.length)r.entries14.push([]);
 return r
}
function riftRecent14(r,zone){return (r.entries14[zone]||[]).filter(e=>G.year-e.year<riftWindow14)}
function riftUses14(r,zone){return riftRecent14(r,zone).length}
function riftHeroEntry14(r,zone,i){return riftRecent14(r,zone).find(e=>e.ids.includes(i))}
function riftEntryWait14(r,zone){let a=riftRecent14(r,zone);return a.length>=riftMaxEntries14?Math.max(0,Math.min(...a.map(e=>e.year))+riftWindow14-G.year):0}
function riftRecordEntry14(r,zone,ids){r.entries14[zone]=riftRecent14(r,zone);r.entries14[zone].push({year:G.year,ids:[...new Set(ids)]})}
function riftPuppetEligible14(p,z){return p&&p.job==='guard'&&(p.dur14??100)>0&&puppetRealm14(p)>=z.baseLv}
function riftPuppetStats14(p,z){let lv=puppetRealm14(p),u=unit13(lv),max=u*(150+20*lv);return {id:p.uid14,name:p.name,lv,max,hp:Math.max(1,Math.round(max*p.dur14/100)),atk:lv>z.baseLv?u*160:u*(28+lv*2.5)}}
function riftPuppets14(r,z){return ensurePuppets14().filter(p=>r.puppets.includes(p.uid14)&&riftPuppetEligible14(p,z)).slice(0,riftMaxPuppets14)}
function riftTogglePuppet14(id){let r=riftState14();if(riftBusy14())return note('交战中不能更换傀儡');let p=ensurePuppets14().find(p=>p.uid14===id);if(!riftPuppetEligible14(p,riftZones14[r.zone]))return note('傀儡需护山待命、完好且境界相符');if(r.puppets.includes(id))r.puppets=r.puppets.filter(i=>i!==id);else if(r.puppets.length<riftMaxPuppets14)r.puppets.push(id);else return note('最多携带两具傀儡');save();renderRiftMap14()}
function riftCanStrike14(h,z){return h.lv>z.baseLv||h.lv===z.baseLv&&cap11(h)>=z.baseLv*3+2}
function riftAttackPower14(h,z){return !riftCanStrike14(h,z)?0:h.lv>z.baseLv?unit13(h.lv)*200:Math.round(Math.max(12,h.i==null?view15(h).atk:hitPower13(h))*riftRelic21(h,z).attack)}
function riftEligible14(h){return canTakeTask14(h)&&h.hp>1}
function riftAlive14(){return G.people.filter(riftEligible14)}
function riftZoneEligible14(h,zone){return riftEligible14(h)&&riftCanStrike14(h,riftZones14[zone])&&!riftHeroEntry14(riftState14(),zone,h.i)}
function riftZoneParty14(r){return riftAlive14().filter(h=>riftZoneEligible14(h,r.zone))}
// 地图坐标固定为 900 × 650，触屏输入按 canvas 实际显示尺寸换算。
const riftMapW14=900,riftMapH14=650,riftBossPos14={x:698,y:332};
let riftWalk14=null,riftPos14={x:184,y:494},riftRoundClock14=0,riftVisual14=1,riftSpeed14=1,riftSceneClock14=0,riftResult14=null;
function riftBusy14(){return !!riftState14().battle||!!riftState14().lootPending14||!!riftWalk14?.attack}
function riftResetView14(){riftWalk14=null;riftPos14={x:184,y:494};riftRoundClock14=0;riftVisual14=1;riftSpeed14=1;riftResult14=null}
function riftGo14(x,y,attack=false){if(!riftActive14||riftState14().battle)return;riftResult14=null;riftWalk14={x:Math.max(170,Math.min(730,x)),y:Math.max(270,Math.min(485,y)),attack};renderRiftMap14()}
function riftCanvasTap14(e){if(!riftActive14||riftState14().battle)return;let a=$('riftMapArt').getBoundingClientRect();if(a.width<=0||a.height<=0)return;let x=(e.clientX-a.left)*riftMapW14/a.width,y=(e.clientY-a.top)*riftMapH14/a.height;if(!Number.isFinite(x)||!Number.isFinite(y))return;if(Math.hypot(x-riftBossPos14.x,y-riftBossPos14.y+45)<105)return riftChallenge14();riftGo14(x,y)}
function riftToggleSpeed14(){riftSpeed14=riftSpeed14===1?2:1;renderRiftMap14()}
function resumeRift14(){let r=riftState14(),b=r.battle;if(b){settleRiftBattle14(!b.finished);if(r.lootPending14)return}r.lootPending14=false;$('riftLootPage14').hidden=true;riftWalk14=null;riftActive14=false;$('riftWorld').hidden=true;document.body.classList.remove('rift-open');closePanel();save(true);home()}
function riftEnemyStats14(team,zone,puppets=[]){
 let z=riftZones14[zone],u=unit13(z.baseLv);
 // 固定境界曲线，完全不随玩家攻击力同步增长；高境界回低阶秘境可以碾压。
 let enemyHp=Math.round(u*riftBossHP14[z.baseLv]*1.07),enemyAtk=Math.round(u*riftBossAtk14[z.baseLv]);
 let partyPower=team.reduce((n,h)=>n+riftAttackPower14(h,z),0)+puppets.reduce((n,p)=>n+riftPuppetStats14(p,z).atk,0),rounds=partyPower?Math.ceil(enemyHp/partyPower):Infinity;
 let effectiveLife=team.reduce((n,h)=>n+Math.max(0,riftMemberHP34(h)),0)+puppets.reduce((n,p)=>n+riftPuppetStats14(p,z).hp,0),risk=(Math.max(0,rounds-1)*enemyAtk)/Math.max(1,effectiveLife);
 let tag=rounds<=2?'境界碾压':rounds>riftRoundLimit14?'战力不足':rounds<=8&&risk<.65?'均衡':'险战';
 return {enemyHp,enemyAtk,enemyLv:z.baseLv,partyPower,rounds,tag};
}
function openRiftMap14(){
 closePanel();riftResetView14();ensurePuppets14();let r=riftState14(),alivePeople=riftZoneParty14(r);r.puppets=riftPuppets14(r,riftZones14[r.zone]).map(p=>p.uid14);
 r.team=r.team.filter(i=>alivePeople.some(h=>h.i===i));
 if(!r.team.length)r.team=balancedTeam31(alivePeople,Math.min(6,alivePeople.length),true).map(h=>h.i);riftTrimGuests34(r);
 riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();if(r.lootPending14&&r.lastLoot14)showRiftLoot14(r.lastLoot14);save(true);
}
function closeRiftMap14(){resumeRift14()}
function riftLeave14(){resumeRift14();if(!riftActive14)note('已撤离星坠峡，材料保留，宗门时间继续')}
function riftSetZone14(i){if(riftBusy14())return note('探索交战中，请先结束或撤离');let r=riftState14(),speed=riftSpeed14;riftResetView14();riftSpeed14=speed;r.zone=Math.max(0,Math.min(riftZones14.length-1,i));r.puppets=riftPuppets14(r,riftZones14[r.zone]).map(p=>p.uid14);r.team=r.team.filter(id=>riftZoneEligible14(G.people[id],r.zone));r.guests34=[];if(!r.team.length)riftBestTeam14();else{save();renderRiftMap14()}}
function riftToggleHero14(i){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),h=G.people[i];if(!riftZoneEligible14(h,r.zone))return note('该修士忙碌、境界不足或百年内已出战');riftResult14=null;let at=r.team.indexOf(i);if(at>=0)r.team.splice(at,1);else if(r.team.length+riftGuestParty34(r).length<6)r.team.push(i);else return note('最多选择六名修士（含援手）');riftTrimGuests34(r);save();renderRiftMap14()}
function riftBestTeam14(){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),alivePeople=riftZoneParty14(r);riftResult14=null;r.team=balancedTeam31(alivePeople,Math.min(6-riftGuestParty34(r).length,alivePeople.length),true).map(h=>h.i);riftTrimGuests34(r);save();renderRiftMap14();note('已编入同境协作 '+r.team.length+' 人')}
function riftHealTeam14(){if(riftBusy14())return note('探索交战中不可整队回春');let r=riftState14(),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(!team.length)return note('请先编入出战修士');if((G.herb||0)<3)return note('灵草不足 3 株');G.herb-=3;team.forEach(h=>h.hp=Math.min(hpmax(h),h.hp+Math.round(hpmax(h)*.45)));save(true);renderRiftMap14();note('已耗 3 灵草整备出战队伍气血')}
function renderRiftMap14(){
 let r=riftState14(),z=riftZones14[r.zone],loot=riftLootTable14(z.baseLv),alivePeople=riftZoneParty14(r),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone)),b=r.battle,busy=riftBusy14();
 if(b){team=b.ids.map(riftMember34).filter(Boolean);alivePeople=team.filter(h=>h.i!=null)}else{alivePeople=riftAlive14().filter(h=>riftCanStrike14(h,z));team=team.concat(riftGuestParty34(r))}let pets=riftPuppets14(r,z),st=team.length?riftEnemyStats14(team,r.zone,pets):null;
 $('riftZones14').innerHTML=riftZones14.map((v,i)=>({v,i})).sort((a,b)=>a.v.baseLv-b.v.baseLv).map(({v,i})=>'<button '+(busy?'disabled ':'')+'class="'+(i===r.zone?'on':'')+'" onclick="riftSetZone14('+i+')">'+realm[v.baseLv]+' · '+v.name+'<small>'+v.enemy+' · 后期极限<br>'+'百年 '+riftUses14(r,i)+'/3 次 · '+(riftEntryWait14(r,i)?'余 '+riftEntryWait14(r,i)+' 年':riftZoneParty14({zone:i}).length?'可挑战':'暂无合阶修士')+'</small></button>').join('');
 $('riftRoster14').innerHTML=alivePeople.map(h=>{let used=!b&&riftHeroEntry14(r,r.zone,h.i),selected=!used&&r.team.includes(h.i),sub=used?'已出战 · '+(used.year+riftWindow14-G.year)+' 年后可再来':stage(h)+' · '+schoolName[school(h)]+'／'+role31(h).name+' · 血'+Math.round((b?.ids.includes(h.i)?b.hp[b.ids.indexOf(h.i)]:h.hp)/Math.max(1,hpmax(h))*100)+'%';return '<button '+(busy||used?'disabled ':'')+'class="'+(selected?'on':'')+'" onclick="riftToggleHero14('+h.i+')">'+avatar(faces[h.i],'mini')+'<span>'+(used?'锁 ':selected?'✓ ':'＋ ')+names(h.i)+'<small>'+sub+'</small></span></button>'}).join('')||'<p>暂无可出战修士；同境后期或中期天骄，亦可更高境界挑战；百年内已参战者不再入选。</p>';

 $('riftRoster14').innerHTML+=para('当前协作 · '+roleTeamText31(team))+'<details><summary>流派协作说明</summary>'+roleDescription31()+'</details>'+riftFormControls22(r,team,busy)+riftPresetControls34(r,busy)+riftRouteControls34(r,z,busy)+riftGuestControls34(r,busy);
 $('riftLimits14').textContent='滚动100年：本区域已进入 '+riftUses14(r,r.zone)+' / 3 次'+(riftEntryWait14(r,r.zone)?' · '+riftEntryWait14(r,r.zone)+' 年后恢复名额':' · 同一修士只能进本区域1次')+'。抵达首领才消耗名额，战败和撤退也计次。';
 $('riftPuppets14').innerHTML=ensurePuppets14().filter(p=>p.job==='guard'&&puppetRealm14(p)>=z.baseLv).map(p=>'<button '+(busy||!p.dur14?'disabled ':'')+'class="'+(r.puppets.includes(p.uid14)?'on':'')+'" onclick="riftTogglePuppet14('+p.uid14+')">'+(r.puppets.includes(p.uid14)?'✓ ':'＋ ')+p.name+'<small>'+realm[puppetRealm14(p)]+' · 耐久 '+Math.round(p.dur14)+'%</small></button>').join('')||'<p>暂无合阶护山傀儡；机关阁可铸造或将采矿傀儡撤回。</p>';
 $('riftInfo14').innerHTML=['裂界石','空痕砂','妖王髓'].map((n,i)=>'<article><b>'+n+'</b><br>'+G.pieces[i]+' 枚 · 合盘需 '+counts14[i]+'</article>').join('')+'<article><b>太虚晶</b><br>'+(G.voidCrystal14||0)+' 枚</article>';
 $('riftCaption14').textContent=b?'第 '+b.round+' / 16 回合 · '+riftPhaseTitle34(z,b.phase34||riftPhase34(b))+' · '+z.enemy+' · '+Math.ceil(Math.max(0,b.mob)/b.enemyMax*100)+'% 气血':riftWalk14?.attack?'队伍正在靠近妖兽 · 抵达后自动交战':riftResult14?(riftResult14.won?'胜利 · 战利品已入库，请看下方战报':'已撤回 · 重伤弟子须回宗闭关，请看下方战报'):'后期极限首领 · 建议同境六人 · '+(st?'难度：'+st.tag+' · 至少 '+(Number.isFinite(st.rounds)?st.rounds:'不可')+' 回合':'选择同境界修士')+' · 点击地图移动';
 $('riftMeta14').textContent='出战 '+(b?b.ids.length:team.length)+'/6 · 灵草 '+(G.herb||0)+' · 时间暂停 · '+(b?'交战中':r.readyAt[r.zone]>G.time?'回宗刷新 '+Math.ceil(r.readyAt[r.zone]-G.time)+' 秒':'区域可探索');
 $('riftDrops14').innerHTML='<b>本区掉落 · 百年限次，材料库存不封顶</b><br>必得：灵草 '+loot.herb+' · 玄铁 '+loot.ore+' · 妖核 '+loot.core+' · 灵髓 '+loot.jade+' · 淬砂 '+loot.quench+' · 典籍 '+loot.scroll+' · 参悟 '+loot.insight+'<br>'+pieces14[z.drop]+' ×'+loot.keyQty+' 必得，额外一份 '+z.rate+'%（首通/3胜保底）<br>普通法器必得极品以上：灵宝 '+loot.gear4.toFixed(1)+'% · 仙器 '+loot.gear5.toFixed(1)+'% · 神器 '+loot.gear6.toFixed(1)+'%<br>万宝录：通天灵宝 '+loot.unique+'% · 玄天至宝 '+loot.supreme.toFixed(1)+'%（不重复） · 异虫 '+loot.bugs+'%（3胜保底）'+(loot.void?' · 太虚晶 '+loot.void.toFixed(2)+'%':'')+'<br>额外奇遇 '+loot.event+'% · 遗府、仙草、功法、虫卵等';
 $('riftFight14').disabled=busy||riftEntryWait14(r,r.zone)>0;$('riftBest14').disabled=busy;$('riftHeal14').disabled=busy;$('riftSpeed14').textContent='战斗 '+riftSpeed14+'×';
 $('riftLog14').innerHTML=(r.log.slice(-5).reverse().map(x=>'• '+x).join('<br>')||'点击地面移动，点击妖兽或「挑战妖兽」追击。胜利后材料和宝物即时入库，无材料库存上限；但每区域百年三次，同人一次。');
 drawRiftMap14();
}
function riftGround14(q,zone,t){
 let z=riftZones14[zone],theme=z.theme,w=riftMapW14,h=riftMapH14,g=q.createLinearGradient(0,0,0,h);
 g.addColorStop(0,['#164b42','#30224c','#594333','#275840','#805438','#304d69'][theme]);g.addColorStop(1,['#15362d','#131a31','#44281c','#173c2f','#59351f','#182b48'][theme]);q.fillStyle=g;q.fillRect(0,0,w,h);
 if(theme<3&&fieldImage.naturalWidth&&fieldImage.complete){let d=fieldImage.height/3;q.drawImage(fieldImage,0,d*theme+3,fieldImage.width,d-6,0,0,w,h)}else if(theme>=3&&backdrop.naturalWidth&&backdrop.complete){let d=backdrop.width/3;let crop=Math.min(backdrop.height,d*h/w);q.drawImage(backdrop,d*(theme-3),Math.min(80,backdrop.height-crop),d,crop,0,0,w,h)}
 // 区域专属色雾及移动地标，底图仍使用原始项目的像素美术。
 q.fillStyle=['#003f3420','#1e124552','#5b1d1b48','#1c593438','#943d253c','#22477935'][theme];q.fillRect(0,0,w,h);
 let shade=q.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#071c29b0');shade.addColorStop(.28,'#0a1a2820');shade.addColorStop(.82,'#061e2320');shade.addColorStop(1,'#091820d0');q.fillStyle=shade;q.fillRect(0,0,w,h);
 q.save();q.translate(450,116);q.scale(1,.48);q.strokeStyle=z.color;q.globalAlpha=.58;q.lineWidth=4;q.beginPath();q.arc(0,0,61+3*Math.sin(t*3),0,7);q.stroke();q.rotate(t*.28);q.setLineDash([16,10]);q.beginPath();q.arc(0,0,78,0,7);q.stroke();q.restore();
 for(let i=0;i<28;i++){let x=(i*173+31)%w,y=(i*91+35)%h+Math.sin(t*1.6+i)*11;q.globalAlpha=.28+.3*Math.sin(t+i)**2;q.fillStyle=z.color;q.fillRect(x,y,2+i%3,2+i%3)}q.globalAlpha=1;
 q.fillStyle='#fff4d5';q.font='bold 30px "Noto Serif CJK SC", serif';q.textAlign='center';q.fillText(z.name,450,38);q.font='17px "Noto Sans CJK SC", sans-serif';q.fillStyle='#e1f7ea';q.fillText(realm[z.baseLv]+'后期 · '+z.enemy+' · '+pieces14[z.drop],450,65);
}
function riftBar14(q,x,y,w,f,col){q.fillStyle='#111722df';q.fillRect(x-w/2-2,y-2,w+4,11);q.fillStyle=col;q.fillRect(x-w/2,y,w*Math.max(0,Math.min(1,f)),7)}
function riftTag14(q,s,x,y,col='#fff2ce',size=21){q.save();q.font='bold '+size+'px "Noto Sans CJK SC", sans-serif';q.textAlign='center';q.lineWidth=5;q.strokeStyle='#102026db';q.strokeText(s,x,y);q.fillStyle=col;q.fillText(s,x,y);q.restore()}
function riftAura14(q,x,y,col,t,r=47){q.save();q.translate(x,y);q.scale(1,.42);q.strokeStyle=col;q.globalAlpha=.6;q.lineWidth=3;q.beginPath();q.arc(0,0,r+Math.sin(t*3)*4,0,7);q.stroke();q.restore()}
function riftDrawEnemy14(q,zone,x,y,hp,max,hurt,attack,t){
 let z=riftZones14[zone],prev=c,prevF=F;c=q;F={...F,kind:0,formWild:z.baseLv%3,stun:0};
 try{q.save();q.translate(x,y);q.scale(z.baseLv===0?4.5:3.25,z.baseLv===0?4.5:3.25);q.globalAlpha=hp>0?1:.23;beast({type:z.baseLv===0?1:2,x:0,y:0,hp,max,attack:attack?.22:0,hurt:hurt?.22:0,rift:true});q.restore()}finally{c=prev;F=prevF}
 if(hp>0){riftAura14(q,x,y,z.color,t,63);let lift=z.baseLv===0?136:182;riftTag14(q,z.enemy,x,y-lift,z.color,24);riftBar14(q,x,y-lift+14,146,hp/max,'#ff836c')}else riftTag14(q,riftResult14?.won?'已击退':'等待刷新',x,y-65,'#b9eadb',23);
}
function drawRiftMap14(){
 let el=$('riftMapArt');if(!el)return;let q=el.getContext('2d'),r=riftState14(),z=riftZones14[r.zone],b=r.battle,t=riftSceneClock14,phase=Math.min(1,riftVisual14),pulse=Math.sin(Math.PI*phase);
 q.setTransform(1,0,0,1,0,0);q.imageSmoothingEnabled=false;riftGround14(q,r.zone,t);
 let pos=b?{x:395,y:410}:riftPos14,ids=b?b.ids:riftResult14?riftResult14.ids:r.team.concat(riftGuestParty34(r).map(riftGuestKey34)),party=ids.map(riftMember34).filter(Boolean),mobMax=b?b.enemyMax:riftEnemyStats14([],r.zone).enemyHp,cleared=!b&&r.readyAt[r.zone]>G.time,enemyHP=b?b.mob:cleared?0:mobMax;
 let ex=riftBossPos14.x,ey=riftBossPos14.y;
 if(riftWalk14){q.strokeStyle='#fff0bfba';q.lineWidth=4;q.setLineDash([8,12]);q.beginPath();q.moveTo(pos.x,pos.y);q.lineTo(riftWalk14.x,riftWalk14.y);q.stroke();q.setLineDash([]);riftAura14(q,riftWalk14.x,riftWalk14.y,'#ffd988',t,34)}
 if(b&&(b.last?.target>=0||b.last?.puppetTarget>=0)&&phase>.45&&phase<1){ex-=Math.sin(Math.PI*(phase-.45)/.55)*58;ey+=12}
 riftDrawEnemy14(q,r.zone,ex,ey,enemyHP,mobMax,!!b?.last&&phase<.55,!!b?.last&&phase>.45&&phase<1,t);
 if(b&&enemyHP>0){let skill=b.last?.phase34,ph=b.phase34||riftPhase34(b),col=ph===3?'#ff997a':ph===2?'#b8bafa':'#9fe9db';riftTag14(q,['','第一阶段','第二阶段','第三阶段'][ph]+' · '+riftPhaseTitle34(z,ph),450,84,col,24);if(ph>1){riftAura14(q,ex,ey,col,t,ph===3?94:78);if(skill?.counter)riftTag14(q,'神通克制',ex,ey+55,'#aff5c5',18)}}
 let previous=c;c=q;
 try{for(let [j,h] of party.entries()){
   let row=Math.floor(j/3),col=j%3,x=pos.x+(col-(Math.min(3,party.length)-1)/2)*102+(row?18:0),y=pos.y+row*91+Math.sin(j*2+t*3)*2,max=b?b.max[j]:riftResult14?riftResult14.max[j]:riftMemberMax34(h),hp=b?b.hp[j]:riftResult14?riftResult14.hp[j]:riftMemberHP34(h);
   x=Math.max(67,Math.min(824,x));y=Math.min(554,y);
   let striking=!!b?.last&&b.last.hits[j]>0&&phase<.62,hit=!!b?.last&&b.last.target===j&&phase>=.45&&phase<1,magic=school(h)!==1&&school(h)!==0&&school(h)!==3;
   let anim=hp<=0?0:hit?4:striking?(magic?3:2):riftWalk14?1:0,at=striking?Math.min(1,phase/.62):hit?(phase-.45)/.55:(t*2+j*.12)%1;
   if(striking&&!magic){let p=Math.sin(Math.PI*at),tx=ex-99-col*67-row*58,ty=ey+24+(col-1)*56+row*58;x+=(tx-x)*p;y+=(ty-y)*p}
   if(hit){x-=25*pulse;y+=8*pulse}
   if(hp<=0){q.save();q.globalAlpha=.28;if(h.i==null)riftGuestDraw34(q,h,x,y,0,0,true);else doll(h.i,x,y,1,0,0,3.3);q.restore();riftTag14(q,'重伤',x,y-31,'#ffb39c',18);continue}
   if(h.lv>=1)riftAura14(q,x,y,colors[root(h)],t,36);
   if(h.i==null)riftGuestDraw34(q,h,x,y,anim,at);else doll(h.i,x,y,1,anim,at,3.3);
   riftTag14(q,riftMemberName34(h),x,y-106,'#fff0bd',20);riftBar14(q,x,y-93,92,hp/max,'#6af2ab');
   if(striking){let col=colors[root(h)]||z.color;q.save();q.globalAlpha=.84*Math.sin(Math.PI*at);q.strokeStyle=col;q.lineWidth=6;
      if(magic){q.beginPath();q.moveTo(x+16,y-40);q.quadraticCurveTo((x+ex)/2,Math.min(y,ey)-120,ex-12,ey-42);q.stroke();pattern14(q,codex13[slot14(h,2)],ex,ey-36,at,49)}
      else{q.beginPath();q.arc(x+28,y-40,49,-1.6+at,.9+at);q.stroke()}
      q.restore();riftTag14(q,'−'+pretty13(b.last.hits[j]),ex+(j%3-1)*57,ey-76-Math.floor(j/3)*24-at*39,'#ffe290',19)}
   if(hit){let u=Math.min(1,(phase-.45)/.55),sx=ex-36,sy=ey-38,px=sx+(x-sx)*u,py=sy+(y-45-sy)*u;q.save();q.globalAlpha=.72*(1-u*.45);q.strokeStyle=z.color;q.lineWidth=8;q.beginPath();q.moveTo(sx,sy);q.quadraticCurveTo((sx+px)/2,Math.min(sy,py)-45,px,py);q.stroke();q.fillStyle='#fff3ce';q.beginPath();q.arc(px,py,8,0,7);q.fill();q.restore();riftTag14(q,'−'+pretty13(b.last.retaliation),x,y-126-(phase-.45)*48,'#ffb39a',22)}
 }}finally{c=previous}
 let mechanical=b?(b.puppets||[]):riftPuppets14(r,z).map(p=>riftPuppetStats14(p,z));for(let [j,p] of mechanical.entries()){
 let x=(b?255:Math.max(90,pos.x-135))+j*112,y=Math.min(560,(b?525:pos.y+70)),active=b?.last?.puppetHits?.[j]>0&&phase<.62;
 if(active)x+=(ex-110-x)*.68*Math.sin(Math.PI*phase/.62);
 q.save();q.translate(x,y);q.globalAlpha=p.hp>0?1:.25;q.fillStyle='#18252e';q.fillRect(-22,-61,44,44);q.fillStyle='#a4bac9';q.fillRect(-18,-57,36,30);q.fillStyle=z.color;q.fillRect(-14,-49,28,7);q.fillStyle='#405366';q.fillRect(-31,-37,11,31);q.fillRect(20,-37,11,31);q.fillStyle='#758897';q.fillRect(-16,-18,12,17);q.fillRect(4,-18,12,17);q.fillStyle=z.color;q.fillRect(-5,-30,10,10);q.restore();riftBar14(q,x,y-73,68,p.hp/p.max,z.color);riftTag14(q,p.name,x,y-81,'#b1dbff',17);
 if(active){q.save();q.strokeStyle=z.color;q.lineWidth=5;q.beginPath();q.moveTo(x+22,y-34);q.lineTo(ex,ey-30);q.stroke();q.restore();riftTag14(q,'−'+pretty13(b.last.puppetHits[j]),ex,ey-30-phase*54,'#a2e9ff',19)}
 if(b?.last?.puppetTarget===j&&phase>.45&&phase<1)riftTag14(q,'−'+pretty13(b.last.retaliation),x,y-105,'#ffac93',19);
 }
 if(!b&&!cleared){riftAura14(q,riftBossPos14.x,riftBossPos14.y,z.color,t,84);riftTag14(q,'点击妖兽挑战',riftBossPos14.x,riftBossPos14.y+36,'#fff0c2',20)}
 if(riftResult14&&!b)riftTag14(q,riftResult14.won?'胜 利':'已撤回',450,137,riftResult14.won?'#ffeb9e':'#f3b3a4',33);
}
function riftChallenge14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));
 if(riftBusy14())return note('正在探索交战');
 if(r.readyAt[r.zone]>G.time)return note('妖兽尚未刷新，请回宗门推进游戏时间');
 if(riftEntryWait14(r,r.zone))return note('本副本百年3次已用完，余 '+riftEntryWait14(r,r.zone)+' 年');
 if(!team.length)return note(riftZoneParty14(r).length?'先选择至少一名可出战修士':'至少需同境界后期或中期天骄，且百年内未在本副本出战');if(team.length!==r.team.length){r.team=team.map(h=>h.i);renderRiftMap14()}
 if(!team.some(h=>h.lv>=z.baseLv))return note('至少需一名同境界修士坐镇，低阶弟子不可越大境界挑战');if(!riftRouteReady34(r,z))return note('阵眼岔路所需材料不足');
 riftResult14=null;riftGo14(395,410,true);
}
function startRiftBattle14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(r.battle||!team.length||r.readyAt[r.zone]>G.time||riftEntryWait14(r,r.zone))return renderRiftMap14();
 let guests=riftGuestParty34(r);team=team.concat(guests);let route=riftRouteCharge34(r,z);if(route==null){note('阵眼岔路所需材料不足');return renderRiftMap14()}let puppets=riftPuppets14(r,z),st=riftEnemyStats14(team,r.zone,puppets);riftRecordEntry14(r,r.zone,team.map(riftMemberKey34));r.readyAt[r.zone]=G.time+riftCooldown14[r.zone];
 r.battle={zone:r.zone,route34:route,phase34:1,entryYear14:G.year,puppets:puppets.map(p=>riftPuppetStats14(p,z)),ids:team.map(riftMemberKey34),guestRefs34:guests.map(n=>({id:n.id,gen:n.gen})),hp:team.map(riftMemberHP34),max:team.map(riftMemberMax34),attack:team.map(h=>riftAttackPower14(h,z)),levels:team.map(h=>h.lv),enemyLv:z.baseLv,mit:team.map(h=>Math.min(.5,Math.min(.35,Math.max(0,h.i==null?sectBuff13(h,3):guardOf(h))*.006)+riftRelic21(h,z).mit)),mob:st.enemyHp,enemyMax:st.enemyHp,enemyAtk:st.enemyAtk,round:0,tag:st.tag,finished:false,tools15:team.map(riftMemberTool34),guards15:team.map(()=>0),expose15:0};
 deployRiftForms22(r,team);riftRoundClock14=0;riftVisual14=1;save(true);renderRiftMap14();
}
function advanceRiftRound14(){
 let r=riftState14(),b=r.battle;if(!b||b.finished)return;
 b.round++;let z=riftZones14[b.zone],phase34=riftPhase34(b),activeSchools34=[];b.phase34=phase34;b.tools15??=b.ids.map(i=>riftMemberTool34(riftMember34(i)));b.guards15??=b.ids.map(()=>0);
 riftFormPulse22(b,z);let exposure=b.expose15||0;b.expose15=0;b.lastTools15=[];b.lastRoles31=[];b.toolDrain15=0;b.pillUsed21??={};
 let hits=b.hp.map((hp,j)=>{
  let h=riftMember34(b.ids[j]),u=b.tools15[j];if(hp<=0||!h||!riftCanStrike14(h,z))return 0;
  if(h.lv>z.baseLv)return b.attack[j]; // higher realm is already handled by the fixed baseline.
  // Resource pills may be used by a living eligible same-realm participant, once per expedition.
  if(h.i!=null&&G.opts.food&&!b.pillUsed21[j]&&hp>1){
   let k=u.mp<maxi15(h)*.24&&G.pills[4]>0&&pillCooldownLeft21(h,4)<=0?4:u.sp<mind15(h)*.32&&G.pills[5]>0&&h.lv>=1&&pillCooldownLeft21(h,5)<=0?5:-1;
   if(k>=0){let potency=consumePill22(k);countPill21(k);(h.pillCD21??={})[k]=G.time+pillRecipes21[k].cd;b.pillUsed21[j]=k;b.lastTools15.push(pills[k]);if(k===4){u.mp=Math.min(u.maxMp,u.mp+Math.ceil(u.maxMp*.48*potency));b.hp[j]=Math.min(b.max[j],hp+Math.ceil(b.max[j]*.08*potency))}else{u.sp=Math.min(u.maxSp,u.sp+Math.ceil(u.maxSp*.52*potency));u.mp=Math.min(u.maxMp,u.mp+Math.ceil(u.maxMp*.12*potency))}}
  }
  u.i=h.i;u.max=b.max[j];let act=choose15(u,b.round,b.hp[j]/b.max[j]),spell=localRoundBook22(u,act,{life:b.hp[j]/b.max[j],enemyLife:b.mob/b.enemyMax,boss:true,allies:b.hp.filter(v=>v>0).length,enemies:1,turn:b.round});
  if(act.k===11)b.lastTools15.push(books[u.book22]||'神通');if(spell.relic)b.lastTools15.push(spell.relic);b.hp[j]=Math.min(b.max[j],b.hp[j]+Math.round(spell.heal*unit13(h.lv)*.5));if(spell.teamHeal)for(let k=0;k<b.hp.length;k++)if(b.hp[k]>0)b.hp[k]=Math.min(b.max[k],b.hp[k]+Math.round(spell.teamHeal*unit13(b.levels[k])*.5));u.mp=Math.min(u.maxMp,u.mp+u.maxMp*spell.mp);u.sp=Math.min(u.maxSp,u.sp+u.maxSp*spell.sp);b.guards15[j]=Math.max(b.guards15[j]||0,spell.guard,spell.stun);b.expose15=Math.max(b.expose15,spell.expose*.6);
  let priorBurn=u.burn>0?(u.burnPower15??.32)*.3:0;if(u.burn>0)u.burn--;
  if(act.traits){let t=act.traits;b.lastTools15.push(act.name);if(t.heal)b.hp[j]=Math.min(b.max[j],b.hp[j]+Math.round(b.max[j]*t.heal*.6));if(t.guard||t.stun)b.guards15[j]=Math.max(b.guards15[j]||0,t.guard||0,Math.min(.28,(t.stun||0)*.18));if(t.drain)b.toolDrain15=Math.max(b.toolDrain15||0,t.drain);if(t.expose)b.expose15=Math.max(b.expose15,t.expose*.6);if(t.burn){u.burn=2;u.burnPower15=t.burn;}}
  // Boss fights have their own fixed six-person balance curve. Active treasure hits
  // improve that baseline but only by a bounded proportion; no passive equipment bonus.
  if(act.k===11)activeSchools34.push(school(h));let role=riftRole31(b,j,h,u,act,z);let boost=act.k>=0?Math.max(0,(act.power-1)*.55):0,burn=priorBurn;
  return Math.round((b.attack[j]*(1+Math.min(.75,boost+burn+exposure+role.attack+(spell.mult-1)*.36+riftFormBonus22(b,j).atk))+spell.extra*unit13(h.lv)*.35));
 }),phaseFx=riftPhaseEffects34(b,z,phase34,activeSchools34);for(let j=0;j<hits.length;j++)if(b.levels[j]===b.enemyLv)hits[j]=Math.round(hits[j]*phaseFx.damage);let puppetHits=(b.puppets||[]).map(p=>p.hp>0?p.atk:0);b.mob=Math.max(0,b.mob-hits.concat(puppetHits).reduce((a,x)=>a+x,0));let target=-1,puppetTarget=-1,retaliation=0;
 if(b.mob>0){let pi=(b.puppets||[]).findIndex(p=>p.hp>0&&p.lv===b.enemyLv);if(pi>=0){let p=b.puppets[pi];puppetTarget=pi;retaliation=Math.max(2,Math.round(b.enemyAtk*.88*phaseFx.retaliation*(1-(b.toolDrain15||0)*.35)));p.hp=Math.max(0,p.hp-retaliation)}else{let pick=b.hp.map((v,j)=>({v,j})).filter(a=>a.v>0&&(!b.levels||b.levels[a.j]===b.enemyLv)).sort((a,z)=>a.v/b.max[a.j]-z.v/b.max[z.j])[0];if(pick){target=pick.j;retaliation=Math.max(2,Math.round(b.enemyAtk*phaseFx.retaliation*(1-(b.toolDrain15||0)*.35)*(1-b.mit[target])*(1-Math.min(.60,(b.guards15[target]||0)*.6+riftFormBonus22(b,target).def))));b.guards15[target]=0;b.hp[target]=Math.max(0,b.hp[target]-retaliation);if(b.hp[target]<=1)b.hp[target]=0}}}
 b.last={hits,puppetHits,target,puppetTarget,retaliation,phase34:phaseFx};b.finished=b.mob<=0||!b.hp.some(v=>v>0)||b.round>=riftRoundLimit14;riftVisual14=0;save(true);renderRiftMap14();
}
function stepRift14(dt){
 if(!riftActive14)return;riftSceneClock14+=dt;
 if(riftWalk14){let a=riftWalk14,v=Math.hypot(a.x-riftPos14.x,a.y-riftPos14.y),d=dt*252;if(v<=d){riftPos14={x:a.x,y:a.y};riftWalk14=null;if(a.attack)startRiftBattle14();else renderRiftMap14()}else{riftPos14.x+=(a.x-riftPos14.x)*d/v;riftPos14.y+=(a.y-riftPos14.y)*d/v}}
 let b=riftState14().battle;if(!b)return;
 riftVisual14=Math.min(1,riftVisual14+dt*riftSpeed14/1.05);
 riftRoundClock14+=dt*riftSpeed14;
 if(b.finished){if(riftVisual14>=1)settleRiftBattle14(false);return}
 if(riftRoundClock14>=(b.round===0?.45:1.05)){riftRoundClock14=0;advanceRiftRound14()}
}
function restoreRiftBattle14(){
 let r=riftState14(),b=r.battle;if(!b){if(r.lootPending14&&r.lastLoot14){openRiftMap14()}return}
 if(!Array.isArray(b.ids)||!b.ids.length||b.ids.length>6||new Set(b.ids).size!==b.ids.length||!b.ids.some(i=>i>=0)||b.ids.some(i=>!riftMember34(i)||riftMember34(i).fallen||i<0&&!b.guestRefs34?.some(a=>a.id===-1-i&&a.gen===riftMember34(i).gen))||!Array.isArray(b.hp)||b.hp.length!==b.ids.length){delete r.battle;save(true);return}
 if(b.entryYear14==null){riftRecordEntry14(r,b.zone,b.ids);b.entryYear14=G.year;save(true)}
 riftResetView14();riftPos14={x:395,y:410};r.zone=b.zone;riftVisual14=0;riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();
}
function settleRiftBattle14(retreat=false){
 let r=riftState14(),b=r.battle;if(!b)return;let z=riftZones14[b.zone],team=b.ids.map(riftMember34),hp=b.hp,round=b.round,won=b.mob<=0&&!retreat,st={tag:b.tag};r.zone=b.zone;
 delete r.battle;riftRoundClock14=0;riftVisual14=1;
 for(let p of b.puppets||[]){let real=ensurePuppets14().find(v=>v.uid14===p.id);if(real){real.dur14=Math.min(real.dur14,Math.max(0,Math.ceil(100*p.hp/p.max)));if(!real.dur14)log('秘境 · '+real.name+' 损坏，须返回机关阁修复')}}
 team.forEach((h,j)=>{if(h.i==null){riftGuestSettle34(h,b,j,z,won);return}let u=b.tools15?.[j];if(u){h.mp=Math.min(maxi15(h),u.mp);h.sp=Math.min(mind15(h),u.sp);h.charm15=u.paper}h.hp=Math.max(1,Math.min(hpmax(h),hp[j]));if(hp[j]<=1){G.queue=G.queue.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.restUntil=G.time+6*(3+z.baseLv*2);h.riftRecovery14=true;h.mode='闭关疗伤';h.hp=1;G.focus=G.focus.filter(i=>i!==h.i);chapter(h,'秘境重伤，回峰闭关疗养 '+(3+z.baseLv*2)+' 年');}});
 if(!won){let msg=(retreat?'主动撤离':'遭遇 '+z.enemy+'（'+st.tag+'）未胜')+' · 鏖战 '+round+' 回合 · 已结算伤势，材料保留。';r.log.push(msg);r.log=r.log.slice(-12);riftResult14={won:false,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};save(true);renderRiftMap14();note('已撤离，重伤弟子须回宗闭关疗伤');return}
 let firstClear=!(r.wins[r.zone]>0);
 r.wins[r.zone]=(r.wins[r.zone]||0)+1;
 let loot=riftLootTable14(z.baseLv),reward=riftRewards14(r,z,loot,firstClear);riftRouteReward34(b,z,reward);riftShareGuestLoot34(team,z,reward);
 let watch=[['herb','灵草'],['ore','玄铁'],['core','妖核'],['jade','灵髓'],['quench','淬砂'],['scroll','典籍'],['insight','参悟']],old=watch.map(([k])=>G[k]||0),oldShard=G.over.shard||0;
 team.forEach((h,j)=>{if(h.i!=null&&hp[j]>1){gain(h,loot.xp);civil12(h,6);civil12(h,7)}});
 for(let [i,[k,name]] of watch.entries()){let diff=(G[k]||0)-old[i];if(diff>0)reward.push({name:'本命共鸣 · '+name,qty:diff,kind:'mat',q:3,text:'本命共鸣 '+name+' ×'+diff});else if(diff<0)reward.push({name:'本命转化/修炼 · '+name+' −'+(-diff),qty:0,kind:'mat',q:0,text:name+' −'+(-diff)})}
 let shardDiff=(G.over.shard||0)-oldShard;if(shardDiff>0)reward.push({name:'本命共鸣 · 仙晶',qty:shardDiff,kind:'key',q:3,text:'仙晶 ×'+shardDiff});
 let msg='击败 '+z.enemy+' · '+round+' 回合 · 修为 +'+loot.xp+'/未重伤修士 · '+reward.map(v=>v.text).join(' · ');
 r.log.push(msg);r.log=r.log.slice(-12);log('星坠峡 · '+msg);riftResult14={won:true,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};r.lastLoot14={zone:r.zone,year:G.year,round,ids:b.ids.slice(),wounded:hp.filter(v=>v<=1).length,reward};r.lootPending14=true;save(true);renderRiftMap14();showRiftLoot14(r.lastLoot14);note('胜利！材料与掉落已入库');
}
function riftRewards14(r,z,loot,firstClear){
 let reward=[],p=riftRealmIndex14(z.baseLv);
 const add=(name,qty,kind='mat',q=0,extra={})=>reward.push({name,qty,kind,q,text:name+(qty>0?' ×'+qty:''),...extra});
 function material(key,name,qty){G[key]=(G[key]||0)+qty;add(name,qty)}
 function gear(q){let e=createItem(null,q);storeGear(e);add(e.name,1,'gear',q,{k:e.k,id:e.id,text:quality[q]+' · '+e.name});if(q>=4)wonder(null,e.name,q,e.k,'秘境宝物','星坠峡 · '+z.name+' 首领掉落',e)}
 function bug(){G.bugs17??={};let pool=Array.from({length:10},(_,i)=>p*10+i).filter(i=>(G.bugs17[i]||0)<5);
  if(pool.length){let k=pool[roll(pool.length)],n=G.bugs17[k]=Math.min(5,(G.bugs17[k]||0)+1);if(G.active17<0){G.active17=k;if(G.bugTeams22)G.bugTeams22[0]=k};add(insects17[k],1,'bug',3,{text:'异虫 · '+insects17[k]+' '+n+'星',stars:n});log('秘境捕获异虫 · '+insects17[k]+' '+n+'星')}
  else material('jade','满星异虫转灵髓',2+z.baseLv)}
 for(let [key,name] of [['herb','灵草'],['ore','玄铁'],['core','妖核'],['jade','灵髓'],['quench','淬砂'],['scroll','典籍'],['insight','参悟']]){
   if(key==='insight')G.insight=(G.insight||0)+loot.insight;else G[key]=(G[key]||0)+loot[key];add(name,loot[key]);
 }
 let idx=z.drop,got=firstClear;if(firstClear){r.pity[r.zone]=0;}else{r.pity[r.zone]=(r.pity[r.zone]||0)+1;got=Math.random()*100<z.rate||r.pity[r.zone]>=Math.min(3,z.pity);if(got)r.pity[r.zone]=0;}
 let keyQty=loot.keyQty*(got?2:1);G.pieces[idx]=(G.pieces[idx]||0)+keyQty;add(pieces14[idx],keyQty,'key',3,{text:pieces14[idx]+' ×'+keyQty+(got?' · 额外共鸣':'')});
 if(loot.void&&Math.random()*100<loot.void)material('voidCrystal14','太虚晶',1);
 let rollGear=Math.random()*100,q=rollGear<loot.gear6?6:rollGear<loot.gear6+loot.gear5?5:rollGear<loot.gear6+loot.gear5+loot.gear4?4:3;gear(q);
 function named(t,prob){if(Math.random()*100>=prob)return;let before=G.hoard.slice();if(drop11(t,p)){let id=G.hoard.findIndex((n,i)=>n>(before[i]||0));if(id>=0)add(catalog[id].name,1,'relic',t===2?6:t===1?4:3,{id,k:catalog[id].k,text:relicTitles[t]+' · '+catalog[id].name})}}
 named(2,loot.supreme);named(1,loot.unique);riftBook14(r,z,add,firstClear);
 r.bugPity14[r.zone]++;if(Math.random()*100<loot.bugs||r.bugPity14[r.zone]>=3){r.bugPity14[r.zone]=0;bug()}
 if(Math.random()*100<(loot.event||0)){
  let event=roll(15),lv=z.baseLv,events=['古修遗府','灵髓泉眼','失传法诀','虫卵秘藏','虚空共鸣','尘封宝匣','丹炉余香','碎阵石碑','古匠遗藏','灵兽巢窟','星砂瀑布','幽冥矿室','散修遗卷','五行祭坛','界门余辉'];
  let eventName=events[event];add(eventName,0,'event',event===0||event===4||event===5||event===14?4:3,{text:'奇遇 · '+eventName});r.eventHistory22??=[];r.eventHistory22.unshift({year:G.year,zone:r.zone,event});r.eventHistory22.length=Math.min(20,r.eventHistory22.length);
  switch(event){
   case 0:gear(roll(100)<loot.gear5?5:4);break;
   case 1:material('jade','灵髓',6+lv);material('herb','灵草',24+6*lv);break;
   case 2:{let rank=lv*3+2,id=pick14(0,rank,lv*3);if(receive14(id,{source:'秘境奇遇',rank,zone:z.name}))add(books[id],1,'book',3);else material('scroll','典籍',24+8*lv);break}
   case 3:bug();break;
   case 4:G.pieces[idx]+=loot.keyQty;add(pieces14[idx],loot.keyQty,'key',3);material('insight','参悟',15+5*lv);break;
   case 5:named(0,100);material('quench','淬砂',6+2*lv);break;
   case 6:{let j=[0,1,4,5,6,7].filter(j=>pillRecipes21[j].lv<=lv);let k=j[roll(j.length)],num=2+Math.floor(lv/3);addPill22(k,num,3);add('上品'+pills[k],num,'mat',3);break}
   case 7:material('scroll','阵法典籍',18+6*lv);material('insight','阵法参悟',10+lv*3);break;
   case 8:material('blank18','妖器胚',2+Math.floor(lv/3));material('ore','玄铁',10+4*lv);break;
   case 9:{let k=p*10+roll(10);G.tracks[k]=(G.tracks[k]||0)+2;add(familiars[k]+'足迹',2,'mat',3);addPill22(3,2);add(pills[3],2,'mat');break}
   case 10:material('quench','淬砂',20+lv*5);material('jade','灵髓',2+lv);break;
   case 11:material('ore','玄铁',24+lv*7);material('core','妖核',12+lv*3);break;
   case 12:pages14()[lv]+=2;add(realm[lv]+'功法残页',2,'book',3);break;
   case 13:{let k=roll(4);G.runes[k]=(G.runes[k]||0)+2;add('战斗符箓',2,'mat',3);material('insight','参悟',10+lv*3);break}
   case 14:if(lv>=3)material('voidCrystal14','太虚晶',1);else{G.pieces[idx]+=loot.keyQty;add(pieces14[idx],loot.keyQty,'key',3)}break;
  }
 }
 return reward
}
function riftEscape14(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function showRiftLoot14(data){
 if(!data)return;let z=riftZones14[data.zone],items=data.reward||[],rare=items.filter(v=>v.kind==='gear'||v.kind==='relic').sort((a,b)=>b.q-a.q),best=rare[0],q=best?.q||3,col=qcolor[q]||'#d394ff',page=$('riftLootPage14'),body=$('riftLootBody14');
 page.hidden=false;page.style.setProperty('--loot-color',col);page.classList.toggle('rare',q>=4);body.innerHTML='<div class="lootCrown"><div class="lootBurst">'+Array.from({length:18},(_,i)=>'<i style="--n:'+i+'"></i>').join('')+'</div><small>第 '+data.year+' 年 · '+riftEscape14(z.name)+'</small><h1>秘境大捷</h1><b>'+riftEscape14(z.enemy)+' 已伏诛</b><p>'+data.round+' 回合 · '+data.ids.length+' 名出战 · '+data.wounded+' 名（含援手）需闭关疗伤</p>'+(best?'<div class="lootHero" style="--item-color:'+col+'">'+(best.kind==='gear'?gearPic(best.k,best.q):icon11(best.k,best.q))+'<strong>'+riftEscape14(best.text)+'</strong></div>':'')+'</div><h3>战利品已入库 · 无需再次领取</h3><div class="lootGrid">'+items.map(v=>{let c=qcolor[v.q]||'#badac5',label=v.kind==='gear'?quality[v.q]:v.kind==='relic'?(v.q===6?'玄天至宝':v.q===4?'通天灵宝':'古宝'):v.kind==='event'?'奇遇':v.kind==='bug'?'异虫':v.kind==='book'?'功法':v.kind==='key'?'空间珍材':'材料',im=v.kind==='gear'?gearPic(v.k,v.q):v.kind==='relic'?icon11(v.k,v.q):'<span class="lootRune">'+({event:'缘',bug:'虫',book:'卷',key:'界',mat:'藏'}[v.kind]||'宝')+'</span>';return '<article class="lootItem '+((v.kind==='gear'||v.kind==='relic')&&v.q>=4?'lootRare':'')+'" style="--item-color:'+c+'">'+im+'<small>'+label+'</small><b>'+riftEscape14(v.name)+'</b><strong>'+(v.qty>0?'×'+v.qty:'')+(v.stars?' · '+v.stars+'星':'')+'</strong>'+riftLootRating33(v,data.ids)+'</article>'}).join('')+'</div>';
}
function closeRiftLoot14(){let r=riftState14();r.lootPending14=false;$('riftLootPage14').hidden=true;save(true);renderRiftMap14()}
function exitRiftLoot14(){closeRiftLoot14();resumeRift14()}
