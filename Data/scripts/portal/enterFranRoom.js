function enter(pi) {
    if (pi.getMapId() != 310050000 || !pi.isQuestStarted(23268)) return false;
    pi.warp(931050220, 0);
    return true;
}
