var quest = 0;
var token = "";
var pages = [];
var page = 0;
var waiting = false;
var field = 0;
function end(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    start(mode, type, selection);
}
function start(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    field = qm.getMapId();
    quest = qm.getQuest();
    var speech = qm.getQuestNpcSpeech(quest);
    if (!speech) { qm.dispose(); return; }
    token = speech.token;
    pages = speech.pages;
    if (pages.length == 0) {
        var text = qm.getQuestText(quest, 1);
        if (!text) { qm.dispose(); return; }
        pages = [text];
    }
    waiting = true;
    qm.sendNext(pages[page]);
}
function action(mode, type, selection) {
    if (!waiting || mode != 1 || qm.getMapId() != field) { waiting = false; qm.dispose(); return; }
    var speech = qm.getQuestNpcSpeech(quest);
    if (!speech || speech.token != token) { waiting = false; qm.dispose(); return; }
    page++;
    if (page < pages.length) { qm.sendNext(pages[page]); return; }
    waiting = false;
    if (quest == 38164) {
        var story = typeof qm.getQuestStory == "function" ? qm.getQuestStory() : null;
        if (!story || !story.deliveryItem) { qm.dispose(); return; }
        if (qm.itemQuantity(story.deliveryItem) < 1) { qm.sendOk("年糕不足，请回村长处补领。"); qm.dispose(); return; }
        qm.gainItem(story.deliveryItem, -1);
    }
    var progress = qm.getQuestProgress(quest, "NpcSpeech");
    qm.setQuestProgress(quest, "NpcSpeech", progress ? progress + "/" + token : token);
    qm.dispose();
}
