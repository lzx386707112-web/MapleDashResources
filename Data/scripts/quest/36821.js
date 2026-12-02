var confirmed = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(36821);

function start(mode, type, selection) {
    if (confirmed) {
        action(mode, type, selection);
        return;
    }
    if (qm.getMapId() != 410004105 || qm.getQuestStatus(36821) == 2) {
        qm.dispose();
        return;
    }
    if (qm.getQuestStatus(36821) == 0 && !quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    confirmed = true;
    qm.sendNext(qm.getQuestText(36821, 0));
}

function end(mode, type, selection) {
    start(mode, type, selection);
}

function action(mode, type, selection) {
    if (mode != 1 || !confirmed) {
        qm.dispose();
        return;
    }
    confirmed = false;
    if (qm.getMapId() != 410004105 || qm.getQuestStatus(36821) == 2) {
        qm.dispose();
        return;
    }
    if (qm.getQuestStatus(36821) == 0) {
        if (!quest.canStart(qm.getPlayer(), 0)) {
            qm.dispose();
            return;
        }
        qm.forceStartQuest(36821);
    }
    var rewards = [1143454, 1354040];
    var missing = [];
    for (var i = 0; i < rewards.length; i++) {
        if (!qm.haveItemWithId(rewards[i], true)) missing.push(rewards[i]);
    }
    if (!qm.canHoldAll(missing)) {
        qm.sendOk("請先在裝備背包騰出空位。");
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
    qm.setQuestProgress(36821, "dummy", "1");
    qm.forceCompleteQuest(36821);
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
