var questId = 23033;
var sourceJob = 3210;
var targetJob = 3211;
var speeches = {"0": ["準備好進行任務了嗎？這次任務比較複雜。從村子一直往右邊走就有發電所和礦山，這你也知道吧？這都是我們村的，但現在被黑色翅膀們搶走了…", "禁止人們出入後，不知道在做什麼勾當，從發電所發到村子的能源越來越少了。因此村民的生活變得更加不便。調查了黑色翅膀們到底在做什麼，終於得到了答案。", "黑色翅膀們在發電所製作了非常巨大的#r#o9001032##k，把我們村的能源傳送到別的地方。不知道要用在什麼地方，但肯定不會是好事…", "現在知道這次任務是什麼了吧？這次任務是進入#b發電所地下動力室#k，破壞黑色翅膀想要搶走我們村能源的那個#o9001032#。需要在短時間內完成，也不能投入過多的人力。知道為什麼嗎？", "黑色翅膀作為根據地的發電所，對我們村子來說是非常重要的設施。在戰鬥中如果發電所爆炸的話就完蛋了。可不只是失去發電所這麼簡單。與發電所相連的線路會連續爆炸，會毀滅整個村子的。", "黑色翅膀們第一個佔據發電所，也是為了用它來威脅我們。在破壞村莊的威脅下，議長只能在同意黑色翅膀統治村莊的條約上簽了字…咳。", "總之，這次任務是在末日反抗軍中難度最高的任務之一。再給你一次機會。如果沒有信心可以放棄。因為除了你還會危及到其他人。怎麼樣？這樣也要去做嗎？"], "1": ["發電廠要送去埃德爾斯坦的能量，被黑色翅膀轉移到其他地方了。任務就是破壞那個 <#r#o9001032##k>。詳細計畫如下。\r\n\r\n1.偽裝成黑色翅膀躲進礦山。\r\n2.從#b#m310050100##k進入地下動力室\r\n3.消滅#r#o9001032##k後返回\r\n\r\n雖然是艱困的任務，只要按部就班執行計畫，就並非完全不可能。那…我們走吧？\r\n\r\n#o9001032##r #a230331##k\r\n\r\n※任務進行失敗時，放棄後重新開始\r\n\r\n"]};
var accepted = ["發電所周圍有很多黑色翅膀的手下，很難進去。但是不可能沒有空隙。斯蒂芬那個傢伙好像在做什麼事情，應該能找到#b偽裝成黑色翅膀#k的方法。", "#b偽裝成黑色翅膀後儘快進入發電所地下動力室，破壞#o9001032#後立刻逃出來#k．．．說得容易做起來難。可是我相信你能夠做得到。那我就等你的好消息。\\r\\n #r ※接受時自動移動至任務地圖。#k"];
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
