var questId = 23001;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["呼啊啊～好睏…咦 ？不是#h0#嗎？什麼事？嗯？你說因校長有吩咐你聽村莊人們的委託而來的？嘿？原來。原來如此。好！那麼不拒絕而會超多的委託好了！\\r\\n", "也是，不會是個很了不起的事。最近我們幼稚園前看起來很空虛，所以向要建設一個花園，剛好要人可以幫忙太好了。可以幫我收集一下在花園裡種的 #b#t4000595##k嗎？"], "1": ["收集了#t4000595#嗎？很誇張吧？跟以前我上幼稚園的時候不一樣，最近村莊的氣氛也很憂鬱…該要做這些事情吧？孩子需要這些是必須的嗎？你覺得我們村莊的孩子需要的東西是什麼？\\r\\n#L0##b村莊的和平#l\\n#L1#機器人?#l\\n#L2#最好少管這種事。#l\\n#k", "果然如此？現在我們村莊…太不穩定。所以我們這種大人要更盡力…讓別人看花也是很好，但也會有另外方法…"]};
var accepted = ["收集#t4000595# 不會很難。往左邊出去狩獵 #r#o0150000##k之後，撿它們掉落的#t4000595#就可以。拿給#b5個#k的話，上幼稚園的我們村莊的孩子應該會很開心吧？那拜託一下了。"];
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
