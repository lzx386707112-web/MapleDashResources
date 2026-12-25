var battleMaps = [211070400, 272020200];
var bossIds = [8840014, 8860000];
var exitMap = 211060801;
function init() {}
function getMaxLobbies() { return 8; }
function setup(difficulty, lobby) {
    if (difficulty < 0 || difficulty > 1) return null;
    var eim = em.newInstance("GenesisGuard282_" + lobby);
    exitMap = difficulty == 0 ? 211060801 : 272020110;
    eim.setProperty("battle", "" + battleMaps[difficulty]);
    eim.setProperty("boss", "" + bossIds[difficulty]);
    eim.setProperty("spawned", "0");
    eim.setProperty("clear", "0");
    eim.setProperty("reviveConsumesLife", "1");
    eim.getInstanceMap(battleMaps[difficulty]).resetFully();
    eim.startEventTimer(difficulty == 0 ? 3600000 : 1800000);
    return eim;
}
function playerEntry(eim, player) {
    eim.setProperty("lives" + player.getId(), "5");
    player.changeMap(eim.getMapInstance(parseInt(eim.getProperty("battle"))), 0);
    if (eim.getProperty("spawned") == "0") {
        eim.setProperty("spawned", "pending");
        eim.schedule("spawnBoss", 2000);
    }
}
function spawnBoss(eim) {
    if (eim.getPlayerCount() == 0 || eim.getProperty("spawned") != "pending" || eim.getProperty("clear") != "0") return;
    var leon = eim.getProperty("boss") == "8840014";
    var mob = em.getMonster(leon ? 8840018 : 8860010);
    eim.registerMonster(mob);
    eim.getMapInstance(parseInt(eim.getProperty("battle"))).spawnMonsterOnGroundBelow(mob, leon ? -6 : 320, leon ? -188 : -181);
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
    eim.schedule("scheduledTimeout", 5000);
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
    player.changeMap(exitMap, 0);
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
