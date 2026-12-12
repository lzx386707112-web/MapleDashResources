function start(ms) {
    var map = ms.getMapId();
    if (map == 410002000 || map == 410002100 || map == 410002200) {
        ms.playBossIntro("Effect/Direction20.img/bossSeren/1pahse_spine", "SoundEff/seren/1phase", 11500, 700, map + 20);
    }
}
