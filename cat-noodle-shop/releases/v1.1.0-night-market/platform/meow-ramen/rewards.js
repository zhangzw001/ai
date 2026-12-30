'use strict';
// The separate TapTap H5 package uses the host's injected bridge. No ad SDK or key in web builds.
const TapRewards=(()=>{
  const packaged=true;
  const bridge=packaged?window.tap:null;
  const cap={wood:3,trial:3,gift:2};
  let ad=null,active=null,last=-1e6,elapsed=0,entered=performance.now();
  document.addEventListener('visibilitychange',()=>{
    const now=performance.now();
    if(document.hidden)elapsed+=now-entered;else entered=now;
  });
  function available(){
    return bridge && typeof bridge.createRewardedVideoAd==='function' && !document.hidden &&
      elapsed+performance.now()-entered>=60000 && progress()>0 && !timed() &&
      !(mode==='story'&&level===0);
  }
  function offer(type,label){
    if(!available())return '';
    const left=cap[type]-ledger().ads[type];
    if(left<=0)return '<p class="sub">这项视频奖励今天已领完</p>';
    return '<div class="offer">'+button('▷ 看完广告 · '+label+'<small>今日剩 '+left+' 次</small>','video-'+type,'film')+'</div>';
  }
  function getAd(){
    if(ad)return ad;
    const unit=bridge.createRewardedVideoAd({orientation:'portrait'});
    unit.onError(()=>active?.end(false,'暂时没有可用的视频，次数已保留'));
    unit.onClose(r=>{if(active?.showing)active.end(r?.isEnded===true,'未看完广告，次数已保留')});
    ad=unit;
    return ad;
  }
  async function watch(type){
    if(active||!available()||!Object.prototype.hasOwnProperty.call(cap,type))return;
    if(performance.now()-last<1500){showShop(shopTab,'视频准备中，稍后再试');return}
    const d=ledger(),cat=nextTrial();
    if(d.ads[type]>=cap[type]||(type==='trial'&&cat<0))return;
    const job={showing:false,end(grant,message){
      if(active!==job)return;
      active=null;last=performance.now();clearTimeout(job.timer);
      if(grant){
        d.ads[type]++;
        if(type==='wood'){save.cafe.wood+=2;message='收到木料 ×2'}
        if(type==='gift'){save.cafe.fish+=18;message='加餐箱送来 18 条鱼干'}
        if(type==='trial'){
          save.cafe.trial={cat,until:Date.now()+1800000};
          save.skin=cat;message=cats[cat]+' 的新花纹可以试用 30 分钟啦';
        }
        persist();
      }
      if(userStarted)audioUnlock();
      showShop(shopTab,message);
    }};
    active=job;
    Object.values(sounds).forEach(a=>a.pause());
    openCard('video','视频奖励','<p>正在准备视频…</p><p class="sub">完整看完才会发奖，中途退出保留次数。</p>',true);
    job.timer=setTimeout(()=>job.end(false,'加载超时，次数已保留'),15000);
    try{
      const unit=getAd();
      if(unit.load)await unit.load();
      if(active!==job)return;
      if(document.hidden){job.end(false,'已取消播放');return}
      clearTimeout(job.timer);job.showing=true;
      job.timer=setTimeout(()=>job.end(false,'没收到播放完成通知，次数已保留'),180000);
      await unit.show();
      // Only onClose with isEnded === true may issue the reward.
    }catch{job.end(false,'播放失败，次数已保留')}
  }
  return {packaged,offer,watch,active:()=>!!active};
})();
