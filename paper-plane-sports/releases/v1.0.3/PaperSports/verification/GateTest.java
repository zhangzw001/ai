package games.paperwind.airsports;

/** No SDK, phone, user data, or network. Tests only our UI's callback rules. */
public final class GateTest {
    private static int checks;
    private static void require(boolean ok){
        ++checks;
        if(!ok)throw new AssertionError("Gate check "+checks);
    }
    public static void main(String[] args){
        Gate gate=new Gate();
        require(!gate.playing());
        require(!gate.accept(0,500));
        long first=gate.login();
        require(gate.login()<0);
        require(!gate.accept(first,500));
        gate.lock(); // Login cancelled
        require(!gate.verify(first));
        for(int deny:new int[]{1000,1001,1030,1050,1100,1200,9001,9002,-3,0,9999}){
            for(boolean inGame:new boolean[]{false,true}){
                long id=gate.login();
                require(gate.loggingIn(id));
                require(!gate.verify(first));
                require(!gate.playing());
                require(gate.verify(id));
                require(!gate.verify(id));
                require(!gate.accept(first,500));
                require(!gate.playing());
                if(inGame){
                    require(gate.accept(id,500));
                    require(!gate.accept(id,500));
                    require(gate.playing());
                    require(!gate.accept(first,deny));
                    require(gate.playing());
                }
                require(!gate.accept(id,deny));
                require(!gate.playing());
                require(!gate.accept(id,500));
                require(!gate.playing());
                first=id;
            }
        }
        long id=gate.login();
        require(gate.verify(id));require(gate.accept(id,500));
        gate.dispose();
        require(!gate.playing());
        require(!gate.accept(id,500));require(gate.login()<0);
        gate.lock();require(gate.login()<0);
        System.out.println(checks+" checks passed. Stale, duplicate and denied callbacks stayed closed.");
    }
}
