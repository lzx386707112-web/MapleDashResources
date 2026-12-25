function enter(pi) {
    if (pi.getMapId() != 310010010 || !pi.isQuestStarted(23238) || pi.getQuestProgressInt(23238, "9300456") > 0) return false;
    pi.warp(931050200, 0);
    return true;
}
