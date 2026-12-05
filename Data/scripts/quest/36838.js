var Q = 36838;
var waiting = false;
var completing = false;
function start(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(Q, 0));
}
function end(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(Q, 2));
}
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    waiting = false;
    if (!completing) {
        
        if (qm.getQuestStatus(Q) == 0) qm.startDataQuest(Q);
        if (qm.getQuestStatus(Q) == 1) qm.warp(104000000, 0);
    } else if (qm.getQuestStatus(Q) == 1 && (qm.getMapId() == 104000000)) {
        
        qm.completeDataQuest(Q);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
