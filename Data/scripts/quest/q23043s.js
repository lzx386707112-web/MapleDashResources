var questId = 23043;
var speeches = [[{"text": "#p2151001#親自參與的任務就是調查黑色翅膀的新武器。黑色翅膀的瘋狂科學家，獲得了#p2154009#在研究新武器的情報。"}, {"text": "偽裝成黑色翅膀潛入礦山後，一直潛入到正在開發新武器的實驗室為止，肯定是#p2151001#做到的。可是之後就沒有聯繫了。"}, {"text": "#p2151001#一樣的實力派沒想到會這樣…老實說我們也沒有預料到。但是不能就這樣放任不管。一定要找到他。這件事…想讓你去做。"}], [{"text": "…呃…好熟悉的臉啊，我是在做夢嗎？不，好疼，應該不是夢。#h0#…在這種地方見到你，真是太高興了…"}]];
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
