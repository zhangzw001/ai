package games.paperwind.airsports;

/** One ad, one terminal result. No SDK objects or player identifiers. */
final class RewardFlow {
    enum Result { PENDING, OK, CANCEL, FAIL, TIMEOUT }
    private boolean closed, verified;
    private Result result=Result.PENDING;

    static boolean allowed(String id, String placement, int amount){
        if(id==null || !id.matches("[a-z0-9-]{1,64}"))return false;
        if("coins".equals(placement))return amount>0 && amount<=100000;
        return ("pilot".equals(placement)||"skin".equals(placement)) && amount==1;
    }
    Result verify(boolean accepted){
        if(!accepted)return finish(Result.FAIL);
        verified=true;
        return closed?finish(Result.OK):result;
    }
    Result close(){
        closed=true;
        return verified?finish(Result.OK):result;
    }
    Result skip(){return finish(Result.CANCEL);}
    Result error(){return finish(Result.FAIL);}
    Result timeout(){return finish(Result.TIMEOUT);}
    private Result finish(Result next){
        if(result==Result.PENDING)result=next;
        return result;
    }
}
