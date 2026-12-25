function start(ms) {
    var female = ms.getGender() == 1;
    var quest = female ? 23219 : 23215;
    var mob = female ? 9001040 : 9001039;
    if (ms.getMapId() != 927000100 || ms.getJobId() != 3111 || ms.getQuestStatus(quest) != 1) return;
    ms.scheduleMonsterSpawn(mob, 524, 69, 1500);
    ms.completeTrialOnDefeat(quest, mob, 927000110);
}
