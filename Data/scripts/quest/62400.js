var questId = 62400;
var speeches = ["哈囉～#h0#。 感覺他找我有事的表情？什麼事呢?\\r\\n#L0##b跟尤利亞說我遺失了#t1191103#。#l\\n#k", "恩? 之前你的珍貴的人給你的徽章？\\n有點為難，雖然不是不能再給你，但要製作做那個 徽章需要很多的材料費，你可接受嗎？\\r\\n#L0##b我給你材料費請幫忙製作徽章。#l\\n#L1#那就不用了。#l\\n#k", "材料費 #e#b1,010,000 楓幣#k#n為代價,要不要再拿徽章？"];
var page = 0;
var waiting = false;
function show() {
    if (page < 2) qm.sendSimple(speeches[page]);
    else qm.sendAcceptDecline(speeches[page]);
}
function start(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    waiting = true; page = 0; show();
}
function end(mode, type, selection) { start(mode, type, selection); }
function action(mode, type, selection) {
    if (!waiting || mode != 1 || page < 2 && (type != 4 || selection != 0)) {
        waiting = false; qm.dispose(); return;
    }
    if (page < 2) { page++; show(); return; }
    waiting = false;
    var required = qm.getQuestRequiredItems(questId, true);
    for (var index = 0; index < required.length; index++) {
        if (qm.haveItemWithId(required[index].item, true)) { qm.dispose(); return; }
    }
    if (qm.getQuestStatus(questId) != 1 && !qm.startDataQuest(questId)) { qm.dispose(); return; }
    qm.completeDataQuest(questId);
    qm.dispose();
}
