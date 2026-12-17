function enter(pi) {
    if ((pi.getMapId() != 875010250) || !(pi.getJobId() == 17001 || pi.getJobId() >= 17200 && pi.getJobId() <= 17214) || pi.getQuestStatus(66913) == 0) return false;
    var map = pi.getQuestStatus(66933) == 2 ? 875010500 :
        pi.getQuestStatus(66930) != 0 ? 875010420 :
        pi.getQuestStatus(66926) != 0 ? 875010410 : 875010400;
    pi.warp(map, 0);
    return true;
}
