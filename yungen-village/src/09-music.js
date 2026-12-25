// Original pentatonic instrumental score rendered with the existing Web Audio
// engine. No external requests, samples, audio assets, or gameplay RNG.
const musicScores34=[
 {name:'云岚入山',root:48,bpm:86,melody:[[0,4,7,9,7,4,null,2],[4,null,7,9,12,9,7,null],[2,7,9,7,4,2,0,null],[0,2,4,7,4,null,2,0],[4,7,9,null,12,9,7,4],[2,null,4,7,9,7,2,null],[9,12,14,12,9,null,7,4],[2,4,7,null,4,2,0,null]],bass:[0,5,7,0,5,7,9,0],tone:'qin'},
 {name:'流霞问道',root:50,bpm:92,melody:[[7,null,9,12,14,12,9,7],[4,7,9,null,12,14,12,null],[9,7,4,2,7,4,2,null],[4,2,0,null,7,9,7,0],[9,12,16,null,14,12,9,7],[7,9,null,12,9,7,4,2],[4,7,9,12,null,14,12,7],[9,7,4,null,2,4,2,0]],bass:[0,7,5,0,9,5,7,0],tone:'flute'},
 {name:'九霄归真',root:45,bpm:79,melody:[[12,null,9,7,9,12,null,16],[14,12,9,null,7,9,12,null],[7,null,4,7,9,7,4,2],[0,4,7,null,12,9,7,null],[16,null,14,12,9,12,14,null],[12,9,7,4,null,7,9,12],[9,7,null,4,2,4,7,null],[4,2,0,null,7,4,2,0]],bass:[0,7,5,0,9,5,7,0],tone:'bell'},
 {name:'玄阵破势',root:48,bpm:116,melody:[[0,7,9,7,4,7,12,9],[2,9,7,4,2,4,7,9],[0,7,12,14,12,9,7,4],[2,7,4,2,0,7,9,0],[7,12,9,7,4,9,12,14],[9,7,4,2,7,9,7,4],[12,14,16,14,12,9,7,9],[4,7,2,4,7,4,2,0]],bass:[0,7,5,0,7,5,9,0],tone:'qin'}
];
let musicEngine34=null,musicTimer34=null;
function musicSettings34(){
 let s=G.music34;if(!s||typeof s!=='object')s=G.music34={enabled:true,volume:35,mode:-1};
 s.enabled=s.enabled!==false;s.volume=Number.isFinite(s.volume)?fit(Math.round(s.volume),0,100):35;
 s.mode=[-1,0,1,2,3].includes(s.mode)?s.mode:-1;return s
}
function musicTrack34(){let s=musicSettings34();if(s.mode>=0)return s.mode;
 return riftActive14||spar15||G.fronts.some(f=>f.phase==='交战')?3:Math.max(0,Math.min(2,plane()))}
