//Author: kevintjuh93

function enter(pi) {
    if (pi.getMapId() != 900010100) return false;
    pi.playPortalSound();
    pi.warp(100030100, 0);
    return true;
}
