var phase = 0;
var questId = 22770;
var sourceJob = 14200;
var targetJob = 14210;
function start(mode, type, selection) {
    if (phase != 0) { action(mode, type, selection); return; }
    var state = qm.getQuestStatus(questId);
    if (state == 2 || (qm.getJobId() != sourceJob && !(state == 1 && qm.getJobId() == targetJob))) {
        qm.dispose();
        return;
    }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(questId, state == 1 ? 1 : 0));
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 0; qm.dispose(); return; }
    phase = 0;
    var state = qm.getQuestStatus(questId);
    if (state == 0) {
        if (qm.getJobId() != sourceJob || !qm.startDataQuest(questId)) { qm.dispose(); return; }
        state = qm.getQuestStatus(questId);
    }
    if (state != 1 || (qm.getJobId() != sourceJob && qm.getJobId() != targetJob)) { qm.dispose(); return; }
    var quest = Java.type("org.gms.server.quest.Quest").getInstance(questId);
    if (!quest.canComplete(qm.getPlayer(), 0)) { qm.dispose(); return; }
    if (qm.getJobId() == sourceJob) qm.changeJobById(targetJob);
    if (qm.getJobId() == targetJob && qm.completeDataQuest(questId)) {
        qm.getPlayer().saveCharToDB();
        qm.sendOk(qm.getQuestText(questId, 2));
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
