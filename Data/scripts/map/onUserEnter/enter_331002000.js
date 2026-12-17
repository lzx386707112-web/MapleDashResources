function start(ms) {
    if (ms.getMapId() != 331002000 || ms.getQuestStatus(22831) != 1) return;
    ms.setQuestProgress(22831, "never", "1");
}
