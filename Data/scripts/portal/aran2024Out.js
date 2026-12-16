function enter(pi) {
    if (pi.getMapId() == 993218240) {
        pi.warp(140000000, 0);
        return true;
    }
    if (pi.getMapId() != 993218210) return false;
    if (pi.isQuestStarted(36964) && pi.mapMobCount() == 0) {
        if (!pi.haveItem(4037303)) pi.gainItem(4037303, 1);
        if (!pi.haveItem(4037303)) return false;
        pi.warp(140000000, 0);
    } else pi.warp(140030000, "out00");
    return true;
}
