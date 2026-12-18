function start() {
    if (!cm.isQuestStarted(22005)) {
        cm.sendOk("请先接取救出小猪仔任务。");
    } else if (cm.getMapId() != 900020110) {
        cm.dispose();
        return;
    } else if (!cm.containsAreaInfo(22014, "egg=o") && cm.getQuestProgress(22005, "dragonEgg") != "1") {
        cm.sendOk("先查看附近的龙巢，发现龙蛋后再带小猪回去。");
    } else {
        if (cm.haveItem(4032449)) { cm.sendOk("小猪已经跟着你了，带它回农场吧。"); cm.dispose(); return; }
        if (!cm.canHold(4032449, 1)) { cm.sendOk("请先整理背包空间。"); cm.dispose(); return; }
        cm.gainItem(4032449, 1);
        cm.playerMessage(5, "你救了小猪。");
    }
    cm.dispose();
}
