function start(ms) {
    if (ms.getMapId() != 931050200 || !ms.isQuestStarted(23238) || ms.getQuestProgressInt(23238, "9300456") > 0) return;
    ms.spawnMonsterOnGroundBelowIfMissing(9300456, 442, 0);
    ms.completeTrialOnDefeat(23238, 9300456, 310010010);
}
