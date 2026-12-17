function enter(pi) {
    if (pi.getMapId() != 331001000 && pi.getMapId() != 331001400 && pi.getMapId() != 331001500) return false;
    var job = pi.getPlayer().getJob().getId();
    if (job != 14000 && job != 14200 && job != 14210 && job != 14211 && job != 14212 && job != 14213) return false;
    pi.warp(331000000, 0);
    return true;
}
