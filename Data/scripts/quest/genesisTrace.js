function accept() {
    var id = qm.getQuest();
    if (id < 35658 || id > 35665 || qm.getQuestStatus(id) != 0) return false;
    return qm.startDataQuest(id);
}

function finish() {
    var id = qm.getQuest();
    if (id < 35658 || id > 35665 || qm.getQuestStatus(id) != 1) return false;
    var record = qm.getQuestProgressRecord(id);
    var cost = parseInt(qm.getQuestRequiredProgress(id, "point"), 10);
    var clear = qm.getQuestRequiredProgress(id, "clear");
    var point = qm.getQuestProgressInt(record, "point");
    if (!(cost > 0) || qm.getQuestProgress(record, "clear") != clear || point < cost) return false;
    if (!qm.completeDataQuest(id)) return false;
    return true;
}
