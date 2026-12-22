function start(ms) {
    if (ms.getMapId() != 927000110 || ms.getJobId() != 3111 || ms.getQuestStatus(23215) != 1) return;
    ms.scheduleMonsterSpawn(9001041, 377, 69, 1500);
    ms.completeTrialOnDefeat(23215, 9001041, 310010000);
}
