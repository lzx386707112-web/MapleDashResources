function enter(pi) {
    if (pi.getMapId() != 310050100 || pi.getJobId() != 3210 || pi.getQuestStatus(23033) != 1) return false;
    pi.warp(931000200, 0);
    return true;
}
