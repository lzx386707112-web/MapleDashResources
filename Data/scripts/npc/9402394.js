function start() {
    var job = cm.getJobId();
    if (job == 4002 || job == 4200 || job == 4210 || job == 4211 || job == 4212 || job == 4213 || job == 4214) {
        cm.openNpc(9401182, "KannaStory282");
        return;
    }
    if ((job == 4001 || job == 4100 || job == 4110 || job == 4111 || job == 4112 || job == 4113) && (!cm.isQuestCompleted(68513) || cm.getCharacterExtendValue("hayatoPrologueVersion282") != "2" || !cm.isQuestCompleted(68509))) {
        cm.openNpc(9402392, "HayatoOpening282");
        return;
    }
    cm.sendOk("開場劇情已經結束，之後的故事請從任務選單確認。");
    cm.dispose();
}
