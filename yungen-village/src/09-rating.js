// Player-facing, same-realm combat potential. This is a display metric, not a damage
// multiplier, and must not feed combat, auto-loot, promotion, or RNG.
// Use the real combat curves, resource costs, traits and gating; fixed weights make
// comparisons reproducible without assuming an enemy, party, or temporary buff.
function ratingParts33(h,p=h){
 if(!h||h.fallen)return {base:0,tools:0,soul:0,total:0};
 // power() has situational party bonuses. Remove them so viewing a different
 // fight or retreating doesn't change a disciple's permanent rating.
 let contextual=formationAtk20(p)+(spouse14(p)?.i!=null&&F.team.includes(p.mate)?(p.bond||1):0)+(F.kind==4?G.over.state.filter(s=>s==1).length*5:0);
 let n=24+p.lv*5+power(p)-contextual;
 let attack=force13(p,n,h),hp=vitality13(p,h),mp=maxi15(p,h),sp=mind15(p,h),mit=relicLiveStats26(p).mit;
 let resource=unit13(p.lv)*(20*mp/baseMp27(p)+20*sp/baseSp27(p));
 let base=hp/(1-mit)+attack*4+resource;
 let soul=hasSoul15(p)?attack*2*soulFactor15(p):0;
 // Named relics' combat trigger equivalents are the game's own rift fold.
 // Conditional celestial mandate is included only when genuinely unlocked.
 if(wearing(p,p.ancient)){
  let a=catalog[p.ancient],g=a.gift;
  if(g.war){let s=a.t?1.5:1;soul+=attack*4*[.025,.035,.015,.045,.035,.035,.025,.06,.025,.025][g.k]*s+hp*[.025,.025,.04,0,0,.015,.035,0,.025,.015][g.k]*s}
  if(a.t===2&&awakened(p))soul+=attack*.16+hp*.02;
 }
 if(made13(p,1))soul+=hp*.08;
 if(made13(p,2))soul+=unit13(p.lv)*20*.08;
 let tools=0,stats={...baseTool15(p),lv:p.lv,gear:p.gear,maxMp:mp,maxSp:sp,baseMp27:Math.round(baseMp27(p)),baseSp19:Math.floor(baseSp27(p)),strain19:strain19(p)};
 for(let e of p.gear||[]){
  if(!canWear(p,e)||p.off15?.[e.k])continue;
  let t=itemTraits15(e),[m,s]=itemCosts15(stats,e.k);
  // Actual expected hit and bounded utility/efficiency for each available
  // tool. A tool is an option, not ten simultaneous attacks.
  let dmg=multiplier15(stats,e)*(1+t.crit*(t.critPower-1));
  let efficiency=fit(1/(.55+m/Math.max(1,mp)+s/Math.max(1,sp)),.5,1.6);
  let utility=t.heal*hp/attack+t.mpReturn*.6+t.spReturn*.6+t.guard*t.guardTime*.28+t.stun*.22+t.expose*.6+t.drain*.42+t.burn*.5;
  tools+=attack*.24*(dmg+utility)*efficiency;
 }
 return {base:Math.round(base),tools:Math.round(tools),soul:Math.round(soul),total:Math.round(base+tools+soul)};
}
function combatRating33(h,p=h){return ratingParts33(h,p).total}
// Display only: 1万=10^4, 1亿=10^8, 1兆=10^12. Truncate two decimals
// without crossing the next unit at its boundary. All comparisons use raw integers.
function ratingExact33(n){return Math.round(n).toLocaleString('en-US')}
function ratingNum33(n){
 let v=Math.round(n),a=Math.abs(v),sign=v<0?'−':'';
 for(let [unit,label] of [[1e12,'兆'],[1e8,'亿'],[1e4,'万']]){
  if(a>=unit){let whole=Math.floor(a/unit),frac=Math.floor((a%unit)/(unit/100));return sign+whole+(frac?'.'+String(frac).padStart(2,'0').replace(/0$/,''):'')+label}
 }
 return sign+ratingExact33(a)+'点';
}
function ratingExactSigned33(n){return (n>=0?'+':'−')+ratingExact33(Math.abs(n))+'点'}
function ratingExactPreview33(h,d){let n=combatRating33(h);return '<details><summary>精确战力变化</summary>'+para(ratingExact33(n)+'点 → '+ratingExact33(n+d)+'点 · '+ratingExactSigned33(d))+'</details>'}
function ratingSigned33(n){return (n>=0?'+':'−')+ratingNum33(Math.abs(n))}
function ratingDeltaText33(n){return '战力 '+ratingSigned33(n)}
function ratingDeltaTag33(n){return '<span style="color:'+(n>0?'#9fe8af':n<0?'#ff997d':'#b4c6be')+';overflow-wrap:anywhere" title="'+ratingExactSigned33(n)+'">'+ratingDeltaText33(n)+'</span>'}
function ratingLine33(h){return '<b style="color:#ffd58e;overflow-wrap:anywhere" title="'+ratingExact33(combatRating33(h))+'点">战力 '+ratingNum33(combatRating33(h))+'</b>'}
function ratingCard33(h){let r=ratingParts33(h);return card(ratingLine33(h)+para('基础属性（含认主） '+ratingNum33(r.base)+' · 储物法宝 '+ratingNum33(r.tools)+' · 共击 / 战斗特性 '+ratingNum33(r.soul))+ '<details><summary>精确战力 / 战力说明</summary>'+para('总战力 '+ratingExact33(r.total)+'点 · 基础 '+ratingExact33(r.base)+'点 · 储物法宝 '+ratingExact33(r.tools)+'点 · 共击 / 战斗特性 '+ratingExact33(r.soul)+'点')+para('万 = 10,000点，亿 = 100,000,000点，兆 = 1,000,000,000,000点；缩写保留最多两位小数，实际计算使用精确值。')+para('满状态下的同境综合战斗评分：实际气血、攻击、法力、神识、同境减伤，及可催动法宝的预期伤害、消耗、暴击、辅助效果与本命共击。特殊触发按秘境等效估算。阵法、临时药力、当前伤势、战斗目标、消耗品等不计入固定评分；不等于单击伤害，也不改变任何境界压制或战斗结算。')+'</details>')}
function gearRatingDelta33(h,e,k=e?.k){
 if(!h||h.fallen||!Number.isInteger(k)||k<0||k>=10||e&&!canWear(h,e))return 0;
 let gear=(h.gear||[]).slice();gear[k]=e||null;
 return combatRating33(h,{...h,gear})-combatRating33(h);
}
function gearContribution33(h,e){return e&&canWear(h,e)?combatRating33(h)-combatRating33(h,{...h,gear:(h.gear||[]).map((v,k)=>k===e.k?null:v)}):0}
function gearPreview33(h,e,exact=false){
 if(!h||h.fallen)return '';
 if(!canWear(h,e))return para('战力 +0点 · 未达'+realm[gearMinLv22(e)]+'，不能催动');
 if(h.gear?.[e.k]===e)return para('当前贡献 '+ratingDeltaTag33(gearContribution33(h,e))+(h.off15?.[e.k]?' · 已停用':''))+(exact?'<details><summary>精确贡献</summary>'+para(ratingExactSigned33(gearContribution33(h,e)))+'</details>':'');
 let d=gearRatingDelta33(h,e);
 return para('替换后 '+ratingDeltaTag33(d)+' · '+ratingNum33(combatRating33(h))+' → '+ratingNum33(combatRating33(h)+d)+(h.off15?.[e.k]?' · 此器位停用，启用后才生效':''))+(exact?ratingExactPreview33(h,d):'');
}
function relicProjection33(h,id,k=-1){
 return {...h,ancient:id<0?undefined:id,sigil:{bound:true,craft:id<0?k:-1,heat:65,days:0,dur:100,loss:0}};
}
function relicRatingDelta33(h,id,k=-1){
 if(!h||h.fallen||h.sigil?.bound)return null;
 if(id>=0){let a=catalog[id];if(!a||school(h)!==a.k||sect12()<minSect[a.t])return null}
 else if(!recipes13[k]||h.lv<recipes13[k][5]||k===3&&school(h)!==0)return null;
 return combatRating33(h,relicProjection33(h,id,k))-combatRating33(h);
}
function relicContribution33(h){
 let p={...h,ancient:undefined,sigil:{...h.sigil,bound:false,craft:-1}};
 return combatRating33(h)-combatRating33(h,p);
}
function relicPreview33(h,a){
 if(!h||h.fallen||school(h)!==a.k)return '';
 if(h.ancient===a.id&&h.sigil?.bound)return para('当前认主贡献 '+ratingDeltaTag33(relicContribution33(h)));
 if(h.sigil?.bound){if(sect12()<minSect[a.t])return para('已有本命 · 不可更换；宗门阶位尚未解锁');let bare={...h,ancient:undefined,sigil:{bound:false,craft:-1,dur:100,loss:0}},d=combatRating33(h,relicProjection33(h,a.id))-combatRating33(h,bare);return para('未结契参考 '+ratingDeltaTag33(d)+' · 已有本命，不可更换')}
 let d=relicRatingDelta33(h,a.id);
 return d==null?para('战力 +0点 · 宗门阶位尚未解锁'):para('完成结契 '+ratingDeltaTag33(d)+' · '+ratingNum33(combatRating33(h))+' → '+ratingNum33(combatRating33(h)+d))+ratingExactPreview33(h,d);
}
// Use a real, eligible disciple as a labelled preview, never an invented
// character or a fabricated fixed power value for an unowned item.
function relicShopPreview33(a){
 let list=G.people.filter(h=>!h.fallen&&school(h)===a.k),h=list.find(h=>h.i===focusId&&!h.sigil?.bound)||list.find(h=>!h.sigil?.bound)||list.find(h=>h.i===focusId)||list[0];
 if(!h)return para('战力预览 · 暂无对应流派弟子');
 return para('参考 '+names(h.i)+' · '+stage(h))+relicPreview33(h,a);
}
function gearShopPreview33(e,h=G.people[focusId]){
 if(!h||h.fallen)h=G.people.find(u=>canWear(u,e));
 return h?para('参考 '+names(h.i)+' · '+stage(h))+gearPreview33(h,e):para('战力预览 · 暂无可用弟子');
}
function marketRating33(a,h){
 if(a.type==='gear')return gearShopPreview33(a.data.item,h);
 if(a.type==='ancient')return h?relicPreview33(h,catalog[a.data.id])||para('流派不符 · 战力 +0点'):relicShopPreview33(catalog[a.data.id]);
 return '';
}
function etchRating33(h,e,data,soul=false){
 let next={...e,etch:data};
 return soul?combatRating33(h,{...h,sigil:{...h.sigil,gem13:next}})-combatRating33(h):gearRatingDelta33(h,next);
}
function currentEtchRating33(h,e,soul=false){
 return -etchRating33(h,e,[],soul);
}
function washRating33(h,e,j,v){let mods=(e.mods||[]).slice();mods[j]=v.slice(0,2);return gearRatingDelta33(h,{...e,mods})}
function soulChange33(h,patch){return combatRating33(h,{...h,sigil:{...h.sigil,...patch}})-combatRating33(h)}
function relicListRating33(a){
 let compatible=G.people.filter(h=>!h.fallen&&school(h)===a.k);
 let h=compatible.find(h=>h.i===focusId&&!h.sigil?.bound)||compatible.find(h=>!h.sigil?.bound)||compatible.find(h=>h.ancient===a.id)||compatible[0];
 if(!h)return '<small>暂无同流派弟子</small>';
 let d=h.ancient===a.id&&h.sigil?.bound?relicContribution33(h):relicRatingDelta33(h,a.id);
 if(d==null)return '<small>'+names(h.i)+' · '+(h.sigil?.bound?'本命不可换':'阶位未解锁')+'</small>';
 return '<small>'+names(h.i)+' · '+ratingDeltaTag33(d)+'</small>';
}
function riftLootRating33(v,ids){
 if(v.kind==='relic'&&catalog[v.id])return relicListRating33(catalog[v.id]);
 if(v.kind!=='gear')return '';
 let e=G.bag.find(x=>x.id===v.id)||G.people.flatMap(h=>h.gear||[]).find(x=>x?.id===v.id);
 if(!e)return '<small>法器已不在可分配库存</small>';
 let h=(ids||[]).map(i=>G.people[i]).filter(u=>canWear(u,e)).sort((a,b)=>gearRatingDelta33(b,e)-gearRatingDelta33(a,e))[0]||G.people.find(u=>canWear(u,e));
 return h?'<small>'+names(h.i)+' · '+ratingDeltaTag33(h.gear?.[e.k]===e?gearContribution33(h,e):gearRatingDelta33(h,e))+'</small>':'<small>境界未达 · 战力 +0点</small>';
}
