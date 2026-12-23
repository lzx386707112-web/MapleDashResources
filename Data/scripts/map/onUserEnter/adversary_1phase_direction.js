function start(ms) {
    var map = ms.getMapId();
    if (map == 410020000 || map == 410021000 || map == 410022000 || map == 410023000) {
        ms.scheduleMapWarp(map, map + 100, 1200);
    }
}
