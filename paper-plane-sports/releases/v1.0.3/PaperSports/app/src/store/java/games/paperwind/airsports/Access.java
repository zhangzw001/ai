package games.paperwind.airsports;

import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.view.Gravity;
import android.view.ViewGroup;
import android.widget.ImageButton;
import android.widget.TextView;
import android.widget.ScrollView;
import android.text.Html;
import android.text.method.LinkMovementMethod;
import android.widget.ImageView;
import android.widget.LinearLayout;
import com.taptap.sdk.compliance.TapTapCompliance;
import com.taptap.sdk.compliance.TapTapComplianceCallback;
import com.taptap.sdk.compliance.option.TapTapComplianceOptions;
import com.taptap.sdk.core.TapTapRegion;
import com.taptap.sdk.core.TapTapSdk;
import com.taptap.sdk.core.TapTapSdkOptions;
import com.taptap.sdk.initializer.api.TapInitCallback;
import com.taptap.sdk.kit.internal.callback.TapTapCallback;
import com.taptap.sdk.kit.internal.exception.TapTapException;
import com.taptap.sdk.login.TapTapAccount;
import com.taptap.sdk.login.TapTapLogin;
import java.util.Map;

/** Store build only. Everything entering this controller runs on the main thread. */
final class Access {
    private final FlightActivity host;
    private final Gate gate=new Gate();
    private final Handler main=new Handler(Looper.getMainLooper());
    private static boolean initStarted;
    private boolean stopped,ready;
    private long awaitingLogin=-1;
    private AlertDialog panel,document;
    private TapInitCallback initListener;
    private TapTapComplianceCallback compliance;
    Access(FlightActivity activity){host=activity;}

