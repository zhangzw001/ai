package games.paperwind.airsports;

import android.app.AlertDialog;
import android.os.Handler;
import android.os.Looper;
import android.widget.ProgressBar;
import android.widget.LinearLayout;
import android.widget.TextView;
import java.util.function.Consumer;

/** Isolated, offline APK. This class is not in the store source set. */
final class RewardVideo {
    private final FlightActivity host;
    private final Handler main=new Handler(Looper.getMainLooper());
    private AlertDialog panel;
    private Consumer<String> callback;
    RewardVideo(FlightActivity host){this.host=host;}
    void request(String spot,int amount,Consumer<String> response){
        if(callback!=null){response.accept("fail");return;}
        callback=response;
        String prize="coins".equals(spot)?"再得 "+amount+" 枚飞行币":"pilot".equals(spot)?"高级飞行员试飞 1 次":"永久解锁「星河」涂装";
        panel=new AlertDialog.Builder(host).setTitle("奖励演示 · "+prize)
            .setMessage("这里不播放真实广告。模拟看完后发奖，也可以提前关闭或测试加载失败。")
            .setPositiveButton("开始 3 秒演示",(d,i)->play())
            .setNeutralButton("模拟失败",(d,i)->finish("fail"))
            .setNegativeButton("取消",(d,i)->finish("cancel"))
            .setOnCancelListener(d->finish("cancel")).show();
    }
    private void play(){
        if(callback==null)return;
        LinearLayout box=new LinearLayout(host);
        box.setOrientation(LinearLayout.VERTICAL);
        int pad=Math.round(24*host.getResources().getDisplayMetrics().density);
        box.setPadding(pad,pad,pad,pad);
        TextView text=new TextView(host);text.setTextSize(17);
        text.setText("本地演示，不产生广告收益");
        box.addView(text);
        ProgressBar bar=new ProgressBar(host,null,android.R.attr.progressBarStyleHorizontal);
        bar.setMax(30);box.addView(bar,-1,pad);
        panel=new AlertDialog.Builder(host).setTitle("正在模拟观看").setView(box)
            .setNegativeButton("提前关闭",(d,i)->finish("cancel"))
            .setOnCancelListener(d->finish("cancel")).show();
        main.postDelayed(new Runnable(){
            int tick;
            public void run(){
                if(callback==null)return;
                if(!host.rewardForeground()){finish("cancel");return;}
                bar.setProgress(++tick);
                if(tick==30)finish("ok");else main.postDelayed(this,100);
            }
        },100);
    }
    private void finish(String result){
        Consumer<String> reply=callback;
        dispose();
        if(reply!=null)reply.accept(result);
    }
    void dispose(){
        callback=null;main.removeCallbacksAndMessages(null);
        if(panel!=null){panel.dismiss();panel=null;}
    }
}
