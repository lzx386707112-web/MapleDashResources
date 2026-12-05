function enter(pi) {
    if (pi.getMapId() != 410004110 || (pi.getQuestStatus(36828) != 1 || pi.getQuestProgress(36828, "guardCleared") != "1") && pi.getQuestStatus(36828) != 2) return false;
    pi.warp(410004111, "out00");
    return true;
}
