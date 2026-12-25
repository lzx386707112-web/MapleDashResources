var lanes = {0: 410006200, 1: 410006000, 3: 410006300, 4: 410006400};
var bosses = {0: 8881010, 1: 8880800, 3: 8881030, 4: 8881050};
function init() {}
function getMaxLobbies() { return 8; }
function setup(difficulty, lobby) {
    if (difficulty != 0 && difficulty != 1 && difficulty != 3 && difficulty != 4) return null;
    var eim = em.newInstance("KalosBattle282_" + lobby);
    var lane = lanes[difficulty];
    eim.setProperty("lane", "" + lane);
    eim.setProperty("boss", "" + bosses[difficulty]);
    eim.setProperty("phase", "intro1");
    eim.setProperty("bodyStage", "0");
    eim.setProperty("expectedMap", "" + lane);
    eim.setProperty("transitionDelay", "5000");
    eim.setProperty("reviveConsumesLife", "1");
    for (var offset = 0; offset <= 80; offset += 20) eim.getInstanceMap(lane + offset).resetFully();
    eim.startEventTimer(1800000);
    return eim;
}
function playerEntry(eim, player) {
    eim.setProperty("lives" + player.getId(), "5");
    player.changeMap(eim.getMapInstance(parseInt(eim.getProperty("expectedMap"))), 0);
}
function changedMap(eim, player, mapId) {
    var lane = parseInt(eim.getProperty("lane"));
    var expected = parseInt(eim.getProperty("expectedMap"));
    var phase = eim.getProperty("phase");
    if (mapId == expected) return;
    if (phase == "intro1" && mapId == lane + 20) {
        eim.setProperty("phase", "p1");
        eim.setProperty("expectedMap", "" + mapId);
        return;
    }
    if (phase == "intro2" && mapId == lane + 60) {
        eim.setProperty("phase", "p2");
        eim.setProperty("expectedMap", "" + mapId);
        return;
    }
    eim.unregisterPlayer(player);
    disposeIfEmpty(eim);
}
function spawn(eim, map, id, y) {
    if (map.getMonsterById(id)) return;
    var mob = em.getMonster(id);
    eim.registerMonster(mob);
    map.spawnMonsterOnGroundBelow(mob, 0, y);
}
function afterChangedMap(eim, player, mapId) {
    if (mapId != parseInt(eim.getProperty("expectedMap"))) return;
    var lane = parseInt(eim.getProperty("lane"));
    var boss = parseInt(eim.getProperty("boss"));
    var phase = eim.getProperty("phase");
    if (eim.getProperty("spawned" + mapId) == "1") return;
    var map = eim.getMapInstance(mapId);
    if (phase == "p1" && mapId == lane + 20) {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss, 398);
        spawn(eim, map, boss + 1, 398);
    } else if (phase == "p2" && mapId == lane + 60) {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 2, 399);
        spawn(eim, map, boss + 3, 399);
        spawn(eim, map, boss + 7, 399);
    } else if (phase == "reward" && mapId == lane + 80) {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 8, 399);
    }
}
function monsterValue(eim, id) { return 0; }
function monsterKilled(mob, eim, hasKiller) {
    if (hasKiller === false) return;
    var boss = parseInt(eim.getProperty("boss"));
    var lane = parseInt(eim.getProperty("lane"));
    var phase = eim.getProperty("phase");
    if (phase == "p1" && mob.getId() == boss) {
        eim.setProperty("phase", "transition1");
        eim.getMapInstance(lane + 20).killAllMonsters();
        eim.schedule("enterPhaseTwo", parseInt(eim.getProperty("transitionDelay")));
    } else if (phase == "p2" && mob.getId() == boss + 2) {
        eim.setProperty("phase", "transition2");
        eim.getMapInstance(lane + 60).killAllMonsters();
        if (eim.getProperty("practice") == "1") {
            eim.disposeIfPlayerBelow(100, 410005005);
            return;
        }
        eim.setBossCleared();
        eim.schedule("enterReward", parseInt(eim.getProperty("transitionDelay")));
    }
}
function moveStage(eim, from, to, phase) {
    var players = eim.getPlayers();
    eim.setProperty("phase", phase);
    eim.setProperty("expectedMap", "" + to);
    for (var i = 0; i < players.size(); i++) {
        var player = players.get(i);
        if (player.getMapId() == from) player.changeMap(eim.getMapInstance(to), 0);
    }
}
function enterPhaseTwo(eim) {
    if (eim.getProperty("phase") != "transition1" || eim.getPlayerCount() == 0) return;
    var lane = parseInt(eim.getProperty("lane"));
    moveStage(eim, lane + 20, lane + 40, "intro2");
}
function enterReward(eim) {
    if (eim.getProperty("phase") != "transition2" || eim.getPlayerCount() == 0) return;
    var lane = parseInt(eim.getProperty("lane"));
    moveStage(eim, lane + 60, lane + 80, "reward");
}
function playerRevive(eim, player) {
    var key = "lives" + player.getId();
    var remaining = Math.max(0, parseInt(eim.getProperty(key)) - 1);
    eim.setProperty(key, "" + remaining);
    if (remaining > 0) return true;
    player.respawn(eim, 410005005);
    disposeIfEmpty(eim);
    return false;
}
function playerExit(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(410005005, 0);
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
function playerDead(eim, player) { eim.setProperty("frenzyFailed", "1"); }
function dispose(eim) {}

function advanceBody(eim, stage) {
    if (eim.getProperty("phase") != "p2" || stage < 1 || stage > 3) return;
    var previous = parseInt(eim.getProperty("bodyStage"));
    if (stage != previous + 1) return;
    var map = eim.getMapInstance(parseInt(eim.getProperty("lane")) + 60);
    var boss = parseInt(eim.getProperty("boss"));
    var old = map.getMonsterById(boss + 3 + previous);
    if (old) map.killMonster(old);
    eim.setProperty("bodyStage", "" + stage);
    spawn(eim, map, boss + 3 + stage, 399);
}
