function start(ms) {
    var visits = ms.getQuestVisits();
    for (var i = 0; i < visits.length; i++) {
        var visit = visits[i];
        ms.setQuestProgress(visit.quest, visit.key, visit.value);
    }
}
