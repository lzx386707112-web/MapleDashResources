//Author: kevintjuh93

function enter(pi) {
    pi.blockPortal();
    if (pi.getMapId() != 900020220 || !pi.isQuestStarted(22005)) return false;
    if (pi.containsAreaInfo(22014, "mo60=o")) {
        return false;
    }
    pi.updateAreaInfo(22014, "mo30=o;mo40=o;mo41=o;mo50=o;mo42=o;mo60=o");
    pi.showInfo("Effect/OnUserEff.img/guideEffect/evanTutorial/evanBalloon60");
    pi.showIntro("Effect/Direction4.img/getDragonEgg/Scene" + pi.getPlayer().getGender());
    return true;
}  
