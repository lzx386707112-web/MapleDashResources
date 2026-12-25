var questId = 23040;
var speeches = [[{"text": "突然跟你說話，真是不好意思，#h0#。現在忙嗎？現在正在緊急召集參加特殊課程的學生。\r\n#L0##b緊急召集？突然什麼事情？難道出了什麼事情嗎？#l\n#k", "answer": 0, "feedback": {}}, {"text": "啊…不用擔心。不是什麼大事，可能就是緊急聯絡網練習，之類的吧…\r\n#L0##b(說是這麼說，校長的額頭佈滿了汗珠。末日反抗軍出了什麼事情了嗎？！)#l\n#k", "answer": 0, "feedback": {}}, {"text": "快去教室看看吧！越快越好！"}], [{"text": "#h0#！正等著你呢。有件擔心的事，才這麼急著叫你過來的。看了旁邊你就知道…你的轉職教官出去執行任務時，失去了聯繫。"}]];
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
