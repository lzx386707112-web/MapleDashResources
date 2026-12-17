function enter(pi) {
    if ((pi.getMapId() != 875010000) || !(pi.getJobId() == 17001 || pi.getJobId() >= 17200 && pi.getJobId() <= 17214) || pi.getQuestStatus(66910) != 2) return false;
    pi.warp(875010100, 0);
    return true;
}
