var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36830);

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (!quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36830, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getMapId() != 410004105 || qm.getQuestStatus(36830) != 1) {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36830, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (quest.canStart(qm.getPlayer(), 0)) qm.forceStartQuest(36830);
    } else {
        if (qm.getMapId() != 410004105 || qm.getQuestStatus(36830) != 1) {
            qm.dispose();
            return;
        }
        if (!qm.haveItem(4037402)) {
            if (!qm.canHold(4037402, 1)) {
                qm.dispose();
                return;
            }
            qm.gainItem(4037402, 1);
        }
        if (!qm.haveItem(4037402)) {
            qm.dispose();
            return;
        }
        qm.setQuestProgress(36830, "dummy", "1");
        if (quest.canComplete(qm.getPlayer(), 3006650)) qm.forceCompleteQuest(36830);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
