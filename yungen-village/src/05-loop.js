let last=0
let riftActive14=false;
function loop(now){
let dt=Math.min(.1,(now-last)/1000);last=now;clock+=dt
if(riftActive14){stepRift14(dt);drawRiftMap14();requestAnimationFrame(loop);return}
if(modal=='demo')demo();if(modal=='hunt')showHunt();if(modal=='cup')showCup(dt);if(modal=='actor')manDraw();if(modal)preview14()
if(spar15&&!modal){stepSpar15(dt);draw()}else if(!modal&&!paused&&!edit){let steps=0;for(let t=dt*fast;t>0&&steps<24;t-=.025,steps++)tick(Math.min(.025,t));draw()}
requestAnimationFrame(loop)}

