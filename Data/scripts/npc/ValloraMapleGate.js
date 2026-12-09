function start() {
    if (cm.getMapId() != 410004112) {
        cm.dispose();
        return;
    }
    var status = cm.getQuestStatus(36837);
    if (status == 1 && !cm.hasQuestNpcSpeechProgress(36837)) {
        cm.sendOk("請先與#p3006686#對話後，再透過次元傳送門前往楓之谷世界。");
        cm.dispose();
        return;
    }
    if (status == 1 || status == 2) {
        cm.sendYesNo("要透過次元傳送門前往楓之谷世界嗎？");
        return;
    }
    cm.sendOk("目前還無法使用次元傳送門。");
    cm.dispose();
}

function action(mode, type, selection) {
    if (mode == 1) {
        var status = cm.getQuestStatus(36837);
        if (cm.getMapId() == 410004112 && ((status == 1 && cm.hasQuestNpcSpeechProgress(36837)) || status == 2)) {
            cm.warp(104000010, 0);
        }
    }
    cm.dispose();
}
