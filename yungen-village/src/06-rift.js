// 独立空间节点地图：全屏场景切换，暂停后台主循环并驱动裂隙动画。
const riftZones14=[
 {name:'灵泉窟',desc:'灵泉涌动，适合搜寻空痕砂。',drop:1,rate:22,pity:6,enemy:'泉眼妖灵',baseLv:0,xp:28,insight:2,color:'#65d9c9'},
 {name:'幻影廊',desc:'幻影守卫巡游，适合搜寻妖王髓。',drop:2,rate:18,pity:7,enemy:'幻影守卫',baseLv:2,xp:42,insight:3,color:'#b89aff'},
 {name:'镇境兽巢',desc:'裂隙深处盘踞着镇境兽，裂界石在此出产。',drop:0,rate:14,pity:8,enemy:'镇境兽',baseLv:3,xp:60,insight:4,color:'#ffc46c'}
];
function riftState14(){G.riftMap14??={zone:0,team:[],pity:[0,0,0],wins:[0,0,0],log:[]};let r=G.riftMap14;r.zone=Math.max(0,Math.min(2,r.zone||0));r.team??=[];r.pity??=[0,0,0];r.wins??=[0,0,0];r.log??=[];r.readyAt??=[0,0,0];return r}
function riftEligible14(h){return !!h&&!h.fallen&&!h.deep19&&!injured(h)&&!h.rolling&&h.line==null&&h.hp>0&&h.mode!=='返村'&&!puppetBusy14(h)&&!veinGuardBusy14(h)}
function riftAlive14(){return G.people.filter(riftEligible14)}
function riftZoneEligible14(h,zone){return riftEligible14(h)&&h.lv>=riftZones14[zone].baseLv}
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
const riftCooldown14=[6,12,18];
function riftEnemyStats14(team,zone){
 let z=riftZones14[zone],u=unit13(z.baseLv);
 // 固定境界曲线，完全不随玩家攻击力同步增长；高境界回低阶秘境可以碾压。
 let enemyHp=Math.round(u*[360,520,680][zone]),enemyAtk=Math.round(u*[30,48,68][zone]);
 let partyPower=team.reduce((n,h)=>n+(h.lv>=z.baseLv?Math.max(12,hitPower13(h)):0),0),rounds=partyPower?Math.ceil(enemyHp/partyPower):Infinity;
 let effectiveLife=team.reduce((n,h)=>n+Math.max(0,h.hp),0),risk=(Math.max(0,rounds-1)*enemyAtk)/Math.max(1,effectiveLife);
 let tag=rounds<=2?'轻松':rounds<=8&&risk<.65?'均衡':'险战';
 return {enemyHp,enemyAtk,enemyLv:z.baseLv,partyPower,rounds,tag};
}
function openRiftMap14(){
 closePanel();riftResetView14();let r=riftState14(),alivePeople=riftZoneParty14(r);
 r.team=r.team.filter(i=>alivePeople.some(h=>h.i===i));
 if(!r.team.length)r.team=alivePeople.slice().sort((a,b)=>hitPower13(b)-hitPower13(a)||b.lv-a.lv).slice(0,Math.min(3,alivePeople.length)).map(h=>h.i);
 riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();save(true);
}
function closeRiftMap14(){resumeRift14()}
function riftLeave14(){resumeRift14();note('已撤离星坠峡，材料保留，宗门时间继续')}
function riftSetZone14(i){if(riftBusy14())return note('探索交战中，请先结束或撤离');let r=riftState14(),speed=riftSpeed14;riftResetView14();riftSpeed14=speed;r.zone=Math.max(0,Math.min(2,i));r.team=r.team.filter(id=>riftZoneEligible14(G.people[id],r.zone));if(!r.team.length)riftBestTeam14();else{save();renderRiftMap14()}}
function riftToggleHero14(i){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),h=G.people[i];if(!riftZoneEligible14(h,r.zone))return note('该修士忙碌或低于区域大境界，无法出战');riftResult14=null;let at=r.team.indexOf(i);if(at>=0)r.team.splice(at,1);else if(r.team.length<6)r.team.push(i);else return note('最多选择六名修士');save();renderRiftMap14()}
function riftBestTeam14(){if(riftBusy14())return note('探索交战中不可换队');let r=riftState14(),alivePeople=riftZoneParty14(r);riftResult14=null;r.team=alivePeople.slice().sort((a,b)=>hitPower13(b)-hitPower13(a)||b.lv-a.lv).slice(0,Math.min(3,alivePeople.length)).map(h=>h.i);save();renderRiftMap14();note('已编入当前最强 '+r.team.length+' 人')}
function riftHealTeam14(){if(riftBusy14())return note('探索交战中不可整队回春');let r=riftState14(),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(!team.length)return note('请先编入出战修士');if((G.herb||0)<3)return note('灵草不足 3 株');G.herb-=3;team.forEach(h=>h.hp=Math.min(hpmax(h),h.hp+Math.round(hpmax(h)*.45)));save(true);renderRiftMap14();note('已耗 3 灵草整备出战队伍气血')}
function renderRiftMap14(){
 let r=riftState14(),z=riftZones14[r.zone],alivePeople=riftZoneParty14(r),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone)),b=r.battle,busy=riftBusy14();
 let st=team.length?riftEnemyStats14(team,r.zone):null;
 $('riftZones14').innerHTML=riftZones14.map((v,i)=>'<button '+(busy?'disabled ':'')+'class="'+(i===r.zone?'on':'')+'" onclick="riftSetZone14('+i+')">'+v.name+'<small>'+v.enemy+' · '+realm[v.baseLv]+' · '+v.rate+'% · 保底'+v.pity+'</small></button>').join('');
 $('riftRoster14').innerHTML=alivePeople.map(h=>'<button '+(busy?'disabled ':'')+'class="'+(r.team.includes(h.i)?'on':'')+'" onclick="riftToggleHero14('+h.i+')">'+avatar(faces[h.i],'mini')+'<span>'+(r.team.includes(h.i)?'✓ ':'＋ ')+names(h.i)+'<small>'+stage(h)+' · 血'+Math.round((b?.ids.includes(h.i)?b.hp[b.ids.indexOf(h.i)]:h.hp)/Math.max(1,hpmax(h))*100)+'%</small></span></button>').join('')||'<p>暂无可出战修士</p>';
 $('riftInfo14').innerHTML=['裂界石','空痕砂','妖王髓'].map((n,i)=>'<article><b>'+n+'</b><br>'+G.pieces[i]+' / '+counts14[i]+'</article>').join('')+'<article><b>太虚晶</b><br>'+(G.voidCrystal14||0)+' 枚</article>';
 $('riftCaption14').textContent=b?'第 '+b.round+' / 16 回合 · '+z.enemy+' · '+Math.ceil(Math.max(0,b.mob)/b.enemyMax*100)+'% 气血':riftWalk14?.attack?'队伍正在靠近妖兽 · 抵达后自动交战':riftResult14?riftResult14.msg:z.desc+' · '+(st?'难度：'+st.tag+' · 预计 '+(Number.isFinite(st.rounds)?st.rounds:'不可')+' 回合':'选择同境界修士')+' · 点击地图移动';
 $('riftMeta14').textContent='出战 '+(b?b.ids.length:team.length)+'/6 · 灵草 '+(G.herb||0)+' · 时间暂停 · '+(b?'交战中':r.readyAt[r.zone]>G.time?'回宗刷新 '+Math.ceil(r.readyAt[r.zone]-G.time)+' 秒':'区域可探索');
 $('riftFight14').disabled=busy;$('riftBest14').disabled=busy;$('riftHeal14').disabled=busy;$('riftSpeed14').textContent='战斗 '+riftSpeed14+'×';
 $('riftLog14').innerHTML=(r.log.slice(-5).reverse().map(x=>'• '+x).join('<br>')||'点击地面移动，点击妖兽或「挑战妖兽」追击。胜利后材料即时入库；下一场须回宗推进时间。');
 drawRiftMap14();
}
function riftGround14(q,zone,t){
 let z=riftZones14[zone],w=riftMapW14,h=riftMapH14,g=q.createLinearGradient(0,0,0,h);
 g.addColorStop(0,['#164b42','#30224c','#594333'][zone]);g.addColorStop(1,['#15362d','#131a31','#44281c'][zone]);q.fillStyle=g;q.fillRect(0,0,w,h);
 if(fieldImage.naturalWidth&&fieldImage.complete){let d=fieldImage.height/3;q.drawImage(fieldImage,0,d*zone+3,fieldImage.width,d-6,0,0,w,h)}
 // 区域专属色雾及移动地标，底图仍使用原始项目的像素美术。
 q.fillStyle=['#003f3420','#1e124552','#5b1d1b48'][zone];q.fillRect(0,0,w,h);
 let shade=q.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#071c29b0');shade.addColorStop(.28,'#0a1a2820');shade.addColorStop(.82,'#061e2320');shade.addColorStop(1,'#091820d0');q.fillStyle=shade;q.fillRect(0,0,w,h);
 q.save();q.translate(450,116);q.scale(1,.48);q.strokeStyle=z.color;q.globalAlpha=.58;q.lineWidth=4;q.beginPath();q.arc(0,0,61+3*Math.sin(t*3),0,7);q.stroke();q.rotate(t*.28);q.setLineDash([16,10]);q.beginPath();q.arc(0,0,78,0,7);q.stroke();q.restore();
 for(let i=0;i<28;i++){let x=(i*173+31)%w,y=(i*91+35)%h+Math.sin(t*1.6+i)*11;q.globalAlpha=.28+.3*Math.sin(t+i)**2;q.fillStyle=z.color;q.fillRect(x,y,2+i%3,2+i%3)}q.globalAlpha=1;
 q.fillStyle='#fff4d5';q.font='bold 30px "Noto Serif CJK SC", serif';q.textAlign='center';q.fillText(z.name,450,38);q.font='17px "Noto Sans CJK SC", sans-serif';q.fillStyle='#e1f7ea';q.fillText(['幽泉竹径 · 空痕砂','紫晶回廊 · 妖王髓','落日古阵 · 裂界石'][zone],450,65);
}
function riftBar14(q,x,y,w,f,col){q.fillStyle='#111722df';q.fillRect(x-w/2-2,y-2,w+4,11);q.fillStyle=col;q.fillRect(x-w/2,y,w*Math.max(0,Math.min(1,f)),7)}
function riftTag14(q,s,x,y,col='#fff2ce',size=21){q.save();q.font='bold '+size+'px "Noto Sans CJK SC", sans-serif';q.textAlign='center';q.lineWidth=5;q.strokeStyle='#102026db';q.strokeText(s,x,y);q.fillStyle=col;q.fillText(s,x,y);q.restore()}
function riftAura14(q,x,y,col,t,r=47){q.save();q.translate(x,y);q.scale(1,.42);q.strokeStyle=col;q.globalAlpha=.6;q.lineWidth=3;q.beginPath();q.arc(0,0,r+Math.sin(t*3)*4,0,7);q.stroke();q.restore()}
function riftDrawEnemy14(q,zone,x,y,hp,max,hurt,attack,t){
 let z=riftZones14[zone],prev=c,prevF=F;c=q;F={...F,kind:0,formWild:zone,stun:0};
 try{q.save();q.translate(x,y);q.scale(zone===0?4.5:3.25,zone===0?4.5:3.25);q.globalAlpha=hp>0?1:.23;beast({type:zone===0?1:2,x:0,y:0,hp,max,attack:attack?.22:0,hurt:hurt?.22:0,rift:true});q.restore()}finally{c=prev;F=prevF}
 if(hp>0){riftAura14(q,x,y,z.color,t,63);let lift=zone===0?136:182;riftTag14(q,z.enemy,x,y-lift,z.color,24);riftBar14(q,x,y-lift+14,146,hp/max,'#ff836c')}else riftTag14(q,riftResult14?.won?'已击退':'等待刷新',x,y-65,'#b9eadb',23);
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
 if(!team.length)return note(riftZoneParty14(r).length?'先选择至少一名可出战修士':'至少需同境界修士，低阶弟子不可越大境界挑战');if(team.length!==r.team.length){r.team=team.map(h=>h.i);renderRiftMap14()}
 if(r.readyAt[r.zone]>G.time)return note('妖兽尚未刷新，请回宗门推进游戏时间');
 if(!team.some(h=>h.lv>=z.baseLv))return note('至少需一名同境界修士坐镇，低阶弟子不可越大境界挑战');
 riftResult14=null;riftGo14(395,410,true);
}
function startRiftBattle14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(!team.length||r.readyAt[r.zone]>G.time)return renderRiftMap14();
 let st=riftEnemyStats14(team,r.zone);r.readyAt[r.zone]=G.time+riftCooldown14[r.zone];
 r.battle={zone:r.zone,ids:team.map(h=>h.i),hp:team.map(h=>Math.max(1,h.hp)),max:team.map(h=>hpmax(h)),attack:team.map(h=>h.lv<st.enemyLv?0:Math.max(12,hitPower13(h))),mit:team.map(h=>Math.min(.35,Math.max(0,guardOf(h))*.006)),mob:st.enemyHp,enemyMax:st.enemyHp,enemyAtk:st.enemyAtk,round:0,tag:st.tag,finished:false};
 riftRoundClock14=0;riftVisual14=1;save(true);renderRiftMap14();
}
function advanceRiftRound14(){
 let r=riftState14(),b=r.battle;if(!b||b.finished)return;
 b.round++;let hits=b.hp.map((hp,j)=>hp>0?b.attack[j]:0);b.mob=Math.max(0,b.mob-hits.reduce((a,x)=>a+x,0));let target=-1,retaliation=0;
 if(b.mob>0){let pick=b.hp.map((v,j)=>({v,j})).filter(a=>a.v>0).sort((a,z)=>a.v/b.max[a.j]-z.v/b.max[z.j])[0];if(pick){target=pick.j;retaliation=Math.max(2,Math.round(b.enemyAtk*(1-b.mit[target])));b.hp[target]=Math.max(0,b.hp[target]-retaliation)}}
 b.last={hits,target,retaliation};b.finished=b.mob<=0||!b.hp.some(v=>v>0)||b.round>=16;riftVisual14=0;save(true);renderRiftMap14();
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
 team.forEach((h,j)=>{h.hp=Math.max(1,Math.min(hpmax(h),hp[j]));if(hp[j]<=0){G.queue=G.queue.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.restUntil=G.time+6*(2+r.zone*3);h.mode='养伤';h.hp=1;}});
 if(!won){let msg=(retreat?'主动撤离':'遭遇 '+z.enemy+'（'+st.tag+'）未胜')+' · 鏖战 '+round+' 回合 · 已结算伤势，材料保留。';r.log.push(msg);r.log=r.log.slice(-12);riftResult14={won:false,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};save(true);renderRiftMap14();note('已撤离，重伤弟子须回宗静养');return}
 let firstClear=!(r.wins[r.zone]>0);
 r.wins[r.zone]=(r.wins[r.zone]||0)+1;
 team.forEach((h,j)=>{if(hp[j]>0)gain(h,z.xp)});G.insight=(G.insight||0)+z.insight;let gotVoid14=false;if(r.zone===2&&Math.random()*100<2){G.voidCrystal14=(G.voidCrystal14||0)+1;gotVoid14=true;log('星坠峡 · 极稀有掉落「太虚晶」×1（当前 '+(G.voidCrystal14||0)+'）')}
 let idx=z.drop,need=counts14[idx],got=false;
 if(G.pieces[idx]<need){
   if(firstClear){got=true;r.pity[r.zone]=0;}
   else {r.pity[r.zone]=(r.pity[r.zone]||0)+1;got=Math.random()*100<z.rate||r.pity[r.zone]>=z.pity;if(got)r.pity[r.zone]=0;}
   if(got)G.pieces[idx]++;
 }
 let reward=got?(firstClear?'首通必得 ':'获得 ')+pieces14[idx]+' ×1（已入库）':G.pieces[idx]>=need?'目标材料已满，可换区域':'未出材料（保底 '+r.pity[r.zone]+'/'+z.pity+'）';
 let msg='击败 '+z.enemy+' · '+round+' 回合 · 修为 +'+z.xp+'/存活且未重伤修士 · 参悟 +'+z.insight+' · '+reward;r.log.push(msg);r.log=r.log.slice(-12);log('星坠峡 · '+msg);riftResult14={won:true,msg,ids:b.ids.slice(),hp:hp.slice(),max:b.max.slice()};save(true);renderRiftMap14();note(got?'材料已入库：'+pieces14[idx]:'胜利！参悟 +'+z.insight);
}

