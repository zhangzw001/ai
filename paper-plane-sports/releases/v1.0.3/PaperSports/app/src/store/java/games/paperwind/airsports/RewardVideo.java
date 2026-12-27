package games.paperwind.airsports;

import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import com.tapsdk.tapad.*;
import com.tapsdk.tapad.constants.Constants;
import java.util.UUID;
import java.util.function.Consumer;

/** Only store builds link TapADN. All state transitions are on the main looper. */
final class RewardVideo {
    private final FlightActivity host;
    private final Handler main=new Handler(Looper.getMainLooper());
    private TapAdNative loader;
    private Attempt current;
    private AlertDialog dialog;
    private static boolean initialized;

    RewardVideo(FlightActivity host){this.host=host;}

    private static final class Restricted extends TapAdCustomController {
        @Override public boolean isCanUseLocation(){return false;}
        @Override public boolean isCanUsePhoneState(){return false;}
        @Override public boolean isCanUseWifiState(){return false;}
        @Override public boolean isCanUsePhoneMacAddress(){return false;}
        @Override public boolean isCanUseBssid(){return false;}
        @Override public boolean isCanUseSsid(){return false;}
        @Override public boolean isCanUseSensor(){return false;}
        @Override public boolean isCanUseWriteExternal(){return false;}
        @Override public boolean isCanUseOaid(){return false;}
        @Override public boolean isCanCollectOaid(){return false;}
        @Override public boolean alist(){return false;}
        @Override public boolean isCanUseAndroidId(){return false;}
    }
    private void limited(){
        TapAdSdk.putMediaGlobalSettings(Constants.Personalization.PERSONAL_ADS_TYPE,
            Constants.Personalization.PERSONAL_ADS_TYPE_LIMIT);
    }
    private void initialize(){
        if(!initialized){
            TapAdConfig config=new TapAdConfig.Builder()
                .withMediaId(Long.parseLong(BuildConfig.ADN_MEDIA_ID))
                .withMediaName(BuildConfig.ADN_MEDIA_NAME)
                .withMediaKey(BuildConfig.ADN_MEDIA_KEY)
                .withMediaVersion(BuildConfig.VERSION_NAME)
                .withCustomController(new Restricted())
                .enableDebug(false).shakeEnabled(false).build();
            TapAdSdk.init(host.getApplication(),config);
            initialized=true;
        }
        limited();
        if(loader==null)loader=TapAdManager.get().createAdNative(host);
    }
    void request(String slot,int amount,Consumer<String> reply){
        if(current!=null||!BuildConfig.ADN_READY||!host.rewardForeground()){
            reply.accept("fail");return;
        }
        final Attempt a=new Attempt(slot,amount,reply);
        current=a;
        dialog=new AlertDialog.Builder(host).setTitle("自选视频广告 · "+a.prize)
            .setMessage("同意后，上海艾得蒽数字科技有限公司的 TapADN 会处理设备基础信息、应用和网络信息、临时请求标识及广告互动记录，用于播放、统计、验证奖励和防作弊。个性化广告已关闭。\n\n看完并经平台确认后领取奖励。取消不影响游戏和已得奖励。")
            .setNegativeButton("取消",(d,i)->a.end(a.flow.skip()))
            .setNeutralButton("广告隐私政策",null)
            .setPositiveButton("同意并观看",(d,i)->a.load())
            .setOnCancelListener(d->a.end(a.flow.skip())).show();
        dialog.getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener(v->{
            try{host.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse("https://ssp.dirichlet.cn/docs/agreement/")));}
            catch(RuntimeException e){host.say("可在游戏的完整隐私政策中查看广告说明");}
        });
    }
    private void clearDialog(){
        if(dialog!=null){dialog.dismiss();dialog=null;}
    }
    private static void release(TapRewardVideoAd ad){
        if(ad!=null)try{ad.dispose();}catch(RuntimeException|LinkageError ignored){}
    }
    void dispose(){
        Attempt last=current;current=null;
        clearDialog();
        if(last!=null)release(last.ad);
        if(loader!=null)try{loader.dispose();}catch(RuntimeException|LinkageError ignored){}
        loader=null;
        main.removeCallbacksAndMessages(null);
    }

    private final class Attempt implements TapAdNative.RewardVideoAdListener,TapRewardVideoAd.RewardAdInteractionListener {
        final RewardFlow flow=new RewardFlow();
        final String space,prize,name;
        final int amount;
        final Consumer<String> reply;
        TapRewardVideoAd ad;
        boolean showing;
        Attempt(String slot,int quantity,Consumer<String> reply){
            this.reply=reply;amount=quantity;
            switch(slot){
                case "coins": space=BuildConfig.ADN_COINS;name="飞行币";prize="再得 "+quantity+" 枚飞行币";break;
                case "pilot": space=BuildConfig.ADN_PILOT;name="试飞机会";prize="试飞 1 次";break;
                case "skin": space=BuildConfig.ADN_SKIN;name="星河涂装";prize="解锁星河涂装";break;
                default:throw new IllegalArgumentException();
            }
        }
        void load(){
            if(current!=this)return;
            if(!host.rewardForeground()){end(flow.skip());return;}
            try{
                dialog=new AlertDialog.Builder(host).setTitle("正在加载视频广告")
                    .setMessage("无需等待也可以继续游戏。")
                    .setNegativeButton("取消",(d,i)->end(flow.skip()))
                    .setOnCancelListener(d->end(flow.skip())).show();
                initialize();
                String nonce=UUID.randomUUID().toString();
                AdRequest adRequest=new AdRequest.Builder()
                    .withSpaceId(Long.parseLong(space)).withRewardName(name).withRewardAmount(amount)
                    .withExtra1(nonce).withUserId(nonce).build();
                main.postDelayed(()->{if(current==this&&!showing)end(flow.timeout());},18000L);
                loader.loadRewardVideoAd(adRequest,this);
            }catch(RuntimeException|LinkageError e){end(flow.error());}
        }
        void end(RewardFlow.Result result){
            if(current!=this||result==RewardFlow.Result.PENDING)return;
            current=null;
            main.removeCallbacksAndMessages(null);
            clearDialog();
            release(ad);
            reply.accept(result==RewardFlow.Result.OK?"ok":result==RewardFlow.Result.CANCEL?"cancel":
                result==RewardFlow.Result.TIMEOUT?"timeout":"fail");
        }
        private void ready(TapRewardVideoAd video,boolean cached){
            if(current!=this||showing){if(ad!=video)release(video);return;}
            if(video==null){end(flow.error());return;}
            if(ad!=video){release(ad);ad=video;}
            if(cached)show(video);
            else main.postDelayed(()->show(video),1700L);
        }
        void show(TapRewardVideoAd video){
            if(current!=this||ad!=video||showing)return;
            if(!host.rewardForeground()){end(flow.skip());return;}
            try{
                if(!video.isValid()){end(flow.error());return;}
                showing=true;
                clearDialog();
                video.setRewardAdInteractionListener(this);
                main.postDelayed(()->{if(current==this)end(flow.timeout());},240000L);
                video.showRewardVideoAd(host);
            }catch(RuntimeException|LinkageError e){end(flow.error());}
        }
        @Override public void onError(int code,String msg){main.post(()->{if(!showing)end(flow.error());});}
        @Override public void onRewardVideoAdLoad(TapRewardVideoAd item){main.post(()->ready(item,false));}
        @Override public void onRewardVideoCached(TapRewardVideoAd item){main.post(()->ready(item,true));}
        @Override public void onAdClose(TapRewardVideoAd item){
            main.post(()->{
                if(item!=ad||current!=this)return;
                end(flow.close());
                if(current==this)main.postDelayed(()->{if(current==this)end(flow.timeout());},8000L);
            });
        }
        @Override public void onRewardVerify(TapRewardVideoAd item,boolean accepted,int count,String label,int code,String message){
            main.post(()->{if(current==this&&item==ad)end(flow.verify(accepted));});
        }
        @Override public void onSkippedVideo(TapRewardVideoAd item){main.post(()->{if(item==ad)end(flow.skip());});}
        @Override public void onVideoError(TapRewardVideoAd item){main.post(()->{if(item==ad)end(flow.error());});}
        @Override public void onVideoComplete(TapRewardVideoAd item){} // Playback alone never pays.
        @Override public void onAdShow(TapRewardVideoAd item){}
        @Override public void onAdClick(TapRewardVideoAd item){}
        @Override public void onAdValidShow(TapRewardVideoAd item){}
    }
}
