function start(ms) {
    if (ms.getMapId() != 310000000) return;
    ms.setPortalScript("resi00", "ResistancePipe282");
    if (ms.getJobId() != 3000 || ms.getQuestStatus(23000) != 0 || ms.getQuestProgress(23000, "welcomed") == "1") return;
    ms.beginMapConversation(2152000, "ResistanceWelcome282");
}
