function enter(pi) {
    if (pi.getMapId() != 310000000 || !pi.isQuestStarted(23120) || pi.getQuestProgressInt(23130, "waterFull")) return false;
    pi.getMap(931000410).resetFully();
    pi.warp(931000410, 0);
    return true;
}
