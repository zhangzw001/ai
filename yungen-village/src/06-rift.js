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
function riftLootTable14(lv){return {herb:12+5*lv,ore:6+3*lv,core:4+2*lv,jade:1+Math.floor(lv/2),quench:4+2*lv,scroll:8+4*lv,insight:8+4*lv,xp:36+12*lv,gear4:30+2*lv,gear5:4+1.5*lv,gear6:.4+.65*lv,unique:10+2*lv,supreme:.5+.5*lv,bugs:Math.min(90,65+3*lv),void:lv>=3?2+.35*(lv-3):0,keyQty:1+Math.floor(lv/3)}}
function riftState14(){
 let r=G.riftMap14??={zone:0,team:[],pity:[],wins:[],log:[],readyAt:[]};
 r.zone=Math.max(0,Math.min(riftZones14.length-1,Number.isInteger(r.zone)?r.zone:0));r.team??=[];r.log??=[];
 for(let k of ['pity','wins','readyAt','bugPity14']){r[k]??=[];while(r[k].length<riftZones14.length)r[k].push(0)}
 return r
}
function riftCanStrike14(h,z){return h.lv>z.baseLv||h.lv===z.baseLv&&cap11(h)>=z.baseLv*3+2}
function riftAttackPower14(h,z){return !riftCanStrike14(h,z)?0:h.lv>z.baseLv?unit13(h.lv)*200:Math.max(12,hitPower13(h))}
function riftEligible14(h){return !!h&&!h.fallen&&!h.deep19&&!injured(h)&&!h.rolling&&h.line==null&&h.hp>1&&h.mode!=='返村'&&!puppetBusy14(h)&&!veinGuardBusy14(h)}
function riftAlive14(){return G.people.filter(riftEligible14)}
function riftZoneEligible14(h,zone){return riftEligible14(h)&&riftCanStrike14(h,riftZones14[zone])}
function riftZoneParty14(r){return riftAlive14().filter(h=>riftZoneEligible14(h,r.zone))}
// 地图坐标固定为 900 × 650，触屏输入按 canvas 实际显示尺寸换算。
const riftMapW14=900,riftMapH14=650,riftBossPos14={x:698,y:332};
let riftWalk14=null,riftPos14={x:184,y:494},riftRoundClock14=0,riftVisual14=1,riftSpeed14=1,riftSceneClock14=0,riftResult14=null;
function riftBusy14(){return !!riftState14().battle||!!riftWalk14?.attack}
function riftResetView14(){riftWalk14=null;riftPos14={x:184,y:494};riftRoundClock14=0;riftVisual14=1;riftSpeed14=1;riftResult14=null}
function riftGo14(x,y,attack=false){if(!riftActive14||riftState14().battle)return;riftResult14=null;riftWalk14={x:Math.max(170,Math.min(730,x)),y:Math.max(270,Math.min(485,y)),attack};renderRiftMap14()}
function riftCanvasTap14(e){if(!riftActive14||riftState14().battle)return;let a=$('riftMapArt').getBoundingClientRect();if(a.width<=0||a.height<=0)return;let x=(e.clientX-a.left)*riftMapW14/a.width,y=(e.clientY-a.top)*riftMapH14/a.height;if(!Number.isFinite(x)||!Number.isFinite(y))return;if(Math.hypot(x-riftBossPos14.x,y-riftBossPos14.y+45)<105)return riftChallenge14();riftGo14(x,y)}
function riftToggleSpeed14(){riftSpeed14=riftSpeed14===1?2:1;renderRiftMap14()}
function resumeRift14(){let b=riftState14().battle;if(b)settleRiftBattle14(!b.finished);riftWalk14=null;riftActive14=false;$('riftWorld').hidden=true;document.body.classList.remove('rift-open');closePanel();save(true);home()}
function riftEnemyStats14(team,zone){
 let z=riftZones14[zone],u=unit13(z.baseLv);
 // 固定境界曲线，完全不随玩家攻击力同步增长；高境界回低阶秘境可以碾压。
 let enemyHp=Math.round(u*riftBossHP14[z.baseLv]),enemyAtk=Math.round(u*riftBossAtk14[z.baseLv]);
 let partyPower=team.reduce((n,h)=>n+riftAttackPower14(h,z),0),rounds=partyPower?Math.ceil(enemyHp/partyPower):Infinity;
 let effectiveLife=team.reduce((n,h)=>n+Math.max(0,h.hp),0),risk=(Math.max(0,rounds-1)*enemyAtk)/Math.max(1,effectiveLife);
 let tag=rounds<=2?'境界碾压':rounds>riftRoundLimit14?'战力不足':rounds<=8&&risk<.65?'均衡':'险战';
 return {enemyHp,enemyAtk,enemyLv:z.baseLv,partyPower,rounds,tag};
}
function openRiftMap14(){
 closePanel();riftResetView14();let r=riftState14(),alivePeople=riftZoneParty14(r);
 r.team=r.team.filter(i=>alivePeople.some(h=>h.i===i));
 if(!r.team.length)r.team=alivePeople.slice().sort((a,b)=>hitPower13(b)-hitPower13(a)||b.lv-a.lv).slice(0,Math.min(6,alivePeople.length)).map(h=>h.i);
 riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();save(true);
}
function closeRiftMap14(){resumeRift14()}
function riftLeave14(){resumeRift14();note('已撤离星坠峡，材料保留，宗门时间继续')}
function riftSetZone14(i){if(riftBusy14())return note('探索交战中，请先结束或撤离');let r=riftState14(),speed=riftSpeed14;riftResetView14();riftSpeed14=speed;r.zone=Math.max(0,Math.min(riftZones14.length-1,i));r.team=r.team.filter(id=>riftZoneEligible14(G.people[id],r.zone));if(!r.team.length)riftBestTeam14();else{save();renderRiftMap14()}}
function riftToggleHero14(i){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),h=G.people[i];if(!riftZoneEligible14(h,r.zone))return note('该修士忙碌或低于首领可战境界，无法出战');riftResult14=null;let at=r.team.indexOf(i);if(at>=0)r.team.splice(at,1);else if(r.team.length<6)r.team.push(i);else return note('最多选择六名修士');save();renderRiftMap14()}
function riftBestTeam14(){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),alivePeople=riftZoneParty14(r);riftResult14=null;r.team=alivePeople.slice().sort((a,b)=>hitPower13(b)-hitPower13(a)||b.lv-a.lv).slice(0,Math.min(6,alivePeople.length)).map(h=>h.i);save();renderRiftMap14();note('已编入当前最强 '+r.team.length+' 人')}
function riftHealTeam14(){if(riftBusy14())return note('探索交战中不可整队回春');let r=riftState14(),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(!team.length)return note('请先编入出战修士');if((G.herb||0)<3)return note('灵草不足 3 株');G.herb-=3;team.forEach(h=>h.hp=Math.min(hpmax(h),h.hp+Math.round(hpmax(h)*.45)));save(true);renderRiftMap14();note('已耗 3 灵草整备出战队伍气血')}
function renderRiftMap14(){
 let r=riftState14(),z=riftZones14[r.zone],loot=riftLootTable14(z.baseLv),alivePeople=riftZoneParty14(r),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone)),b=r.battle,busy=riftBusy14();
 let st=team.length?riftEnemyStats14(team,r.zone):null;
 $('riftZones14').innerHTML=riftZones14.map((v,i)=>({v,i})).sort((a,b)=>a.v.baseLv-b.v.baseLv).map(({v,i})=>'<button '+(busy?'disabled ':'')+'class="'+(i===r.zone?'on':'')+'" onclick="riftSetZone14('+i+')">'+realm[v.baseLv]+' · '+v.name+'<small>'+v.enemy+' · 后期极限<br>'+(riftZoneParty14({zone:i}).length?'可挑战':'暂无合阶修士')+'</small></button>').join('');
 $('riftRoster14').innerHTML=alivePeople.map(h=>'<button '+(busy?'disabled ':'')+'class="'+(r.team.includes(h.i)?'on':'')+'" onclick="riftToggleHero14('+h.i+')">'+avatar(faces[h.i],'mini')+'<span>'+(r.team.includes(h.i)?'✓ ':'＋ ')+names(h.i)+'<small>'+stage(h)+' · 血'+Math.round((b?.ids.includes(h.i)?b.hp[b.ids.indexOf(h.i)]:h.hp)/Math.max(1,hpmax(h))*100)+'%</small></span></button>').join('')||'<p>暂无可出战修士；同境后期或中期天骄，亦可更高境界挑战。重伤者须回宗闭关。</p>';
 $('riftInfo14').innerHTML=['裂界石','空痕砂','妖王髓'].map((n,i)=>'<article><b>'+n+'</b><br>'+G.pieces[i]+' 枚 · 合盘需 '+counts14[i]+'</article>').join('')+'<article><b>太虚晶</b><br>'+(G.voidCrystal14||0)+' 枚</article>';
 $('riftCaption14').textContent=b?'第 '+b.round+' / 16 回合 · '+z.enemy+' · '+Math.ceil(Math.max(0,b.mob)/b.enemyMax*100)+'% 气血':riftWalk14?.attack?'队伍正在靠近妖兽 · 抵达后自动交战':riftResult14?(riftResult14.won?'胜利 · 战利品已入库，请看下方战报':'已撤回 · 重伤弟子须回宗闭关，请看下方战报'):'后期极限首领 · 建议同境六人 · '+(st?'难度：'+st.tag+' · 至少 '+(Number.isFinite(st.rounds)?st.rounds:'不可')+' 回合':'选择同境界修士')+' · 点击地图移动';
 $('riftMeta14').textContent='出战 '+(b?b.ids.length:team.length)+'/6 · 灵草 '+(G.herb||0)+' · 时间暂停 · '+(b?'交战中':r.readyAt[r.zone]>G.time?'回宗刷新 '+Math.ceil(r.readyAt[r.zone]-G.time)+' 秒':'区域可探索');
 $('riftDrops14').innerHTML='<b>本区掉落 · 可反复刷取</b><br>必得：灵草 '+loot.herb+' · 玄铁 '+loot.ore+' · 妖核 '+loot.core+' · 灵髓 '+loot.jade+' · 淬砂 '+loot.quench+' · 典籍 '+loot.scroll+' · 参悟 '+loot.insight+'<br>'+pieces14[z.drop]+' ×'+loot.keyQty+'：'+z.rate+'%（首通必得，'+z.pity+'胜保底）<br>普通法器：灵宝 '+loot.gear4.toFixed(1)+'% · 仙器 '+loot.gear5.toFixed(1)+'% · 神器 '+loot.gear6.toFixed(1)+'%<br>万宝录：通天灵宝 '+loot.unique+'% · 玄天至宝 '+loot.supreme.toFixed(1)+'%（不重复） · 异虫 '+loot.bugs+'%（3胜保底）'+(loot.void?' · 太虚晶 '+loot.void.toFixed(2)+'%':'');
 $('riftFight14').disabled=busy;$('riftBest14').disabled=busy;$('riftHeal14').disabled=busy;$('riftSpeed14').textContent='战斗 '+riftSpeed14+'×';
 $('riftLog14').innerHTML=(r.log.slice(-5).reverse().map(x=>'• '+x).join('<br>')||'点击地面移动，点击妖兽或「挑战妖兽」追击。胜利后材料和宝物即时入库，无材料上限；下一场须回宗推进时间。');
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
 let pos=b?{x:395,y:410}:riftPos14,ids=b?b.ids:riftResult14?riftResult14.ids:r.team,party=ids.map(i=>G.people[i]).filter(Boolean),mobMax=b?b.enemyMax:riftEnemyStats14([],r.zone).enemyHp,cleared=!b&&r.readyAt[r.zone]>G.time,enemyHP=b?b.mob:cleared?0:mobMax;
 let ex=riftBossPos14.x,ey=riftBossPos14.y;
 if(riftWalk14){q.strokeStyle='#fff0bfba';q.lineWidth=4;q.setLineDash([8,12]);q.beginPath();q.moveTo(pos.x,pos.y);q.lineTo(riftWalk14.x,riftWalk14.y);q.stroke();q.setLineDash([]);riftAura14(q,riftWalk14.x,riftWalk14.y,'#ffd988',t,34)}
 if(b&&b.last?.target>=0&&phase>.45&&phase<1){ex-=Math.sin(Math.PI*(phase-.45)/.55)*58;ey+=12}
 riftDrawEnemy14(q,r.zone,ex,ey,enemyHP,mobMax,!!b?.last&&phase<.55,!!b?.last&&phase>.45&&phase<1,t);
 let previous=c;c=q;
 try{for(let [j,h] of party.entries()){
   let row=Math.floor(j/3),col=j%3,x=pos.x+(col-(Math.min(3,party.length)-1)/2)*102+(row?18:0),y=pos.y+row*91+Math.sin(j*2+t*3)*2,max=b?b.max[j]:riftResult14?riftResult14.max[j]:hpmax(h),hp=b?b.hp[j]:riftResult14?riftResult14.hp[j]:h.hp;
   x=Math.max(67,Math.min(824,x));y=Math.min(554,y);
   let striking=!!b?.last&&b.last.hits[j]>0&&phase<.62,hit=!!b?.last&&b.last.target===j&&phase>=.45&&phase<1,magic=school(h)!==1&&school(h)!==0&&school(h)!==3;
   let anim=hp<=0?0:hit?4:striking?(magic?3:2):riftWalk14?1:0,at=striking?Math.min(1,phase/.62):hit?(phase-.45)/.55:(t*2+j*.12)%1;
   if(striking&&!magic){let p=Math.sin(Math.PI*at),tx=ex-99-col*67-row*58,ty=ey+24+(col-1)*56+row*58;x+=(tx-x)*p;y+=(ty-y)*p}
   if(hit){x-=25*pulse;y+=8*pulse}
   if(hp<=0){q.save();q.globalAlpha=.28;doll(h.i,x,y,1,0,0,3.3);q.restore();riftTag14(q,'重伤',x,y-31,'#ffb39c',18);continue}
   if(h.lv>=1)riftAura14(q,x,y,colors[root(h)],t,36);
   doll(h.i,x,y,1,anim,at,3.3);
   riftTag14(q,names(h.i),x,y-106,'#fff0bd',20);riftBar14(q,x,y-93,92,hp/max,'#6af2ab');
   if(striking){let col=colors[root(h)]||z.color;q.save();q.globalAlpha=.84*Math.sin(Math.PI*at);q.strokeStyle=col;q.lineWidth=6;
      if(magic){q.beginPath();q.moveTo(x+16,y-40);q.quadraticCurveTo((x+ex)/2,Math.min(y,ey)-120,ex-12,ey-42);q.stroke();pattern14(q,codex13[slot14(h,2)],ex,ey-36,at,49)}
      else{q.beginPath();q.arc(x+28,y-40,49,-1.6+at,.9+at);q.stroke()}
      q.restore();riftTag14(q,'−'+pretty13(b.last.hits[j]),ex+(j%3-1)*57,ey-76-Math.floor(j/3)*24-at*39,'#ffe290',19)}
   if(hit){let u=Math.min(1,(phase-.45)/.55),sx=ex-36,sy=ey-38,px=sx+(x-sx)*u,py=sy+(y-45-sy)*u;q.save();q.globalAlpha=.72*(1-u*.45);q.strokeStyle=z.color;q.lineWidth=8;q.beginPath();q.moveTo(sx,sy);q.quadraticCurveTo((sx+px)/2,Math.min(sy,py)-45,px,py);q.stroke();q.fillStyle='#fff3ce';q.beginPath();q.arc(px,py,8,0,7);q.fill();q.restore();riftTag14(q,'−'+pretty13(b.last.retaliation),x,y-126-(phase-.45)*48,'#ffb39a',22)}
 }}finally{c=previous}
 if(!b&&!cleared){riftAura14(q,riftBossPos14.x,riftBossPos14.y,z.color,t,84);riftTag14(q,'点击妖兽挑战',riftBossPos14.x,riftBossPos14.y+36,'#fff0c2',20)}
 if(riftResult14&&!b)riftTag14(q,riftResult14.won?'胜 利':'已撤回',450,137,riftResult14.won?'#ffeb9e':'#f3b3a4',33);
}
function riftChallenge14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));
 if(riftBusy14())return note('正在探索交战');
 if(r.readyAt[r.zone]>G.time)return note('妖兽尚未刷新，请回宗门推进游戏时间');
 if(!team.length)return note(riftZoneParty14(r).length?'先选择至少一名可出战修士':'至少需同境界后期或中期天骄，低阶弟子不可越大境界挑战');if(team.length!==r.team.length){r.team=team.map(h=>h.i);renderRiftMap14()}
 if(!team.some(h=>h.lv>=z.baseLv))return note('至少需一名同境界修士坐镇，低阶弟子不可越大境界挑战');
 riftResult14=null;riftGo14(395,410,true);
}
function startRiftBattle14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(!team.length||r.readyAt[r.zone]>G.time)return renderRiftMap14();
 let st=riftEnemyStats14(team,r.zone);r.readyAt[r.zone]=G.time+riftCooldown14[r.zone];
 r.battle={zone:r.zone,ids:team.map(h=>h.i),hp:team.map(h=>Math.max(1,h.hp)),max:team.map(h=>hpmax(h)),attack:team.map(h=>riftAttackPower14(h,z)),levels:team.map(h=>h.lv),enemyLv:z.baseLv,mit:team.map(h=>Math.min(.35,Math.max(0,guardOf(h))*.006)),mob:st.enemyHp,enemyMax:st.enemyHp,enemyAtk:st.enemyAtk,round:0,tag:st.tag,finished:false};
 riftRoundClock14=0;riftVisual14=1;save(true);renderRiftMap14();
}
function advanceRiftRound14(){
 let r=riftState14(),b=r.battle;if(!b||b.finished)return;
 b.round++;let hits=b.hp.map((hp,j)=>hp>0?b.attack[j]:0);b.mob=Math.max(0,b.mob-hits.reduce((a,x)=>a+x,0));let target=-1,retaliation=0;
 if(b.mob>0){let pick=b.hp.map((v,j)=>({v,j})).filter(a=>a.v>0&&(!b.levels||b.levels[a.j]===b.enemyLv)).sort((a,z)=>a.v/b.max[a.j]-z.v/b.max[z.j])[0];if(pick){target=pick.j;retaliation=Math.max(2,Math.round(b.enemyAtk*(1-b.mit[target])));b.hp[target]=Math.max(0,b.hp[target]-retaliation);if(b.hp[target]<=1)b.hp[target]=0}}
 b.last={hits,target,retaliation};b.finished=b.mob<=0||!b.hp.some(v=>v>0)||b.round>=riftRoundLimit14;riftVisual14=0;save(true);renderRiftMap14();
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
 let r=riftState14(),b=r.battle;if(!b)return;
 if(!Array.isArray(b.ids)||!b.ids.length||b.ids.some(i=>!G.people[i]||G.people[i].fallen)||!Array.isArray(b.hp)){delete r.battle;save(true);return}
 riftResetView14();riftPos14={x:395,y:410};r.zone=b.zone;riftVisual14=0;riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();
}
function settleRiftBattle14(retreat=false){
 let r=riftState14(),b=r.battle;if(!b)return;let z=riftZones14[b.zone],team=b.ids.map(i=>G.people[i]),hp=b.hp,round=b.round,won=b.mob<=0&&!retreat,st={tag:b.tag};r.zone=b.zone;
 delete r.battle;riftRoundClock14=0;riftVisual14=1;
 team.forEach((h,j)=>{h.hp=Math.max(1,Math.min(hpmax(h),hp[j]));if(hp[j]<=1){G.queue=G.queue.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.restUntil=G.time+6*(3+z.baseLv*2);h.riftRecovery14=true;h.mode='闭关疗伤';h.hp=1;G.focus=G.focus.filter(i=>i!==h.i);chapter(h,'秘境重伤，回峰闭关疗养 '+(3+z.baseLv*2)+' 年');}});
 if(!won){let msg=(retreat?'主动撤离':'遭遇 '+z.enemy+'（'+st.tag+'）未胜')+' · 鏖战 '+round+' 回合 · 已结算伤势，材料保留。';r.log.push(msg);r.log=r.log.slice(-12);riftResult14={won:false,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};save(true);renderRiftMap14();note('已撤离，重伤弟子须回宗闭关疗伤');return}
 let firstClear=!(r.wins[r.zone]>0);
 r.wins[r.zone]=(r.wins[r.zone]||0)+1;
 let loot=riftLootTable14(z.baseLv),reward=riftRewards14(r,z,loot,firstClear);
 team.forEach((h,j)=>{if(hp[j]>1)gain(h,loot.xp)});
 let msg='击败 '+z.enemy+' · '+round+' 回合 · 修为 +'+loot.xp+'/未重伤修士 · '+reward.join(' · ');
 r.log.push(msg);r.log=r.log.slice(-12);log('星坠峡 · '+msg);riftResult14={won:true,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};save(true);renderRiftMap14();note('胜利！材料与掉落已入库');
}
function riftRewards14(r,z,loot,firstClear){
 let reward=[];
 for(let [key,name] of [['herb','灵草'],['ore','玄铁'],['core','妖核'],['jade','灵髓'],['quench','淬砂'],['scroll','典籍'],['insight','参悟']]){
   if(key==='insight')G.insight=(G.insight||0)+loot.insight;else G[key]=(G[key]||0)+loot[key];reward.push(name+' +'+loot[key]);
 }
 let idx=z.drop,got=firstClear;if(firstClear){r.pity[r.zone]=0;}else{r.pity[r.zone]=(r.pity[r.zone]||0)+1;got=Math.random()*100<z.rate||r.pity[r.zone]>=z.pity;if(got)r.pity[r.zone]=0;}
 if(got){G.pieces[idx]=(G.pieces[idx]||0)+loot.keyQty;reward.push((firstClear?'首通':'掉落')+' '+pieces14[idx]+' ×'+loot.keyQty)}else reward.push(pieces14[idx]+' 保底 '+r.pity[r.zone]+'/'+z.pity);
 if(loot.void&&Math.random()*100<loot.void){G.voidCrystal14=(G.voidCrystal14||0)+1;reward.push('太虚晶 ×1')}
 // 普通法器品质与万宝录唯一藏品分别结算，避免混淆和重复唯一物品。
 let rollGear=Math.random()*100,q=rollGear<loot.gear6?6:rollGear<loot.gear6+loot.gear5?5:rollGear<loot.gear6+loot.gear5+loot.gear4?4:-1;
 if(q>=4){let e=createItem(null,q);storeGear(e);reward.push(quality[q]+' · '+e.name);wonder(null,e.name,q,e.k,'秘境宝物','星坠峡 · '+z.name+' 首领掉落',e)}
 let p=riftRealmIndex14(z.baseLv);
 function named(t,prob){if(Math.random()*100>=prob)return;let before=G.hoard.slice();if(drop11(t,p)){let id=G.hoard.findIndex((n,i)=>n>(before[i]||0));if(id>=0)reward.push(relicTitles[t]+' · '+catalog[id].name)}}
 named(2,loot.supreme);named(1,loot.unique);
 r.bugPity14[r.zone]++;if(Math.random()*100<loot.bugs||r.bugPity14[r.zone]>=3){
   r.bugPity14[r.zone]=0;G.bugs17??={};let pool=Array.from({length:10},(_,i)=>p*10+i).filter(i=>(G.bugs17[i]||0)<5);
   if(pool.length){let k=pool[roll(pool.length)],n=G.bugs17[k]=Math.min(5,(G.bugs17[k]||0)+1);if(G.active17<0)G.active17=k;reward.push('异虫 · '+insects17[k]+' '+n+'星');log('秘境捕获异虫 · '+insects17[k]+' '+n+'星')}
   else{let n=2+z.baseLv;G.jade+=n;reward.push('异虫已满星 · 额外灵髓 +'+n)}
 }
 return reward
}
