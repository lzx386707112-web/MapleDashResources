function start() {
    cm.sendYesNo(cm.getMapId() == 400000001 && cm.getQuestStatus(38181) == 1 ? "要透過次元傳送門前往弓箭手村嗎？" : "要透過次元傳送門返回六條岔道嗎？");
}

function action(mode, type, selection) {
    if (mode == 1) {
        var source = cm.getMapId();
        var quests = [36746, 38181];
        for (var i = 0; i < quests.length; i++) {
            if (source == 400000001 && cm.getQuestStatus(quests[i]) == 1) cm.setQuestProgress(quests[i], "dimensionGatePending", "1");
        }
        if (source == 400000001 && cm.getQuestStatus(38181) == 1) cm.warp(100000000, 24);
        else cm.warp(104020000, "fromPantheon00");
    }
    cm.dispose();
}
