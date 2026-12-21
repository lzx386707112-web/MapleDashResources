var questId = 23004;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["啦啦啦～你好，#h0#？今天天氣不錯吧？這種天氣打掃衛生也很開心。可是有什麼事情找我？恩？按照校長的吩咐在幫助村民！哈哈～原來如此。你已經到了這個年紀了？", "那我就不客氣了？我在打掃村子，雖然村子由我打理非常乾淨，但是村子周圍就不一樣了。所以能不能幫我去打掃？不難的。"], "1": ["垃圾全部撿好了？希望村子周圍會變得更乾淨。我也想和以前一樣親自去做，可是我也有事情…如果他們沒有統治村子入口的話，早就做了…你覺得在這村子裡首先要除掉的是什麼？\\r\\n#L0##b散落四周的垃圾#l\\n#L1#不必要的傳單#l\\n#L2#消滅自由的統治#l\\n#k", "對。但是這種話隨便說出來會有麻煩的…噓，在這裡要安靜。總有一天會找到能夠隨便吐露對他們的厭惡之情的地方。"]};
var accepted = ["很好！那先擊退#r#o0150002##k撿拾那些傢伙的#b#t4000597##k之後拿給我。大概拿#b5個#k給我，相信街道就會變乾淨了！那麼就拜託你囉。\\r\\n #r ※接受時自動移動至任務地圖。#k\\r\\n"];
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
