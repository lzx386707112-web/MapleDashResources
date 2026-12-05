var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(68548);

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (!quest.canStart(qm.getPlayer(), 9130008)) {
        qm.dispose();
        return;
    }
    waiting = true;
    completing = false;
    qm.sendAcceptDecline(qm.getQuestText(68548, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (!quest.canComplete(qm.getPlayer(), 9130008)) {
        qm.sendOk(qm.getQuestText(68548, 1));
        qm.dispose();
        return;
    }
    waiting = true;
    completing = true;
    qm.sendNext(qm.getQuestText(68548, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (completing) {
        if (quest.canComplete(qm.getPlayer(), 9130008)) qm.forceCompleteQuest(68548);
    } else if (quest.canStart(qm.getPlayer(), 9130008)) qm.forceStartQuest(68548);
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
