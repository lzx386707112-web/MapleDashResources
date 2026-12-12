function start(ms) {
    var map = ms.getMapId();
    if (map == 410002040 || map == 410002140 || map == 410002240) {
        ms.playBossIntro("Effect/Direction20.img/bossSeren/2pahse_spine", "SoundEff/seren/2phase", 9300, 700, map + 20);
    }
}
