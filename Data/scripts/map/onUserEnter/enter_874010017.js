function start(ms) {
    var job = ms.getJobId();
    if (job == 4002 || job == 4200 || job == 4210 || job == 4211 || job == 4212 || job == 4213 || job == 4214) {
        if (!ms.isQuestCompleted(68534)) ms.createPortal("kannaGathering", 1640, -269, "kannaGathering282", 0, "Map/MapHelper.img/portal/game/pv");
        if (!ms.isQuestCompleted(68530)) ms.openNpc(9402392, "KannaStory282");
        return;
    }
    if (job != 4001 && job != 4100 && job != 4110 && job != 4111 && job != 4112 && job != 4113) return;
    var map = ms.getMapId();
    if (ms.isQuestCompleted(68513) && ms.isQuestCompleted(68509) && ms.getCharacterExtendValue("hayatoPrologueVersion282") == "2") {
        if (map < 874010017) ms.warp(807000000, 0);
        return;
    }
    if (map >= 874010017 && ms.getCharacterExtendValue("hayatoOpeningAuto282") != "1") return;
    ms.saveOrUpdateCharacterExtendValue("hayatoOpeningAuto282", "0");
    ms.openNpc(9402392, "HayatoOpening282");
}
