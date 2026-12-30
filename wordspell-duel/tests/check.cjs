const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const body=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const elements=new Map(),canvas=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get(t,n){return t[n]||(()=>{})}});
let now=1000;function make(id){return {id,style:{},classList:{toggle(){}},children:[],querySelectorAll:()=>[],prepend(x){this.children.unshift(x)},get lastChild(){return{remove:()=>this.children.pop()}},getContext:()=>canvas,addEventListener(){}}}
function el(id){if(!elements.has(id))elements.set(id,make(id));return elements.get(id)}
let recs=[], spoken=[],timers=[];
class Rec{constructor(){recs.push(this)}start(){this.onstart?.()}abort(){this.onend?.()}}
class Utterance{constructor(t){this.text=t}}
const synth={cancel(){},speak(u){spoken.push(u)}};
const w={SpeechRecognition:Rec,speechSynthesis:synth,SpeechSynthesisUtterance:Utterance,addEventListener(){}};
const context={document:{getElementById:el,createElement:()=>make('temp')},window:w,SpeechSynthesisUtterance:Utterance,localStorage:{getItem(){return null},setItem(){}},performance:{now:()=>now},requestAnimationFrame(){},setTimeout:(f)=>{timers.push(f);return timers.length},clearTimeout(){},console};
vm.createContext(context);vm.runInContext(body,context);const ev=s=>vm.runInContext(s,context);
const result=ev(`(()=>{const oks=[];const ok=(name,v)=>{if(!v)throw Error(name);oks.push(name)};
ok('all spell data valid',ALL.every(e=>FX[e.fx]&&Number.isFinite(e.power)&&match(e.txt)?.id===e.id));
mode='free';start();ok('known full poem',castText('大鹏一日同风起，扶摇直上九万里')&&a.hp===77);
ok('duplicate no damage',!castText('扶摇直上九万里')&&a.hp===77);
ok('unknown no damage',!castText('随便写一句假的诗句')&&a.hp===77);
mode='all';start();ok('formula accepted',castText('F=ma')&&a.hp===83);
mode='all';start();ok('spoken Chinese formula accepted',castText('电压等于电流乘电阻')&&a.hp===84);
mode='all';start();ok('English accepted',castText('Never give up')&&a.hp<100);
mode='flower';start();ok('flying rejects wrong word',!castText('飞流直下三千尺，疑是银河落九天')&&a.hp===100);
ok('flying accepts partial correct word',castText('床前明月光')&&a.hp<100);
mode='chain';start();ok('chain updates to associated image',castText('明月松间照，清泉石上流')&&theme==='月');
mode='chain';start();ok('chain changes to wind',castText('明月别枝惊鹊，清风半夜鸣蝉')&&['风','夜'].includes(theme));
mode='free';start();pause();ok('paused no attack',!castText('长风破浪会有时，直挂云帆济沧海')&&a.hp===100);pause();ok('opponent casts', (aiAct(),p.hp<100));
stopTTS();start();enableMic();ok('mic started',micRunning);let fake=recognition;let row=[{transcript:'飞流直下三千尺，疑是银河落九天'}];row.isFinal=true;fake.onresult({resultIndex:0,results:[row]});ok('voice callback applied',a.hp===82);
let before=a.hp;fake.onresult({resultIndex:0,results:[row]});ok('duplicate speech deduped',a.hp===before);
speak('床前明月光，疑是地上霜','zh-CN');ok('tts suspends recognition',busyTTS&&!micRunning);
ok('stale speech callback ignored', (fake.onresult({resultIndex:0,results:[row]}),a.hp===before));
stopTTS();ok('stop tts releases lock',!busyTTS);
disableMic();ok('mic disabled',!speechEnabled&&!micRunning);
mode='free';start();let last=match('大鹏一日同风起，扶摇直上九万里');a.hp=1;perform(last,'you');ok('match ends',phase==='ended'&&a.hp===0);
render(.016);return {passed:oks.length,poems:POEMS.length,knowledge:KNOW.length,fx:Object.keys(FX).length,checks:oks}
})()`);console.log(JSON.stringify(result));
