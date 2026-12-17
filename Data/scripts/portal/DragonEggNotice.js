//Author: kevintjuh93

function enter(pi) {
    pi.blockPortal();
    if (pi.getMapId() != 900020110 || !pi.isQuestStarted(22005)) return false;
    if (pi.containsAreaInfo(22014, "egg=o")) {
        return false;
    }
    pi.updateAreaInfo(22014, "egg=o;mo30=o;mo40=o;mo41=o;mo50=o;mo42=o;mo60=o");
    pi.setQuestProgress(22005, "dragonEgg", "1");
    pi.sendImage("UI/tutorial/evan/8/0");
    return true;
}  
