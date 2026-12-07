function enter(pi) {
    if (pi.getMapId() != 910700200) return false;
    if (pi.getQuestStatus(30002) == 1) {
        pi.setQuestProgress(30002, "outportal", "2");
        pi.sendOk(pi.getQuestText(30002, 1)); pi.dispose(); return true;
    }
    if (pi.getQuestStatus(30003) == 1) pi.setQuestProgress(30003, "portaluse", "2");
    pi.warp(105040000, "root00");
    return true;
}
