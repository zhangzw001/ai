// Realm-local NPC factions: the same territory arrays, named people and market
// mining accounts used elsewhere. Player holdings and diplomatic state are never
// changed by an autonomous foreign war.
function worldState28(){
 G.worldFactions28??={realms:[],relics:{},history:[],challenge:{},exchange:{}};
 let w=G.worldFactions28;w.realms??=[];w.relics??={};w.history??=[];w.challenge??={};w.exchange??={};
 for(let p=0;p<3;p++)w.realms[p]??={next:G.year+15+p*4,turn:0,factions:Array.from({length:3},()=>({wars:0,wins:0,raids:0,clears:0,lessons:0})),last:''};
 return w;
}
function worldPage28(p){return p===plane()?G.over:G.pages?.[p]}
function worldFaction28(n,p=n.world||0){if(!n||n.i!=null||(n.world||0)!==p)return 0;return p===0?1+((n.id>>3)%3):Math.max(0,charts[p][2].indexOf(n.sect)+1)}
function worldFactionPool28(p,i,ready=false){return G.npcs15.filter(n=>worldFaction28(n,p)===i&&!n.fallen&&remaining(n)>0&&(!ready||!n.rest&&n.study19==null&&n.mp>maxi15(n)*.2&&n.sp>mind15(n)*.15))}
function worldFactionName28(p,i){return charts[p][2][i-1]||'妖族'}
function worldLandCount28(p,i){return (worldPage28(p)?.owners||[]).filter(v=>v===i).length}
function worldSeat28(p,i){return p?36*p+i-1:i-1}
function worldMineRank28(seat){
 let p=Math.floor(seat/36),idx=seat%36,pool;
 if(p===0)pool=G.npcs15.slice(idx*8,idx*8+8).filter(n=>(n.world||0)===p);
 else pool=worldFactionPool28(p,idx%3+1).filter(n=>Math.floor(n.k/4)===Math.floor(idx/3));
 let eligible=pool.filter(n=>!n.fallen&&remaining(n)>0&&!n.rest&&n.study19==null);
 return eligible.length?Math.max(...eligible.map(n=>n.lv)):-1;
}
function worldFactionWallet28(p,i){
 let a=[0,0,0,0],m=market22();
 for(let [id,n] of Object.entries(m.npcs)){let seat=Number(id);if(Math.floor(seat/36)!==p||seat%36%3+1!==i)continue;for(let g=0;g<4;g++)a[g]+=n.wallet[g]||0}
 return a.map((v,g)=>stoneNames14[g]+' '+v).join(' · ');
}
function worldMineFactor28(seat){let p=Math.floor(seat/36),i=1+(seat%36%3),d=worldPage28(p);return !d?1:Math.min(1.20,.88+.04*worldLandCount28(p,i)+(d.owners?.[6]===i?.16:0))}
function worldNews28(p,msg,kind='活动'){let w=worldState28(),x={year:G.year,p,kind,msg};w.history.unshift(x);w.history.length=Math.min(120,w.history.length);w.realms[p].last=msg;news15(planes[p]+' · '+msg)}
function worldRelicOwner28(id){return G.worldFactions28?.relics?.[id]||null}
function worldUniqueOwned28(id){return !!(G.hoard[id]||worldRelicOwner28(id))}
function worldRelicHolder28(r){
 let n=r&&G.npcs15[r.hero];return n&&n.gen===r.gen&&!n.fallen&&worldFaction28(n,r.world)===r.faction&&n.k===catalog[r.id]?.k&&n.ancient===r.id?n:null;
}
function worldRelicReconcile28(){
 let w=worldState28();
 for(let [id,r] of Object.entries(w.relics)){
  let a=catalog[id];if(!a?.t||G.hoard[id]){let n=G.npcs15[r.hero];if(n&&n.ancient===Number(id))delete n.ancient;delete w.relics[id];continue}
  if(worldRelicHolder28(r))continue;
  let old=G.npcs15[r.hero];if(old&&old.gen===r.gen&&old.ancient===Number(id))delete old.ancient;
  let n=worldFactionPool28(r.world,r.faction).filter(n=>n.k===a.k&&n.ancient==null&&n.lv>=[2,5,9][r.world]).sort((a,b)=>step11(b)-step11(a))[0];
  let changed=r.hero!=null||!!n;r.hero=n?.id??null;r.gen=n?lifeGen14(n):null;if(n)n.ancient=Number(id);
  if(changed)worldNews28(r.world,a.name+(n?' 传给 '+n.name:' 收回宗门宝库'),'至宝传承');
 }
}
function worldRelicClaim28(p,i,n,t){
 if(worldFaction28(n,p)!==i||n.ancient!=null||n.lv<[2,5,9][p])return false;
 let w=worldState28(),count=Object.values(w.relics).filter(r=>catalog[r.id]?.t===t).length;
 if(count>=(t===2?3:12))return false;
 let pool=catalog.filter(a=>a.t===t&&a.k===n.k&&source12(a,p)&&!worldUniqueOwned28(a.id));if(!pool.length)return false;
 let a=pool[roll(pool.length)];w.relics[a.id]={id:a.id,world:p,faction:i,hero:n.id,gen:lifeGen14(n),year:G.year};n.ancient=a.id;
 chron15(n,'争得唯一'+relicTitles[t]+' · '+a.name);worldNews28(p,worldFactionName28(p,i)+' '+n.name+' 获得唯一'+relicTitles[t]+' · '+a.name,'唯一宝物');return true;
}
function worldAdjacent28(i,j){return Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))===1}
function worldWar28(p,r){
 let d=worldPage28(p),owners=d?.owners;if(!owners)return false;
 let targets=[];for(let t=0;t<9;t++){let def=owners[t];if(def<1||def>3||worldLandCount28(p,def)<=1||d.target===t)continue;
  for(let i=1;i<=3;i++)if(i!==def&&owners.some((v,j)=>v===i&&worldAdjacent28(j,t)))targets.push({t,i,def})}
 if(!targets.length)return false;
 let q=targets[roll(targets.length)],a=worldFactionPool28(p,q.i,true),b=worldFactionPool28(p,q.def,true),pairs=[];
 for(let x of a)for(let y of b)if(x.lv===y.lv&&Math.abs(step11(x)-step11(y))<=1)pairs.push([x,y]);
 if(!pairs.length)return false;
 let [x,y]=pairs[roll(pairs.length)],fight=pk14(view15(x),view15(y),true),f=r.factions[q.i-1];f.wars++;
 if(fight.won&&owners[q.t]===q.def&&q.t!==d.target){owners[q.t]=q.i;f.wins++;worldNews28(p,worldFactionName28(p,q.i)+' '+x.name+' 击退 '+y.name+'，夺取 '+charts[p][1][q.t],'领地战争')}
 else worldNews28(p,worldFactionName28(p,q.def)+' '+y.name+' 守住 '+charts[p][1][q.t]+'，'+x.name+' 退兵','领地战争');
 return true;
}
function worldTrain28(p,r){
 let i=1+roll(3),seat=worldSeat28(p,i),m=marketNpc22(seat),list=worldFactionPool28(p,i,true).filter(n=>n.bio.grade>=3&&n.xp<limit(n));
 if(!list.length||m.goods.scroll<8)return false;
 let n=list.sort((a,b)=>a.bio.age-b.bio.age)[0],pool=codex13.filter(a=>a.rank<=step11(n)&&a.rank>=3*n.lv&&!n.scrolls.includes(a.id));
 if(!pool.length)return false;let id=pool[roll(pool.length)].id;m.goods.scroll-=8;peerLearn15(n,id);r.factions[i-1].lessons++;
 worldNews28(p,worldFactionName28(p,i)+' 消耗8典籍培养 '+n.name+'，授《'+books[id]+'》','天骄培养');return true;
}
function worldBoss28(p,r){
 let i=1+roll(3),pool=worldFactionPool28(p,i,true),groups=[];
 for(let lv=0;lv<12;lv++){let a=pool.filter(n=>n.lv===lv);if(a.length>=2&&lv>=[1,5,9][p])groups.push(a)}
 if(!groups.length)return false;
 let team=groups[roll(groups.length)].sort((a,b)=>step11(b)-step11(a)).slice(0,3),rank=Math.min(...team.map(cap11)),lv=team[0].lv,base=beast15(rank,2,0,0,p),hp=Math.round(base.hp*[.23,.22,.18][p]),left=hp;
 let beast={name:charts[p][3][2],rank,cap:rank,lv,hp,atk:Math.round(base.atk*[.38,.30,.22][p]),beast17:true,gear:[],off:{},policy:0,paper:0,pref:-1,mp:160,sp:80,maxMp:160,maxSp:80,baseMp27:160,baseSp19:80,strain19:1,soul:0};
 for(let n of team){if(left<=0)break;let d=duelState15(view15(n),{...beast});d.hp[1]=left;for(let k=0;k<48&&!d.done;k++)strike15(d);left=d.hp[1];n.mp=d.pair[0].mp;n.sp=d.pair[0].sp;n.charm15=d.pair[0].paper;n.raids++;if(d.hp[0]<=0)n.rest=Math.max(n.rest||0,2);chron15(n,'宗门秘境 · '+(left<=0?'击退妖王':'鏖战退回'))}
 let f=r.factions[i-1];f.raids++;if(left>0){worldNews28(p,worldFactionName28(p,i)+' '+team.map(n=>n.name).join('、')+' 讨伐妖王未胜','秘境争夺');return true}
 f.clears++;let m=marketNpc22(worldSeat28(p,i));m.goods.ore=(m.goods.ore||0)+6;m.goods.core=(m.goods.core||0)+4;m.goods.scroll=(m.goods.scroll||0)+8;
 for(let n of team)n.xp=Math.min(limit(n),n.xp+Math.max(10,Math.floor(limit(n)*.002)));
 worldNews28(p,worldFactionName28(p,i)+' '+team.map(n=>n.name).join('、')+' 同境秘境斩王，得玄铁6、妖核4、典籍8','秘境争夺');
 let t=roll(100)<5?2:roll(100)<24?1:0;if(t)for(let n of team)if(worldRelicClaim28(p,i,n,t))break;
 return true;
}
function worldFactionTick28(){
 let w=worldState28();worldRelicReconcile28();
 for(let p=0;p<3;p++){let r=w.realms[p];if(G.year<r.next)continue;r.next=G.year+12+roll(9);let turn=r.turn++%3;
  let funcs=[worldWar28,worldTrain28,worldBoss28];if(!funcs[turn](p,r))funcs[(turn+1)%3](p,r);
 }
}
function worldFactionPanel28(p=plane()){
 let w=worldState28(),d=worldPage28(p),r=w.realms[p],same=p===plane(),rows=[1,2,3].map(i=>{
  let list=worldFactionPool28(p,i).sort((a,b)=>step11(b)-step11(a)||value15(view15(b))-value15(view15(a))),f=r.factions[i-1],rank=list[0],relics=Object.values(w.relics).filter(x=>x.world===p&&x.faction===i);
  return {i,rank,count:list.length,geniuses:list.filter(n=>n.bio.grade===4).length,f,relics,lands:worldLandCount28(p,i)}
 }).sort((a,b)=>b.lands-a.lands||step11(b.rank||{lv:0,sub:0})-step11(a.rank||{lv:0,sub:0}));
 panel(planes[p]+' · 宗门争霸',(same?group(btn('仙盟联合讨伐','allianceMenu34()',true)+btn('九域领地攻占','atlasMenu()')):'')+group(planes.map((v,j)=>btn(v,'worldFactionPanel28('+j+')',p===j)).join(''))+para('异宗自主修炼、争夺外宗领地、灵脉与支线秘境（不是玩家星坠峡百年限次副本）；不会自动攻取本宗领地或替你宣战。矿产来自原有外宗灵脉采集，唯一至宝全存档仅一件。')+(p===0?para('人界六州外宗按区域盟属归入三大地图势力；灵仙两界按实际宗门归属。'):'')+para('下一轮势力活动 · 第 '+r.next+' 年')+rows.map(v=>card('<b>'+worldFactionName28(p,v.i)+' · '+v.lands+' 领地</b>'+para('修士 '+v.count+' · 天骄 '+v.geniuses+' · 最强 '+(v.rank?v.rank.name+' '+stage(v.rank):'暂无'))+para('战役 '+v.f.wins+'/'+v.f.wars+' · 秘境 '+v.f.clears+'/'+v.f.raids+' · 培养 '+v.f.lessons+' 次')+para(d?.owners?.[6]===v.i?'控制灵脉 · 外宗采集收益提高':'未控制核心灵脉')+para('辖下实际灵石库：'+worldFactionWallet28(p,v.i))+(same?group(btn('外交','diplomacy()')+(G.over.state[v.i]===1?btn('盟宗传承交换','worldTeachMenu28('+v.i+')',true):'')):'')+v.relics.map(x=>para('唯一宝物 · '+catalog[x.id].name+' · '+(worldRelicHolder28(x)?.name||'宗门宝库'))+(same?btn('争宝 / 查看','worldRelicMenu28('+x.id+')',true):'')).join(''))).join('')+'<h3>近期势力纪事</h3>'+w.history.filter(x=>x.p===p).slice(0,20).map(x=>para('第'+x.year+'年 · '+x.kind+' · '+x.msg)).join('')+btn('三界地图','atlasMenu('+p+')'))
}
function worldTeachMenu28(i){
 let p=plane(),pool=worldFactionPool28(p,i),next=worldState28().exchange[p+':'+i]||0;
 panel('盟宗传承 · '+worldFactionName28(p,i),para('结盟后每20年可消耗20典籍、5参悟，从实际外宗修士所藏书中交换一部不高于本宗弟子境界的未收录功法。')+para('下次可交换：第 '+Math.max(G.year,next)+' 年')+G.people.filter(h=>!h.fallen&&(h.world||0)===p).map(h=>{
 let ids=[...new Set(pool.flatMap(n=>n.scrolls||[]))].filter(j=>codex13[j]?.rank<=step11(h)&&!known14(j));return card(names(h.i)+' · '+stage(h)+para('合阶未收录 '+ids.length+' 卷')+(ids.length&&G.over.state[i]===1&&G.year>=next&&G.scroll>=20&&G.insight>=5?btn('交换传承','worldTeach28('+[i,h.i,lifeGen14(h)]+')',true):para('尚欠盟约、冷却、材料或合阶功法')))
 }).join('')+btn('返回争霸','worldFactionPanel28()'))
}
function worldTeach28(i,j,g){
 let p=plane(),h=G.people[j],w=worldState28(),key=p+':'+i;
 if(!h||h.fallen||lifeGen14(h)!==g||(h.world||0)!==p||G.over.state[i]!==1||G.year<(w.exchange[key]||0)||G.scroll<20||G.insight<5)return note('交换条件不足');
 let ids=[...new Set(worldFactionPool28(p,i).flatMap(n=>n.scrolls||[]))].filter(j=>codex13[j]?.rank<=step11(h)&&!known14(j));let id=ids[roll(ids.length)];if(!receive14(id,{source:'盟宗传承争霸',rank:step11(h)}))return note('合阶传承已经收齐');
 G.scroll-=20;G.insight-=5;w.exchange[key]=G.year+20;worldNews28(p,G.sect+' 以典籍与 '+worldFactionName28(p,i)+' 交换《'+books[id]+'》','盟宗传承');save(true);worldTeachMenu28(i)
}
function worldRelicMenu28(id){
 let r=worldRelicOwner28(id),a=catalog[id],n=worldRelicHolder28(r);if(!r||r.world!==plane())return note('宝物已易主或不在本界');
 panel('争夺唯一宝物 · '+a.name,card('<b>'+worldFactionName28(r.world,r.faction)+' · '+(n?n.name+' · '+stage(n):'暂存宗门宝库')+'</b>'+record12(a)+para('同界、同大境界且可破防的健康修士方能挑战。点到为止，实耗法力、神识、不强制宣战；每10年一次，胜者取得宗门唯一宝物。'))+(n?G.people.filter(h=>!h.fallen&&(h.world||0)===plane()).map(h=>{let block=worldRelicChallengeBlock28(h,n,id);return card(names(h.i)+' · '+stage(h)+(block?para(block):btn('确认争宝','worldRelicChallenge28('+[id,h.i,lifeGen14(h),n.id,lifeGen14(n)]+')',true)))}).join(''):para('暂无符合流派的持宝人，等待外宗传承。'))+btn('返回争霸','worldFactionPanel28()'))
}
function worldRelicChallengeBlock28(h,n,id){
 if(!h||!n||h.fallen||(h.world||0)!==plane()||n.world!==plane())return '须同界';
 if(h.lv!==n.lv||cap11(h)<step11(n))return '境界压制，无法挑战';
 if(!free19(h)||h.hp<=0||n.rest||n.study19!=null||h.mode==='做工'||spar15||riftActive14)return '双方须结束历练、研习及生产';
 if(G.year<(worldState28().challenge[id]||0))return '争宝间隔至第 '+worldState28().challenge[id]+' 年';
 return '';
}
function worldRelicChallenge28(id,i,g,nid,ng){
 let r=worldRelicOwner28(id),n=worldRelicHolder28(r),h=G.people[i],w=worldState28();if(!r||r.world!==plane()||!n||n.id!==nid||lifeGen14(n)!==ng||!h||lifeGen14(h)!==g)return note('持宝人或修士身份已变');
 let block=worldRelicChallengeBlock28(h,n,id);if(block)return note(block);
 w.challenge[id]=G.year+10;let d=pk14(local14(i),view15(n));settle15(d,false);
 if(d.won&&!G.hoard[id]){delete n.ancient;delete w.relics[id];G.hoard[id]=1;wonder(h,catalog[id].name,3+catalog[id].t,9,'争夺唯一宝物','已归入宗门宝库');worldNews28(plane(),names(i)+' 战胜 '+n.name+'，夺得 '+catalog[id].name,'唯一宝物')}
 else worldNews28(plane(),names(i)+' 挑战 '+n.name+' 失败，宝物归原宗','唯一宝物');save(true);worldFactionPanel28()
}
