var questId = 23004;
var speeches = [[{"text": "啦啦啦～你好，#h0#？今天天氣不錯吧？這種天氣打掃衛生也很開心。可是有什麼事情找我？恩？按照校長的吩咐在幫助村民！哈哈～原來如此。你已經到了這個年紀了？"}, {"text": "那我就不客氣了？我在打掃村子，雖然村子由我打理非常乾淨，但是村子周圍就不一樣了。所以能不能幫我去打掃？不難的。"}], [{"text": "垃圾全部撿好了？希望村子周圍會變得更乾淨。我也想和以前一樣親自去做，可是我也有事情…如果他們沒有統治村子入口的話，早就做了…你覺得在這村子裡首先要除掉的是什麼？\r\n#L0##b散落四周的垃圾#l\n#L1#不必要的傳單#l\n#L2##b对我们自由的限制……#l\n#k", "answer": 2, "feedback": {"0": "清理垃圾固然重要…如果我有自由肯定能做的乾乾淨淨…請再想想吧。", "1": "啊，傳單太多？得讓傑奇少發點。正確答案是其他。再想想吧。"}}, {"text": "對。但是這種話隨便說出來會有麻煩的…噓，在這裡要安靜。總有一天會找到能夠隨便吐露對他們的厭惡之情的地方。"}]];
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
