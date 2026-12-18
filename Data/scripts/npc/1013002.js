function start() {
    if (cm.getMapId() != 900020220 || !cm.isQuestStarted(22005)) {
        cm.dispose();
        return;
    }
    if (cm.getQuestProgress(22005, "dragonEgg") == "1") {
        cm.warp(900020110, 0);
    } else {
        cm.showIntro("Effect/Direction4.img/getDragonEgg/Scene" + cm.getGender());
    }
    cm.dispose();
}
