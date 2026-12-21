var questId = 23000;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["你好，#h0#？今天沒有課程為什麼來學校了？是不是作業做不下去了？來，不用為難說出來吧。\\r\\n#L0##b怎樣才能快速升到10級呢？我覺得校長應該知道，希望校長能幫助我。#l\\n#k", "到10級…？嗯，你就是他說的…啊，沒有。提高級別的方法非常簡單。經歷各種不同的經驗很快就能提高。\\r\\n#L0##b經驗？你是說經驗值嗎？怎樣才能累積經驗值呢？請告訴我快速累積經驗的方法！#l\\n#k", "累積經驗的方法很多，但是我想推薦給#h0#的方法是去幫助村裡的人。去找需要幫助的人幫忙就能很快提高級別。能做到吧？"], "1": ["已經幫了很多人的忙了。怎麼樣？有沒有什麼感觸？雖然有點累，但是幫助別人是不是件開心的事情？\\r\\n#L0##b看到村裡的人開心，我也很高興。#l\\n#L1#真不知道為什麼就讓我去做這種事，麻煩死了。#l\\n#L2#不管如何，我現在只想休息。#l\\n#k", "#h0#，我就知道你會這麼說。"]};
var accepted = ["好。那麼#b去找村裡人提供幫助吧#k。需要幫助的人很多，可以隨便找一個人…不過先去幫助最近的#b幼稚園老師，#p2152001##k怎麼樣？祝你好運。"];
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
