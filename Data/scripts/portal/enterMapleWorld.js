function enter(pi) {
    if (pi.getMapId() != 320000100) return false;
    var job = pi.getJobId();
    if (job < 10112 || job > 10114) return false;
    pi.warp(100000000, 0);
    return true;
}
