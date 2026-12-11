function start(ms) {
    if (ms.getEventInstance()) return;
    var mapId = ms.getMapId();
    var bossId = 0;
    if (mapId == 401060100) bossId = 8880000;
    else if (mapId == 401060200) bossId = 8880002;
    else if (mapId == 401060300) bossId = 8880010;
    if (bossId != 0) ms.scheduleMonsterSpawn(bossId, 1900, -1347, 2000);
}
