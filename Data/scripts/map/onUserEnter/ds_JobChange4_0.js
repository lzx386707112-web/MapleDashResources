function start(ms) {
    if (ms.getMapId() != 927000100 || ms.getJobId() != 3111 || ms.getQuestStatus(23215) != 1) return;
    ms.scheduleMonsterSpawn(9001039, 524, 69, 1500);
    ms.completeTrialOnDefeat(23215, 9001039, 927000110);
}
