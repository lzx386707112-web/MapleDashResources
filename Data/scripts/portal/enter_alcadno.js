function enter(pi) {
    if (pi.getMapId() != 261000000) return false;
    if (pi.isQuestStarted(23270) && !pi.getQuestProgressInt(23270, "9300457")) pi.warp(926150000, 0);
    else if (pi.isQuestStarted(23270) || pi.isQuestStarted(23271) || pi.isQuestCompleted(23270) && !pi.isQuestCompleted(23271)) pi.warp(926150020, 0);
    else pi.warp(261000020, "out00");
    return true;
}
