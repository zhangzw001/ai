// ==== 开局天赐灵宝（自动配给灵根品阶最高的角色，老存档亦仅补发一次） ====
function grantStarterTreasure14(){
  if(!G||G.starterTreasure14||!G.people?.length)return;
  let cand=G.people.filter(h=>!h.fallen).sort((a,b)=>(b.bio?.grade||0)-(a.bio?.grade||0)||((b.bio?.bone||0)+(b.bio?.mind||0))-((a.bio?.bone||0)+(a.bio?.mind||0)))[0];
  if(!cand)return;
  G.starterTreasure14=true;
  let s=dropSet(),v=[3,12,5,6,2,1,3,7,1,4][0]*5;
  let e=stats({k:0,q:4,v,name:'太初护道灵宝',set:s,id:++G.gid,lock:true,starter14:true});
  e=fitWeapon(e,school(cand));
  cand.gear??=[];
  if(cand.gear[0])G.bag.push(cand.gear[0]);
  cand.gear[0]=e;
  G.star=cand.i;
  chapter(cand,'开局天降「'+e.name+'」护道');
  log('开局天赐 · 极品灵根 '+names(cand.i)+' 自动获赐灵宝「'+e.name+'」');
  try{note('天赐灵宝已配给 '+names(cand.i))}catch{}
  save(true);
}


const saveKeys14=[key,'yun_seek18','yun_peak17','yun_feud16','yun_contend15','yun_scroll14','yun_script13','yun_fate12','yun_heir11','yun_hills10','yun_chronicles9','yun_lives8','yun_sky7','yungen_crafts_6','yungen_empires_5','yungen_legends_4','yungen_ascend_3'];
function parseSave14(raw){try{
 let v=JSON.parse(raw);if(v&&Array.isArray(v.people)){
 if(v.people.length===6&&v.novices==null)v.novices=[];
 v.bag??=[];v.pets??={};
 for(let h of v.people){if(!h||typeof h!=='object')continue;h.path??=[];h.timer??=.2;h.anim??=0;h.delay??=0;h.dir??=0;h.mode??='闲逛';}
 }return v
 }catch{return null}}
