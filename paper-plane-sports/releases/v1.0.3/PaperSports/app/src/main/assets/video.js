'use strict';
// Only bundled pages have PaperDevice. The Android host owns consent, eligibility and SDK verification.
const videoRewards=(()=>{
 const mode=(()=>{try{return typeof PaperDevice==='object'&&typeof PaperDevice.rewardMode==='function'?PaperDevice.rewardMode():0}catch{return 0}})();
 const enabled=mode===1||mode===2;
 const tag=mode===2?'演示':'广告';
 let request=null,serial=0;
 const free=()=> (session?.mode??save.mode)===0 && !session?.pair;
 const ticket=()=>Number.isInteger(save.videoPilot)&&pilots[save.videoPilot]&&!save.owned.includes(save.videoPilot)?save.videoPilot:-1;
 const trial=()=>free()&&save.useVideoPilot===true&&ticket()>=0;
 const selected=()=>trial()?ticket():save.pilot;
 function consume(i){
   if(!trial()||ticket()!==i)return true;
   save.videoPilot=-1;save.useVideoPilot=false;
   if(persist())return true;
   save.videoPilot=i;save.useVideoPilot=true;return false
 }
 function button(cmd,title,kind=''){
   return '<button class="videoOffer '+kind+'" data-do="'+cmd+'"><span class="videoTag"><svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2 1L11 6L2 11Z"/></svg>'+tag+'</span><span>'+title+'</span></button>'
 }
 function coins(r){
   if(r.doubled)return '<div class="videoPaid">✓ 本局已翻倍　共 +'+(r.money*2)+' 飞行币</div>';
   if(!enabled||r.money<=0||save.doubleFlight===r.flightNo)return '';
   return button('bonusCoins','看视频翻倍 · 再得 '+r.money+' 枚飞行币','doubleOffer')
 }
 function pilot(i){
   if(save.owned.includes(i)||!free())return '';
   if(ticket()===i)return '<button class="videoOffer ticketUse" data-do="useTrial:'+i+'">'+(trial()?'已选试飞 · 暂不使用':'使用试飞机会 ×1')+'</button>';
   return enabled&&ticket()===-1?button('bonusPilot:'+i,'试飞 1 次','pilotOffer'):''
 }
 function skin(){
   if(draft.print)return '';
   if(save.galaxy===true)return '<button class="videoOffer galaxy equipped" data-do="paint:5" aria-pressed="'+(draft.k===5)+'">'+(draft.k===5?'✓ 星河 · 已使用':'换上星河涂装')+'</button>';
   return enabled?button('bonusSkin','解锁星河涂装 · 永久','galaxy'):''
 }
 function ask(spot,i){
   if(!enabled||request||!storageOkay){if(!storageOkay) toast('请先检查本机存储空间');return}
   let amount=1;
   if(spot==='coins'){
     if(state!=='results'||dialog||!recap||recap.flightNo!==save.flights||recap.doubled||save.doubleFlight===recap.flightNo)return;
     amount=recap.money;
     if(!Number.isSafeInteger(amount)||amount<=0||amount>100000)return
   }else if(spot==='pilot'){
     if(dialog!=='pilots'||!free()||!Number.isInteger(i)||!pilots[i]||save.owned.includes(i)||ticket()!==-1)return
   }else if(spot==='skin'){
     if(state!=='tailor'||dialog||!draft||draft.print||save.galaxy===true)return
   }else return;
   const id=Date.now().toString(36)+'-'+(++serial).toString(36);
   request={id,spot,amount,i,round:recap,item:draft,store:save};
   request.timer=setTimeout(()=>receive(id,'timeout'),315000);
   try{localBridge.reward(id,spot,amount)}catch{receive(id,'fail')}
 }
 function receive(id,status){
   const r=request;
   if(!r||r.id!==id)return;
   request=null;clearTimeout(r.timer);
   if(r.store!==save)return;
   if(status!=='ok'){
     toast(status==='cancel'?'已取消，原有奖励保留':status==='timeout'?'未收到奖励确认，请稍后重试':'视频暂不可用，请稍后再试');return
   }
   let message='';
   if(r.spot==='coins'){
     const round=r.round;
     if(!round||round!==recap||round.flightNo!==save.flights||save.doubleFlight===round.flightNo||round.doubled)return;
     save.coins+=r.amount;save.doubleFlight=round.flightNo;round.doubled=true;
     message='双倍到账 · 再得 '+r.amount+' 枚飞行币'
   }else if(r.spot==='pilot'){
     if(save.owned.includes(r.i)||ticket()!==-1)return;
     save.videoPilot=r.i;save.useVideoPilot=true;
     message=pilots[r.i].name+' 已就位 · 下次自由飞行试用'
   }else if(r.spot==='skin'){
     if(save.galaxy===true)return;
     save.galaxy=true;
     message='星河涂装已解锁，所有纸飞机都可使用'
   }
   let written=persist();
   if(r.spot==='coins'&&state==='results'){showResults(false);confetti()}
   if(r.spot==='pilot'&&dialog==='pilots')afterChange();
   if(r.spot==='skin'&&state==='tailor'&&draft===r.item&&!draft.print){
     const holder=$('skinChoice');
     if(holder)holder.innerHTML=skin();
     changeDraft('paint',5)
   }
   chime([523,659,784,1047]);
   toast(written?message:'奖励在本局生效，请检查存储空间后再保存')
 }
 function toggle(i){
   if(ticket()!==i||!free()||dialog!=='pilots')return;
   save.useVideoPilot=!trial();afterChange()
 }
 window.paperReward=receive;
 return {coins,pilot,skin,selected,trial,consume,ask,toggle,free,ticket,enabled,busy:()=>!!request}
})();
