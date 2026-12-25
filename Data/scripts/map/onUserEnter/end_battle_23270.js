function start(ms) {
    if (ms.getMapId() == 926150010 && ms.isQuestStarted(23270) && ms.getQuestProgressInt(23270, "9300457"))
        ms.scheduleMapWarp(926150010, 926150020, 1500);
}
