var questId = 23110;
var speeches = [[{"text": "末日反抗軍的第一個任務會是什麼呢。去跟地下本部的末日反抗軍#b#p2151003##k問問。"}], [{"text": "#p2151003#拜託去擊退黑色翅膀留置在#b#m310030000##k的#r#o1150000##k，並且回收他們錄影的#b記憶體晶片#k。分析錄影帶就能知道黑色翅膀最懷疑的是…\r\n\r\n#o1150000##r #a231101##k\r\n#i4000598# #t4000598# #b#c4000598# / 3#k"}]];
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
