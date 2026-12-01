function start() {
    var job = cm.getJobId();
    if ((job == 4001 || job == 4100 || job == 4110 || job == 4111 || job == 4112 || job == 4113) && !cm.isQuestCompleted(68516)) {
        cm.openNpc(9402392, "HayatoOpening282");
        return;
    }
    cm.sendOk("前往楓葉丘陵的道路已經開通，繼續前進吧。");
    cm.dispose();
}
