function enter(pi) {
    var job = pi.getPlayer().getJob().getId();
    if (pi.getMapId() != 331001130 || (job != 14000 && job != 14200)) return false;
    pi.warp(331001000, 0);
    return true;
}
