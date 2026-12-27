'use strict';
const paths={
 image:'M4 3h16a1.8 1.8 0 0 1 2 2v14a1.8 1.8 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM2 16l6-6 6 6 3-3 5 5M17 8a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 0 1 17 8Z',
 undo:'M10 5 3 11l7 6m-6-6h9c5 0 7 2 8 8',redo:'M14 5l7 6-7 6m6-6h-9c-5 0-7 2-8 8',
 reflect:'M12 2v20M8 5 2 19h6ZM16 5l6 14h-6Z',
 align:'M3 4v16m18-16v16M7 5h10v5H7zM9 14h6v5H9z',
 menu:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 rotate:'M21 9a9 9 0 1 0-2 9M21 3v6h-6',
 tap:'M9 12V5a2 2 0 1 1 4 0v6l1-1 6 2q1 1 0 4l-2 5H9l-5-7a2 2 0 0 1 3-2l2 2v-2',
 plane:'M2 10 22 2l-8 20-4-8-8-4Zm8 4L22 2M10 14l-1 6 4-3',
 sound:'M11 4 5 9H2v6h3l6 5ZM15 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M11 4 5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6',
 music:'M9 18V5l12-3v13M9 8l12-3M9 18a3.4 2.7 0 1 1-6.8 0 3.4 2.7 0 1 1 6.8 0M21 15a3.4 2.7 0 1 1-6.8 0 3.4 2.7 0 1 1 6.8 0',
 help:'M8.6 8a3.45 3.45 0 1 1 5 3c-1.4.7-1.6 1-1.6 3m0 3.4v.2m10-5.6a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
 close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',home:'m2 11 10-9 10 9M5 9v12h14V9M10 21v-7h4v7',
 left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',up:'m5 15 7-7 7 7',dive:'M5 6l7 6 7-6M5 13l7 6 7-6',down:'M5 9l7 7 7-7',
 wind:'M2 8h9a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M4 16h10a3 3 0 1 1-3 3',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0 M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 flag:'M5 22V3M5 4c6-6 10 5 15-1v11c-5 6-9-5-15 1M12 6v6',
 lock:'M5 10h14v11H5Zm2 0V7a5 5 0 0 1 10 0v3m-5 4v3',
 target:'M12 2a10 10 0 1 0 10 10M12 7a5 5 0 1 0 5 5m-5 0L22 2m-5 5V3m0 4h4',
 stack:'m2 8 10-5 10 5-10 5L2 8Zm0 5 10 5 10-5M2 17l10 5 10-5',
 users:'M15 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21c0-9 16-9 16 0M18 4q5 4 0 6m1 4q4 1 4 6',
 roll:'M3 12a9 9 0 1 1 6 8M3 6v6h6m0 1 7-5-3 8Z',
 camera:'M2 7h5l2-3h6l2 3h5v13H2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',pause:'M8 5v14M16 5v14',
 play:'M6 4v16l14-8Z',flash:'M14 2 4 14h7l-1 8 10-12h-7Z',power:'M3 17a10 10 0 1 1 18 0M12 15l5-7M7 20h10',
 cup:'M6 3h12v5c0 10-12 10-12 0V3Zm0 2H2q0 7 6 7M18 5h4q0 7-6 7m-4 3v5m-5 1h10',
 map:'M2 5l7-2 6 3 7-2v15l-7 2-6-3-7 2ZM9 3v15M15 6v15',
 wave:'M2 8q2-3 5 0t5 0 5 0 5 0M2 13q2-3 5 0t5 0 5 0 5 0M2 18q2-3 5 0t5 0 5 0 5 0',
 water:'M12 2 5 12a8 8 0 1 0 14 0ZM8 15q0 3 4 3',
 leaf:'M4 20 15 9M5 19Q0 6 21 3q-1 21-16 16Z',mount:'M1 20 10 4l5 9 3-6 5 13ZM6 11l4 2 3-3',
 edit:'M4 15 17 2l5 5L9 20l-6 1ZM14 5l5 5M4 15l5 5',plus:'M12 4v16M4 12h16',
 box:'M3 9h18v12H3ZM2 4h20v5H2Zm7 9h6',refresh:'M4 8a9 9 0 1 1 0 8M4 3v6h6',
 swap:'M3 8h17l-4-4M21 16H4l4 4',save:'M3 3h14l4 4v14H3ZM7 3v6h9V3m-9 18v-8h10v8',
 trash:'M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3M10 10v7m4-7v7',
};
function icon(k,w=23){return `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='pause'?3.6:2.1}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||paths.plane}"/></svg>`}
const coin='<svg width="25" height="25" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14.8" r="12.1" fill="#dc8218" stroke="#9a5422"/><circle cx="14" cy="13" r="11.8" fill="#ffcb36" stroke="#fff6bd" stroke-width="2"/><circle cx="14" cy="13" r="8.6" fill="#f2a727" stroke="#e18913"/><path fill="#fff5a7" d="m14 5 2.3 5 5.4.6-4.1 3.8 1.1 5.1-4.7-2.4-4.7 2.4 1.1-5.1-4.1-3.8 5.4-.6Z"/></svg>';
const artIcons=[
'<path d="m8 14 16 5 16-7 15 6v35l-15-6-16 7-16-5z" fill="#ffe9ae" stroke="#825735" stroke-width="3"/><path fill="#83bc63" d="m11 18 12 4v27l-12-4zM41 16l11 4v27l-11-4z"/><path fill="#65bfd9" d="m25 31 14 2v8l-14 5z"/><path d="M33 39S20 24 20 16a13 13 0 0 1 26 0c0 8-13 23-13 23Z" fill="#f45b41" stroke="#8f4331" stroke-width="2.7"/><circle cx="33" cy="16" r="5" fill="#fff6dc"/>',
'<path d="m13 6 11 49" stroke="#6c4d35" stroke-width="5"/><path d="M13 9q10-7 22-1t19-1l3 26q-8 9-22 3t-16 0Z" fill="#f45135" stroke="#813d2e" stroke-width="2.8"/><path d="M34 19 44 13l-3 16-5-5-6 2Z" fill="#fff2c4"/><path d="m6 56 11-12 8 2 5-7 13 5 11 12Z" fill="#f9c041" stroke="#955229" stroke-width="2.5"/><circle cx="12" cy="6" r="4" fill="#f7bd39" stroke="#80421d" stroke-width="2"/>',
'<path fill="#e99448" stroke="#75432c" stroke-width="3" d="M6 23h52v30H6Z"/><path fill="#ffcd72" stroke="#75432c" stroke-width="3" d="M4 14h56v12H4Z"/><path fill="#b56534" d="M13 28h6v23h-6zM45 28h6v23h-6z"/><path fill="#ffea97" stroke="#744d39" stroke-width="2.5" d="M26 23h12v13H26Z"/><path d="m16 13 31-9-10 14-9-1-3 4z" fill="#fff" stroke="#75432c" stroke-width="2"/>',
'<path d="M17 13H5q0 21 17 19m25-19h12q0 21-17 19" fill="none" stroke="#a46222" stroke-width="5"/><path d="M17 13H6q0 18 16 18m25-18h11q0 18-16 18" fill="none" stroke="#ffd361" stroke-width="3"/><path fill="#ffba29" stroke="#9a5219" stroke-width="2.7" d="M16 7h32q0 29-13 30v8l8 3v4H21v-4l8-3v-8Q16 36 16 7Z"/><path d="M21 11q0 17 7 21" stroke="#fff4a0" stroke-width="4" fill="none"/><path fill="#fff6bc" d="m33 13 3 6 7 1-5 4 1 7-6-4-6 4 1-7-5-4 7-1Z"/><path fill="#9e5432" stroke="#6a3826" stroke-width="2" d="M18 49h28v8H18Z"/><path d="M26 53h12" stroke="#ffdb57" stroke-width="4"/>'
];
function art(i){return `<svg viewBox="0 0 64 64" class="art" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${artIcons[i]}</svg>`}
function starPoints(cx,cy,r){
 return Array.from({length:10},(_,i)=>[cx+Math.sin(i*PI/5)*r*(i%2?.45:1),cy-Math.cos(i*PI/5)*r*(i%2?.45:1)].join(',')).join(' ')
}
function miniature(i,k=0){
 const c=colors[k], body=['M50 2 18 94 46 84 50 98 54 84 82 94Z','M50 3 8 60 6 87 40 83 50 97 60 83 94 87 92 60Z','M50 1 41 27 29 36 38 39 6 73 8 86 34 83 29 96 44 92 50 97 56 92 71 96 66 83 92 86 94 73 62 39 71 36 59 27Z','M50 4 2 43 2 72 39 74 31 90 50 87 69 90 61 74 98 72 98 43Z','M50 3 5 82 34 73 22 97 50 83 78 97 66 73 95 82Z'][i];
 return `<svg class="miniature" viewBox="-8 -4 116 110" aria-hidden="true"><g transform="rotate(30 50 50)" stroke-linejoin="round"><path d="${body}" fill="#fffdf5" stroke="#496177" stroke-width="1.8"/><path d="M50 5 40 82 50 92 60 82Z" fill="#c1d3e3"/><path d="M50 4 46 83 50 92Z" fill="#6b8daa"/><path d="M50 8 50 91" stroke="#54738a"/><path d="${['M24 79 40 74M22 85l18-5','M12 63 13 81M87 81 88 63','M14 74 31 62 26 75M86 74 69 62 74 75','M9 42v27M91 42v27','M13 76 31 53 27 67M87 76 69 53 73 67'][i]}" stroke="${c}" stroke-width="4" fill="none"/><polygon points="${starPoints(65,i===3?55:70,7)}" fill="${c}"/>${i===1?`<g fill="${c}"><path d="M21 64V51l6 4h6l5-4v13q-8 10-17 0Z"/><circle cx="29.5" cy="73" r="3" fill="#f5bf35"/></g><path stroke="white" stroke-width="2" d="M24 61h3m5 0h3"/>`:''}</g></svg>`
}
function medal(i,locked=false){
 const col=['#e68524','#148fa7','#7681c5','#d45a48','#62a55f'][i%5];
 return `<div class="medal ${locked?'locked':''}" style="--m:${col}"><b>${icon(awards[i][2],28)}</b></div>`
}
const $=id=>document.getElementById(id);
const ui=$('ui'),overlay=$('overlay'),fx=$('fx'),ctx=fx.getContext('2d');
function btn(label,action,kind='',ico='',attrs=''){
 return `<button class="btn ${kind}" data-do="${action}" ${attrs}>${ico?icon(ico):''}${label}</button>`
}
function circle(ico,action,label,extra=''){
 return `<button type="button" class="circle ${extra}" data-do="${action}" aria-label="${label}" title="${label}">${icon(ico)}</button>`
}
function safe(s){return String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
let noticeTimer;
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').classList.remove('show'),2300)}
function initSound(){
 if(!save.sound)return;
 if(!audio)try{audio=new (window.AudioContext||window.webkitAudioContext)();noise=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);const ar=noise.getChannelData(0);for(let i=0;i<ar.length;i++)ar[i]=Math.random()*2-1}catch(e){return}
 if(audio.state==='suspended')audio.resume().catch(()=>{});
}
let audio,noise,airNode,windVol,windFilter;
function note(hz,duration=.17,level=.07,delay=0,type='sine'){
 if(!audio||!save.sound)return;
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;
 o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.013);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+duration+.03)
}
function chime(nums){nums.forEach((n,i)=>{note(n,.6,.082,i*.105);note(n/2,.7,.045,i*.105)})}
function hiss(hz,dur,level){
 if(!audio||!save.sound||!noise)return;
 let o=audio.createBufferSource(),g=audio.createGain(),f=audio.createBiquadFilter(),t=audio.currentTime;
 f.type='bandpass';f.frequency.setValueAtTime(hz,t);f.frequency.exponentialRampToValueAtTime(hz*.4,t+dur);
 o.buffer=noise;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+dur*.19);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(f).connect(g).connect(audio.destination);o.start(t);o.stop(t+dur)
}
function windSound(speed){
 if(!audio||!noise)return;
 if(!airNode&&speed>0){airNode=audio.createBufferSource();airNode.buffer=noise;airNode.loop=true;windFilter=audio.createBiquadFilter();windVol=audio.createGain();windVol.gain.value=0;airNode.connect(windFilter).connect(windVol).connect(audio.destination);airNode.start()}
 if(windVol){windVol.gain.setTargetAtTime(save.sound?speed*.012:0,audio.currentTime,.1);windFilter.frequency.setTargetAtTime(170+speed*43,audio.currentTime,.1)}
}
