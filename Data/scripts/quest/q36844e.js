var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36844);
var rewards = [1143457, 1190565, 1354043];

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(36844) == 2 || qm.getJobId() != 16111) {
        qm.dispose();
        return;
    }
    if (qm.getQuestStatus(36844) == 0 && !quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36844, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (!quest.canComplete(qm.getPlayer(), 0)) { start(mode, type, selection); return; }
    if (qm.getJobId() != 16111 || !quest.canComplete(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36844, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (qm.getJobId() != 16111 || qm.getQuestStatus(36844) == 2) {
            qm.dispose();
            return;
        }
        if (qm.getQuestStatus(36844) == 0) {
            if (!quest.canStart(qm.getPlayer(), 0)) {
                qm.dispose();
                return;
            }
            qm.setQuestProgress(36844, "returnMap", "" + qm.getMapId());
            qm.forceStartQuest(36844);
        }
        qm.getPlayer().saveCharToDB();
        qm.warp(925020000, 0);
    } else {
        if (qm.getJobId() != 16111 || !quest.canComplete(qm.getPlayer(), 0)) {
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
        qm.changeJobById(16112);
        if (qm.getJobId() != 16112) {
            qm.dispose();
            return;
        }
        qm.forceCompleteQuest(36844);
        qm.getPlayer().saveCharToDB();
        var target = parseInt(qm.getQuestProgress(36844, "returnMap"), 10);
        if (target > 0 && target != qm.getMapId()) qm.warp(target, 0);
    }
    qm.dispose();
}
