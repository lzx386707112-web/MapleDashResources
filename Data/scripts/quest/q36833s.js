var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36833);
var rewards = [1143455, 1354041];

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(36833) == 2 || qm.getJobId() != 16100) {
        qm.dispose();
        return;
    }
    if (qm.getQuestStatus(36833) == 0 && !quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36833, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getMapId() != 410004105 || qm.getJobId() != 16100 || qm.getQuestProgress(36833, "battleCleared") != "1") {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36833, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (qm.getJobId() != 16100 || qm.getQuestStatus(36833) == 2) {
            qm.dispose();
            return;
        }
        if (qm.getQuestStatus(36833) == 0) {
            if (!quest.canStart(qm.getPlayer(), 0)) {
                qm.dispose();
                return;
            }
            qm.setQuestProgress(36833, "returnMap", "" + qm.getMapId());
            qm.forceStartQuest(36833);
        }
        qm.getPlayer().saveCharToDB();
        if (qm.getQuestProgress(36833, "battleCleared") == "1") qm.warp(410004105, 0);
        else {
            var event = qm.getEventManager("RenSecondAdvancement282");
            if (event) event.startInstance(qm.getPlayer());
        }
    } else {
        if (qm.getMapId() != 410004105 || qm.getJobId() != 16100 || qm.getQuestProgress(36833, "battleCleared") != "1") {
            qm.dispose();
            return;
        }
        if (qm.getQuestStatus(36833) != 1) { qm.dispose(); return; }
        qm.setQuestProgress(36833, "dummy", "1");
        if (!quest.canComplete(qm.getPlayer(), 3006650)) { qm.dispose(); return; }
        var missing = [];
        for (var i = 0; i < rewards.length; i++) {
            if (!qm.haveItemWithId(rewards[i], true)) missing.push(rewards[i]);
        }
        if (!qm.canHoldAll(missing)) {
            qm.dispose();
            return;
        }
        for (var j = 0; j < missing.length; j++) qm.gainItem(missing[j], 1);
        for (var k = 0; k < rewards.length; k++) {
            if (!qm.haveItemWithId(rewards[k], true)) {
                qm.dispose();
                return;
            }
        }
        qm.changeJobById(16110);
        if (qm.getJobId() != 16110) {
            qm.dispose();
            return;
        }
        qm.setQuestProgress(36833, "dummy", "1");
        qm.forceCompleteQuest(36833);
        qm.getPlayer().saveCharToDB();
        qm.warp(410004100, 0);
    }
    qm.dispose();
}
