function enter(pi) {
    if (pi.getMapId() != 900020100 || !pi.isQuestStarted(22005)) return false;
    pi.playPortalSound();
    pi.warp(900090102, 0);
    return true;
}
