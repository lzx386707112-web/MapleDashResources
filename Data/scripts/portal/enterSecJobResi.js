function enter(pi) {
    if (pi.getMapId() != 310000000 || pi.getJobId() != 3200 || pi.getQuestStatus(23023) != 1) return false;
    pi.warp(931000100, 0);
    return true;
}
