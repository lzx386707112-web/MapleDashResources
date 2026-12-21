var questId = 23043;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["#p2151001#親自參與的任務就是調查黑色翅膀的新武器。黑色翅膀的瘋狂科學家，獲得了#p2154009#在研究新武器的情報。", "偽裝成黑色翅膀潛入礦山後，一直潛入到正在開發新武器的實驗室為止，肯定是#p2151001#做到的。可是之後就沒有聯繫了。", "#p2151001#一樣的實力派沒想到會這樣…老實說我們也沒有預料到。但是不能就這樣放任不管。一定要找到他。這件事…想讓你去做。"], "1": ["…呃…好熟悉的臉啊，我是在做夢嗎？不，好疼，應該不是夢。#h0#…在這種地方見到你，真是太高興了…"]};
var accepted = ["教你的#p2151001#都被陷害了…肯定不是簡單的事情。不，老實說是要豁出性命的危險事情。可是能夠委託的人只有你。請務必救救#p2151001#。", "剛剛給你的就是能夠歸還到這裡，我們底下總部的#t4032740#。因為是貴重的東西，不經常使用，但這種時候沒必要省著。這個先給你，找到#p2151001#後一起使用，回到這裡吧。", "就像#p2151001#一樣，#b偽裝成黑色翅膀進入礦山後，接近#p2154009##k查看在哪個實驗室做著新武器開發實驗。進入實驗室就能知道#p2151001#發生了什麼事情吧．．．祝你好運。\\r\\n #r ※接受時自動移動至任務地圖。#k"];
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
