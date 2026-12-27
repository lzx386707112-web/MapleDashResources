var pending = false;
var closed = false;
function start(mode, type, selection) {
    if (closed) return;
    if (pending) { action(mode, type, selection); return; }
    var id = qm.getQuest();
    pending = true;
    if (qm.isStart()) qm.sendAcceptDecline(qm.getQuestText(id, 1));
    else qm.sendYesNo(qm.getQuestText(id, 1));
}
function end(mode, type, selection) { start(mode, type, selection); }
function action(mode, type, selection) {
    if (!pending || closed) return;
    pending = false;
    closed = true;
    if (mode == 1) {
        var id = qm.getQuest();
        if (qm.isStart()) qm.startDataQuest(id);
        else if (qm.completeDataQuest(id) && id == 15096) qm.sendOk(qm.getQuestText(id, 2));
    }
    qm.dispose();
}
