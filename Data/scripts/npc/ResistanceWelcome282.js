function start() {
    var job = cm.getJobId();
    if (cm.getMapId() == 310000000 && (job == 3000 || job == 3001) && cm.getQuestStatus(23000) == 0 && cm.getQuestProgress(23000, "welcomed") != "1") {
        cm.setQuestProgress(23000, "welcomed", "1");
        cm.sendOk(cm.getQuestText(23000, 0));
    }
    cm.dispose();
}
