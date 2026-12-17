var Q = 66910;
var waiting = false;
var completing = false;
var originMap = 0;
function open(completion, mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    var state = qm.getQuestStatus(Q);
    if (state == 2 || (completion && state != 1)) { qm.dispose(); return; }
    if (completion && !qm.haveItem(4037238, 1)) {
        qm.sendOk(qm.getQuestText(Q, 1));
        qm.dispose();
        return;
    }
    completing = completion;
    originMap = qm.getMapId();
    waiting = true;
    var text = qm.getQuestText(Q, completion ? 2 : 0);
    if (!text) text = qm.getQuestText(Q, 1);
    if (completion) qm.sendNext(text);
    else qm.sendAcceptDecline(text);
}
function start(mode, type, selection) { open(false, mode, type, selection); }
function end(mode, type, selection) { open(true, mode, type, selection); }
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    waiting = false;
    if (qm.getMapId() != originMap) { qm.dispose(); return; }
    if (completing) {
        if (qm.getQuestStatus(Q) == 1 && qm.completeDataQuest(Q)) qm.sendOk(qm.getQuestText(Q, 2));
    } else if (qm.getQuestStatus(Q) == 0 && qm.startDataQuest(Q)) {
        qm.sendOk(qm.getQuestText(Q, 1));
    }
    qm.dispose();
}
