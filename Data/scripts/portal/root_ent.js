function enter(pi) {
    if (pi.getMapId() != 105010000) return false;
    if (pi.getQuestStatus(30000) == 0) {
        pi.sendOk(pi.getQuestText(30000, 0)); pi.dispose(); return false;
    }
    if (pi.getQuestStatus(30000) == 1) pi.setQuestProgress(30000, "ent", "1");
    pi.warp(pi.getQuestStatus(30006) == 2 ? 105200000 : 910700200, 0);
    return true;
}
