function enter(pi) {
    var current = pi.getMapId();
    if (current != 410007220 && current != 410008120 && current != 410008420 && current != 410008720) return false;
    var event = pi.getEventInstance();
    if (!event || event.getProperty("Clear_B3") != "1") return false;
    pi.playPortalSound();
    pi.warp(current - 80, 0);
    return true;
}
