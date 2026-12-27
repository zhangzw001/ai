package games.paperwind.airsports;

public final class StartupTest {
    static int n;
    static void check(boolean ok){n++;if(!ok)throw new AssertionError("case "+n);}
    public static void main(String[] args){
        String[][] cases={
            {"signature not match","L-02"},{"SIGNATURE MISMATCH","L-02"},{"包名不一致","L-02"},
            {"暂无测试资格或不在测试期间","L-03"},{"state not equal","L-04"},
            {"Chain validation failed","L-05"},{"missing WebView","L-06"},
            {"application id is empty","L-07"},{"network error","L-08"},{"unknown","L-01"}
        };
        for(String[] c:cases){
            String code=Startup.loginCode(new RuntimeException("outer",new Throwable(c[0]+" sensitive-sentinel")));
            check(code.equals(c[1]));
            check(!Startup.loginHint(code).contains("sentinel"));
        }
        check(Startup.loginCode(new UnsatisfiedLinkError("bad ABI")).equals("L-09"));
        check(Startup.loginCode(null).equals("L-01"));
        Gate g=new Gate();
        long a=g.login();check(g.loggingIn(a));check(!g.checking(a));check(!g.playing());
        check(g.verify(a));check(g.checking(a));check(!g.loggingIn(a));check(!g.verify(a));
        g.lock();check(!g.checking(a));check(!g.accept(a,500));
        long b=g.login();check(!g.verify(a));check(g.verify(b));check(g.checking(b));
        check(!g.accept(a,500));check(g.checking(b));check(!g.playing());check(g.accept(b,500));
        check(!g.checking(b));check(g.playing());check(!g.accept(b,500));check(g.playing());
        check(!g.accept(b,1050));check(!g.playing());check(!g.accept(b,500));
        g.dispose();check(g.login()<0);
        System.out.println(n+" startup and redaction checks passed");
    }
}
