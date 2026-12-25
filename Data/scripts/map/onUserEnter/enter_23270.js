function start(ms) {
    if (ms.getMapId() != 926150000 || !ms.isQuestStarted(23270) || ms.getQuestProgressInt(23270, "9300457")) return;
    ms.spawnMonsterOnGroundBelowIfMissing(9300457, 402, 6);
    ms.completeTrialOnDefeat(23270, 9300457, 926150010);
}
