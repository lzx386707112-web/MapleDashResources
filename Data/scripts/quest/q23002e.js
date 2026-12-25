var questId = 23002;
var speeches = [[{"text": "喔喔，怎麼辦？我，我，要做的嗎？但是，我…我很害怕蟲，所以不小心的話，在花盆裡出現蚯蚓的話，會昏倒的！怎麼辦？\r\n#L0##b（很快的速度來自言自語。小心的對話一下。）#l\n#k", "answer": 0, "feedback": {}}, {"text": "嚇到！你是誰？！啊… 是#h0#喔。嚇到了嗎…找我有什麼事嗎？ 嗯？校長分附你拜託村民的是而來的？那，那麼這次你！\r\n#L0##b…這次？#l\n#k", "answer": 0, "feedback": {}}, {"text": "沒，沒什麼。這次決心幫助別人了，那麼可以拜託你一下事情嗎？是打倒怪物的事情…應，應該不會很難！"}], [{"text": "打倒了#o0150001#！這樣蚯蚓、毛毛蟲、蚜蟲這些就不會出現了嗎？太好了…街道會變的更安全。但因這樣而不出門的人應該很少…那你覺得在這街道最需要的東西是什麼？\r\n#L0##b乾淨的風景#l\n#L1##b真安全啊。#l\n#L2#必須要寬廣…？#l\n#k", "answer": 1, "feedback": {"0": "乾淨又美麗是很中重要的。但是之前是否需要一些東西？再想想看。", "2": "阿哈哈，喜歡寬廣吧？現在這街感覺沒有很狹窄…再想想看吧？"}}, {"text": "果然如此？每踏出一步的時候，感覺到不安感的話應該不是一個很好的路。尤其像現在有在被監視的地方…好像任何風吹草動也會逮捕你…"}]];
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
