// Sect formations: one team snapshot and one deployment charge per expedition.
const forms20=[
 {name:'自由阵',lv:0,years:0,scroll:0,insight:0,herb:0,ore:0,atk:0,def:0,color:'#c3d3ce',desc:'攻守均衡，不另耗资材。'},
 {name:'破军阵',lv:0,years:0,scroll:0,insight:0,herb:0,ore:0,atk:6,def:-5,color:'#fcae7f',desc:'攻击基础 +6，受击减免 −5；三人齐阵才生效。'},
 {name:'玄武阵',lv:0,years:0,scroll:0,insight:0,herb:0,ore:0,atk:-2,def:6,color:'#80cbff',desc:'攻击基础 −2，受击减免 +6，首领蓄力伤害减7。'},
 {name:'青木回春阵',lv:0,years:3,scroll:12,insight:4,herb:2,ore:0,atk:0,def:3,heal:12,period:5,color:'#8be7a2',desc:'每5秒为三人回复12基础气血，受击减免 +3。'},
 {name:'三才锁灵阵',lv:1,years:5,scroll:24,insight:8,herb:3,ore:1,atk:2,def:3,stun:1.15,period:7,color:'#c39bff',desc:'每7秒定身妖兽1.15秒，攻击 +2、减免 +3。'},
 {name:'赤焰破甲阵',lv:1,years:7,scroll:36,insight:12,herb:3,ore:2,atk:8,def:0,break:2.5,period:6,color:'#ff8d59',desc:'攻击 +8，每6秒破甲2.5秒。'},
 {name:'四象护元阵',lv:2,years:10,scroll:56,insight:18,herb:5,ore:2,atk:0,def:9,shield:2.4,period:8,color:'#72cfff',desc:'减免 +9，每8秒激发2.4秒护盾。'},
 {name:'周天引雷阵',lv:2,years:12,scroll:72,insight:24,herb:5,ore:3,atk:4,def:2,thunder:18,period:7,color:'#b6c4ff',desc:'攻击 +4、减免 +2，每7秒以合阶雷阵伤敌。'},
 {name:'星河伏魔阵',lv:3,years:16,scroll:100,insight:36,herb:7,ore:4,atk:5,def:4,boss:1.18,color:'#ffcf83',desc:'攻击 +5、减免 +4，讨伐妖王实伤 +18%。'},
 {name:'归元聚灵阵',lv:4,years:24,scroll:140,insight:48,herb:9,ore:5,atk:4,def:4,spirit:.12,period:6,color:'#78e6d9',desc:'每6秒为全队回复12%法力与神识。'},
 {name:'太虚天罡阵',lv:6,years:38,scroll:220,insight:80,herb:12,ore:8,atk:8,def:8,shield:2,period:7,color:'#e4abff',desc:'攻击与减免均 +8，每7秒激发2秒护盾。'},
 {name:'九霄镇界阵',lv:8,years:60,scroll:360,insight:120,herb:18,ore:12,atk:9,def:7,stun:1.2,thunder:26,period:7,color:'#fee092',desc:'攻击 +9、减免 +7，每7秒定身1.2秒并发出合阶天雷。'},
 {name:'混元万象阵',lv:10,years:100,scroll:600,insight:220,herb:24,ore:18,atk:10,def:10,heal:20,spirit:.14,period:6,color:'#f8d5b4',desc:'攻击与减免均 +10，每6秒回20基础气血并补14%法力神识。'}
];
function initForms20(){
 if(!G.formsKnown20)G.formsKnown20={0:0,1:0,2:0};
 G.teamForms20??={};if(!forms20[G.form]||!knownForm20(G.form))G.form=0;
}
function knownForm20(i){return !!forms20[i]&&(i<3||Object.prototype.hasOwnProperty.call(G.formsKnown20||{},i))}
function formStudy20(i){return G.people.find(h=>!h.fallen&&h.deep19?.kind==='formation'&&h.deep19.j===i)}
function formPick20(i,f=-1){
 initForms20();if(!knownForm20(i))return note('须先研习该阵法');
 if(f<0)G.form=i;else if(G.fronts[f])G.teamForms20[f]=i;else return;
 save();formationMenu()
}
function formClear20(f){initForms20();delete G.teamForms20[f];save();formationMenu()}
function formWanted20(f){initForms20();let i=G.teamForms20[f.id]??G.form;return knownForm20(i)?i:0}
function formTeamReady20(f,i){let a=forms20[i];return !!a&&f.team.length===3&&f.team.every(id=>{let h=G.people[id];return h&&!h.fallen&&h.hp>0&&h.lv>=a.lv})}
function deployFormation20(f){
 if(f.formPrepared20)return;
 f.formPrepared20=true;let i=f.wantForm20??formWanted20(f),a=forms20[i];
 f.form20=0;f.formPulse20=Infinity;
 if(!knownForm20(i)||!formTeamReady20(f,i)){if(i)log(titles[f.id]+'队 · 阵法位未齐，改自由阵');return}
 if((G.herb||0)<a.herb||(G.ore||0)<a.ore){log(titles[f.id]+'队 · 阵材不足，改自由阵');return}
 G.herb-=a.herb;G.ore-=a.ore;f.form20=i;f.formPulse20=G.time+(a.period||99999);if(i)log(titles[f.id]+'队 · 已布 '+a.name+'（'+a.herb+'草 '+a.ore+'铁）');
}
function activeForm20(f){let i=f?.form20||0;return f?.phase==='交战'&&i&&formTeamReady20(f,i)?forms20[i]:forms20[0]}
function heroForm20(h){return h.line!=null?activeForm20(G.fronts[h.line]):forms20[0]}
function formationAtk20(h){return heroForm20(h).atk}
function formationDef20(h){return heroForm20(h).def}
function formationBoss20(f){return activeForm20(f).boss||1}
function formationUlt20(f){let a=activeForm20(f);return f.form20===2&&a!==forms20[0]?7:Math.max(0,Math.floor(a.def*.4))}
function tickFormation20(f){
 let a=activeForm20(f);if(!a.period||G.time<(f.formPulse20??Infinity))return;
 // No buffered repeats after pause or time jumps: exactly one pulse per cooldown.
 f.formPulse20=G.time+a.period;let party=f.team.map(i=>G.people[i]);
 if(a.heal)for(let h of party)patchHP13(h,a.heal);
 if(a.spirit)for(let h of party){h.mp=Math.min(maxi15(h),h.mp+Math.round(maxi15(h)*a.spirit));h.sp=Math.min(mind15(h),h.sp+Math.round(mind15(h)*a.spirit))}
 if(a.shield)f.shield=Math.max(f.shield||0,a.shield);
 if(groupOK(f)){if(a.stun)f.stun=Math.max(f.stun||0,a.stun);if(a.break)f.break=Math.max(f.break||0,a.break);if(a.thunder){
  let m=f.mob.find(v=>v.hp>0);if(m){let dmg=Math.round(squadHit13(f,a.thunder));m.hp=Math.max(0,m.hp-dmg);effect(m,'阵雷 −'+pretty13(dmg),a.color);if(!m.hp)G.kills++}}}
 for(let h of party)effect(h,a.name,a.color);f.formFlash20=G.time+1.3;
}
function formationArt20(f){
 let a=activeForm20(f);if(a===forms20[0])return;
 let team=f.team.map(i=>G.people[i]);c.save();c.globalAlpha=f.formFlash20>G.time?.92:.48;
 c.strokeStyle=a.color;c.lineWidth=f.formFlash20>G.time?3:1.5;c.beginPath();
 for(let [j,h] of team.entries()){if(j===0)c.moveTo(h.x,h.y);else c.lineTo(h.x,h.y)}
 c.closePath();c.stroke();for(let h of team){c.save();c.translate(h.x,h.y+3);c.scale(1,.42);sigil(17,G.time*.7,a.color);c.restore()}
 c.restore();label(a.name,team.reduce((n,h)=>n+h.x,0)/3,Math.max(...team.map(h=>h.y))+18,10,a.color,'#142a2ae0');
}
function formStudyMenu20(i){
 initForms20();let a=forms20[i];if(!a||knownForm20(i))return formationMenu();if(formStudy20(i))return note('已有弟子研习此阵');
 panel('阵法研习 · '+a.name,card('<b>'+a.name+'</b>'+para(a.desc)+para('境界需'+realm[a.lv]+'以上 · '+a.years+' 年 · 典籍 '+a.scroll+' · 参悟 '+a.insight))+G.people.filter(h=>!h.fallen&&h.lv>=a.lv).map(h=>card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para(h.mode+' · 余寿 '+remaining(h)+' 年')+btn('主持研习','learnForm20('+i+','+h.i+')',free19(h)&&remaining(h)>a.years&&h.mode!=='做工'))).join('')+group(btn('返回阵法','formationMenu()')))
}
function learnForm20(i,id){
 initForms20();let a=forms20[i],h=G.people[id];if(!a||!h||knownForm20(i)||formStudy20(i))return note('阵法已掌握或正在研习');
 if(h.lv<a.lv)return note('修为不足');if(!ready19(h,a.years))return;
 if(G.scroll<a.scroll||G.insight<a.insight)return note('典籍或参悟不足');
 G.scroll-=a.scroll;G.insight-=a.insight;start19(h,'formation',a.years,i);save(true)
}
function finishForm20(h,d){initForms20();let a=forms20[d.j];if(!a)return;G.formsKnown20[d.j]=G.year;chapter(h,'阵法传承 · '+a.name);log('全宗可布置 '+a.name)}
function formationUI20(){
 initForms20();let selected=G.form;
 let s=para('1–3人都能出征；三人队可预设阵法。研习占用主持者多年闭关，成功后全宗传承；新阵法每次实际入战消耗阵材，三人齐阵且达阵法境界才能生效，倒下一人即散阵。已经出征的队伍不受新选择影响。')+
 card('<b>默认阵法 · '+forms20[selected].name+'</b>'+para(forms20[selected].desc)+para('以下学习与选择适用于今后出征。'));
 s+=forms20.map((a,i)=>{let known=knownForm20(i),study=formStudy20(i);return card('<b>'+a.name+' · '+(known?'已传承':study?'研习中':realm[a.lv])+'</b>'+para(a.desc)+para(i<3?'基础阵法 · 无需阵材':'研习 '+a.years+'年 / '+a.scroll+'典籍 / '+a.insight+'参悟；每阵 '+a.herb+'草 '+a.ore+'铁')+(known?btn(i===selected?'默认使用中':'设为默认','formPick20('+i+')',i===selected):study?para(names(study.i)+' · 余 '+Math.max(0,study.deep19.end-G.year)+'年'):btn('选择主持研习','formStudyMenu20('+i+')',true))) }).join('');
 s+='<h3>各出征队预备阵法</h3>'+G.fronts.slice(0,capacity()).map(f=>card('<b>'+titles[f.id]+'队</b>'+para('当前 '+(f.team.length?forms20[f.form20||f.wantForm20||0].name:'待出征')+'　下次 '+forms20[formWanted20(f)].name)+group(btn('沿用默认','formClear20('+f.id+')',G.teamForms20[f.id]==null)+forms20.map((a,i)=>knownForm20(i)?btn(a.name,'formPick20('+i+','+f.id+')',G.teamForms20[f.id]===i):'').join('')))).join('');
 return s
}

