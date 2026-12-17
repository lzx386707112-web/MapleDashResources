function enter(pi) {
    if ((pi.getMapId() != 875010600) || !(pi.getJobId() == 17001 || pi.getJobId() >= 17200 && pi.getJobId() <= 17214) || pi.getQuestStatus(66915) != 2) return false;
    pi.warp(875010700, 0);
    return true;
}
