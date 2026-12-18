function enter(pi) {
    if (pi.getMapId() != 100030200) return false;
    pi.playPortalSound();
    pi.warp(100030102, "west00");
    return true;
}
