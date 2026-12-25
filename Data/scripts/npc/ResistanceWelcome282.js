function start() {
    if (cm.getMapId() == 310000000 && cm.getJobId() == 3000 && cm.getQuestStatus(23000) == 0 && cm.getQuestProgress(23000, "welcomed") != "1") {
        cm.setQuestProgress(23000, "welcomed", "1");
        cm.sendOk(cm.getQuestText(23000, 0));
    }
    cm.dispose();
}