    String version(){return "store-v2-"+BuildConfig.POLICY_VERSION+"-"+BuildConfig.POLICY_DIGEST;}
    String extraPolicy(){
        return "开发者："+BuildConfig.DEVELOPER+"\n联系邮箱："+BuildConfig.CONTACT+
          "\n\n请先阅读下方的《完整隐私政策》。同意后，游戏才会启动易玩（上海）网络科技有限公司的 TapTap SDK。"+
          "登录、实名认证及防沉迷校验需联网，SDK 会处理账号标识、认证结果、Android ID、设备型号、系统版本、处理器、内存、网络类型和 TapTap 客户端安装状态等信息，用于授权、合规校验和兼容性排查。"+
          "\n\n实名资料由认证服务处理。游戏不保存姓名、证件号码或真实年龄。只有通过校验才能游玩，不同账号共用这台设备的机库和进度。"+
          "\n\n游戏可申请年龄段授权，仅向确认成年的用户提供自选激励视频。拒绝或无法确认时不显示广告入口。选择观看并单独同意后，才启用上海艾得蒽数字科技有限公司的 TapADN 服务，处理设备、网络和广告互动信息。详见完整隐私政策。";
    }
    void fullPolicy(){
        if(inactive()||document!=null&&document.isShowing())return;
        TextView text=new TextView(host);
        text.setTextSize(16);text.setLineSpacing(dp(3),1.12f);
        text.setTextColor(0xff163851);text.setLinkTextColor(0xff006f75);
        text.setPadding(dp(22),dp(12),dp(22),dp(8));
        text.setText(Html.fromHtml(BuildConfig.POLICY_BODY,Html.FROM_HTML_MODE_COMPACT));
        text.setMovementMethod(LinkMovementMethod.getInstance());
        ScrollView scroll=new ScrollView(host);scroll.addView(text);
        AlertDialog.Builder b=new AlertDialog.Builder(host).setView(scroll).setPositiveButton("返回",null);
        if(!BuildConfig.PRIVACY_URL.isEmpty())b.setNeutralButton("浏览器查看",null);
        document=b.show();
        if(!BuildConfig.PRIVACY_URL.isEmpty())
            document.getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener(v->{
                try{host.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(BuildConfig.PRIVACY_URL)));}
                catch(RuntimeException e){host.say("请在本页阅读完整政策。");}
            });
    }
    private boolean inactive(){return stopped||host.isFinishing()||host.isDestroyed();}
    boolean mayPlay(){return !inactive()&&ready&&gate.playing();}
    boolean rewardEligible(){
        if(!BuildConfig.ADN_READY || !mayPlay())return false;
        try{return TapTapCompliance.getAgeRange()==18;}
        catch(RuntimeException|LinkageError error){return false;}
    }
    private void dismiss(){
        if(panel!=null){panel.dismiss();panel=null;}
    }
    private AlertDialog.Builder prompt(String text){
        dismiss();
        return new AlertDialog.Builder(host).setTitle("纸飞机运动会").setMessage(text)
            .setCancelable(false).setNegativeButton("退出游戏",(d,i)->host.finish());
    }
    private void waitFor(String text){
        if(!inactive())panel=prompt(text).show();
    }
    private int dp(int n){return Math.round(host.getResources().getDisplayMetrics().density*n);}
    private void signInPanel(String text){
        if(inactive()||!ready)return;
        // One scrollable custom view: on short landscape screens AlertDialog can measure
        // its custom panel to zero when a separate message panel takes all the height.
        dismiss();
        LinearLayout box=new LinearLayout(host);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER_HORIZONTAL);
        box.setPadding(dp(16),dp(16),dp(16),dp(12));
        ImageButton signIn=new ImageButton(host);
        signIn.setBackground(null);
        signIn.setPadding(0,0,0,0);
        signIn.setImageResource(R.drawable.tap_sign_in);
        signIn.setContentDescription("TapTap 登录");
        signIn.setScaleType(ImageView.ScaleType.FIT_CENTER);
        signIn.setAdjustViewBounds(true);
        signIn.setMaxWidth(dp(270));
        signIn.setOnClickListener(v->login());
        box.addView(signIn,ViewGroup.LayoutParams.WRAP_CONTENT,dp(54));
        TextView hint=new TextView(host);
        hint.setPadding(dp(5),dp(10),dp(5),dp(4));
        hint.setTextSize(15);
        hint.setLineSpacing(dp(3),1f);
        hint.setTextColor(0xff193e54);
        hint.setText(text);
        box.addView(hint,ViewGroup.LayoutParams.MATCH_PARENT,ViewGroup.LayoutParams.WRAP_CONTENT);
        ScrollView scroll=new ScrollView(host);scroll.addView(box);
        panel=new AlertDialog.Builder(host).setTitle("纸飞机运动会")
            .setView(scroll).setCancelable(false)
            .setNegativeButton("退出游戏",(d,i)->host.finish())
            .setNeutralButton("隐私政策",null).show();
        panel.getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener(v->fullPolicy());
    }
    void begin(){
        if(inactive()||initListener!=null||ready)return;
        waitFor("正在连接 TapTap…");
        initListener=new TapInitCallback(){
            @Override public void onInitSuccess(){main.post(()->initialized(this));}
            @Override public void onInitFail(int code,String message){main.post(()->initializationFailed(this,code));}
        };
        final TapInitCallback expected=initListener;
        try{
            if(!initStarted){
                TapTapSdkOptions o=new TapTapSdkOptions(BuildConfig.TAP_ID,BuildConfig.TAP_CLIENT_TOKEN,TapTapRegion.CN);
                o.setGameVersion(BuildConfig.VERSION_NAME);o.setEnableLog(false);
                TapTapSdk.init(host.getApplicationContext(),o,new TapTapComplianceOptions(true,BuildConfig.ADN_READY));
                initStarted=true;
            }
            // 4.11.3 replays the latest init result. Start the new session before subscribing
            // so a stored failure from the preceding session cannot win a retry.
            TapTapSdk.addInitCallback(expected);
            main.postDelayed(()->{
                if(!inactive()&&initListener==expected)
                    panel=prompt("尚未收到 TapTap 连接结果。请检查网络后重新连接。"+Startup.note("I-00"))
                        .setPositiveButton("重新连接",(d,i)->{
                            if(inactive()||initListener!=expected)return;
                            clearListener();initStarted=false;begin();
                        }).show();
            },Startup.INIT_SLOW);
        }catch(RuntimeException|LinkageError ex){initializationFailed(expected,ex instanceof LinkageError?-2:-1);}
    }
    private void clearListener(){
        TapInitCallback callback=initListener;initListener=null;
        if(callback!=null)try{TapTapSdk.removeInitCallback(callback);}catch(RuntimeException|LinkageError ignored){}
    }
    private void initializationFailed(TapInitCallback listener,int code){
        if(inactive()||listener!=initListener)return;
        clearListener();gate.lock();host.lockGame();
        initStarted=false;
        String detail=code==1001?"应用配置校验失败，请联系开发者核对安卓包名和签名。":
            code==1000?"TapTap 启动参数无效，请联系开发者。":
            code==-2?"设备未能加载 TapTap 组件，请确认安装包完整。":
            "暂时无法连接 TapTap，请检查网络后重试。";
        panel=prompt(detail+Startup.note("I-"+code)+"\n"+BuildConfig.CONTACT)
            .setPositiveButton("重试",(d,i)->begin()).show();
    }
    private void initialized(TapInitCallback listener){
        if(inactive()||listener!=initListener)return;
        clearListener();ready=true;
        try{
            TapTapAccount cached=TapTapLogin.getCurrentTapAccount();
            if(cached!=null){verify(gate.login(),cached);return;}
        }catch(RuntimeException|LinkageError ignored){logout();}
        signInPanel("使用 TapTap 登录并完成实名和防沉迷校验后，即可开始飞行。");
    }
    private void login(){
        if(inactive()||!ready)return;
        final long attempt=gate.login();
        if(attempt<0)return;
        awaitingLogin=attempt;
        waitFor("请在 TapTap 完成授权，完成后回到游戏。");
        try{
            TapTapLogin.loginWithScopes(host,new String[]{"basic_info"},new TapTapCallback<TapTapAccount>(){
                @Override public void onSuccess(TapTapAccount a){main.post(()->verify(attempt,a));}
                @Override public void onCancel(){main.post(()->failure(attempt,"已取消登录。"));}
                @Override public void onFail(TapTapException e){main.post(()->loginError(attempt,e));}
            });
            main.postDelayed(()->{
                if(inactive()||!gate.loggingIn(attempt))return;
                panel=prompt("未收到登录结果。已在 TapTap 授权的玩家可以重新检查登录状态。"+Startup.note("L-00"))
                   .setPositiveButton("检查登录状态",(d,i)->recoverLogin(attempt))
                   .setNeutralButton("返回登录",(d,i)->failure(attempt,"请重新授权登录。")).show();
            },Startup.LOGIN_SLOW);
        }catch(RuntimeException|LinkageError e){loginError(attempt,e);}
    }
    // Some launchers resume the calling Activity before the authorization callback.
    // A valid SDK account still has to pass compliance. No result is inferred from resume.
    void resumed(){
        final long pending=awaitingLogin;
        if(inactive()||pending<0||!gate.loggingIn(pending))return;
        main.postDelayed(()->{
            if(inactive()||!gate.loggingIn(pending))return;
            try{
                TapTapAccount current=TapTapLogin.getCurrentTapAccount();
                if(current!=null)verify(pending,current);
            }catch(RuntimeException|LinkageError ignored){ /* original callback or manual retry */ }
        },1200);
    }
    private void recoverLogin(long attempt){
        if(inactive()||!gate.loggingIn(attempt))return;
        try{
            TapTapAccount current=TapTapLogin.getCurrentTapAccount();
            if(current!=null){verify(attempt,current);return;}
        }catch(RuntimeException|LinkageError e){loginError(attempt,e);return;}
        failure(attempt,"未查到有效登录。请重新授权。"+Startup.note("L-00"));
    }
    private void loginError(long attempt,Throwable error){
        String code=Startup.loginCode(error);
        failure(attempt,Startup.loginHint(code)+Startup.note(code));
    }
    private void failure(long attempt,String message){
        if(inactive()||!gate.loggingIn(attempt))return;
        closeSession(true);
        signInPanel(message);
    }
    private void verify(final long attempt,TapTapAccount a){
        if(inactive()||!gate.loggingIn(attempt))return;
        String id=a==null?null:a.getOpenId();
        if(id==null||id.trim().isEmpty()){
            failure(attempt,"登录凭据已失效，请重新授权。");return;
        }
        if(!gate.verify(attempt))return;
        awaitingLogin=-1;
        waitFor("正在核实实名状态和可用游戏时间…");
        compliance=new TapTapComplianceCallback(){
            @Override public void onComplianceResult(int code,Map<String,? extends Object> ignored){
                main.post(()->result(attempt,code));
            }
        };
        try{
            TapTapCompliance.registerComplianceCallback(compliance);
            TapTapCompliance.startup(host,id);
            main.postDelayed(()->showSlowCheck(attempt),Startup.CHECK_SLOW);
        }catch(RuntimeException|LinkageError e){result(attempt,1200);}
    }
    private void showSlowCheck(long attempt){
        if(inactive()||!gate.checking(attempt))return;
        panel=prompt("实名认证尚未返回结果。可以继续等待，或结束本次认证后重新登录。"+Startup.note("C-00"))
            .setPositiveButton("继续等待",(d,i)->{
                if(inactive()||!gate.checking(attempt))return;
                waitFor("正在等待实名认证结果…");
                main.postDelayed(()->showSlowCheck(attempt),Startup.CHECK_SLOW);
            }).setNeutralButton("返回登录",(d,i)->{
                if(inactive()||!gate.checking(attempt))return;
                closeSession(true);signInPanel("已退出本次认证，请重新登录。");
            }).show();
    }
    private void result(long attempt,int code){
        if(inactive()||!gate.current(attempt))return;
        if(gate.accept(attempt,code)){dismiss();host.startGame();return;}
        if(code==500)return; // Duplicate success; never start a second game.
        closeSession(true);
        String message;
        switch(code){
            case 1000:case 1001:case 9001:message="已退出当前登录，请重新登录。";break;
            case 1030:message="当前不在允许的游戏时段，请休息一下。";break;
            case 1050:message="可用游戏时间已用完，今天先休息吧。";break;
            case 1100:message="当前账号未达到游戏的年龄要求。";break;
            case 1200:message="认证服务无法验证应用或网络连接。请切换网络重试，仍失败请联系开发者。";break;
            case 9002:message="实名认证尚未完成，请重新登录后完成认证。";break;
            default:message="未通过认证，暂时不能进入游戏。";
        }
        signInPanel(message+Startup.note("C-"+code));
    }
    void account(){
        if(!mayPlay())return;
        dismiss();
        panel=new AlertDialog.Builder(host).setTitle("退出 TapTap 登录")
            .setMessage("退出后需要重新登录和认证。此设备上的机库和成绩仍保留，其他登录账号也能查看。如需私密保存，请先导出机库并移除本地副本。")
            .setNegativeButton("取消",null).setPositiveButton("退出登录",(d,i)->{
                if(!mayPlay())return;
                closeSession(true);
                signInPanel("已退出游戏账号。使用 TapTap 登录后可继续飞行。");
            }).show();
    }
    private void logout(){
        try{TapTapLogin.logout();}catch(RuntimeException|LinkageError ignored){}
    }
    private void closeSession(boolean clearAccount){
        if(document!=null){document.dismiss();document=null;}
        awaitingLogin=-1;
        gate.lock();host.lockGame();
        TapTapComplianceCallback old=compliance;compliance=null;
        if(old!=null){
            try{TapTapCompliance.unregisterComplianceCallback(old);}catch(RuntimeException|LinkageError ignored){}
            try{TapTapCompliance.exit();}catch(RuntimeException|LinkageError ignored){}
        }
        if(clearAccount&&ready)logout();
    }
    void dispose(){end(false);}
    void stop(){end(true);}
    private void end(boolean clearAccount){
        if(stopped)return;
        stopped=true;gate.dispose();dismiss();clearListener();
        main.removeCallbacksAndMessages(null);closeSession(clearAccount);ready=false;
    }
}
