function enter(pi) {
    if ((pi.getMapId() != 875010100) || !(pi.getJobId() == 17001 || pi.getJobId() >= 17200 && pi.getJobId() <= 17214) || pi.getQuestStatus(66908) != 2) return false;
    pi.warp(875010000, 0);
    return true;
}
