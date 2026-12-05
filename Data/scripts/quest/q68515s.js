var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(68515);
function start(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    if (qm.getQuestStatus(68515) == 2 || qm.getQuestStatus(68515) == 0 && !quest.canStart(qm.getPlayer(), 0)) { qm.dispose(); return; }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(68515, 0));
}
function end(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    if (qm.getMapId() != 874010021 || qm.getQuestStatus(68515) != 1 || qm.getQuestProgress(68515, "battleCleared") != "1") { qm.dispose(); return; }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(68515, 2));
}
function action(mode, type, selection) {
    if (mode != 1 || !waiting) { waiting = false; qm.dispose(); return; }
    waiting = false;
    if (!completing) {
        if (qm.getQuestStatus(68515) == 0 && !qm.startDataQuest(68515)) { qm.dispose(); return; }
        if (qm.getQuestStatus(68515) != 1) { qm.dispose(); return; }
        if (qm.getQuestProgress(68515, "battleCleared") == "1") qm.warp(874010021, 0);
        else { var event = qm.getEventManager("HayatoBattle68515282"); if (event) event.startInstance(qm.getPlayer()); }
    } else if (qm.getMapId() == 874010021 && qm.getQuestProgress(68515, "battleCleared") == "1") qm.completeDataQuest(68515);
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
