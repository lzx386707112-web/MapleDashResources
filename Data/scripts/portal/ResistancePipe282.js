function enter(pi) {
    if (pi.getMapId() != 310000000) return false;
    if (pi.getJobId() == 3000 && pi.getQuestStatus(23010) != 2) {
        if (pi.getQuestStatus(23010) != 1) return false;
        pi.openNpc(2152000, "ResistancePipe282");
        return true;
    }
    pi.warp(310010000, "out00");
    return true;
}
