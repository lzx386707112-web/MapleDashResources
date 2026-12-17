function start(ms) {
    if (ms.getMapId() != 331003800 || ms.getQuestStatus(22833) != 1) return;
    ms.setQuestProgress(22833, "dir", "1");
}
