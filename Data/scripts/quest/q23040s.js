var questId = 23040;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["突然跟你說話，真是不好意思，#h0#。現在忙嗎？現在正在緊急召集參加特殊課程的學生。\\r\\n#L0##b緊急召集？突然什麼事情？難道出了什麼事情嗎？#l\\n#k", "啊…不用擔心。不是什麼大事，可能就是緊急聯絡網練習，之類的吧…\\r\\n#L0##b(說是這麼說，校長的額頭佈滿了汗珠。末日反抗軍出了什麼事情了嗎？！)#l\\n#k", "快去教室看看吧！越快越好！"], "1": ["#h0#！正等著你呢。有件擔心的事，才這麼急著叫你過來的。看了旁邊你就知道…你的轉職教官出去執行任務時，失去了聯繫。"]};
var accepted = ["這次不是班主任，而是負責緊急召集的負責老師在等著你。不要驚慌，快到#b學校#k去找那個人吧。快！"];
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
