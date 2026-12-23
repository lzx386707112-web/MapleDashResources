function start(ms) {
    var map = ms.getMapId();
    if (map == 410020200 || map == 410021200 || map == 410022200 || map == 410023200) {
        ms.scheduleMapWarp(map, map + 100, 1200);
    }
}
