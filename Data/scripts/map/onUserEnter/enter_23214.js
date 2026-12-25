function start(ms) {
    var female = ms.getGender() == 1;
    var quest = female ? 23218 : 23214;
    var mob = female ? 9001037 : 9001038;
    if (ms.getMapId() != 931050120 || ms.getJobId() != 3110 || ms.getQuestStatus(quest) != 1) return;
    ms.scheduleMonsterSpawn(mob, 987, -14, 1500);
    ms.completeTrialOnDefeat(quest, mob, 931050110);
}
