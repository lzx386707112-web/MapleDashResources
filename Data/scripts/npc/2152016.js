function start() {
    if (cm.getMapId() == 310000000 && cm.isQuestStarted(23113) && !cm.isQuestExpired(23113) &&
        cm.getPlayer().getBuffSource("MORPH") == 2210061) {
        cm.setQuestProgress(23113, "alibi", "1");
        cm.cancelItem(2210061);
        cm.sendOk(cm.getQuestText(23113, 2));
    } else if (cm.isQuestStarted(23113)) cm.sendOk(cm.getQuestText(23113, 1));
    cm.dispose();
}
