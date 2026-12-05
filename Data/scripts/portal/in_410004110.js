function enter(pi) {
    if (pi.getMapId() != 410004100 || !pi.getPlayer().haveItemEquipped(1006861) || pi.getQuestStatus(36827) != 1 && pi.getQuestStatus(36827) != 2) return false;
    pi.warp(410004110, "out00");
    return true;
}
