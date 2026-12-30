#!/usr/bin/env node
// Node 20+ and Playwright. Run: node fold-touch.cjs <PaperSports directory | index.html | standalone.html> [result.json]
// Optional env: CHROMIUM_PATH, VIEW=393, ONLY='rotate|cancel', FLIGHT=1, FILE_MODE=1 (standalone only).
// No game-state writes, simulated DOM, forced clicks, artificial clocks or synthetic DOM events.
'use strict';
const {chromium}=require('playwright'), fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {pathToFileURL}=require('node:url'), assert=require('node:assert/strict');
const env=process.env, source=path.resolve(process.argv[2]||'.'), report=process.argv[3]||'touch-results.json';
const target=fs.statSync(source).isDirectory()?['app/src/main/assets/index.html','index.html'].map(f=>path.join(source,f)).find(fs.existsSync):source;
assert(target,'Missing PaperSports assets or HTML');
const dir=path.dirname(target), profiles=[[320,568,2],[393,851,3],[844,390,2],[768,1024,2]];
const results={source:path.basename(target),node:process.version,playwright:require('playwright/package.json').version,
 browser:'',mode:env.FILE_MODE?'file':'localhost',profiles:[],tests:[],errors:[]};
let server,browser;
async function serve(){
 if(env.FILE_MODE)return pathToFileURL(target).href;
 server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost'),name=url.pathname.slice(1);
  const file=name===''?target:/^(?:[\w-]+\.(?:js|css)|art\/[\w-]+\.webp)$/.test(name)?path.join(dir,name):null;
  if(!file||!fs.existsSync(file)){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.webp':'image/webp'})[path.extname(file)]);
  fs.createReadStream(file).pipe(res)
 });
 await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
 return 'http://127.0.0.1:'+server.address().port+'/'
}
async function suite(url,width,height,dpr){
 const viewport={width,height}, ctx=await browser.newContext({viewport,deviceScaleFactor:dpr,isMobile:true,hasTouch:true,locale:'zh-CN'});
 const p=await ctx.newPage(),cdp=await ctx.newCDPSession(p);
 const meta={width,height,dpr,events:{}}, err=msg=>results.errors.push({width,msg:String(msg).slice(0,300)});
 results.profiles.push(meta);p.setDefaultTimeout(7000);
 p.on('pageerror',err);p.on('response',r=>{if(r.status()>=400)err(r.url())});
 p.on('console',m=>{if(m.type()==='error')err(m.text())});
 await p.addInitScript(()=>{
   window.touchLog=[];window.tapped=[];
   document.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b&&e.isTrusted)tapped.push(b.dataset.do)},true);
   for(const type of ['pointerdown','pointermove','pointerup','pointercancel','gotpointercapture','lostpointercapture'])
    document.addEventListener(type,e=>{
     if(e.target.id==='foldmat')touchLog.push({type,touch:e.pointerType==='touch',trusted:e.isTrusted,primary:e.isPrimary,id:e.pointerId});
    },true)
 });
 const read=()=>p.evaluate(()=>({pin:firstPin,preview:plan?.step||null,pair:plan?.rest||[],valid:!!plan?.parts,
   folds:draft.folds,redo:redoPile.length,drag:!!foldDrag,anim:!!foldAnim,mirror:mirrorFold,snap:snapping,
   mass:measureNow.mass,balance:measureNow.leftG-measureNow.rightG,weight:document.querySelector('#weightText')?.textContent}));
 const button=async k=>{
   // Leave time for the new toolbar to settle after a drag before the next finger tap.
   if(['applyLine','cancelLine'].includes(k))await p.waitForTimeout(650);
   const n=await p.evaluate(()=>tapped.length);
   await p.locator('[data-do="'+k+'"]').tap();
   await p.waitForFunction(([n,k])=>tapped[n]===k,[n,k],{timeout:3500}).catch(()=>{throw Error('Missing trusted click on '+k)})
 };
 const tap=([x,y])=>p.touchscreen.tap(x,y);
 const event=(type,...pts)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:pts.map(([x,y,id=1])=>({x,y,id,radiusX:3,radiusY:3,force:1}))});
 const down=(...a)=>event('Start',...a),move=(...a)=>event('Move',...a),up=()=>event('End'),cancel=()=>event('Cancel');
 const pos=async(x,y,dx=0,dy=0)=>p.evaluate(([x,y,dx,dy])=>{
   const r=document.querySelector('#foldmat').getBoundingClientRect(),{s,ox,oy}=foldScale;
   return [r.left+ox+x*s+dx,r.top+oy+y*s+dy]
 },[x,y,dx,dy]);
 const corner=()=>pos(-105,-148.5),goal=()=>pos(0,-43.5);
 const drag=async(a,b,end=up)=>{
   await down(a);for(const t of [.35,.72,1])await move(a.map((v,i)=>v+(b[i]-v)*t));await p.waitForTimeout(110);await end()
 };
 const outside=()=>p.evaluate(()=>{
   const r=document.querySelector('#foldmat').getBoundingClientRect();
   return [r.right-5,r.bottom-5]
 });
 const close=(a,b,tol=.01)=>assert(a&&a.length===b.length&&a.every((x,i)=>Math.abs(x-b[i])<tol),JSON.stringify(a)+' ≠ '+JSON.stringify(b));
 const neutral=s=>assert(!s.drag&&!s.anim&&!s.preview&&!s.pin&&!s.folds.length,'unexpected selection/fold '+JSON.stringify([s.pin,s.preview,s.folds]));
 const commit=async n=>{await button('applyLine');await p.waitForFunction(n=>draft.folds.length===n&&!foldAnim&&!plan,n)};
 const log=async()=>{const events=await p.evaluate(()=>touchLog.splice(0));for(const e of events){
   meta.events[e.type]=(meta.events[e.type]||0)+1;assert(e.trusted&&e.touch,'non-touch or untrusted input')
 }return events};
 const open=async()=>{await p.goto(url);await button('blankPage');await p.waitForFunction(()=>!!foldScale&&state==='folding')};
 let dirty=false;
 async function test(name,fn){
  if(env.ONLY&&!new RegExp(env.ONLY).test(name))return;
  const row={width,name};results.tests.push(row);
  try{
    if(dirty){await p.setViewportSize(viewport);await open();dirty=false}
    const detail=await fn();if(detail)row.detail=detail;
    await log();row.ok=true
  }catch(e){
    row.observed=await p.evaluate(()=>({last:tapped.slice(-4),state,dialog,preview:plan?.step,drag:!!foldDrag,anim:!!foldAnim,count:draft?.folds?.length})).catch(()=>null);row.ok=false;row.error=e.message.slice(0,450);dirty=true;
    await cancel().catch(()=>{});await log().catch(()=>{});
    console.log(width,name,row.error)
  }
 }
 try{
  await open();
  meta.canvas=await p.evaluate(()=>{const c=document.querySelector('#foldmat');return [c.clientWidth,c.clientHeight,c.width,c.height]});
  await test('layout',async()=>{
    const ui=await p.evaluate(()=>{
     const c=document.querySelector('#foldmat'),r=c.getBoundingClientRect();
     const blocked=[...document.querySelectorAll('.easyFold button')].filter(b=>{
       const q=b.getBoundingClientRect();return q.left<0||q.top<0||q.right>innerWidth||q.bottom>innerHeight||!b.contains(document.elementFromPoint(q.x+q.width/2,q.y+q.height/2))
     }).map(b=>b.dataset.do);
     return [innerWidth,innerHeight,devicePixelRatio,navigator.maxTouchPoints>0,getComputedStyle(c).touchAction,blocked,
       anchors.every(([x,y])=>document.elementFromPoint(r.x+foldScale.ox+x*foldScale.s,r.y+foldScale.oy+y*foldScale.s)===c)]
    });
    assert.deepEqual(ui,[width,height,dpr,true,'none',[],true]);neutral(await read())
  });
  await test('tap-jitter-undo',async()=>{
   const [x,y]=await corner();await down([x,y]);await move([x+3,y+2]);await up();
   const s=await read();close(s.pin,[-105,-148.5]);assert(!s.preview);await button('undo');neutral(await read())
  });
  await test('tap-hint-snap',async()=>{
   await tap(await pos(-105,-148.5,7,6));await tap(await pos(0,-43.5,5,5));
   const s=await read();close(s.preview,[-105,-148.5,0,-43.5]);assert(s.valid&&!s.folds.length);
   await button('cancelLine');neutral(await read())
  });
  await test('drag-center-snap',async()=>{
   await drag(await corner(),await pos(0,-43.5,7));const s=await read();
   assert(s.valid&&!s.drag);close(s.preview,[-105,-148.5,0,-43.5],1);
   const ev=await log();for(const name of ['pointerdown','pointermove','pointerup','gotpointercapture'])assert(ev.some(e=>e.type===name),name);
   await button('cancelLine')
  });
  await test('cancel-retry',async()=>{
   const a=await corner(),b=await goal(),before=await read();await down(a);await move(b);
   assert((await read()).drag);await cancel();const s=await read();neutral(s);assert.equal(s.weight,before.weight);
   assert((await log()).some(e=>e.type==='pointercancel'));await drag(a,b);assert((await read()).valid);await button('cancelLine')
  });
  await test('blank-mistouch',async()=>{
   await tap(await outside());neutral(await read())
  });
  await test('preview-mistouch',async()=>{
   await drag(await corner(),await goal());const prev=await read();assert(prev.valid);
   const pt=await outside();await tap(pt);const after=await read();
   assert.deepEqual(after.preview,prev.preview,'tap on empty mat changed preview '+JSON.stringify([prev.preview,after.preview]));
   assert(!after.folds.length);await button('cancelLine')
  });
  await test('mirror-paired-history',async()=>{
   await button('mirror');await drag(await corner(),await goal());const a=await read();
   assert(a.mirror&&a.valid&&!a.folds.length);close(a.pair[0],[105,-148.5,0,-43.5],1);
   await commit(2);const b=await read();assert.deepEqual(b.folds,[a.preview,...a.pair]);
   assert(Math.abs(b.mass-4.9896)<1e-5&&Math.abs(b.balance)<1e-5);
   await button('undo');const c=await read();neutral(c);assert.equal(c.redo,1);
   await button('redo');assert.deepEqual((await read()).folds,b.folds);
   await button('undo');await button('mirror');return {mass:b.mass,folds:b.folds}
  });
  if(width===393){
   await test('quick-cancel',async()=>{
    // A real, short press soon after releasing a drag, without waiting for the usual toolbar delay.
    await drag(await corner(),await goal());assert((await read()).valid);
    const b=await p.locator('[data-do="cancelLine"]').boundingBox();
    await p.waitForTimeout(100);await down([b.x+b.width/2,b.y+b.height/2]);await p.waitForTimeout(75);await up();
    await p.waitForFunction(()=>!plan,null,{timeout:2000});neutral(await read())
   });
   await test('same-point',async()=>{
    const a=await corner();await tap(a);await tap(a);neutral(await read())
   });
   await test('snap-off',async()=>{
    const toggle=async()=>{await button('foldMenu');await button('snap')};
    await toggle();assert(!(await read()).snap);
    await drag(await corner(),await pos(0,-43.5,7));const s=await read();
    assert(s.valid&&s.preview[2]>3&&s.preview[2]<7);await button('cancelLine');await toggle();assert((await read()).snap)
   });
   await test('line-and-handle',async()=>{
    await button('pickFold:1');await drag(await pos(-105,0),await pos(105,0));
    const a=await read();assert(a.valid&&!a.mirror);close(a.preview,[0,Math.sign(a.preview[1])*8,0,-Math.sign(a.preview[1])*8,180],.1);
    await drag(await pos(105,0),await pos(105,38));const b=await read();assert(b.valid);assert.notDeepEqual(b.preview,a.preview);
    await button('cancelLine');await button('pickFold:0')
   });
   await test('cancel-pin-preview',async()=>{
    const a=await corner(),b=await goal();await tap(a);await drag(b,await pos(0,50),cancel);
    close((await read()).pin,[-105,-148.5]);await tap(b);const prev=await read();assert(prev.valid);
    await drag(await goal(),await pos(0,22),cancel);assert.deepEqual(await read(),prev);
    await drag(await goal(),await pos(0,22));assert.notDeepEqual((await read()).preview,prev.preview);
    await button('cancelLine')
   });
   await test('lost-capture',async()=>{
    await down(await corner());await move(await goal());
    // Ask Chromium to release real capture. No manually dispatched lostpointercapture.
    await p.evaluate(()=>{const c=document.querySelector('#foldmat');if(!c.hasPointerCapture(foldDrag.id))throw Error('missing capture');c.releasePointerCapture(foldDrag.id)});
    await move(await pos(0,23));await up();assert((await log()).some(e=>e.type==='lostpointercapture'));neutral(await read())
   });
   await test('second-finger-active',async()=>{
    const a=await corner(),b=await goal(),other=[...await pos(105,148.5),2];
    await down(a);await down(a,other);await move(b,other);await up();
    const ev=await log();assert(ev.some(e=>e.type==='pointerdown'&&!e.primary));
    close((await read()).preview,[-105,-148.5,0,-43.5],1);await button('cancelLine')
   });
   await test('second-finger-idle',async()=>{
    const one=await outside(),two=[...await corner(),2];await down(one);await down(one,two);await up();
    assert((await log()).some(e=>e.type==='pointerdown'&&!e.primary));neutral(await read())
   });
   await test('rotate',async()=>{
    await down(await corner());await move(await goal());assert((await read()).drag);
    await p.setViewportSize({width:851,height:393});await p.waitForFunction(()=>innerWidth===851&&foldScale.s<1);
    const held=(await read()).drag;await up();const after=await read();
    await p.setViewportSize(viewport);await p.waitForFunction(()=>innerWidth===393&&foldScale.s>1);
    assert(!held,'active drag survived rotation, released preview '+JSON.stringify(after.preview));neutral(after)
   });
   await test('single-branch',async()=>{
    await drag(await corner(),await goal());await commit(1);assert.equal((await read()).redo,0);
    await button('undo');assert.equal((await read()).redo,1);
    await drag(await pos(105,-148.5),await goal());await commit(1);assert.equal((await read()).redo,0);
    assert(await p.locator('[data-do=redo]').isDisabled());await button('undo')
   });
   if(env.FLIGHT)await test('flight-save',async()=>{
    await button('mirror');await drag(await corner(),await goal());await commit(2);
    const folds=(await read()).folds;await button('finishFold');await button('store:fly');await button('launchPrep');
    const hold=async(sel)=>{const r=await p.locator(sel).boundingBox();await down([r.x+r.width/2,r.y+r.height/2])};
    await hold('#blow');await p.waitForFunction(()=>state==='aim',null,{timeout:20000});await up();
    await hold('#throw');await p.waitForFunction(()=>charge>.65,null,{timeout:20000});await up();
    await p.waitForFunction(()=>state==='results',null,{timeout:180000});
    const stats=await p.evaluate(()=>({distance:flight.dist,webgl:World.supported(),flights:save.flights,hangar:save.hangar.length}));
    assert(stats.distance>0&&stats.flights===1&&stats.hangar===1);await log();await p.reload();
    assert.deepEqual(await p.evaluate(()=>[save.flights,save.hangar[0].folds]),[1,folds]);return stats
   })
  }
  console.log(width,results.tests.filter(t=>t.width===width&&t.ok).length,'passed')
 }finally{await ctx.close()}
}
(async()=>{
 try{
  const url=await serve();
  browser=await chromium.launch({executablePath:env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']});
  results.browser='Chromium '+browser.version();
  for(const v of profiles)if(!env.VIEW||env.VIEW.split(',').includes(String(v[0])))await suite(url,...v);
  assert(results.tests.length,'No tests selected')
 }catch(e){results.errors.push({msg:e.stack.slice(0,700)});console.error(e.message)}
 finally{
  if(browser)await browser.close();if(server)server.close();
  results.passed=results.tests.filter(t=>t.ok).length;results.failed=results.tests.length-results.passed;
  fs.writeFileSync(report,JSON.stringify(results,null,2)+'\n');console.log(report,results.passed,'pass',results.failed,'fail',results.errors.length,'errors');
  process.exitCode=results.failed||results.errors.length?1:0
 }
})();
