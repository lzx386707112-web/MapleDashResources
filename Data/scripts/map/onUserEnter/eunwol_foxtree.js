function start(ms) {
    if (ms.getMapId() == 410000002 && ms.getQuestStatus(38165) == 1) {
        ms.resumeQuestScene(38165);
    }
}
