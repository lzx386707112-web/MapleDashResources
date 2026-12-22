function start(ms) {
    if (ms.getMapId() != 931050100 || ms.getJobId() != 3100 || ms.getQuestStatus(23210) != 1) return;
    ms.scheduleMonsterSpawn(9001036, 640, -14, 1500);
    ms.completeTrialOnDefeat(23210, 9001036, 931050110);
}
