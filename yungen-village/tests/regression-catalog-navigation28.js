// Sanity check the complete catalog through the same rendered menu entry points a player uses.
// Combat arithmetic is independently exercised by the dedicated equipment and scripture suites.
const assert=require('assert'),{make,parseButtons}=require('./helpers/player-harness');
const json=(g,x)=>JSON.parse(g.run('JSON.stringify('+x+')'));
const html=g=>g.nodes.get('content').innerHTML;
const text=g=>g.nodes.get('title').textContent;
const uniq=a=>new Set(a).size;
let g=make(2026),names=[];
g.run('G.auto=false;clearFronts();G.queue=[];G.people.forEach(h=>{h.lv=11;h.sub=2;h.rolling=null;h.deep19=null;h.restUntil=0;h.line=null;h.hp=hpmax(h)})');
let all=json(g,'catalog.map(a=>({id:a.id,t:a.t,p:a.p,name:a.name}))');
assert.equal(all.length,234);assert.equal(uniq(all.map(a=>a.name)),234);
let shown=new Set;
for(let t=0;t<3;t++){
 g.run('relicTerm22="";collection('+t+',-1,-1,false,0,0)');
 for(let page=0;page<Math.ceil(all.filter(a=>a.t===t).length/18);page++){
  const expected=all.filter(a=>a.t===t).slice(page*18,page*18+18);
  const buttons=g.options().filter(b=>b.cmd.startsWith('review('));
  assert.deepEqual(buttons.map(b=>+b.cmd.match(/review\((\d+)/)[1]),expected.map(a=>a.id));
  for(let j=0;j<buttons.length;j++){
   const a=expected[j];g.click(buttons[j].cmd);assert(html(g).includes(a.name),'review '+a.name);
   assert(/认主/.test(text(g)));assert(html(g).includes('认主'));
   assert(html(g).includes(g.run('catalog['+a.id+'].gift.title')));
   if(a.t)assert(/攻击.*气血.*法力.*神识/.test(html(g)),'high treasure '+a.name);
   shown.add(a.id);g.click('stepBack()');
  }
  if(page+1<Math.ceil(all.filter(a=>a.t===t).length/18)){
    let next=g.options().find(b=>b.label==='下一页');assert(next);g.click(next.cmd);
  }
 }
}
assert.equal(shown.size,234);
console.log('PASS 万宝录234件真实分页、逐件详细页及返回原页');
// Actual shop preview covers every entry; ordinary goods can be bought exclusively in their own realm;
// all unique high treasures appear in the same UI but cannot be bought. No artificial grant paths here.
g=make(2026);g.run('G.open=2;G.link14=true;G.auto=false;clearFronts();G.stoneWallet14=[100000,100000,100000,100000];G.cash=G.stoneWallet14.reduce((a,n,j)=>a+n*stoneValues14[j],0)');
let sold=new Set,displayed=new Set;
for(let p=0;p<3;p++){
 g.run('land('+p+')');
 for(let t=0;t<3;t++){
  let eligible=json(g,'catalog.filter(a=>a.t==='+t+'&&('+t+'?source12(a,'+p+'):a.p==='+p+')).map(a=>a.id)');
  g.run('shopAncient14(-1,'+p+','+t+',0,0)');
  for(let page=0;page<Math.ceil(eligible.length/12);page++){
   let ids=g.options().filter(x=>/^review\(\d+\)$/.test(x.cmd)).map(b=>Number(b.cmd.match(/\d+/)[0]));
   assert.deepEqual(ids,eligible.slice(page*12,page*12+12));ids.forEach(id=>displayed.add(id));
   let purchases=g.options().filter(b=>b.cmd.startsWith('buyShopAncient14('));
   if(t){assert.equal(purchases.length,0);assert(html(g).includes('非卖品'))}
   else{
    assert.equal(purchases.length,ids.length);
    for(let b of purchases){
     let id=+b.cmd.match(/\((\d+)/)[1],price=json(g,'shopAncientPrice14(catalog['+id+'])'),own=g.run('G.hoard['+id+']'),wallet=json(g,'G.stoneWallet14');
     g.click(b.cmd);assert.equal(g.run('G.hoard['+id+']'),own+1);wallet[price.grade]-=price.qty;assert.deepEqual(json(g,'G.stoneWallet14'),wallet);assert.equal(g.run('shopStock22("ancient"+'+id+',2,20).left'),1);
     sold.add(id);
    }
   }
   if(page+1<Math.ceil(eligible.length/12)){let next=g.options().find(b=>b.label==='下一页');assert(next);g.click(next.cmd)}
  }
 }
}
assert.equal(sold.size,124);assert.equal(displayed.size,234);
g.run('save(true)');g=make(2026,Object.fromEntries(g.store));assert(g.run('catalog.filter(a=>a.t===0&&G.hoard[a.id]>0).length===124'));
console.log('PASS 三界商店全部234件可见、124普通古宝逐件真实购买扣指定灵石与库存、110唯一宝禁止购买、重载');
g=make(42);g.run('G.auto=false;clearFronts();G.people[0].lv=11;G.people[0].sub=2;G.people[0].hp=hpmax(G.people[0]);G.people[0].line=null;G.people[0].rolling=null;G.people[0].restUntil=0;G.people[0].deep19=null;Math.random=()=>.1;focusId=0;');
let tools=new Set;
for(let s=0;s<6;s++)for(let k=0;k<10;k++)for(let v=0;v<3;v++){
 g.run('G.forgeSet='+s+';Math.random=()=>'+[.1,.5,.9][v]+';var e=createItem('+k+',6);G.bag=[e];vault()');
 let n=g.run('e.name');assert.equal(g.run('e.variant22'),v);assert.equal(g.run('e.set'),s);
 const b=g.options().find(b=>b.cmd==='inspectItem(0)');assert(b);g.click(b.cmd);
 assert.equal(text(g),n);assert(html(g).includes('法力')&&html(g).includes('神识')&&html(g).includes('暴击'));
 assert(g.options().some(b=>b.cmd==='putOn(0,0)'));tools.add(n);
}
assert.equal(tools.size,180);
console.log('PASS 180种普通法器实际生成、宝库逐件详情、属性、消耗、可佩戴显示');
g=make(42);g.run('G.people[0].lv=11;G.people[0].sub=2;G.people[0].hp=hpmax(G.people[0]);filter14=-1;own14=0;term14="";manual(0)');
let data=json(g,'codex13.map(a=>({id:a.id,title:a.title,rank:a.rank,slot:a.slot}))');
assert.equal(data.length,360);assert.equal(uniq(data.map(a=>a.title)),360);
let books=new Set;
for(let page=0;page<Math.ceil(data.length/24);page++){
 g.run('bookPage22='+page+';list14()');let expected=data.slice(page*24,page*24+24);
 let buttons=parseButtons(g.nodes.get('list14').innerHTML).filter(b=>b.cmd.startsWith('sutra13('));
 assert.deepEqual(buttons.map(b=>+b.cmd.match(/,(\d+)\)/)[1]),expected.map(a=>a.id));
 for(let i=0;i<buttons.length;i++){
  let a=expected[i];g.run(buttons[i].cmd);assert(text(g).includes(a.title));assert(html(g).includes('获取途径：'));assert(html(g).includes('按当前境界折算'));
  assert(html(g).includes(g.run('units13[codex13['+a.id+'].main]')));
  assert(html(g).includes(g.run('level11('+a.rank+')')));
  books.add(a.id);g.click('manual(0)');
 }
}
assert.equal(books.size,360);
console.log('PASS 藏经阁360部功法真实分页及逐本详情、境界、属性与获取途径');
// Malformed rows of a legacy item don't break its details, valid runes remain untouched.
g=make(42);g.run('var damagedGear28=createItem(0,4);damagedGear28.base=[null,[0,4],[9,10]];damagedGear28.mods=[[3,2],null,[4,"bad"]];G.bag=[damagedGear28];vault()');
g.click('inspectItem(0)');assert.deepEqual(json(g,'damagedGear28.base'),[[0,4]]);assert.deepEqual(json(g,'damagedGear28.mods'),[[3,2]]);assert(!/NaN|undefined/.test(html(g)));
console.log('PASS 旧档混合缺损词条详情可打开，正常词条不丢失');
