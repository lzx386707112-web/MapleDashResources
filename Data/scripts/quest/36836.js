var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36836);

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(36836) == 2 || qm.getQuestStatus(36836) == 0 && !quest.canStart(qm.getPlayer(), 3006651)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36836, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getMapId() != 410004101 || qm.getQuestStatus(36836) != 1) {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36836, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (qm.getQuestStatus(36836) == 0) {
            if (!quest.canStart(qm.getPlayer(), 3006651)) {
                qm.dispose();
                return;
            }
            qm.forceStartQuest(36836);
        }
        if (qm.getQuestStatus(36836) != 1) {
            qm.dispose();
            return;
        }
        completing = true;
        waiting = true;
        qm.sendNext(qm.getQuestText(36836, 2));
        return;
    } else {
        if (qm.getMapId() != 410004101 || qm.getQuestStatus(36836) != 1) {
            qm.dispose();
            return;
        }
        qm.teachSkill(160021074, 1, 1);
        qm.setQuestProgress(36836, "dummy", "1");
        if (quest.canComplete(qm.getPlayer(), 3006650)) qm.forceCompleteQuest(36836);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
