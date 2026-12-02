var completing = false;
var waiting = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36822);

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
    qm.sendAcceptDecline(qm.getQuestText(36822, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getMapId() != 410004105 || !quest.canComplete(qm.getPlayer(), 3006650)) {
        qm.sendOk(qm.getQuestText(36822, 1));
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36822, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (quest.canStart(qm.getPlayer(), 0)) qm.forceStartQuest(36822);
    } else {
        if (qm.getMapId() != 410004105 || !quest.canComplete(qm.getPlayer(), 3006650)) {
            qm.dispose();
            return;
        }
        var items = qm.getQuestRequiredItems(36822);
        if (items.length == 0) {
            qm.dispose();
            return;
        }
        for (var i = 0; i < items.length; i++) {
            if (items[i].count > 0) qm.gainItem(items[i].item, -items[i].count);
        }
        qm.forceCompleteQuest(36822);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
