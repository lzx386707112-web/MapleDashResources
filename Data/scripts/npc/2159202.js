function start() {
    if (cm.getMapId() != 931000420 || !cm.isQuestStarted(23121) || !cm.haveItem(4032744)) { cm.dispose(); return; }
    if (cm.countMonster(9300414) || cm.getQuestProgressInt(23121, "9300414") < 5) {
        cm.sendOk("请先击退机场里的盗贼。");
    } else {
        cm.setQuestProgress(23131, "delivered", "1");
        cm.warp(310000010, 0);
    }
    cm.dispose();
}
