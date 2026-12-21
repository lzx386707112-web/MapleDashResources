var questId = 23023;
var sourceJob = 3200;
var targetJob = 3210;
var speeches = {"0": ["準備好進行任務了嗎？這次任務是出校從外部收集情報回到根據地的#b黑色翅膀，搶回他們的文件#k。", "越是重要的情報，黑色翅膀們也會加強保安，可能會比較困難。轉移情報的隊員也很厲害…但是對隱藏身分的我們末日反抗軍來說，沒有比獲取情報更重要的任務了。", "一直鍛煉至今的你，我認為可以完成任務。所以，雖然覺得困難，但還是想交給你去做。怎麼樣？有信心嗎？能做到嗎？"], "1": ["任務是消滅從外部進入收集情報的黑色翅膀，並且取得他擁有的情報。等待且消滅搭乘飛行船回來的黑色翅膀，然後帶回情報吧。#p2151001#說能看見熟悉的面孔，叫我好好期待…那是什麼意思呢？總之前往#b#m310000010##k吧。\r\n\r\n#i4032737# #t4032737# #b#c4032737# / 1#k\r\n"]};
var accepted = ["好！那麼去機場吧。大約現在出去的黑色翅膀團員們已經到達#b#m310000010##k了。他們移動緩慢應該很容易抓到。除掉他們後搶來報告書吧。", "呵呵…你會看到眼熟的人。可以期待哦。希望能做得漂亮。"];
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
