var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(68551);

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(68551) == 2 || qm.getQuestStatus(68551) == 0 && !quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(68551, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(68551) != 1) {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(68551, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (qm.getQuestStatus(68551) == 0) {
            if (!quest.canStart(qm.getPlayer(), 0)) {
                qm.dispose();
                return;
            }
            qm.forceStartQuest(68551);
        }
        if (qm.getQuestStatus(68551) != 1) {
            qm.dispose();
            return;
        }
        completing = true;
        waiting = true;
        qm.sendNext(qm.getQuestText(68551, 2));
        return;
    } else {
        if (qm.getQuestStatus(68551) != 1) {
            qm.dispose();
            return;
        }
        qm.setQuestProgress(68551, "end", "2");
        if (quest.canComplete(qm.getPlayer(), 9130010)) qm.forceCompleteQuest(68551);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
