var pending = false;
function start(mode, type, selection) {
    if (pending) { action(mode, type, selection); return; }
    pending = true;
    qm.sendYesNo(qm.getQuestText(qm.getQuest(), 0));
}
function action(mode, type, selection) {
    if (!pending) { qm.dispose(); return; }
    pending = false;
    var id = qm.getQuest();
    if (mode == 1 && (qm.isQuestStarted(id) || qm.startDataQuest(id))) {
        if (qm.completeDataQuest(id)) qm.sendOk(qm.getQuestText(id, 2));
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
