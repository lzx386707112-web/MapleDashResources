var questId = 23010;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["#h0#。等級到了10級了？真是太棒了！我就知道#h0#肯定能做到的。做的非常好，作為獎勵給你一個禮物。你有足夠的資格。收下禮物吧。呵呵，應該是你所期待的東西。"], "1": ["歡迎，#h0#。正等著你回來呢。呵呵…看來挺吃驚的。作為醫生我待在這種地方覺得奇怪嗎？不過不只是我一個人。你認識的很多人都在這裡。", "是的。我們就是#b#m310000000#的末日反抗軍#k。平時在村裡過著平凡的生活，事實上在內心深處隱藏著極大的憤怒，用冷酷的理性準備與他們戰鬥的…校長就是指揮我們的指揮官。", "你肯定也看到了。我們村裡到處都是披著黑袍的人…他們的名字是#r黑色翅膀#k。為了邪惡的目的佔領我們村莊，搶走了我們的資源，控制了我們自由的意志。", "我們為了與黑色翅膀戰鬥而聚集在一起。我們怕露出這種覺悟，反而讓村莊陷入危險，表面上順從他們。所以像你一樣年輕的居民們還不知道我們的存在。", "不過你也是這個村子的居民，不想隱瞞這種事情。通過偶然的機會你也知道了有關黑色翅膀的事情，現在也就不隱瞞，就把你命為我們末日反抗軍的一員。", "我先說清楚…會有危險。受到不斷的修煉和戰鬥，為村子的犧牲，但無法承諾最後的勝利。說不定我們會失敗。不一定能夠打敗黑色翅膀…", "即使這樣還要選擇這麼危險的一條路，不是因為這條路是正確的。我們不是正義的使者。這只是為我們的戰鬥。用我們的雙手爭取我們的自由和和平才是我們的目的，這才是末日反抗軍。", "#h0#。\\r\\n你也想和我們一起走這條危險的路嗎？\\r\\n"]};
var accepted = ["#b打開背包消耗欄使用給你的邀請書吧#k。晚了就不能用了。請立即使用。知道了吧？馬上打開背包啊？那麼…等你哦。"];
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
