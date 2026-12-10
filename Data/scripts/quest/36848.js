var Q = 36848;
var waiting = false;
var completing = false;
var originMap = 0;
var page = 0;
var pages = [];

function start(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    if (qm.getQuestStatus(Q) != 0) { qm.dispose(); return; }
    originMap = qm.getMapId();
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(Q, 0));
}

function end(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    if (qm.getQuestStatus(Q) != 1 || qm.getMapId() != 410004101) { qm.dispose(); return; }
    originMap = qm.getMapId();
    completing = true;
    page = 0;
    pages = [qm.getQuestText(Q, 2),
        "卡爾曼詢問蓮在楓之谷世界的旅途，並告訴她最近聽到的傳聞：當初綁走村民的亥雷普祭司洛圖莎，為追求更強大的力量，已經變成了怪物。",
        "洛圖莎仍在尋找蓮，為此在旅人公會引起騷動。不過卡爾曼告訴蓮，洛圖莎已乘船離開，也不知道瓦洛拉次元傳送門的存在，暫時無法追到楓之谷世界。",
        "蓮想起在萬神殿見過的幽靈，思考那是否就是卡爾曼所說的怪物。她向會長道謝，並請他照看住在湖邊的麗娜。"];
    waiting = true;
    qm.sendNext(pages[page]);
}

function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    if (qm.getMapId() != originMap) { waiting = false; qm.dispose(); return; }
    if (!completing) {
        waiting = false;
        if (qm.getQuestStatus(Q) == 0) qm.startDataQuest(Q);
        qm.dispose();
        return;
    }
    if (qm.getQuestStatus(Q) != 1) { waiting = false; qm.dispose(); return; }
    page++;
    if (page < pages.length) { qm.sendNext(pages[page]); return; }
    waiting = false;
    
    qm.completeDataQuest(Q);
    qm.dispose();
}
