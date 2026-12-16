function enter(pi) {
    var job = pi.getPlayer().getJob().getId();
    if (pi.getMapId() != 331001110 || (job != 14000 && job != 14200)) return false;
    pi.warp(331001120, 0);
    return true;
}
