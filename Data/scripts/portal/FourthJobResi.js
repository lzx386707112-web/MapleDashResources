function enter(pi) {
    if (pi.getMapId() != 310060221 || pi.getJobId() != 3211) return false;
    if (pi.getQuestStatus(23043) != 1 && !(pi.getQuestStatus(23043) == 2 && pi.getQuestStatus(23049) != 2)) return false;
    pi.warp(931000300, 0);
    return true;
}
