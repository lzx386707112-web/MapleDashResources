function enter(pi) {
    var current = pi.getMapId();
    if (current != 410007180 && current != 410008080 && current != 410008380 && current != 410008680) return false;
    var event = pi.getEventInstance();
    if (!event || event.getProperty("Clear_B2") != "1") return false;
    pi.playPortalSound();
    pi.warp(current + 40, 0);
    return true;
}
