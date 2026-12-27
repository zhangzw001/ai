package studio.seabreeze.paperflight;
import android.app.Activity;
import android.webkit.*;
import android.os.Bundle;
public class Flight extends Activity {
 WebView web;
 protected void onCreate(Bundle state){
  super.onCreate(state);
  web=new WebView(this);
  setContentView(web);
  WebSettings settings=web.getSettings();
  settings.setJavaScriptEnabled(true);
  settings.setDomStorageEnabled(true);
  settings.setAllowFileAccess(false);
  settings.setAllowContentAccess(false);
  web.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest request){return true;}
  });
  web.loadUrl("file:///android_asset/index.html");
 }
 protected void onPause(){web.evaluateJavascript("if(window.document&&typeof mode!='undefined'&&mode==='fly')go('pause')",null);web.onPause();super.onPause();}
 protected void onResume(){super.onResume();web.onResume();}
 protected void onDestroy(){web.destroy();super.onDestroy();}
}
