var Q = 36827;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(Q);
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
        if (qm.getQuestStatus(Q) == 2 || qm.getQuestStatus(Q) == 0 && !quest.canStart(qm.getPlayer(), 0)) { qm.dispose(); return; }
        if (!qm.haveItemWithId(1006861, true)) { if (!qm.canHold(1006861, 1)) { qm.dispose(); return; } qm.gainItem(1006861, 1); }
        if (qm.getQuestStatus(Q) == 0) qm.startDataQuest(Q);
    } else if (qm.getQuestStatus(Q) == 1 && (qm.getMapId() == 410004101)) {
        
        qm.completeDataQuest(Q);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
