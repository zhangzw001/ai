package games.paperwind.airsports;
import static games.paperwind.airsports.RewardFlow.Result.*;
public final class RewardFlowTest {
    private static int count;
    static void check(boolean ok){if(!ok)throw new AssertionError("ad check "+count);count++;}
    public static void main(String[] args){
        check(RewardFlow.allowed("abc-5","coins",1));
        check(RewardFlow.allowed("abc-5","pilot",1));
        check(RewardFlow.allowed("abc-5","skin",1));
        check(!RewardFlow.allowed("x","pilot",7));
        check(!RewardFlow.allowed("x","coins",-1));
        check(!RewardFlow.allowed("x","coins",Integer.MAX_VALUE));
        check(!RewardFlow.allowed("x","other",1));
        check(!RewardFlow.allowed("x')","coins",1));
        check(!RewardFlow.allowed("","skin",1));
        check(!RewardFlow.allowed("x",null,1));
        for(boolean closeFirst:new boolean[]{true,false}){
            RewardFlow f=new RewardFlow();
            check((closeFirst?f.close():f.verify(true))==PENDING);
            check((closeFirst?f.close():f.verify(true))==PENDING);
            check((closeFirst?f.verify(true):f.close())==OK);
            check(f.timeout()==OK);
            check(f.error()==OK);
        }
        for(int exit=0;exit<4;exit++){
            for(int before=0;before<3;before++){
                RewardFlow f=new RewardFlow();
                if(before==1)check(f.close()==PENDING);
                if(before==2)check(f.verify(true)==PENDING);
                RewardFlow.Result outcome=exit==0?f.skip():exit==1?f.error():exit==2?f.timeout():f.verify(false);
                check(outcome!=OK&&outcome!=PENDING);
                check(f.close()==outcome);
                check(f.verify(true)==outcome);
            }
        }
        System.out.println("Reward flow assertions: "+count);
    }
}
