var phase = 0;
var quest = 0;
var story = null;
var opening = false;
function text(index) {
    return qm.getQuestText(quest, index) || qm.getQuestText(quest, 1) || qm.getQuestText(quest, 0);
}
function begin(mode, type, selection) {
    if (phase != 0) { action(mode, type, selection); return; }
    quest = qm.getQuest();
    story = qm.getQuestStory();
    if (!story || qm.getQuestStatus(quest) == 2) { qm.dispose(); return; }
    opening = qm.getQuestStatus(quest) == 0;
    if (opening) { phase = 1; qm.sendAcceptDecline(text(0)); }
    else advance();
}
function replenish() {
    if (!story.deliveryItem) return true;
    var progress = qm.getQuestProgress(quest, "NpcSpeech");
    var delivered = progress ? progress.split("/").length : 0;
    var needed = Math.max(0, story.deliveryCount - delivered - qm.itemQuantity(story.deliveryItem));
    if (!needed) return true;
    if (!qm.canHold(story.deliveryItem, needed)) { qm.sendOk("请先整理其他栏背包空间，再领取年糕。"); return false; }
    qm.gainItem(story.deliveryItem, needed);
    return true;
}
function advance() {
    if (!replenish()) { phase = 0; qm.dispose(); return; }
    if (story.sceneMap > 0 && qm.getMapId() != story.sceneMap) {
        phase = 2;
        qm.sendYesNo(text(1));
    } else {
        phase = 3;
        qm.sendNext(text(story.sceneKey ? 2 : 1));
    }
}
function action(mode, type, selection) {
    if (mode != 1) { phase = 0; qm.dispose(); return; }
    if (phase == 1) {
        if (!qm.startDataQuest(quest)) { phase = 0; qm.dispose(); return; }
        if (!replenish()) { phase = 0; qm.dispose(); return; }
        if (story.sceneKey || story.immediate) advance();
        else { phase = 0; qm.dispose(); }
    } else if (phase == 2) {
        phase = 0;
        qm.warp(story.sceneMap, 0);
        qm.dispose();
    } else if (phase == 3) {
        phase = 0;
        if (story.sceneKey) {
            var required = qm.getQuestRequiredProgress(quest, story.sceneKey);
            if (!required) { qm.dispose(); return; }
            qm.setQuestProgress(qm.getQuestProgressRecord(quest), story.sceneKey, required);
        }
        if (qm.completeDataQuest(quest)) {
            qm.sendOk(text(2));
            if (story.returnMap > 0) qm.warp(story.returnMap, 0);
        }
        qm.dispose();
    }
}
function start(mode, type, selection) { begin(mode, type, selection); }
function end(mode, type, selection) { begin(mode, type, selection); }
