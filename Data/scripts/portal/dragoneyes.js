function enter(pi) {
    if (pi.getMapId() != 900010200) return false;
    if (pi.isQuestCompleted(22012)) {
        return false;
    } else {
        pi.forceCompleteQuest(22012);
    }
    pi.blockPortal();
    pi.warp(900090101, 0);
    return true;
}
