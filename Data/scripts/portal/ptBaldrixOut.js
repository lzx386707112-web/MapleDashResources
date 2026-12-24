function enter(pi) {
    var mapId = pi.getMapId();
    if (mapId == 410015000 || mapId == 410016100) {
        pi.playPortalSound();
        pi.warp(410013608, 0);
        return true;
    }
    pi.playerMessage(5, "戰鬥正在進行中。如欲離開，請點擊傳送點。");
    return false;
}
