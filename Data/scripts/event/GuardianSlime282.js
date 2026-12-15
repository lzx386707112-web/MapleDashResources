function init() {}
function getMaxLobbies() { return 8; }
function setup(difficulty, lobby) {
    if (difficulty != 1 && difficulty != 3) return null;
    var eim = em.newInstance("GuardianSlime282_" + lobby);
    var intro = difficulty == 1 ? 160030000 : 160010000;
    var reward = difficulty == 1 ? 160060000 : 160050000;
    eim.setProperty("reward", "" + reward);
    eim.setProperty("box", difficulty == 1 ? "8880726" : "8880725");
    eim.getInstanceMap(reward).resetFully();
    eim.setProperty("intro", "" + intro);
    eim.setProperty("boss", difficulty == 1 ? "8880711" : "8880700");
    eim.setProperty("phase", "intro");
    eim.setProperty("reviveConsumesLife", "1");
    eim.getInstanceMap(intro).resetFully();
    eim.getInstanceMap(intro + 10000).resetFully();
    eim.startEventTimer(1800000);
    return eim;
}
function playerEntry(eim, player) {
    eim.setProperty("lives" + player.getId(), "5");
    player.changeMap(eim.getMapInstance(parseInt(eim.getProperty("intro"))), 0);
}
function changedMap(eim, player, mapId) {
    var intro = parseInt(eim.getProperty("intro"));
    var phase = eim.getProperty("phase");
    if (phase == "reward" || phase == "opened") {
        if (mapId == parseInt(eim.getProperty("reward"))) return;
    } else if (mapId == intro || mapId == intro + 10000) return;
    eim.unregisterPlayer(player);
    disposeIfEmpty(eim);
}
function afterChangedMap(eim, player, mapId) {
    if (mapId == parseInt(eim.getProperty("reward")) && eim.getProperty("phase") == "reward") {
        if (eim.getProperty("spawnedBox") == "1") return;
        var box = em.getMonster(parseInt(eim.getProperty("box")));
        eim.setProperty("spawnedBox", "1");
        eim.registerMonster(box);
        eim.getMapInstance(mapId).spawnMonsterOnGroundBelow(box, 0, 316);
        return;
    }
    if (mapId != parseInt(eim.getProperty("intro")) + 10000 || eim.getProperty("phase") != "intro") return;
    var map = eim.getMapInstance(mapId);
    var boss = parseInt(eim.getProperty("boss"));
    eim.setProperty("phase", "battle");
    for (var i = 0; i <= 2; i += 2) {
        var mob = em.getMonster(boss + i);
        eim.registerMonster(mob);
        map.spawnMonsterOnGroundBelow(mob, 531, -1089);
    }
}
function monsterValue(eim, id) { return 0; }
function monsterKilled(mob, eim, hasKiller) {
    if (hasKiller === false) return;
    if (eim.getProperty("phase") == "reward" && mob.getId() == parseInt(eim.getProperty("box"))) {
        eim.setProperty("phase", "opened");
        return;
    }
    if (eim.getProperty("phase") != "battle" || mob.getId() != parseInt(eim.getProperty("boss"))) return;
    eim.setProperty("phase", "clear");
    eim.getMapInstance(parseInt(eim.getProperty("intro")) + 10000).killAllMonsters();
    eim.setBossCleared();
    eim.restartEventTimer(300000);
    eim.schedule("enterReward", 5000);
}
function enterReward(eim) {
    if (eim.getProperty("phase") != "clear" || eim.getPlayerCount() == 0) return;
    var battle = parseInt(eim.getProperty("intro")) + 10000;
    var reward = eim.getMapInstance(parseInt(eim.getProperty("reward")));
    var players = eim.getPlayers();
    eim.setProperty("phase", "reward");
    for (var i = 0; i < players.size(); i++) {
        var player = players.get(i);
        if (player.getMapId() == battle) player.changeMap(reward, 0);
    }
}
function playerRevive(eim, player) {
    var key = "lives" + player.getId();
    var remaining = Math.max(0, parseInt(eim.getProperty(key)) - 1);
    eim.setProperty(key, "" + remaining);
    if (remaining > 0) return true;
    player.respawn(eim, 160000000);
    disposeIfEmpty(eim);
    return false;
}
function playerExit(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(160000000, 0);
    disposeIfEmpty(eim);
}
function playerDisconnected(eim, player) {
    eim.unregisterPlayer(player);
    disposeIfEmpty(eim);
}
function disposeIfEmpty(eim) { if (eim.getPlayerCount() == 0) eim.dispose(); }
function scheduledTimeout(eim) {
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) playerExit(eim, players.get(i));
    disposeIfEmpty(eim);
}
function playerDead(eim, player) {}
function dispose(eim) {}
