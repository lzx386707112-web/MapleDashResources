function enter(pi) {
    if (pi.getMapId() != 900020100 || !pi.isQuestStarted(22005)) return false;
    pi.playPortalSound();
    pi.warp(900020110, 0);
    return true;
}
