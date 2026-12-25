var questId = 23010;
var speeches = [[{"text": "#h0#。等級到了10級了？真是太棒了！我就知道#h0#肯定能做到的。做的非常好，作為獎勵給你一個禮物。你有足夠的資格。收下禮物吧。呵呵，應該是你所期待的東西。"}], [{"text": "歡迎，#h0#。正等著你回來呢。呵呵…看來挺吃驚的。作為醫生我待在這種地方覺得奇怪嗎？不過不只是我一個人。你認識的很多人都在這裡。"}, {"text": "是的。我們就是#b#m310000000#的末日反抗軍#k。平時在村裡過著平凡的生活，事實上在內心深處隱藏著極大的憤怒，用冷酷的理性準備與他們戰鬥的…校長就是指揮我們的指揮官。"}, {"text": "你肯定也看到了。我們村裡到處都是披著黑袍的人…他們的名字是#r黑色翅膀#k。為了邪惡的目的佔領我們村莊，搶走了我們的資源，控制了我們自由的意志。"}, {"text": "我們為了與黑色翅膀戰鬥而聚集在一起。我們怕露出這種覺悟，反而讓村莊陷入危險，表面上順從他們。所以像你一樣年輕的居民們還不知道我們的存在。"}, {"text": "不過你也是這個村子的居民，不想隱瞞這種事情。通過偶然的機會你也知道了有關黑色翅膀的事情，現在也就不隱瞞，就把你命為我們末日反抗軍的一員。"}, {"text": "我先說清楚…會有危險。受到不斷的修煉和戰鬥，為村子的犧牲，但無法承諾最後的勝利。說不定我們會失敗。不一定能夠打敗黑色翅膀…"}, {"text": "即使這樣還要選擇這麼危險的一條路，不是因為這條路是正確的。我們不是正義的使者。這只是為我們的戰鬥。用我們的雙手爭取我們的自由和和平才是我們的目的，這才是末日反抗軍。"}, {"text": "#h0#。\r\n你也想和我們一起走這條危險的路嗎？\r\n"}]];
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
