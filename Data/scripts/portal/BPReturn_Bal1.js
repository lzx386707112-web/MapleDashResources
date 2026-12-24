function enter(pi) {
    var targetMap = pi.getPlayer().getSavedLocation("BOSSPQ");
    pi.getPlayer().clearSavedLocation("BOSSPQ");
    if (targetMap < 0 || targetMap == 999999999 || targetMap == 410013608) targetMap = 410013600;
    pi.playPortalSound();
    pi.warp(targetMap, 0);
    return true;
}
