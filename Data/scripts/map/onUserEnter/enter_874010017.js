function start(ms) {
    var job = ms.getJobId();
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
