var Quest = Java.type("org.gms.server.quest.Quest");
var paths = [
    [68517, 4100, 4110, [1142491, 1352801], 40011227],
    [68518, 4110, 4111, [1142492, 1191100, 1352802], 0],
    [68519, 4111, 4112, [1142493, 1191101, 1352803], 0]
];
var current = null;
var page = 0;

function start() {
    for (var i = 0; i < paths.length; i++) {
        var candidate = paths[i];
        if (cm.getJobId() != candidate[1] || cm.getQuestStatus(candidate[0]) == 2) continue;
        var quest = Quest.getInstance(candidate[0]);
        if (cm.getQuestStatus(candidate[0]) == 0 && !quest.canStart(cm.getPlayer(), 0)) continue;
        current = candidate;
        break;
    }
    if (current == null) {
        cm.dispose();
        return;
    }
    cm.sendAcceptDecline(cm.getQuestText(current[0], 0));
}

function action(mode, type, selection) {
    if (mode != 1 || current == null) {
        cm.dispose();
        return;
    }
    var id = current[0];
    if (cm.getJobId() != current[1] || cm.getQuestStatus(id) == 2) {
        cm.dispose();
        return;
    }
    var quest = Quest.getInstance(id);
    if (cm.getQuestStatus(id) == 0) {
        if (!quest.canStart(cm.getPlayer(), 0)) {
            cm.dispose();
            return;
        }
        cm.forceStartQuest(id);
    }
    if (page == 0) {
        page = 1;
        cm.sendNext(cm.getQuestText(id, 2));
        return;
    }
    var rewards = current[3];
    var missing = [];
    for (var i = 0; i < rewards.length; i++) {
        if (!cm.haveItemWithId(rewards[i], true)) missing.push(rewards[i]);
    }
    if (!cm.canHoldAll(missing)) {
        cm.sendOk("請先在裝備背包騰出空位，再讀取公主的書信。");
        cm.dispose();
        return;
    }
    cm.setQuestProgress(68500, "end", "2");
    if (!quest.canComplete(cm.getPlayer(), 0)) {
        cm.dispose();
        return;
    }
    for (var j = 0; j < missing.length; j++) cm.gainItem(missing[j], 1);
    for (var k = 0; k < rewards.length; k++) {
        if (!cm.haveItemWithId(rewards[k], true)) {
            cm.dispose();
            return;
        }
    }
    cm.changeJobById(current[2]);
    if (cm.getJobId() != current[2]) {
        cm.dispose();
        return;
    }
    if (current[4] != 0) cm.teachSkill(current[4], 1, 1);
    cm.forceCompleteQuest(id);
    cm.getPlayer().saveCharToDB();
    cm.dispose();
}
