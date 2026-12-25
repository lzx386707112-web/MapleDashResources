function start(ms) {
    if (ms.getMapId() == 261010003 && ms.isQuestStarted(23264) && !ms.haveItem(4000419))
        ms.spawnMonsterOnGroundBelowIfMissing(6090004, -861, 301);
}
