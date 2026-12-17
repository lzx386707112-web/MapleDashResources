function enter(pi) {
    if ((pi.getMapId() != 875010250) || !(pi.getJobId() == 17001 || pi.getJobId() >= 17200 && pi.getJobId() <= 17214) || pi.getQuestStatus(66913) == 0) return false;
    pi.warp(875010400, 0);
    return true;
}
