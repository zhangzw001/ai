package games.paperwind.airsports;

import java.util.Locale;

/** No raw SDK messages, identifiers or server responses reach the UI or app logs. */
final class Startup {
    private Startup(){}
    static final long INIT_SLOW=25_000L, LOGIN_SLOW=75_000L, CHECK_SLOW=60_000L;
    static String loginCode(Throwable error){
        for(int i=0;error!=null && i<4;i++,error=error.getCause()){
            String s=String.valueOf(error.getMessage()).toLowerCase(Locale.ROOT);
            if(s.contains("signature not match") || s.contains("signature mismatch") ||
               s.contains("签名") || s.contains("package name") || s.contains("包名"))return "L-02";
            if(s.contains("测试资格")||s.contains("测试期间")||s.contains("whitelist"))return "L-03";
            if(s.contains("state not equal")||s.contains("state mismatch"))return "L-04";
            if(s.contains("certificate")||s.contains("sslhandshake")||s.contains("chain validation"))return "L-05";
            if(s.contains("webview")||s.contains("web view"))return "L-06";
            if(s.contains("application id is empty")||s.contains("client_id")||s.contains("client id")
               ||s.contains("not initialized")||s.contains("clientid")||s.contains("未开通"))return "L-07";
            if(s.contains("timeout")||s.contains("timed out")||s.contains("network")||s.contains("connect")||
               s.contains("resolve host")||s.contains("网络"))return "L-08";
            if(error instanceof LinkageError)return "L-09";
        }
        return "L-01";
    }
    static String loginHint(String code){
        switch(code){
            case "L-02":return "应用包名或签名未通过校验，请将此提示反馈给开发者。";
            case "L-03":return "当前账号没有本次测试资格，请核对测试时间和参与账号。";
            case "L-04":return "授权状态不一致，请开启自动设置时间、更新 TapTap 后重新登录。";
            case "L-05":return "安全连接失败，请检查系统时间和网络后重试。";
            case "L-06":return "授权页面无法打开，请启用或更新 Android 系统 WebView 后重试。";
            case "L-07":return "未能取得登录服务配置，请将此提示反馈给开发者。";
            case "L-08":return "无法连接登录服务，请切换网络重试。";
            case "L-09":return "登录组件无法加载，请使用最新的完整安装包。";
            default:return "未能完成 TapTap 授权。请更新 TapTap 或切换网络后重试。";
        }
    }
    static String note(String code){
        return "\n\n反馈码 "+code+"  ·  版本 "+BuildConfig.VERSION_NAME;
    }
}
