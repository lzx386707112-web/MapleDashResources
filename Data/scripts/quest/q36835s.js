var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36835);

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(36835) == 2 || qm.getQuestStatus(36835) == 0 && !quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36835, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(36835) != 1) {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36835, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (qm.getQuestStatus(36835) == 0) {
            if (!quest.canStart(qm.getPlayer(), 0)) {
                qm.dispose();
                return;
            }
            qm.forceStartQuest(36835);
        }
        if (qm.getQuestStatus(36835) != 1) {
            qm.dispose();
            return;
        }
        completing = true;
        waiting = true;
        qm.sendNext(qm.getQuestText(36835, 2));
        return;
    } else {
        if (qm.getQuestStatus(36835) != 1) {
            qm.dispose();
            return;
        }
        qm.teachSkill(160021075, 1, 1);
        qm.setQuestProgress(36835, "dummy", "1");
        if (quest.canComplete(qm.getPlayer(), 3006650)) qm.forceCompleteQuest(36835);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
