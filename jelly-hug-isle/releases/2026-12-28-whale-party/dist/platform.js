/* Host-only services. No fake scores, identities or rewards in the standalone H5. */
const JellyPlatform=(()=>{
  'use strict';
  const ids=()=>window.JELLY_RANK_IDS||{};
  const host=()=>window.tap;
  const rankReady=(kind)=>Boolean(ids()[kind]&&typeof host()?.getLeaderboardManager==='function');
  const adReady=()=>typeof host()?.createRewardedVideoAd==='function';
  function rpc(kind,params,timeout=12000){
    return new Promise((resolve,reject)=>{
      let settled=false;
      const done=(ok,value)=>{if(settled)return;settled=true;clearTimeout(timer);ok?resolve(value):reject(value)};
      const timer=setTimeout(()=>done(false,{code:'timeout'}),timeout);
      try{
        const manager=host().getLeaderboardManager();
        manager[kind]({...params,callback:{onSuccess:data=>done(true,data),onFailure:(code,message)=>done(false,{code,message})}});
      }catch(e){done(false,e)}
    });
  }
  async function submit(scores){
    const items=Object.entries(scores).filter(([kind,n])=>rankReady(kind)&&Number.isInteger(n)&&n>0)
      .map(([kind,score])=>({leaderboardId:ids()[kind],score}));
    if(!items.length)return false;
    const res=await rpc('submitScores',{scores:items});return res||true;
  }
  async function authorize(collection){
    const tap=host();
    if(typeof tap?.requirePrivacyAuthorize==='function'){
      try{await tap.requirePrivacyAuthorize({})}catch(e){throw {code:e?.errno??104}}
    }
    if(collection==='friends'&&typeof tap?.authorize==='function'){
      try{await tap.authorize({scope:'scope.friendInteraction'})}catch(e){throw {code:e?.errno??103}}
    }
  }
  function open(kind,collection='friends'){
    if(!rankReady(kind))return Promise.reject({code:'unavailable'});
    return rpc('openLeaderboard',{leaderboardId:ids()[kind],collection},180000);
  }
  let active=false;
  function ad(){
    if(!adReady())return Promise.resolve('unavailable');
    if(active)return Promise.resolve('busy');
    active=true;
    return new Promise(resolve=>{
      let instance,closed=false,showing=false;
      const finish=(result)=>{
        if(closed)return;
        closed=true;clearTimeout(timer);
        try{instance?.offClose?.(onClose);instance?.offError?.(onError);instance?.destroy?.()}catch{}
        active=false;resolve(result);
      };
      // The close callback is the only grant signal; show success is not completion.
      const onClose=result=>{if(showing)finish(result?.isEnded===true?'completed':'cancelled')};
      const onError=()=>finish('unavailable');
      const timer=setTimeout(()=>finish('unavailable'),180000);
      try{
        instance=host().createRewardedVideoAd({orientation:'portrait'});
        instance.onClose(onClose);instance.onError(onError);
        Promise.resolve(instance.load()).then(()=>{
          if(closed)return;showing=true;return instance.show();
        }).catch(()=>finish('unavailable'));
      }catch{finish('unavailable')}
    });
  }
  return {rankReady,adReady,authorize,submit,open,ad};
})();
