function start(ms) {
    var map = ms.getMapId();
    if (map == 410020000 || map == 410021000 || map == 410022000 || map == 410023000) {
        ms.playBossIntro("Effect/Direction30.img/odium/spine/3", "", 10000, 700, map + 100);
    }
}
