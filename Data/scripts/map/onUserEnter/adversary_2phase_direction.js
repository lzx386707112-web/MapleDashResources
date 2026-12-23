function start(ms) {
    var map = ms.getMapId();
    if (map == 410020200 || map == 410021200 || map == 410022200 || map == 410023200) {
        ms.playBossIntro("Effect/Direction30.img/odium/spine/2", "", 13330, 700, map + 100);
    }
}
