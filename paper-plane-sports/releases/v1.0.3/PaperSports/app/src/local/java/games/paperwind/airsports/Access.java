package games.paperwind.airsports;

/** Local evaluation only. The store build compiles a separate mandatory TapTap gate. */
final class Access {
    final FlightActivity host;
    Access(FlightActivity host) { this.host=host; }
    String extraPolicy(){ return "本机奖励演示版 · 不联网，不含真实广告、账号或支付服务。选择标有「演示」的按钮，可测试完整观看、提前关闭和加载失败。奖励仅在此测试版保存。"; }
    String version(){ return "local-v1"; }
    boolean rewardEligible(){return true;}
    boolean mayPlay(){return true;}
    void account(){}
    void begin(){ host.startGame(); }
    void resumed(){}
    void stop(){}
    void dispose(){}
    void fullPolicy(){}
}
