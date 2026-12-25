var questId = 23049;
var speeches = [[{"text": "唉…現在好點了。讓我慢慢說。在我入侵之前還在開發中，阻止開發才是任務，實際進來時黑色翅膀的新武器已經開發完成了。看起來非常可怕的#r#o9001035##k…"}, {"text": "我雖然知道可能力不從…但是我認為最重要的是儘量阻止那個武器送到外部去，想一個人去破壞它。結果？你也知道，失敗了。新武器製造的毒非常強大。最終被關來監獄裡了。"}, {"text": "現在還有#t4032740#，離開這裡就很簡單了…但是不能放下那麼危險的武器就出去。如果噴出毒氣的話，我們村子就完蛋了。無論如何要除掉那個黑色翅膀的新武器！"}], [{"text": "黑翼的新武器已经完成了。Brighton 意识到它有多危险，试图摧毁它，结果被关进了牢房。你不能坐视不管！摧毁黑翼的新武器，救出 Brighton！\r\n\r\nPoison Gas Generator #a230491# / 1\r\n\r\n* 如果离开地图，可以通过 Security System Research Center 3 的隐藏实验室入口再次进入。"}]];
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
