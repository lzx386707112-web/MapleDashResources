var Q = 36849;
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
    if (qm.getQuestStatus(Q) != 1 || qm.getMapId() != 410004105) { qm.dispose(); return; }
    originMap = qm.getMapId();
    completing = true;
    page = 0;
    pages = [qm.getQuestText(Q, 2),
        "蓮回到從前與莎雅一同生活的湖畔住處，見到了麗娜和娜莉。麗娜告訴她，整理屋子時發現了一封寫給蓮的信。",
        "莎雅在信中說，她早已知道靈藥無法治好自己的傷。但她也知道，如果蓮還沒拿到靈藥，她便先離開，蓮一定會一直責怪自己，所以不忍心阻止她。",
        "莎雅用最後的力氣留下這封信。她希望能親口向蓮說明、替蓮擦去眼淚，也想當面告訴她，一同度過的時光對自己有多麼重要。",
        "莎雅祝願蓮往後的日子都能幸福快樂，就像蓮曾讓她度過的日子一樣。信的最後，她請這位永遠的朋友不要哭泣。",
        "麗娜發現蓮在流淚。蓮告訴她，這封信來自珍惜的朋友；她繼續旅行、幫助人們，是想完成朋友的心願，也因為自己喜歡探索世界。",
        "蓮說自己還會回來。麗娜答應，下次蓮來訪時，要為她準備豐盛的飯菜。"];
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
    qm.setQuestProgress(Q, "dummy", qm.getQuestRequiredProgress(Q, "dummy"));
    qm.completeDataQuest(Q);
    qm.dispose();
}
