var questId = 23003;
var speeches = [[{"text": "#h0#？有什麼事情？那裡不舒服嗎？那麼趕快診斷…啊？校長讓你來幫助村民？讓你？你已經到這個年紀了啊…"}, {"text": "剛好需要一些人手來的正好。那能不能幫我摘來路燈上的#t2022712#？因為不好吃一般都不吃，但如果好好利用就能製作藥效不錯的藥。"}], [{"text": "真是太謝謝了。因為之前儲存的藥都被他們搶走了。…咳，急了一些，如果連#t2022712#也用完了，不知道該怎麼辦…為村民的健康著想，最先要做什麼事情呢？\r\n#L0##b適當的運動的飲食療法#l\n#L1#只要用常備藥#l\n#L2##b营造一个尽量让人不生病、不受伤的环境。#l\n#k", "answer": 2, "feedback": {"0": "當然這也是非常重要的事情。但應該有比這更重要的事情吧？尤其在這個村子裡。請再想想。", "1": "當然準備這些也挺重要。可是先想一個不受傷的方法是不是更好？請再想想。"}}, {"text": "對。其實比起這種治療藥，更重要的是不受傷的環境。可是目前我們村子可不這樣…隨時都會受到他們的攻擊有人受傷的環境。可不能讓這種情況一直下去…"}]];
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