function musicHz34(note){return 440*Math.pow(2,(note-69)/12)}
function musicVoice34(ctx,bus,n,t,d,type,amp){
 if(!Number.isFinite(n)||!bus)return;
 let freq=musicHz34(n),tone=(ratio,volume,shape,attack,rel)=>{
  let o=ctx.createOscillator(),g=ctx.createGain();o.type=shape;o.frequency.setValueAtTime(freq*ratio,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume*amp),t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+d+rel);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+rel+.025);
  o.onended=()=>{try{o.disconnect();g.disconnect()}catch{}}
 };
 if(type==='qin'){tone(1,1,'triangle',.018,.60);tone(2,.22,'sine',.010,.22);tone(3,.10,'sine',.012,.13)}
 else if(type==='flute'){tone(1,1,'sine',.095,.22);tone(2,.15,'sine',.08,.19)}
 else if(type==='bell'){tone(1,.9,'sine',.018,.80);tone(2.01,.22,'sine',.012,.45);tone(3.01,.12,'sine',.015,.34)}
 else {tone(1,.8,'sine',.08,.35);tone(2,.12,'triangle',.06,.23)}
}
function musicDispose34(){
 if(!musicEngine34)return;let m=musicEngine34;musicEngine34=null;
 // Mute immediately rather than allowing scheduled tails to keep playing.
 try{m.bus.gain.cancelScheduledValues(m.ctx.currentTime);m.bus.gain.setTargetAtTime(0,m.ctx.currentTime,.025);setTimeout(()=>{try{m.bus.disconnect()}catch{}},180)}catch{}
}
function musicStop34(){if(musicTimer34!=null){clearInterval(musicTimer34);musicTimer34=null}musicDispose34()}
function musicSchedule34(){
 try{
  if(!toneCtx||!G||!musicSettings34().enabled||musicSettings34().volume===0||document.hidden){musicStop34();return}
  let ctx=toneCtx;if(ctx.state!=='running')return;
  let track=musicTrack34(),score=musicScores34[track],beat=60/score.bpm/2,now=ctx.currentTime;
  if(!musicEngine34||musicEngine34.ctx!==ctx){let bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);musicEngine34={ctx,bus,track,index:0,next:now+.035}}
  let m=musicEngine34; if(m.next<now-.2)m.next=now+.035; // sleeping tab: don't schedule a backlog
  // Change at a musical phrase boundary, so combat and map transitions are gentle.
  let gain=musicSettings34().volume/100*.38;
  if(m.gain!==gain){m.gain=gain;m.bus.gain.setTargetAtTime(gain,now,.09);}
  let max=0;
  while(m.next<now+.20&&max++<8){
   if(m.index%8===0&&m.track!==track){m.track=track;m.index=0}
   let sc=musicScores34[m.track],b=60/sc.bpm/2,j=m.index%8,bar=Math.floor(m.index/8)%sc.melody.length,n=sc.melody[bar][j],time=m.next;
   if(n!=null)musicVoice34(ctx,m.bus,sc.root+12+n,time,b*(j%4===3?1.55:.75),sc.tone,.10);
   if(j===0||j===4){let root=sc.root+(sc.bass[bar]||0);musicVoice34(ctx,m.bus,root,time,b*3.2,'bass',.07);musicVoice34(ctx,m.bus,root+7,time+.055,b*2.6,'qin',.038)}
   if(m.track===3&&(j===2||j===6))musicVoice34(ctx,m.bus,sc.root-12,time,b*.35,'bass',.055);
   m.index++;m.next+=b;
  }
 }catch{musicStop34()}
}
function musicStart34(){
 try{if(!G||!musicSettings34().enabled||!musicSettings34().volume||document.hidden||!toneCtx)return;
  if(musicTimer34==null)musicTimer34=setInterval(musicSchedule34,125);musicSchedule34();
 }catch{musicStop34()}
}
function musicMenu34(){let s=musicSettings34();panel('仙音 · 音乐设置',card('<b>原创修仙配乐</b>'+para('当前曲目：'+musicScores34[musicTrack34()].name+'。独立控制背景音乐，异象音效开关不受影响；浏览器首次触碰后播放，切到后台或关闭音乐会暂停。')+group(btn(s.enabled?'背景音乐 · 开':'背景音乐 · 关','musicToggle34()',s.enabled)+btn('异象音效 · '+(G.opts.sound?'开':'关'),'musicEffects34()',G.opts.sound)))+card('<b>音量 '+s.volume+'%</b>'+group([0,20,35,60,100].map(n=>btn(n+'%','musicVolume34('+n+')',s.volume===n)).join('')))+card('<b>曲目</b>'+group(btn('场景自动','musicMode34(-1)',s.mode===-1)+musicScores34.map((m,i)=>btn(m.name,'musicMode34('+i+')',s.mode===i)).join(''))+para('人、灵、仙界三首舒缓主题；战斗自动切换节奏较明快的玄阵曲。'))+group(btn('掌门决策中心','decisionCenter34()',true)+btn('返回宗门','closePanel()')))}
function musicToggle34(){let s=musicSettings34();s.enabled=!s.enabled;if(s.enabled)musicStart34();else musicStop34();save();musicMenu34()}
function musicVolume34(n){if(![0,20,35,60,100].includes(n))return;let s=musicSettings34();s.volume=n;if(n&&s.enabled)musicStart34();else musicStop34();save();musicMenu34()}
function musicMode34(n){if(![-1,0,1,2,3].includes(n))return;musicSettings34().mode=n;musicDispose34();musicStart34();save();musicMenu34()}
function musicEffects34(){G.opts.sound=!G.opts.sound;save();musicMenu34()}
addEventListener('pointerdown',musicStart34,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)musicStop34();else musicStart34()});
addEventListener('pagehide',musicStop34);
