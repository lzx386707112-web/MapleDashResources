function start(ms) {
    var instance = ms.getPlayer().getEventInstance();
    if (instance && instance.getProperty("hayatoOpening282") == "1") return;
    ms.warp(874010017, 0);
    ms.getPlayer().saveCharToDB();
}
