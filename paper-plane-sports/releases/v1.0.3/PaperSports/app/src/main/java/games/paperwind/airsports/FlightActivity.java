package games.paperwind.airsports;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.*;
import android.graphics.*;
import android.net.Uri;
import android.os.*;
import android.util.AtomicFile;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;
import org.json.JSONObject;

public final class FlightActivity extends Activity {
    static final String ROOT="https://appassets.androidplatform.net/assets/";
    static final int PICK=42, WRITE=43;
    static final int MAX=18_000_000;
    final ExecutorService io=Executors.newSingleThreadExecutor();
    private ValueCallback<Uri[]> picker;
    private byte[] pending;
    private SharedPreferences prefs;
    private WebView game;
    private final Handler startup=new Handler(Looper.getMainLooper());
    private boolean hasHome;
    private TextView starting;
    private int rendererEpoch;
    private AlertDialog notice,recover;
    private Access access;
    private RewardVideo video;
    private volatile boolean canRequest;
    boolean rewardForeground(){
        return authorized && !background && !isDestroyed() && !isFinishing() && access.rewardEligible();
    }
    private void showReward(int epoch,String id,String spot,int amount){
        if(epoch!=rendererEpoch || game==null || !authorized || !RewardFlow.allowed(id,spot,amount))return;
        if(!rewardForeground() || !hasHome){replyReward(epoch,id,"fail");return;}
        try{
            if(video==null)video=new RewardVideo(this);
            video.request(spot,amount,outcome->replyReward(epoch,id,outcome));
        }catch(RuntimeException|LinkageError error){
            if(video!=null){video.dispose();video=null;}
            replyReward(epoch,id,"fail");
        }
    }
    private void replyReward(int epoch,String id,String outcome){
        if(epoch!=rendererEpoch || game==null || !authorized || !access.mayPlay())return;
        if("ok".equals(outcome) && !access.rewardEligible())outcome="fail";
        game.evaluateJavascript("window.paperReward && window.paperReward("+JSONObject.quote(id)+","+JSONObject.quote(outcome)+")",null);
    }
    private FrameLayout container;
    private long backAt;
    private boolean background;
    private volatile boolean authorized;
    private int inDp(int dp){return Math.round(getResources().getDisplayMetrics().density*dp);}
    void say(String text){Toast.makeText(this,text,Toast.LENGTH_SHORT).show();}
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(14,84,145));
        getWindow().setNavigationBarColor(Color.rgb(14,84,145));
        container=new FrameLayout(this);
        container.setBackgroundColor(Color.rgb(21,125,192));
        ImageView sky=new ImageView(this);
        try(InputStream in=getAssets().open("art/portrait.webp")){
            sky.setImageBitmap(BitmapFactory.decodeStream(in));
        }catch(IOException ignored){}
        sky.setScaleType(ImageView.ScaleType.CENTER_CROP);
        container.addView(sky,-1,-1);
        container.setOnApplyWindowInsetsListener((v,i)->{
            int left=0,right=0,top=0,bottom=0;
            if(Build.VERSION.SDK_INT>=28&&i.getDisplayCutout()!=null){
                DisplayCutout cut=i.getDisplayCutout();
                left=cut.getSafeInsetLeft();right=cut.getSafeInsetRight();
                top=cut.getSafeInsetTop();bottom=cut.getSafeInsetBottom();
            }
            if(Build.VERSION.SDK_INT>=30){
                Insets bars=i.getInsets(WindowInsets.Type.systemBars());
                left=Math.max(left,bars.left);right=Math.max(right,bars.right);
                top=Math.max(top,bars.top);bottom=Math.max(bottom,bars.bottom);
            }
            if(Build.VERSION.SDK_INT>=30 && i.isVisible(WindowInsets.Type.ime()))
                bottom=Math.max(bottom,i.getInsets(WindowInsets.Type.ime()).bottom);
            v.setPadding(left,top,right,bottom);
            return i;
        });
        setContentView(container);
        prefs=getSharedPreferences("paper.policy",MODE_PRIVATE);
        access=new Access(this);
        immersive();
        if(access.version().equals(prefs.getString("consent","")))access.begin();
        else privacy(true);
    }
    private void immersive(){
        if(Build.VERSION.SDK_INT>=30){
            WindowInsetsController ctl=getWindow().getInsetsController();
            if(ctl!=null){
                ctl.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                ctl.hide(WindowInsets.Type.systemBars());
            }
        }else getWindow().getDecorView().setSystemUiVisibility(5894);
    }
    @Override public void onWindowFocusChanged(boolean focus){
        super.onWindowFocusChanged(focus); if(focus)immersive();
    }
    void privacy(boolean first){
        if(isFinishing()||isDestroyed()||notice!=null&&notice.isShowing())return;
        String body="欢迎来到纸飞机运动会\n\n"+access.extraPolicy()+
        "\n\n游戏在应用私有目录保存纸飞机、折痕、成绩、飞行币、签到日期、技能等级和偏好。每次哈气只需按住按钮，不会访问麦克风。\n\n"+
        "仅在你主动选择照片或机库文件时，才读取所选内容。图片在本机处理，纸面图案可能随飞机保存。请使用有权使用的图片，避免选择含有敏感信息的图片。\n\n"+
        "导出的机库可能包含照片图案和成绩，文件由你保管。如选择云盘，文件由你选择的服务处理。卸载或在系统设置中清除应用数据可移除本地记录，另存的备份需自行删除。\n\n"+
        "未成年人请在监护人指导下使用，未满十四周岁请先取得监护人同意。可在首页的飞行指南里重新查看说明、撤回同意。\n\n"+
        "抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。";
        AlertDialog.Builder b=new AlertDialog.Builder(this).setTitle("隐私与本机数据").setMessage(body);
        if(first)b.setCancelable(false).setPositiveButton("同意并继续",(d,w)->{
            prefs.edit().putString("consent",access.version()).apply(); access.begin();
        }).setNegativeButton("不同意并退出",(d,w)->finish());
        else b.setPositiveButton("我知道了",null).setNegativeButton("撤回同意并退出",(d,w)->{
            prefs.edit().clear().apply();access.stop();finish();
        });
        notice=b.create();
        if(access.version().startsWith("store-")){
            notice.setButton(AlertDialog.BUTTON_NEUTRAL,"完整隐私政策",(DialogInterface.OnClickListener)null);
            notice.setOnShowListener(x->notice.getButton(AlertDialog.BUTTON_NEUTRAL).setOnClickListener(v->access.fullPolicy()));
        }
        notice.show();
    }
    private static String mime(String path){
        if(path.endsWith(".webp"))return "image/webp";
        if(path.endsWith(".js"))return "application/javascript";
        if(path.endsWith(".css"))return "text/css";
        if(path.endsWith(".html"))return "text/html";
        return "text/plain";
    }
    private static WebResourceResponse blocked(){
        return new WebResourceResponse("text/plain","utf-8",403,"Blocked",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
    }
    private final class LocalFiles extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest req){
            return !req.getUrl().toString().equals(ROOT+"index.html");
        }
        @Override public WebResourceResponse shouldInterceptRequest(WebView w,WebResourceRequest req){
            String url=req.getUrl().toString();
            if(!url.startsWith(ROOT)||!req.getMethod().equals("GET"))return blocked();
            String path=url.substring(ROOT.length());
            if(!path.matches("(art/)?[A-Za-z0-9_-]+\\.(webp|js|css|html|txt)"))return blocked();
            try{
                WebResourceResponse r=new WebResourceResponse(mime(path),path.endsWith(".webp")?null:"utf-8",getAssets().open(path));
                r.setResponseHeaders(Collections.singletonMap("Cache-Control","no-store"));
                return r;
            }catch(IOException e){return blocked();}
        }
        @Override public void onReceivedError(WebView w,WebResourceRequest req,WebResourceError error){
            if(req.isForMainFrame()&&w==game)
                startup.post(()->{if(w==game&&!hasHome)loadError("W-02");});
        }
        @Override public boolean onRenderProcessGone(WebView w,RenderProcessGoneDetail detail){
            if(game==w){
                // No further calls into a dead renderer except removal and destruction.
                container.removeView(w);game=null;w.destroy();
                loadError("W-04");
            }
            return true;
        }
    }
    private final class Files extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView w,ValueCallback<Uri[]> cb,FileChooserParams p){
            if(!authorized||game!=w)return false;
            if(picker!=null)picker.onReceiveValue(null);
            picker=cb;
            boolean image=Arrays.toString(p.getAcceptTypes()).contains("image/");
            Intent choose=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
              .setType(image?"image/*":"*/*").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            if(!image)choose.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"application/json","text/json","text/plain","application/octet-stream"});
            try{startActivityForResult(choose,PICK);}
            catch(RuntimeException e){picker=null;cb.onReceiveValue(null);say("系统文件选择器不可用");}
            return true;
        }
        @Override public void onPermissionRequest(PermissionRequest p){p.deny();}
    }
    @Override protected void onActivityResult(int code,int status,Intent data){
        super.onActivityResult(code,status,data);
        Uri u=(status==RESULT_OK&&data!=null)?data.getData():null;
        if(u!=null&&!"content".equals(u.getScheme()))u=null;
        final Uri dest=u;
        if(code==PICK&&picker!=null){
            ValueCallback<Uri[]> done=picker;picker=null;
            done.onReceiveValue(u==null?null:new Uri[]{u});
        }
        if(code==WRITE&&pending!=null){
            final byte[] bytes=pending; pending=null;
            if(u!=null)io.execute(()->{
                try(OutputStream out=getContentResolver().openOutputStream(dest,"wt")){
                    if(out==null)throw new IOException();
                    out.write(bytes);out.flush();
                }catch(Exception e){runOnUiThread(()->say("导出未完成，请尝试其他目录"));return;}
                runOnUiThread(()->say("机库已导出"));
            });
        }
    }
    final class Bridge {
        private final int epoch=rendererEpoch;
        @JavascriptInterface public void homeReady(){
            runOnUiThread(()->{
                if(authorized&&access.mayPlay()&&epoch==rendererEpoch&&game!=null){
                    hasHome=true;
                    endLoading();
                }
            });
        }
        final AtomicFile file=new AtomicFile(new File(getFilesDir(),"hangar-v1.json"));
        @JavascriptInterface public synchronized String load(){
            if(!authorized)return "";
            try{return new String(file.readFully(),StandardCharsets.UTF_8);}
            catch(IOException e){return "";}
        }
        @JavascriptInterface public synchronized boolean save(String raw){
            if(!authorized||raw==null||raw.length()>MAX)return false;
            FileOutputStream f=null;
            try{
                byte[] bytes=raw.getBytes(StandardCharsets.UTF_8);
                if(bytes.length>MAX||new JSONObject(raw).optJSONArray("hangar")==null)return false;
                f=file.startWrite();f.write(bytes);file.finishWrite(f);return true;
            }catch(Exception e){if(f!=null)file.failWrite(f);return false;}
        }
        @JavascriptInterface public boolean safeQuality(){
            boolean low=prefs.getBoolean("low",false);prefs.edit().remove("low").apply();return low;
        }
        @JavascriptInterface public int rewardMode(){
            return authorized&&canRequest?(BuildConfig.FLAVOR.equals("local")?2:1):0;
        }
        @JavascriptInterface public void reward(String id,String spot,int amount){
            if(!RewardFlow.allowed(id,spot,amount))return;
            runOnUiThread(()->showReward(epoch,id,spot,amount));
        }
        @JavascriptInterface public boolean tapEnabled(){return authorized&&access.version().startsWith("store-");}
        @JavascriptInterface public void account(){runOnUiThread(()->{if(authorized)access.account();});}
        @JavascriptInterface public void policy(){runOnUiThread(()->{if(authorized)privacy(false);});}
        @JavascriptInterface public void exportFleet(String raw){
            if(raw==null||raw.length()>MAX){runOnUiThread(()->say("备份超过容量限制"));return;}
            byte[] bytes=raw.getBytes(StandardCharsets.UTF_8);
            runOnUiThread(()->{
                if(!authorized||pending!=null)return;
                if(bytes.length>MAX){say("备份过大，请先精简机库");return;}
                pending=bytes;
                Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/json").putExtra(Intent.EXTRA_TITLE,"纸飞机机库.json");
                try{startActivityForResult(i,WRITE);}
                catch(RuntimeException e){pending=null;say("无法打开系统保存窗口");}
            });
        }
    }
    private void endLoading(){
        startup.removeCallbacksAndMessages(null);
        if(starting!=null){container.removeView(starting);starting=null;}
    }
    private void loadError(String code){
        if(!authorized||!access.mayPlay()||isFinishing()||isDestroyed())return;
        lockGame();
        String v="";
        try{
            android.content.pm.PackageInfo info=WebView.getCurrentWebViewPackage();
            if(info!=null&&info.versionName!=null)v="  ·  WebView "+info.versionName;
        }catch(RuntimeException|LinkageError ignored){}
        String detail="W-01".equals(code)?"请在系统设置中启用或更新 Android 系统 WebView 组件。":
            "W-04".equals(code)?"画面渲染中断，请关闭其他大型应用后再试。":
            "游戏首页没有正常加载。可使用兼容模式重试，并检查系统 WebView 是否需要更新。";
        recover=new AlertDialog.Builder(this).setTitle("暂时无法打开游戏")
            .setMessage(detail+"\n机库和成绩会保留。\n\n反馈码 "+code+"  ·  安卓 "+Build.VERSION.SDK_INT+v)
            .setPositiveButton("兼容模式重试",(d,i)->{
                if(!isFinishing()&&!isDestroyed()&&access.mayPlay()){
                    prefs.edit().putBoolean("low",true).apply();
                    startGame();
                }
            }).setNegativeButton("退出",(d,i)->finish()).setCancelable(false).show();
    }
    @SuppressWarnings("SetJavaScriptEnabled")
    void startGame(){
        if(isFinishing()||isDestroyed()||game!=null||!access.mayPlay())return;
        canRequest=access.rewardEligible();authorized=true;hasHome=false;
        final int current=++rendererEpoch;
        try{
            boolean low=prefs.getBoolean("low",false);
            WebView.setWebContentsDebuggingEnabled(false);
            game=new WebView(this);
            if(low)game.setLayerType(View.LAYER_TYPE_SOFTWARE,null);
            prepareGame();
            if(game==null||!authorized||current!=rendererEpoch||hasHome)return;
            starting=new TextView(this);
            starting.setText("正在打开机库…");
            starting.setTextSize(15);starting.setTextColor(Color.WHITE);
            starting.setBackgroundColor(Color.rgb(17,97,142));starting.setGravity(Gravity.CENTER);
            FrameLayout.LayoutParams label=new FrameLayout.LayoutParams(-1,inDp(46),Gravity.BOTTOM);
            container.addView(starting,label);
            startup.postDelayed(()->{
                if(authorized&&!hasHome&&current==rendererEpoch&&game!=null)loadError("W-03");
            },30000);
        }catch(RuntimeException|LinkageError failed){loadError("W-01");}
    }
    @SuppressWarnings("SetJavaScriptEnabled")
    private void prepareGame(){
        game.setBackgroundColor(Color.TRANSPARENT);
        WebSettings s=game.getSettings();
        s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setGeolocationEnabled(false);s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setSupportMultipleWindows(false);s.setTextZoom(100);s.setSupportZoom(false);
        game.setWebViewClient(new LocalFiles());game.setWebChromeClient(new Files());
        game.addJavascriptInterface(new Bridge(),"PaperDevice");
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        container.addView(game,-1,-1);game.loadUrl(ROOT+"index.html");
        game.requestFocus();
        if(background)game.onPause();
    }
    void lockGame(){
        rendererEpoch++;hasHome=false;endLoading();
        authorized=false;canRequest=false;
        if(video!=null){video.dispose();video=null;}
        if(notice!=null){notice.dismiss();notice=null;}
        if(recover!=null){recover.dismiss();recover=null;}
        if(picker!=null){picker.onReceiveValue(null);picker=null;}
        pending=null;backAt=0;
        if(game!=null){WebView view=game;game=null;container.removeView(view);
            try{view.onPause();view.removeJavascriptInterface("PaperDevice");}catch(RuntimeException ignored){}
            try{view.destroy();}catch(RuntimeException ignored){}
        }
    }
    @Override public void onBackPressed(){
        if(game==null){finish();return;}
        WebView caller=game;
        game.evaluateJavascript("typeof androidBack==='function' && androidBack()",r->{
            if(game!=caller||!authorized||"true".equals(r)||isFinishing())return;
            long now=SystemClock.elapsedRealtime();
            if(backAt!=0&&now-backAt<1900)finish();else{backAt=now;say("再按一次返回退出游戏");}
        });
    }
    @Override protected void onPause(){
        background=true;
        if(game!=null){game.evaluateJavascript("window.paperPause && window.paperPause()",null);game.onPause();}
        super.onPause();
    }
    @Override protected void onResume(){
        super.onResume();background=false;
        if(access!=null)access.resumed();
        if(game!=null&&access.mayPlay()){game.onResume();game.evaluateJavascript("window.paperResume && window.paperResume()",null);}
    }
    @Override protected void onDestroy(){
        lockGame();
        access.dispose();io.shutdown();
        super.onDestroy();
    }
}
