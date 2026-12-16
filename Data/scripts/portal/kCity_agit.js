function enter(pi) {
    var map = pi.getMapId();
    if (map != 331000000) return false;
    var job = pi.getPlayer().getJob().getId();
    if (job != 14000 && job != 14200 && job != 14210 && job != 14211 && job != 14212 && job != 14213) return false;
    pi.warp(331001000, 0);
    return true;
}
