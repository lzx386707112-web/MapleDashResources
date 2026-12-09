function enter(pi) {
    var player = pi.getPlayer();
    pi.playPortalSound();
    if (player.canRecoverLastBanish()) {
        var banishInfo = player.getLastBanishData();
        player.changeMap(banishInfo.getLeft(), banishInfo.getRight());
        player.clearBanishPlayerData();
    } else if (pi.getEventInstance() != null) {
        pi.warp(271041100, 0);
    } else {
        pi.warp(271040000, 0);
    }
    return true;
}
