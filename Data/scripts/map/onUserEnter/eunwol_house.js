function start(ms) {
    if (ms.getMapId() != 410000001) return;
    var quests = [38163, 38178];
    for (var i = 0; i < quests.length; i++) {
        var quest = quests[i];
        if (ms.getQuestStatus(quest) != 1) continue;
        var required = ms.getQuestRequiredProgress(quest, "home");
        if (required && ms.getQuestProgress(quest, "home") != required) ms.setQuestProgress(quest, "home", required);
    }
}
