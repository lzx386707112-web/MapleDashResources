function start(ms) {
    var female = ms.getGender() == 1;
    var quest = female ? 23219 : 23215;
    var mob = female ? 9001042 : 9001041;
    if (ms.getMapId() != 927000110 || ms.getJobId() != 3111 || ms.getQuestStatus(quest) != 1) return;
    ms.scheduleMonsterSpawn(mob, 377, 69, 1500);
    ms.completeTrialOnDefeat(quest, mob, 310010000);
}
