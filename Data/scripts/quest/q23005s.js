var questId = 23005;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["你是#h0#…？什麼事情？我正忙著發傳單呢？你是在按照校長的吩咐在幫村民的忙？真的嗎？…那就拜託你一件事情吧。"], "1": ["謝謝你幫我發傳單。雖然我很想親自去貼，可是他們不允許。他們不喜歡村裡人共用情報。如果得不到情報會如何呢？\\r\\n#L0##b不知道才好…#l\\n#L1#什麼也不知道，過著和娃娃一樣的生活。#l\\n#L2#我也不清楚。#l\\n#k", "正確。再這樣下去村裡人就會成為名叫村莊的箱子裡的娃娃。不能讓這種情況一直下去。"]};
var accepted = ["村子的自由市場前面會有一個公告欄。請把我剛才給的傳單貼在公告欄吧。#k公告欄裡會有點擊兩個字，很好找。"];
var rejectedAnswer = "對你來說這個問題太難了嗎？沒有任何情報的人到底能不能作出正確的判斷，考慮好後再回答吧。";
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
