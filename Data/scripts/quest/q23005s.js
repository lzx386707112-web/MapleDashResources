var questId = 23005;
var speeches = [[{"text": "你是#h0#…？什麼事情？我正忙著發傳單呢？你是在按照校長的吩咐在幫村民的忙？真的嗎？…那就拜託你一件事情吧。"}], [{"text": "謝謝你幫我發傳單。雖然我很想親自去貼，可是他們不允許。他們不喜歡村裡人共用情報。如果得不到情報會如何呢？\r\n#L0##b不知道才好…#l\n#L1##b你会像个傀儡一样活着，却浑然不觉。#l\n#L2#我也不清楚。#l\n#k", "answer": 1, "feedback": {"0": "不知道說不定更好呢。不過，如果繼續這樣下去，總有一天會醒悟的。自己在走錯誤的路…請再考慮考慮吧。", "2": "對你來說這個問題太難了嗎？沒有任何情報的人到底能不能作出正確的判斷，考慮好後再回答吧。"}}, {"text": "正確。再這樣下去村裡人就會成為名叫村莊的箱子裡的娃娃。不能讓這種情況一直下去。"}]];
var phase = -1;
var page = 0;
function show() {
    var lines = speeches[phase];
    var line = lines[page];
    if (line.feedback) qm.sendSimple(line.text);
    else if (page + 1 < lines.length) qm.sendNext(line.text);
    else qm.sendAcceptDecline(line.text);
}
function begin(next, mode, type, selection) {
    if (phase == next) { action(mode, type, selection); return; }
    if (phase != -1 || qm.getQuestStatus(questId) != next) { qm.dispose(); return; }
    phase = next;
    show();
}
function start(mode, type, selection) { begin(0, mode, type, selection); }
function end(mode, type, selection) { begin(1, mode, type, selection); }
function action(mode, type, selection) {
    if (phase < 0 || mode != 1 || qm.getQuestStatus(questId) != phase) { phase = -2; qm.dispose(); return; }
    var lines = speeches[phase];
    var line = lines[page];
    if (line.feedback && (type != 4 || selection != line.answer)) {
        phase = -2;
        if (line.feedback[selection]) qm.sendOk(line.feedback[selection]);
        qm.dispose(); return;
    }
    if (++page < lines.length) { show(); return; }
    var completing = phase == 1;
    phase = -2;
    if (!completing) {
        if (!qm.startDataQuest(questId)) { qm.dispose(); return; }
    }
    if (completing || questId == 23052) {
        if (qm.completeDataQuest(questId)) qm.sendOk(qm.getQuestText(questId, 2));
    } else qm.sendOk(qm.getQuestText(questId, 1));
    qm.dispose();
}
