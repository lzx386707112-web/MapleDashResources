function enter(pi) {
    var map = pi.getMapId();
    var job = pi.getJobId();
    if (map < 931050040 || map > 931050049) return false;
    if (job != 3100 && job != 3101) return false;
    pi.warp(310010000, 0);
    return true;
}
