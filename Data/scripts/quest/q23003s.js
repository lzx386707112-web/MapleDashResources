var questId = 23003;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["#h0#？有什麼事情？那裡不舒服嗎？那麼趕快診斷…啊？校長讓你來幫助村民？讓你？你已經到這個年紀了啊…", "剛好需要一些人手來的正好。那能不能幫我摘來路燈上的#t2022712#？因為不好吃一般都不吃，但如果好好利用就能製作藥效不錯的藥。"], "1": ["真是太謝謝了。因為之前儲存的藥都被他們搶走了。…咳，急了一些，如果連#t2022712#也用完了，不知道該怎麼辦…為村民的健康著想，最先要做什麼事情呢？\\r\\n#L0##b適當的運動的飲食療法#l\\n#L1#只要用常備藥#l\\n#L2#不會受傷的環境#l\\n#k", "對。其實比起這種治療藥，更重要的是不受傷的環境。可是目前我們村子可不這樣…隨時都會受到他們的攻擊有人受傷的環境。可不能讓這種情況一直下去…"]};
var accepted = ["感謝你答應，那拜託收集 #t4034738#。 #r普通攻擊行道樹的話#k #t4034738#會掉下來的，所以收集 #b2個#k吧！拜託喔。", "啊對了，行道樹長這樣…#i3800090#村子和公園到處都有，不難找到。"];
var rejectedAnswer = "";
var finishing = false;
var page = 0;
var waiting = false;
function show() {
    var lines = speeches[finishing ? "1" : "0"];
    if (finishing && questId == 23005 && page == 0) { qm.sendSimple(lines[page]); return; }
    if (page < lines.length - 1) qm.sendNext(lines[page]);
    else qm.sendAcceptDecline(lines[page]);
}
function begin(mode) {
    if (waiting) { action(mode, 0, 0); return; }
    var state = qm.getQuestStatus(questId);
    if ((finishing ? state != 1 : state != 0) || (sourceJob && qm.getJobId() != sourceJob)) {
        qm.dispose(); return;
    }
    waiting = true;
    page = 0;
    show();
}
function start(mode, type, selection) { begin(mode); }
function end(mode, type, selection) { finishing = true; begin(mode); }
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    if (finishing && questId == 23005 && page == 0 && (type != 4 || selection != 1)) {
        waiting = false;
        qm.sendOk(rejectedAnswer);
        qm.dispose(); return;
    }
    var lines = speeches[finishing ? "1" : "0"];
    if (page < lines.length - 1) { page++; show(); return; }
    waiting = false;
    var state = qm.getQuestStatus(questId);
    if ((finishing ? state != 1 : state != 0) || (sourceJob && qm.getJobId() != sourceJob)) {
        qm.dispose(); return;
    }
    if (finishing) {
        if (qm.completeDataQuest(questId)) {
            if (targetJob) qm.changeJobById(targetJob);
            qm.sendOk(qm.getQuestText(questId, 2));
        }
    } else if (qm.startDataQuest(questId)) {
        qm.sendOk(accepted.length ? accepted.join("\r\n\r\n") : qm.getQuestText(questId, 1));
    }
    qm.dispose();
}