function validSave14(v){
 return !!v&&typeof v==='object'&&Array.isArray(v.people)&&v.people.length>=6&&v.people.every((h,i)=>h&&typeof h==='object'&&h.i===i&&Number.isFinite(h.lv)&&Number.isFinite(h.hp)&&Number.isFinite(h.xp))&&Array.isArray(v.novices)&&Array.isArray(v.towns)&&v.towns.length>0&&v.towns.every(t=>t&&Array.isArray(t.lots))&&Array.isArray(v.bag)&&v.pets&&Number.isFinite(v.cash)&&v.cash>=0&&Number.isFinite(v.time)&&v.time>=0&&(!v.fronts||Array.isArray(v.fronts)&&v.fronts.length>0&&v.fronts.every(f=>Array.isArray(f.team)&&f.team.every(i=>Number.isInteger(i)&&v.people[i])&&Array.isArray(f.mob)))
}
function initializeLoaded14(){
 if(!G.fronts)upgrade();initialize();populate();migrateSky();awakenWorld();startStory();initRoam();syncTown();migrate13();F=G.fronts[0];syncHeroes();syncTown();init14();reconcileMates14();restorePatrol23();grantStarterTreasure14();for(let h of G.people){if(h.pillJob22&&(!Number.isInteger(h.pillJob22.j)||h.pillJob22.j<0||h.pillJob22.j>=pills.length||!Number.isFinite(h.pillJob22.end))){delete h.pillJob22;if(h.mode==='炼丹备药')h.mode='闲逛'}if(h.pillJob22&&!h.fallen&&!h.rolling&&!injured(h)&&h.line==null){h.mode='炼丹备药';h.path=[];h.timer=Math.max(.05,h.pillJob22.end-G.time);G.queue=G.queue.filter(i=>i!==h.i)}}
}
function readSave14(k){try{return localStorage.getItem(k)}catch{return null}}
function loadSave14(){
 saveBaseline14=readSave14(key);
 const base=[faces,pal,roles,moves,skillDesc].map(a=>a.slice(0,6));
 const restoreBase=()=>{[faces,pal,roles,moves,skillDesc].forEach((a,i)=>a.splice(0,a.length,...base[i]));focusId=0;F=null;particles=[]};
 for(const k of [key,key+'_backup1',key+'_backup2',...saveKeys14.slice(1)]){
  let raw=readSave14(k),v=parseSave14(raw);if(!validSave14(v))continue;
  try{restoreBase();G=v;initializeLoaded14();return k}catch{G=null;restoreBase()}
 }
 // 最早的六弟子格式由既有迁移逻辑扩容。
 try{G=null;migrateOld();if(G&&validSave14(G)){initializeLoaded14();return 'yungen_realms_2'}}catch{G=null}
 G=null;restoreBase();fresh();initializeLoaded14();return null
}
function saveManager14(){
 let raw=readSave14(key+'_backup1'),second=readSave14(key+'_backup2'),archive=readSave14(key+'_rejected');
 panel('存档管理',card('<b>'+(saveConflict14?'另一标签已更新 · 本页停止保存':saveWarn14?'保存失败 · 请立即导出':saveLast14?'最近保存 '+new Date(saveLast14).toLocaleTimeString():'本地存档')+'</b>'+para('存档随浏览器保存，不跨设备同步。导出可备份到手机文件。导入或恢复需再次确认。')+group(btn('立即保存','manualSave()')+btn('导出本页','exportSave14()',true)+btn('导入存档','importSaveMenu14()')))+card('<b>恢复备份</b>'+para('保留最近两份历史快照，不合并资源和弟子。')+group((validSave14(parseSave14(raw))?btn('上一份备份','restoreBackup14(1)'):'')+(validSave14(parseSave14(second))?btn('更早备份','restoreBackup14(2)'):'')+(archive?btn('下载损坏原档','exportSave14(true)'):'')))+group(btn('回到宗门','closePanel()')))
}
function exportSave14(bad=false){
 let raw=bad?readSave14(key+'_rejected'):JSON.stringify(G);if(!raw)return note('没有可导出的存档');
 try{let a=document.createElement('a'),url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.href=url;a.download=bad?'云根村-原始存档.json':'云根村-存档-'+G.year+'年.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch{note('此浏览器无法下载，可切换到系统浏览器')}
}
let pendingImport14=null;
function importSaveMenu14(){pendingImport14=null;panel('导入存档',card('选择本游戏导出的 JSON 存档，或粘贴原始存档文本。<input id="saveFile14" type="file" accept=".json,application/json" onchange="readImportFile14(this)"><textarea id="saveText14" rows="5" placeholder="粘贴原始存档 JSON"></textarea>')+group(btn('检查存档','previewImport14()',true)+btn('取消','saveManager14()')))}
async function readImportFile14(input){let f=input.files?.[0];if(!f)return;if(f.size>20000000)return note('存档超过20MB');try{$('saveText14').value=await f.text()}catch{note('无法读取此文件')}}
function previewImport14(raw=$('saveText14')?.value){let v=parseSave14(raw);if(!validSave14(v))return note('存档结构无效，当前进度未改变');pendingImport14=raw;panel('确认替换存档',card(para('导入后将替换当前宗门，不会合并资源。')+para('年份 '+(Number(v.year)||0)+' · 在世弟子 '+v.people.filter(h=>!h.fallen).length+' · 灵石 '+v.cash))+group(btn('确认替换并重新加载','confirmImport14()',true)+btn('取消','saveManager14()')))}
function restoreBackup14(n){previewImport14(readSave14(key+'_backup'+n))}
function confirmImport14(){
 let raw=pendingImport14;pendingImport14=null;if(!validSave14(parseSave14(raw)))return;
 if(checkSaveConflict14())return note('请重新加载最新存档后再导入');
 try{backupSave14(readSave14(key),true);localStorage.setItem(key,raw);saveBaseline14=raw;saveBoot14=true;location.reload()}catch{note('导入写入失败，当前进度仍在本页')}
}
const loadedKey14=loadSave14();
if(saveBaseline14&&loadedKey14!==key){skipRecoveryBackup14=true;try{localStorage.setItem(key+'_rejected',saveBaseline14)}catch{}}
saveBoot14=false;flushSave14();document.body.classList.toggle('lowPower22',!!G.lowPower22);home();restoreRift17();if(!spar15)restoreRiftBattle14();
if(loadedKey14&&loadedKey14!==key)note('已从历史存档恢复；可在村志→存档管理查看备份');
if(!loadedKey14&&readSave14(key+'_rejected'))note('原存档异常，已保留原始文件；可在存档管理恢复');
setInterval(save,4000);addEventListener('pagehide',()=>save(true));addEventListener('visibilitychange',()=>{if(document.hidden)save(true)});addEventListener('storage',e=>{if(e.key===key)checkSaveConflict14()});requestAnimationFrame(loop)
