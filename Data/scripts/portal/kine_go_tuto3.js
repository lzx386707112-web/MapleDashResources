function enter(pi) {
    var job = pi.getPlayer().getJob().getId();
    var map = pi.getMapId();
    if ((map != 331001120 && map != 331001200 && map != 331001300) || (job != 14000 && job != 14200)) return false;
    pi.warp(331001130, 0);
    return true;
}
