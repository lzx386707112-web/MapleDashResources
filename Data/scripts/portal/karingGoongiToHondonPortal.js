function enter(pi) {
    var current = pi.getMapId();
    if (current != 410007140 && current != 410008040 && current != 410008340 && current != 410008640) return false;
    var event = pi.getEventInstance();
    if (!event || event.getProperty("Clear_B1") != "1") return false;
    pi.playPortalSound();
    pi.warp(current + 80, 0);
    return true;
}
