function start(ms) {
    if (ms.getMapId() != 931050120 || ms.getJobId() != 3110 || ms.getQuestStatus(23214) != 1) return;
    ms.scheduleMonsterSpawn(9001038, 987, -14, 1500);
    ms.completeTrialOnDefeat(23214, 9001038, 931050110);
}
