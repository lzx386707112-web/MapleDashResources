var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36840);
var rewards = [1143456, 1190564, 1354042];

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(36840) == 2 || qm.getJobId() != 16110) {
        qm.dispose();
        return;
    }
    if (qm.getQuestStatus(36840) == 0 && !quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36840, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getMapId() != 410000230) { start(mode, type, selection); return; }
    if (qm.getMapId() != 410000230 || qm.getJobId() != 16110 || !quest.canComplete(qm.getPlayer(), 3006667)) {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36840, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (qm.getJobId() != 16110 || qm.getQuestStatus(36840) == 2) {
            qm.dispose();
            return;
        }
        if (qm.getQuestStatus(36840) == 0) {
            if (!quest.canStart(qm.getPlayer(), 0)) {
                qm.dispose();
                return;
            }
            qm.setQuestProgress(36840, "returnMap", "" + qm.getMapId());
            qm.forceStartQuest(36840);
        }
        qm.getPlayer().saveCharToDB();
        qm.warp(410000230, 0);
    } else {
        if (qm.getMapId() != 410000230 || qm.getJobId() != 16110 || !quest.canComplete(qm.getPlayer(), 3006667)) {
            qm.dispose();
            return;
        }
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
        qm.changeJobById(16111);
        if (qm.getJobId() != 16111) {
            qm.dispose();
            return;
        }
        qm.forceCompleteQuest(36840);
        qm.getPlayer().saveCharToDB();
        var target = parseInt(qm.getQuestProgress(36840, "returnMap"), 10);
        if (target > 0 && target != 410000230) qm.warp(target, 0);
    }
    qm.dispose();
}
