function start(ms) {
    if (ms.getMapId() != 922030300 || !ms.isQuestStarted(23288) || ms.getQuestProgressInt(23288, "9300647") > 0) return;
    if (ms.getQuestProgressInt(23288, "entered")) { ms.scheduleMapWarp(922030300, 221020300, 1500); return; }
    ms.setQuestProgress(23288, "entered", "1");
    ms.spawnMonsterOnGroundBelowIfMissing(9300647, -1080, 162);
    ms.completeTrialOnDefeat(23288, 9300647, 221020300);
}
