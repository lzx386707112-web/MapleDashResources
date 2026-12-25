var questId = 23001;
var speeches = [[{"text": "呼啊啊～好睏…咦 ？不是#h0#嗎？什麼事？嗯？你說因校長有吩咐你聽村莊人們的委託而來的？嘿？原來。原來如此。好！那麼不拒絕而會超多的委託好了！\r\n"}, {"text": "也是，不會是個很了不起的事。最近我們幼稚園前看起來很空虛，所以向要建設一個花園，剛好要人可以幫忙太好了。可以幫我收集一下在花園裡種的 #b#t4000595##k嗎？"}], [{"text": "收集了#t4000595#嗎？很誇張吧？跟以前我上幼稚園的時候不一樣，最近村莊的氣氛也很憂鬱…該要做這些事情吧？孩子需要這些是必須的嗎？你覺得我們村莊的孩子需要的東西是什麼？\r\n#L0##b和平。#l\n#L1#機器人?#l\n#L2#最好少管這種事。#l\n#k", "answer": 0, "feedback": {"1": "機器人？最近孩子都喜歡這些嗎…？恩。好像不太對勁。再想想看。", "2": "不需要關心…已經反抗期嗎？針對孩子是需要關心和關愛的。再想想看。"}}, {"text": "果然如此？現在我們村莊…太不穩定。所以我們這種大人要更盡力…讓別人看花也是很好，但也會有另外方法…"}]];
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
