function start(ms) {
    if (ms.getMapId() != 920030200 || !ms.isQuestStarted(23285) || ms.getQuestProgressInt(23285, "9300649") > 0) return;
    if (ms.getQuestProgressInt(23285, "entered")) { ms.scheduleMapWarp(920030200, 200050001, 1500); return; }
    ms.setQuestProgress(23285, "entered", "1");
    ms.spawnMonsterOnGroundBelowIfMissing(9300649, 270, 83);
    ms.completeTrialOnDefeat(23285, 9300649, 200050001);
}
