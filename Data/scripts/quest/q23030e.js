var questId = 23030;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["好久不見啊，#h0#。一段時間沒見的確成長很多啊。竟然60級了... 真的是沒想過的變化呀。有你這樣的學生身為老師非常開心啊。", "對了，我擔心沒有聯絡到你才告訴你，針對成績優秀的學生正進行#b特殊課程現場學習#k。如果有時間去聽一聽怎麼樣？對你會有幫助的。"], "1": ["好久不見，#h0#。哎呀~這段時間已經成長了不少啊？我們的小朋友什麼時候能長成你這樣啊…咳~不久前還鬧著要到屋頂上去呢…", "對了，可不是來聊天的。這次有個新的任務要給你。比較有難度，看你上次成功盜取情報，決定把這次任務交給你。怎麼樣？能做到吧？如果覺得困難可以放棄。"]};
var accepted = ["特殊課程現場學習由#h0#的#b班主任#k在教室教課。到#b學校#k去找老師，看看是什麼課程吧。呵呵，那希望你通過這次課程有進一步的成長。"];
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
