function enter(pi) {
    if ((pi.getMapId() != 875010230 && pi.getMapId() != 875010231) || !(pi.getJobId() == 17001 || pi.getJobId() >= 17200 && pi.getJobId() <= 17214) || pi.getQuestStatus(66919) != 2) return false;
    pi.warp(875010220, 0);
    return true;
}
