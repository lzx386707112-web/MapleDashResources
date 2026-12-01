function start(ms) {
    var job = ms.getJobId();
    if (job != 4001 && job != 4100 && job != 4110 && job != 4111 && job != 4112 && job != 4113) return;
    ms.getPlayer().saveCharToDB();
    if (ms.getMapId() == 874010017 && ms.getCharacterExtendValue("hayatoOpeningPaused282") == "1") return;
    ms.openNpc(9402392, "HayatoOpening282");
}
