function enter(pi) {
    if (pi.getMapId() != 310000000) return false;
    var job = pi.getJobId();
    var status = pi.getQuestStatus(23010);
    if (job == 3000 && status == 0) return false;
    if ((job == 3000 || job == 3001) && status == 1) {
        pi.openNpc(2152000, "ResistancePipe282");
        return true;
    }
    pi.warp(310010000, "out00");
    return true;
}
