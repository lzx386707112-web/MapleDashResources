function start(ms) {
    var map = ms.getMapId();
    if (map == 410020400 || map == 410021400 || map == 410022400 || map == 410023400) {
        ms.playBossIntro("Effect/Direction30.img/odium/spine/5", "", 6670, 700, map + 100);
    }
}
