function enter(pi) {
    if (pi.getMapId() != 310020100) return false;
    if (pi.getJobId() == 3100) {
        if (pi.getQuestStatus(23210) == 1) {
            pi.warp(pi.getQuestProgressInt(23210, "9001036") > 0 ? 931050110 : 931050100, 0);
            return true;
        }
        if (pi.getQuestStatus(23210) == 2 && pi.getQuestStatus(23211) != 2) { pi.warp(931050110, 0); return true; }
    }
    if (pi.getJobId() == 3110 && pi.getQuestStatus(23213) > 0) {
        var branch = pi.getGender() == 1 ? "2" : "1";
        pi.getQuestRecord(23206).setCustomData(branch);
        pi.setQuestProgress(23206, "demonTraining", branch);
        pi.warp(931050110, 0);
        return true;
    }
    return false;
}
