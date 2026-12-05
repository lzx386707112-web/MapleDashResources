function enter(pi) {
    if (pi.getMapId() != 410004109 || !(pi.getQuestStatus(36837) == 1 || pi.getQuestStatus(36837) == 2)) return false;
    pi.warp(410004112, 0);
    return true;
}
