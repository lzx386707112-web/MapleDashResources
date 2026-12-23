function start(ms) {
    var map = ms.getMapId();
    if (map == 410020400 || map == 410021400 || map == 410022400 || map == 410023400) {
        ms.scheduleMapWarp(map, map + 100, 1200);
    }
}
