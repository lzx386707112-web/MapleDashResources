function enter(pi) {
    var eim = pi.getEventInstance();
    if (!eim || pi.getMapId() != parseInt(eim.getProperty("battle"))) return false;
    if (eim.getProperty("clear") != "0" || eim.getProperty("innerActive") != "1" || eim.getProperty("innerOpen") != "1") return false;
    if (pi.getPortal().getName() != eim.getProperty("innerPortal")) return false;
    pi.warp(parseInt(eim.getProperty("inside")), 0);
    return true;
}
