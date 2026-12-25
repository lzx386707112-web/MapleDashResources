function enter(pi) {
    if (pi.getMapId() != 310040200) return false;
    if (!pi.isQuestStarted(23266) && !pi.isQuestStarted(23267) && !pi.isQuestStarted(23268) && pi.getQuestStatus(23268) != 2) return false;
    pi.warp(310050000, "west00");
    return true;
}
