function enter(pi) {
    if (pi.getJobId() != 3100 && pi.getJobId() != 3110 && pi.getJobId() != 3111) return false;
    if (pi.getQuestStatus(23210) == 1) { pi.warp(931050100, 0); return true; }
    if (pi.getQuestStatus(23211) == 1) { pi.warp(931050110, 0); return true; }
    if (pi.getQuestStatus(23213) == 1 || pi.getQuestStatus(23213) == 2) {
        pi.getQuestRecord(23206).setCustomData("1");
        pi.setQuestProgress(23206, "demonTraining", "1");
        pi.warp(931050110, 0);
        return true;
    }
    return false;
}
