function enter(pi) {
    if (pi.getMapId() != 331001000) return false;
    var job = pi.getPlayer().getJob().getId();
    if (job < 14200 || job > 14214) return false;
    pi.warp(331001300, 0);
    return true;
}
