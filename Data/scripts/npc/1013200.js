function start() {
    if (!cm.isQuestStarted(22005) || cm.getMapId() != 900020110 || !cm.containsAreaInfo(22014, "egg=o")) {
        cm.sendOk("#b(你离小猪太远了。靠近一点抓住它。)");
    } else {
        if (cm.haveItem(4032449)) { cm.sendOk("小猪已经跟着你了，带它回农场吧。"); cm.dispose(); return; }
        if (!cm.canHold(4032449, 1)) { cm.sendOk("请先整理背包空间。"); cm.dispose(); return; }
        cm.gainItem(4032449, 1);
        cm.playerMessage(5, "你救了小猪。");
    }
    cm.dispose();
}
