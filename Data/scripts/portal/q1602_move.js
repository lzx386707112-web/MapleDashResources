function enter(pi) {
    if (!pi.isQuestActive(1602)) return false;
    pi.playPortalSound();
    pi.warp(931050402, 0);
    return true;
}
