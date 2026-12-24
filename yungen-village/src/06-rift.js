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
function resumeRift14(){riftActive14=false;$('riftWorld').hidden=true;document.body.classList.remove('rift-open');closePanel();save(true);home()}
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
 closePanel();let r=riftState14(),alivePeople=riftZoneParty14(r);
 r.team=r.team.filter(i=>alivePeople.some(h=>h.i===i));
 if(!r.team.length)r.team=alivePeople.slice().sort((a,b)=>hitPower13(b)-hitPower13(a)||b.lv-a.lv).slice(0,Math.min(3,alivePeople.length)).map(h=>h.i);
 riftActive14=true;document.body.classList.add('rift-open');$('riftWorld').hidden=false;renderRiftMap14();save(true);
}
function closeRiftMap14(){resumeRift14()}
function riftLeave14(){resumeRift14();note('已撤离星坠峡，材料保留，宗门时间继续')}
function riftSetZone14(i){let r=riftState14();r.zone=Math.max(0,Math.min(2,i));r.team=r.team.filter(id=>riftZoneEligible14(G.people[id],r.zone));if(!r.team.length)riftBestTeam14();else{save();renderRiftMap14()}}
function riftToggleHero14(i){let r=riftState14(),h=G.people[i];if(!riftZoneEligible14(h,r.zone))return note('该修士忙碌或低于区域大境界，无法出战');let at=r.team.indexOf(i);if(at>=0)r.team.splice(at,1);else if(r.team.length<6)r.team.push(i);else return note('最多选择六名修士');save();renderRiftMap14()}
function riftBestTeam14(){let r=riftState14(),alivePeople=riftZoneParty14(r);r.team=alivePeople.slice().sort((a,b)=>hitPower13(b)-hitPower13(a)||b.lv-a.lv).slice(0,Math.min(3,alivePeople.length)).map(h=>h.i);save();renderRiftMap14();note('已编入当前最强 '+r.team.length+' 人')}
function riftHealTeam14(){let r=riftState14(),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));if(!team.length)return note('请先编入出战修士');if((G.herb||0)<3)return note('灵草不足 3 株');G.herb-=3;team.forEach(h=>h.hp=Math.min(hpmax(h),h.hp+Math.round(hpmax(h)*.45)));save(true);renderRiftMap14();note('已耗 3 灵草整备出战队伍气血')}
function renderRiftMap14(){
 let r=riftState14(),z=riftZones14[r.zone],alivePeople=riftZoneParty14(r),team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));
 let st=team.length?riftEnemyStats14(team,r.zone):null;
 $('riftZones14').innerHTML=riftZones14.map((v,i)=>'<button class="'+(i===r.zone?'on':'')+'" onclick="riftSetZone14('+i+')">'+v.name+'<small style="display:block;opacity:.8">'+v.enemy+' · '+realm[v.baseLv]+' · 掉率 '+v.rate+'% · 保底'+v.pity+'</small></button>').join('');
 $('riftRoster14').innerHTML=alivePeople.map(h=>'<button class="'+(r.team.includes(h.i)?'on':'')+'" onclick="riftToggleHero14('+h.i+')">'+(r.team.includes(h.i)?'✓ ':'＋ ')+names(h.i)+'<small style="display:block">'+stage(h)+' · 血'+Math.round(h.hp/Math.max(1,hpmax(h))*100)+'%</small></button>').join('')||'<p>暂无可出战修士</p>';
 $('riftInfo14').innerHTML=['裂界石','空痕砂','妖王髓'].map((n,i)=>'<article><b>'+n+'</b><br>'+G.pieces[i]+' / '+counts14[i]+'</article>').join('')+'<article><b>太虚晶</b><br>'+(G.voidCrystal14||0)+' 枚</article>';
 $('riftCaption14').textContent=z.name+' · '+z.desc+' 已胜 '+(r.wins[r.zone]||0)+' 场 · 保底 '+(r.pity[r.zone]||0)+'/'+z.pity+(st?' · 难度：'+st.tag+' · 妖兽血 '+pretty13(st.enemyHp)+' · 预计 '+(Number.isFinite(st.rounds)?st.rounds:'不可')+' 回合':'');
 $('riftMeta14').textContent='出战 '+team.length+'/6 · 灵草 '+(G.herb||0)+' · 宗门已暂停 · '+(r.readyAt[r.zone]>G.time?'需回宗恢复 '+Math.ceil(r.readyAt[r.zone]-G.time)+' 秒':'本区域可探索');
 $('riftLog14').innerHTML=(r.log.slice(-5).reverse().map(x=>'• '+x).join('<br>')||'地图已开启。首通必得 1 份对应材料，后续按概率与保底结算。每次挑战后需回宗等待妖兽刷新；重伤弟子需静养。');drawRiftMap14();
}
function drawRiftMap14(){
 let el=$('riftMapArt');if(!el)return;let c=el.getContext('2d'),r=riftState14(),z=riftZones14[r.zone],w=900,h=760,pulse=Math.sin(Date.now()/500);c.imageSmoothingEnabled=false;
 let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,['#163c49','#28294c','#392b2d'][r.zone]);g.addColorStop(1,['#0a292e','#111c35','#211d27'][r.zone]);c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let k=0;k<7;k++){c.beginPath();c.moveTo(k*155-80,430);c.lineTo(k*155+40,130+(k%3)*50);c.lineTo(k*155+170,430);c.closePath();c.fillStyle=['#254c50','#1a3944','#30434a'][k%3];c.fill()}
 c.strokeStyle=z.color;c.globalAlpha=.48+pulse*.12;c.lineWidth=10;c.beginPath();c.moveTo(450,80);c.bezierCurveTo(280,230,610,300,450,470);c.stroke();c.globalAlpha=1;
 c.fillStyle=r.zone===0?'#247d7a55':r.zone===1?'#7858a855':'#b66a3b55';c.beginPath();c.moveTo(0,560);c.quadraticCurveTo(250,440,430,580);c.quadraticCurveTo(650,710,900,520);c.lineTo(900,760);c.lineTo(0,760);c.fill();
 c.setLineDash([10,13]);c.strokeStyle='#f6d995';c.lineWidth=5;c.beginPath();c.moveTo(130,620);c.quadraticCurveTo(420,470,760,600);c.stroke();c.setLineDash([]);
 for(let k=0;k<11;k++){let x=70+k*78,y=540+(k%3)*48;c.fillStyle=k%2?'#53645a':'#76624b';c.fillRect(x,y,22,58);c.fillStyle='#c8a66b';c.fillRect(x-5,y-8,32,10)}
 c.shadowBlur=22+pulse*8;c.shadowColor=z.color;c.fillStyle=z.color;c.beginPath();c.arc(450,355,44+pulse*6,0,Math.PI*2);c.fill();c.shadowBlur=0;c.fillStyle='#10252b';c.beginPath();c.arc(450,355,25,0,Math.PI*2);c.fill();
 for(let k=0;k<5;k++){let x=150+k*145,y=500+(k%2)*58+Math.sin(Date.now()/700+k)*3;c.fillStyle=k===4?'#e9b36b':'#8d9c87';c.beginPath();c.arc(x,y,15+(k===4?8:0),0,Math.PI*2);c.fill();c.fillStyle='#291f29';c.fillRect(x-8,y-6,5,5);c.fillRect(x+4,y-6,5,5)}
 c.fillStyle='#fff0c8';c.font='bold 32px serif';c.textAlign='center';c.fillText(z.name,450,65);c.font='18px sans-serif';c.fillStyle='#d4e6d9';c.fillText('独立探索 · 击败妖兽即时结算材料/修为/参悟',450,105);
}
function riftChallenge14(){
 let r=riftState14(),z=riftZones14[r.zone],team=r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone));
 if(!team.length)return note(riftZoneParty14(r).length?'先选择至少一名可出战修士':'至少需同境界修士，低阶弟子不可越大境界挑战');if(team.length!==r.team.length){r.team=team.map(h=>h.i);renderRiftMap14()}
 if(r.readyAt[r.zone]>G.time)return note('妖兽尚未刷新，请回宗门推进游戏时间');
 if(!team.some(h=>h.lv>=z.baseLv))return note('至少需一名同境界修士坐镇，低阶弟子不可越大境界挑战');
 r.readyAt[r.zone]=G.time+riftCooldown14[r.zone];
 let st=riftEnemyStats14(team,r.zone),hp=team.map(h=>Math.max(1,h.hp)),mob=st.enemyHp,round=0;
 while(mob>0&&hp.some(v=>v>0)&&round<16){round++;let dmg=team.reduce((n,h,j)=>n+(hp[j]>0?Math.max(12,hitPower13(h))*(h.lv<st.enemyLv?0:1):0),0);mob-=dmg;if(mob<=0)break;let target=hp.map((v,j)=>({v,j})).filter(a=>a.v>0).sort((a,b)=>a.v/hpmax(team[a.j])-b.v/hpmax(team[b.j]))[0];if(target){let h=team[target.j],mit=Math.min(.35,Math.max(0,guardOf(h))*.006);hp[target.j]=Math.max(0,hp[target.j]-Math.max(2,Math.round(st.enemyAtk*(1-mit))))}}
 let won=mob<=0;
 team.forEach((h,j)=>{h.hp=Math.max(1,Math.min(hpmax(h),hp[j]));if(hp[j]<=0){G.queue=G.queue.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.restUntil=G.time+6*(2+r.zone*3);h.mode='养伤';h.hp=1;}});
 if(!won){let msg='遭遇 '+z.enemy+'（'+st.tag+'），鏖战 '+round+' 回合后退回；建议补满人数、使用回春整队或突破境界后再战。';r.log.push(msg);r.log=r.log.slice(-12);save(true);renderRiftMap14();note('挑战未胜，重伤弟子须回宗静养，材料保留');return}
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
 let msg='击败 '+z.enemy+' · '+round+' 回合 · 修为 +'+z.xp+'/存活且未重伤修士 · 参悟 +'+z.insight+' · '+reward;r.log.push(msg);r.log=r.log.slice(-12);log('星坠峡 · '+msg);save(true);renderRiftMap14();note(got?'材料已入库：'+pieces14[idx]:'胜利！参悟 +'+z.insight);
}

