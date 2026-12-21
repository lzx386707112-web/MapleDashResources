function start(ms) {
    if (ms.getMapId() != 931000100 || ms.getJobId() != 3200 || ms.getQuestStatus(23023) != 1 || ms.haveItem(4032737, 1)) return;
    ms.spawnMonsterOnGroundBelowIfMissing(9001031, 180, -14);
}
