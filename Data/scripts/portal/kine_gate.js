function enter(pi) {
    var map = pi.getMapId();
    var job = pi.getPlayer().getJob().getId();
    if (job < 14200 || job > 14214 || pi.getQuestStatus(22749) != 2) return false;
    if (map == 331001000) pi.warp(101020400, 0);
    else if (map == 101020400) pi.warp(331001000, 0);
    else return false;
    return true;
}
