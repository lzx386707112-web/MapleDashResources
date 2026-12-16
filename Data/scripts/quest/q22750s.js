var questId = 22750;
var finishing = false;
var pending = false;
function start(mode, type, selection) {
    if (pending) { action(mode, type, selection); return; }
    var state = qm.getQuestStatus(questId);
    if (state == 2 || (finishing && state != 1)) { qm.dispose(); return; }
    pending = true;
    qm.sendAcceptDecline(qm.getQuestText(questId, state));
}
function end(mode, type, selection) { finishing = true; start(mode, type, selection); }
function action(mode, type, selection) {
    var accepted = pending && mode == 1;
    pending = false;
    if (!accepted) { qm.dispose(); return; }
    var state = qm.getQuestStatus(questId);
    if (!finishing && state == 0 && qm.startDataQuest(questId)) state = 1;
    if (finishing && state == 1 && qm.completeDataQuest(questId)) state = 2;
    if (state == 1 || state == 2) qm.sendOk(qm.getQuestText(questId, state));
    qm.dispose();
}
