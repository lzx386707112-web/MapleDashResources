function start(ms) {
    var map = ms.getMapId();
    if (map == 450010900 || map == 450010400) {
        var target = map == 450010900 ? 450010930 : 450010500;
        ms.changeMusic("Bgm00/Silence");
        ms.playBossIntro("Effect/Direction20.img/effect/BM2_hillahAppear_spine", "SoundEff/BM2/hillahappear",
            14100, 700, target, 100, 1000, 100, 1500, "UI/UIWindow8.img/DirectionSkip", 100);
    }
}
