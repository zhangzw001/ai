// Shared V50 projection. The canvas foreground stays in the exact same coordinate
// system as point(), mapTap() and camera42(). This adapter never serializes data.
function panorama51(){
 if(!window.Pavilion51)return false;
 const p=plane(), area=G.area14||0;
 const practice=!!(window.Jade52&&window.Jade52.active());
 const ok=window.Pavilion51.layout({blocked:!!(edit||spar15&&spar15.rift17),p:p,zone:(G.zone+p+(p?0:area))%3,region:G.zone,
   levels:G.peaks17||[1,1,1],peaks:peaks17,top:mapTop,z:zoom,left:left,cam:cam,
   sky:skies39,field:fieldImage,clock:clock,groups:practice?[]:(G.herds||[]),mark:G.mark,
   fronts:practice?[]:G.fronts.slice(0,capacity()),people:G.people,hits:practice?[]:marks42,low:G.lowPower22,slow:slow42,
   quiet:!!(G.y42&&(G.y42.p0||G.y42.p1))});
 if(!ok)return false;
 c.save();
 for(let j=0;j<3;j++){
   const a=peaks17[j],x=180+(a[0]-180)*compact,y=340+(a[1]-340)*compact;
   if(!inView42(x,y,190))continue;
   const id=G.staff[j],master=id>=0&&G.people[id]?names(id):'空缺',k=1/zoom;
   let size=Math.max(10,10.8*k);
   let px=x,py=y-(j===1?109:91);
   let text=a[2]+' · '+master;
   // At overview size the top left year chip and right controls need gutters.
   if(zoom<.76&&j===2)px-=15;
   if(zoom<.76&&j===1)py+=3;
   labelRaw43(text,px,py,size,a[3],'#0d272ced');
   if(zoom>1.08)labelRaw43(['洗剑池 · 聚灵阵','丹房 · 药园','育兽苑 · 试炼场'][j]+'  '+(G.peaks17[j]||1)+'阶',x,y+67,10,a[3],'#0c2129de');
 }
 if(!p&&inView42(180,380,120))labelRaw43(provinces[area]+'  ·  '+sig14[area],180,377,Math.max(11,10/zoom),'#ffe5ac','#10292adb');
 c.restore();
 return true
}
function visit51(j){
 if(edit||spar15)return;
 if(j===-1)return home();
 followed42=null;follow=-1;
 let x,y;
 if(j===3){
   let fs=G.fronts.slice(0,capacity()).filter(f=>f.team.length&&f.phase==='交战');
   let f=fs.find(f=>f.type===2)||fs[0]||G.fronts.slice(0,capacity()).find(f=>f.team.length&&f.phase==='出村');
   if(f)return watch(f.id);
   const m=G.herds.find(v=>v.id===G.mark)||G.herds.find(v=>v.type===2)||G.herds[0];
   x=m?m.x:180;y=m?m.y:594;zoom=1.28;
   note('暂无交战队伍，已定位到野外')
 }else{
   let a=peaks17[j];x=180+(a[0]-180)*compact;y=340+(a[1]-340)*compact;zoom=1.39
 }
 left=x-165/zoom;cam=y-218/zoom;bound();draw()
}
function smallHerd51(p){
 // A real creature from the existing pack rather than a row of anonymous dots.
 const m=p.mob[0];if(!m)return;
 c.save();c.translate(m.x,m.y);c.scale(1.19,1.19);c.translate(-m.x,-m.y);
 idleBeast43(m,p);c.restore()
}
function disciple51(h){
 if(!window.Pavilion51||!window.Pavilion51.active||h.rolling||h.deep19||h.y>=340)return fighter(h);
 if(h.y<250&&h.y>15&&(h.lv<1||h.mount==null||!h.path.length)){
   c.save();c.translate(h.x,h.y+2);c.fillStyle='#caffeee0';
   c.beginPath();c.ellipse(0,0,22,5.5,0,0,Math.PI*2);c.fill();
   c.fillStyle='#fff6d3';c.beginPath();c.ellipse(-4,-1,14,4,0,0,Math.PI*2);c.fill();c.restore()
 }
 if(zoom>=.84||h.line!=null)return fighter(h);
 let k=Math.min(1.52,.84/zoom);
 c.save();c.translate(h.x,h.y);c.scale(k,k);c.translate(-h.x,-h.y);fighter(h);c.restore()
}
window.relay51={redraw:()=>draw(),visit:visit51};
if(window.Pavilion51)window.Pavilion51.install();
if(typeof MutationObserver!=='undefined'){
const pauseLabel51=()=>{const b=document.getElementById('pause'),p=b.textContent.indexOf('▶')>=0;b.dataset.play=p?'1':'0';b.setAttribute('aria-label',p?'继续':'暂停')};
pauseLabel51();
new MutationObserver(pauseLabel51).observe(document.getElementById('pause'),{childList:true,characterData:true,subtree:true});
}
// Bind a compact two-sided readout to the same front that the player is following.
// Keep every actor, hit test, warning and retreat button on the map.
function duelFront51(){
 if(follow<0||spar15||edit)return null;
 const f=G.fronts[follow];return f&&f.phase==='交战'&&f.team.length?f:null
}
function readout51(){
 const el=$('duel51'),f=duelFront51(),m=f&&f.mob.find(v=>v.hp>0),on=!!m;
 if(el.hidden===on){el.hidden=!on;$('map').classList.toggle('tracking51',on)}
 if(!on)return;
 const hs=f.team.map(i=>G.people[i]).filter(Boolean),live=hs.filter(h=>h.hp>0&&!h.fallen);
 const text=(id,v)=>{const b=$(id);if(b.textContent!==v)b.textContent=v};
 const fill=(id,x)=>{const b=$(id),w='scaleX('+Math.min(1,Math.max(0,x||0)).toFixed(3)+')';if(b.dataset.width51!==w){b.style.transform=w;b.dataset.width51=w}};
 const sum=(list,key)=>list.reduce((n,h)=>n+Math.max(0,Number(key(h))||0),0);
 const hp=sum(hs,h=>h.hp),mp=sum(hs,h=>h.mp),max=sum(hs,h=>hpmax(h)),mana=sum(hs,h=>maxi15(h));
 const enemies=f.mob.filter(v=>v.hp>0),current=sum(enemies,v=>v.hp),full=sum(f.mob,v=>v.max);
 let title='',before=F;
 try{F=f;title=opponent()}finally{F=before}
 text('party51',titles[f.id]+' · 追战');
 text('task51',f.warn>0?'妖王蓄力 '+Math.ceil(f.warn)+' 秒':f.castName&&G.time-f.castAt<1.1?f.castName:level11(f.enemyRank)+' · '+title);
 const warning=f.warn>0?'1':'0';if($('task51').dataset.warning!==warning)$('task51').dataset.warning=warning;
 text('heroes51',hs.length===1?names(hs[0].i):'出战 '+live.length+'/'+hs.length);
 text('ally51','气血 '+Math.round(100*hp/Math.max(max,1))+'%');
 text('foe51',title+(f.mob.length>1?' ×'+enemies.length:''));
 text('damage51',pretty13(current)+'');
 text('stat51','攻击 '+pretty13(m.attack15||beast15(f.enemyRank,m.type).atk)+' · '+Math.ceil(100*current/Math.max(full,1))+'%');
 fill('hp51',hp/max);fill('mp51',mp/mana);fill('hit51',current/full);
 let next=G.fronts.find(u=>u.id!==f.id&&u.phase==='交战'&&u.team.length);
 if($('next51').hidden===!!next)$('next51').hidden=!next;
 if(next&&$('next51').dataset.line!==String(next.id)){$('next51').dataset.line=String(next.id);$('next51').onclick=()=>watch(next.id)}
}
function aim51(f,m){
 let target=duelFront51();if(!target)return false;
 if(target!==f){label(titles[f.id],m.x,m.y-68,9,'#ecddaa','#1d2f31bf');return true}
 if(f.castName&&G.time-f.castAt<.74)label(f.castName,m.x,m.y-76,11,gold,'#452c25ce');
 return true
}
function others51(){
 if(!duelFront51())return draw16();
 c.save();c.globalAlpha=.62;try{draw16()}finally{c.restore()}
}
// Never cover the province seal, a neighbouring king's name, or a corner on the overview.
const named55=[];
function clearTags55(){named55.length=0}
function wildTag55(pack,marked,s,x,y,size,f,bg){
 if(!far42()||marked)return label(s,x,y,size,f,bg);
 const scale=Math.max(.33,zoom),w=(s.length*5.1+5)/scale;
 const u=fit(x,left+w+3,left+360/scale-w-3);
 const y0=!plane()&&Math.abs(x-180)<195&&Math.abs(y-368)<34?pack.y+17:y;
 let v=y0;
 for(let shift of [0,29,-29,58]){
   const yy=y0+shift;
   if(!named55.some(([xx,cy,r])=>Math.abs(u-xx)<w+r&&Math.abs(yy-cy)<18/scale)){v=yy;break}
 }
 named55.push([u,v,w]);label(s,u,v,Math.max(14,9.8/scale),f,bg)
}
