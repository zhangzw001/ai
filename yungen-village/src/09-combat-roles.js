// School roles are active combat choices, not a second set of passive stats.
// Manual formations, explicit next cast and hard realm gates always win.
const roles31=[
 {name:'爆发',task:'主攻',text:'剑修神通加伤；目标已被定身或破甲时更强。',tools:[6,9,0],group:0},
 {name:'承伤',task:'前排',text:'体修同境普攻承伤降低，血量充足时周期替同伴吸引普攻。',tools:[3,5,0],group:1},
 {name:'术法',task:'主攻',text:'法修神通波及同阶活敌；单体首领也有小幅补伤。',tools:[2,6,9],group:0},
 {name:'破阵',task:'控场',text:'符修神通破甲并积蓄天雷，为队友创造输出窗口。',tools:[4,9,6],group:2},
 {name:'控场',task:'控场',text:'阵修神通短暂定身并护阵，可与主攻形成配合。',tools:[4,3,5],group:2},
 {name:'御灵',task:'辅助',text:'御兽师只与实际合阶随行灵兽合击；无兽也能为存活同伴补少量神识。',tools:[8,1,4],group:3},
 {name:'续航',task:'治疗',text:'医修（丹道续航）神通优先治疗低血存活同伴，法器偏好甘霖盏、宝鼎和回神宝扇。',tools:[7,1,8],group:3},
 {name:'搏杀',task:'主攻',text:'魔修神通自疗，低血时额外爆发，不牺牲寿元。',tools:[2,6,9],group:0}
];
function role31(h){return roles31[school(h)]||roles31[2]}
function roleTeamText31(team){let a=team.map(h=>typeof h==='number'?G.people[h]:h).filter(Boolean),counts=Object.fromEntries(['主攻','前排','控场','辅助','治疗'].map(s=>[s,a.filter(h=>role31(h).task===s).length]));return Object.entries(counts).filter(([,n])=>n).map(([s,n])=>s+' '+n).join(' · ')||'未编队'}
function roleDescription31(){return para('自动搭配优先同境合阶，再考虑主攻、前排、控场与辅助；不因职业降低一个大境界，也不会强行等待缺少的职业。手动固定队伍与指定法器优先。')+roles31.map((r,i)=>para(schoolName[i]+' · '+r.name+'：'+r.text)).join('')}
// Select from an already legal pool. Preserve FIFO leader for ordinary patrols;
// rank priorities and rift recommendations instead preserve the strongest first.
function balancedTeam31(pool,n,rankFirst=false){
 if(pool.length<=n)return pool.slice();let a=pool.slice(),out=[];
 if(rankFirst)a.sort((u,v)=>step11(v)-step11(u)||hitPower13(v)-hitPower13(u)||u.i-v.i);
 out.push(a.shift());
 while(out.length<n&&a.length){
  let base=a[0],baseRank=step11(base),group=role31(base).group,ea=a.map((h,i)=>({h,i}));
  // Only exchange within the same major realm and at most one small stage.
  let candidates=ea.filter(({h})=>h.lv===base.lv&&step11(h)>=baseRank-1&&step11(h)<=baseRank+1);
  let count=h=>out.filter(u=>role31(u).group===role31(h).group).length;
  candidates.sort((x,y)=>count(x.h)-count(y.h)||Math.abs(step11(x.h)-baseRank)-Math.abs(step11(y.h)-baseRank)||x.i-y.i);
  let chosen=candidates[0]?.i??0;out.push(a.splice(chosen,1)[0]);
 }
 return out
}
function roleToolScore31(u,e){let r=roles31[u.school31];if(!r)return 0;let pos=r.tools.indexOf(e.k);return pos<0?0:3-pos}
function roleToolChoice31(u,items,turn,life){
 // Explicit preference and critical recovery are checked first by choose15.
 // Cycle among role-compatible affordable tools; avoid repeating one forever.
 let q=Math.max(...items.map(e=>e.q));let matching=items.filter(e=>e.q>=q-1&&roleToolScore31(u,e)>0);
 if(!matching.length)return items[(turn>>1)%items.length];
 matching.sort((a,b)=>b.q-a.q||roleToolScore31(u,b)-roleToolScore31(u,a)||a.k-b.k);
 return matching.find(e=>e.k!==u.last15)||matching[0]
}
function livingSupport31(h,party){return party.filter(u=>u.hp>0&&!u.fallen&&u.lv<=h.lv)}
function schoolField31(h,m,party,dmg){
 if(!strikeOK(h))return dmg;
 let k=school(h),p=livingSupport31(h,party),weak=p.slice().sort((a,b)=>a.hp/hpmax(a)-b.hp/hpmax(b))[0];
 switch(k){
 case 0:return (dmg+10)*(F.break>0||F.stun>0?1.08:1);
 case 1:F.shield=Math.max(1.3,F.shield);break;
 case 2:{let others=F.mob.filter(e=>e!==m&&e.hp);for(let e of others)injure(e,8,h);if(!others.length)dmg+=7;break}
 case 3:F.break=Math.max(F.break,2.5);F.charge=Math.min(100,F.charge+8);break;
 case 4:F.ward=Math.max(F.ward||0,G.time+1);F.stun=Math.max(F.stun,.65);break;
 case 5:{let id=G.bonds[F.id],pet=G.pets[id];if(pet?.trust&&(pet.r17||0)>=F.enemyRank)dmg+=3*Math.min(5,pet.lv||1);if(p.length){let u=p.slice().sort((a,b)=>a.sp/mind15(a)-b.sp/mind15(b))[0];u.sp=Math.min(mind15(u),u.sp+mind15(u)*.04)}break}
 case 6:for(let u of p)patchHP13(u,6);if(weak)patchHP13(weak,8);break;
 case 7:patchHP13(h,9);dmg+=5;if(h.hp<hpmax(h)*.55)dmg*=1.08;break;
 }return dmg
}
function fieldTank31(f,m,target,party){
 if(!target||target.lv!==f.enemyLv||school(target)===1||G.time<(f.redirect31||0))return target;
 let tank=party.filter(h=>school(h)===1&&h.lv===f.enemyLv&&strikeOK(h,f)&&h.hp/hpmax(h)>.60).sort((a,b)=>b.hp/hpmax(b)-a.hp/hpmax(a))[0];
 if(!tank)return target;f.redirect31=G.time+3.5;effect(tank,'体修护阵','#89cffb');return tank
}
function fieldRoleMit31(h,f){return school(h)===1&&h.lv===f.enemyLv&&strikeOK(h,f)?.08:0}
// In rift, a role pulse fires only on a real paid skill, at most every three
// rounds. Effects deliberately small to retain the six-person boss curve.
function riftRole31(b,j,h,u,act,z){
 let out={attack:0};if(act.k!==11||!riftCanStrike14(h,z)||h.lv!==z.baseLv||b.round<(u.roleNext31||0))return out;
 u.roleNext31=b.round+3;let k=school(h),living=b.hp.map((v,i)=>({v,i})).filter(x=>x.v>0&&b.levels[x.i]<=h.lv),weak=living.slice().sort((a,c)=>a.v/b.max[a.i]-c.v/b.max[c.i])[0];b.lastRoles31??=[];b.lastRoles31.push(h.i==null?riftGuestKey34(h):h.i);b.lastTools15?.push(schoolName[k]+'·'+roles31[k].name);let heal=(i,n)=>{if(b.hp[i]>1)b.hp[i]=Math.min(b.max[i],b.hp[i]+Math.round(unit13(b.levels[i])*n))};
 if(k===0)out.attack=b.expose15>0?.045:.025;
 if(k===1)b.guards15[j]=Math.max(b.guards15[j]||0,.06);
 if(k===2)out.attack=.025;
 if(k===3)b.expose15=Math.max(b.expose15||0,.035);
 if(k===4)b.toolDrain15=Math.max(b.toolDrain15||0,.06);
 if(k===5&&living.length){let i=living.slice().sort((a,c)=>b.tools15[a.i].sp/b.tools15[a.i].maxSp-b.tools15[c.i].sp/b.tools15[c.i].maxSp)[0].i;let v=b.tools15[i];v.sp=Math.min(v.maxSp,v.sp+v.maxSp*.035)}
 if(k===6&&weak)heal(weak.i,4);
 if(k===7){heal(j,3);if(b.hp[j]<b.max[j]*.55)out.attack=.03;}
 return out
}