// Independent groups of three in the six-person expedition. Snapshot on contact
// and consume materials once; ordinary field presets and the entry ledger remain untouched.
function riftFormPick22(slot,id){let r=riftState14();if(riftBusy14()||slot<0||slot>1||!knownForm20(id))return;r.formPlan22??=[0,0];r.formPlan22[slot]=id;save(true);renderRiftMap14()}
function riftFormControls22(r,team,busy){let picks=r.formPlan22||[0,0];return '<div style="grid-column:1/-1"><b>秘境双阵 · 前三人与后三人各独立阵眼</b><small>三人达境且齐全方生效，进场一次消耗阵材；倒下一人即散阵。</small>'+[0,1].map(slot=>'<p>'+(slot?'后':'前')+'三人 · '+(forms20[(r.battle?.forms22?.[slot]?.id??picks[slot])||0]?.name||'自由阵')+'</p><div class=group>'+forms20.map((a,id)=>knownForm20(id)?'<button '+(busy?'disabled ':'')+'class="'+(picks[slot]===id?'on':'')+'" onclick="riftFormPick22('+slot+','+id+')">'+a.name+'</button>':'').join('')+'</div>').join('')+'</div>'}
function deployRiftForms22(r,team){let b=r.battle;if(!b||b.forms22)return;b.forms22=[0,1].map(slot=>{let id=r.formPlan22?.[slot]||0,a=forms20[id],members=team.slice(slot*3,slot*3+3);if(!id||!knownForm20(id)||members.length!==3||members.some(h=>h.lv<a.lv)||G.herb<a.herb||G.ore<a.ore)return {id:0};G.herb-=a.herb;G.ore-=a.ore;return {id,anchor:slot*3,next:Math.max(1,a.period||99)}})}
function liveRiftForm22(b,slot){let f=b.forms22?.[slot],a=forms20[f?.id||0];return a&&f?.id&&b.hp.slice(slot*3,slot*3+3).length===3&&b.hp.slice(slot*3,slot*3+3).every(v=>v>1)?a:forms20[0]}
function riftFormBonus22(b,j){let a=liveRiftForm22(b,Math.floor(j/3));return {atk:a.atk*.008+((a.boss||1)-1)*.5,def:Math.max(-.05,Math.min(.12,a.def*.012))}}
function riftFormPulse22(b,z){for(let slot=0;slot<2;slot++){let a=liveRiftForm22(b,slot),f=b.forms22?.[slot];if(!f||!a.period||b.round<f.next)continue;f.next=b.round+Math.max(1,a.period);if(b.levels.slice(slot*3,slot*3+3).some(l=>l<z.baseLv))continue;for(let j=slot*3;j<slot*3+3;j++){if(a.heal)b.hp[j]=Math.min(b.max[j],b.hp[j]+Math.round(a.heal*unit13(b.levels[j])));if(a.shield||a.stun)b.guards15[j]=Math.max(b.guards15[j]||0,.16);if(a.spirit){let u=b.tools15[j];u.mp=Math.min(u.maxMp,u.mp+u.maxMp*a.spirit);u.sp=Math.min(u.maxSp,u.sp+u.maxSp*a.spirit)}}if(a.break)b.expose15=Math.max(b.expose15||0,.10);if(a.thunder)b.mob=Math.max(0,b.mob-Math.round(a.thunder*unit13(z.baseLv)))}}
