function start(ms) {
    if (ms.getMapId() != 410000002) return;
    if (ms.getQuestStatus(38165) == 1) {
        ms.resumeQuestScene(38165);
    } else if (ms.getQuestStatus(38171) == 1) {
        ms.resumeQuestScene(38171);
    }
}
