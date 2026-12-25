function start() {
    if (cm.getMapId() != 931050220 || !cm.isQuestStarted(23268)) { cm.dispose(); return; }
    if (!cm.haveItem(4350003) && cm.canHold(4350003, 1)) cm.gainItem(4350003, 1);
    if (cm.haveItem(4350003)) {
        cm.setQuestProgress(23268, "diary", "1");
        cm.sendOk(cm.getQuestText(23268, 2));
    }
    else cm.sendOk("请在其他栏空出一格后再阅读日记。");
    cm.dispose();
}
