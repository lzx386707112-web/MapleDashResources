var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36825);

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (!quest.canStart(qm.getPlayer(), 3006651)) {
        qm.dispose();
        return;
    }
    waiting = true;
    completing = false;
    qm.sendAcceptDecline(qm.getQuestText(36825, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (!quest.canComplete(qm.getPlayer(), 3006651)) {
        qm.sendOk(qm.getQuestText(36825, 1));
        qm.dispose();
        return;
    }
    waiting = true;
    completing = true;
    qm.sendNext(qm.getQuestText(36825, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (completing) {
        if (quest.canComplete(qm.getPlayer(), 3006651)) qm.forceCompleteQuest(36825);
    } else if (quest.canStart(qm.getPlayer(), 3006651)) qm.forceStartQuest(36825);
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
