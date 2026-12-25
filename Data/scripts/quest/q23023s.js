var questId = 23023;
var speeches = [[{"text": "準備好進行任務了嗎？這次任務是出校從外部收集情報回到根據地的#b黑色翅膀，搶回他們的文件#k。"}, {"text": "越是重要的情報，黑色翅膀們也會加強保安，可能會比較困難。轉移情報的隊員也很厲害…但是對隱藏身分的我們末日反抗軍來說，沒有比獲取情報更重要的任務了。"}, {"text": "一直鍛煉至今的你，我認為可以完成任務。所以，雖然覺得困難，但還是想交給你去做。怎麼樣？有信心嗎？能做到嗎？"}], [{"text": "有一名黑翼成员正带着重要情报返回 Edelstein。你的任务是在飞艇上等他们回来，消灭他们并夺回情报。Brighton 说你可能会遇到熟人……你担心他指的是谁……总之，前往 Edelstein Temporary Airport（Edelstein 临时机场）。\r\n\r\nBlack Wings Report #c4032737# / 1"}]];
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
