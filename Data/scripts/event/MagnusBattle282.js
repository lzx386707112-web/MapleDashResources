var battleMaps = [401060300, 401060200, 401060100];
var bossIds = [8880010, 8880002, 8880000];
var exitMap = 401060000;
function init() {}
function getMaxLobbies() { return 8; }
function setup(difficulty, lobby) {
    if (difficulty < 0 || difficulty > 2) return null;
    var eim = em.newInstance("MagnusBattle282_" + lobby);
    eim.setProperty("battle", "" + battleMaps[difficulty]);
    eim.setProperty("boss", "" + bossIds[difficulty]);
    eim.setProperty("spawned", "0");
    eim.setProperty("clear", "0");
    eim.setProperty("reviveConsumesLife", "1");
    eim.getInstanceMap(battleMaps[difficulty]).resetFully();
    eim.startEventTimer(1200000);
    return eim;
}
function playerEntry(eim, player) {
    eim.setProperty("lives" + player.getId(), "20");
    player.changeMap(eim.getMapInstance(parseInt(eim.getProperty("battle"))), 0);
    if (eim.getProperty("spawned") == "0") {
        eim.setProperty("spawned", "pending");
        eim.schedule("spawnBoss", 2000);
    }
}
function spawnBoss(eim) {
    if (eim.getPlayerCount() == 0 || eim.getProperty("spawned") != "pending" || eim.getProperty("clear") != "0") return;
    var mob = em.getMonster(parseInt(eim.getProperty("boss")));
    eim.registerMonster(mob);
    eim.getMapInstance(parseInt(eim.getProperty("battle"))).spawnMonsterOnGroundBelow(mob, 1900, -1347);
    eim.setProperty("spawned", "1");
}
function changedMap(eim, player, mapId) {
    if (mapId != parseInt(eim.getProperty("battle")) && mapId != -1) {
        eim.unregisterPlayer(player);
        disposeIfEmpty(eim);
    }
}
function monsterValue(eim, id) { return 0; }
function monsterKilled(mob, eim, hasKiller) {
    if (hasKiller === false || mob.getId() != parseInt(eim.getProperty("boss")) || eim.getProperty("clear") != "0") return;
    eim.setProperty("clear", "1");
    eim.setBossCleared();
}
function playerRevive(eim, player) {
    var key = "lives" + player.getId();
    var remaining = parseInt(eim.getProperty(key)) - 1;
    eim.setProperty(key, "" + Math.max(0, remaining));
    if (remaining > 0) return true;
    player.respawn(eim, exitMap);
    disposeIfEmpty(eim);
    return false;
}
function playerExit(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(exitMap, 1);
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
    if (eim.getPlayerCount() == 0) eim.dispose();
}
function playerDead(eim, player) {}
function dispose(eim) {}
