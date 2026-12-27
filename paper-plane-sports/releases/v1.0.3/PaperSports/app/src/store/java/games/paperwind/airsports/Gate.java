package games.paperwind.airsports;

/** UI-thread state machine. Stale results cannot promote an old or revoked attempt. */
final class Gate {
    private enum Phase { LOCKED, LOGIN, CHECK, PLAY, DISPOSED }
    private Phase phase=Phase.LOCKED;
    private long generation;

    long login(){
        if(phase!=Phase.LOCKED)return -1L;
        phase=Phase.LOGIN;
        return ++generation;
    }
    boolean loggingIn(long attempt){return generation==attempt&&phase==Phase.LOGIN;}
    boolean verify(long attempt){
        if(!loggingIn(attempt))return false;
        phase=Phase.CHECK;
        return true;
    }
    boolean checking(long attempt){return generation==attempt&&phase==Phase.CHECK;}
    boolean current(long attempt){
        return generation==attempt&&(phase==Phase.CHECK||phase==Phase.PLAY);
    }
    boolean accept(long attempt,int code){
        if(!current(attempt))return false;
        if(code!=500){lock();return false;}
        if(phase!=Phase.CHECK)return false;
        phase=Phase.PLAY;
        return true;
    }
    boolean playing(){return phase==Phase.PLAY;}
    void lock(){
        generation++;
        if(phase!=Phase.DISPOSED)phase=Phase.LOCKED;
    }
    void dispose(){lock();phase=Phase.DISPOSED;}
}
