let last=0,lastPaint22=-99
let riftActive14=false;
function loop(now){
let dt=Math.min(.1,(now-last)/1000);last=now;clock+=dt
if(saveConflict14){requestAnimationFrame(loop);return}
let paintNow=!G.lowPower22||now-lastPaint22>=33;if(paintNow)lastPaint22=now;
if(riftActive14){stepRift14(dt);if(paintNow)drawRiftMap14();requestAnimationFrame(loop);return}
if(paintNow&&modal=='demo')demo();if(paintNow&&modal=='hunt')showHunt();if(modal=='cup')showCup(dt);if(paintNow&&modal=='actor')manDraw();if(paintNow&&modal)preview14()
if(spar15&&!modal){stepSpar15(dt);if(paintNow)draw()}else if(!modal&&!paused&&!edit){let steps=0;for(let t=dt*fast;t>0&&steps<24;t-=.025,steps++)tick(Math.min(.025,t));if(paintNow)draw()}
requestAnimationFrame(loop)}

