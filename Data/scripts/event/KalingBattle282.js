var lanes = {0: 410008000, 1: 410007100, 2: 410008300, 4: 410008600};
var bosses = {0: 8880900, 1: 8880830, 2: 8880930, 4: 8880960};
function init() {}
function getMaxLobbies() { return 8; }
function setup(difficulty, lobby) {
    if (difficulty != 0 && difficulty != 1 && difficulty != 2 && difficulty != 4) return null;
    var eim = em.newInstance("KalingBattle282_" + lobby);
    var lane = lanes[difficulty];
    eim.setProperty("lane", "" + lane);
    eim.setProperty("boss", "" + bosses[difficulty]);
    eim.setProperty("phase", "select");
    eim.setProperty("willpower", "1000");
    eim.setProperty("season0", "500");
    eim.setProperty("season1", "500");
    eim.setProperty("season2", "500");
    eim.setProperty("reviveConsumesLife", "1");
    for (var i = 1; i <= 3; i++) {
        eim.setProperty("Clear_B" + i, "0");
        eim.setProperty("Clear_F" + i, "0");
    }
    for (var offset = 0; offset <= 220; offset += 20) eim.getInstanceMap(lane + offset).resetFully();
    eim.startEventTimer(300000);
    eim.schedule("startCombat", 300000);
    return eim;
}
function movePlayer(eim, player, target) {
    eim.setProperty("expected" + player.getId(), "" + target);
    player.changeMap(eim.getMapInstance(target), 0);
}
function playerEntry(eim, player) {
    movePlayer(eim, player, parseInt(eim.getProperty("lane")));
}
function afterSetup(eim) {
    eim.setProperty("partySize", "" + eim.getPlayerCount());
    if (eim.getPlayerCount() == 1) startCombat(eim);
}
function startCombat(eim) {
    if (eim.getProperty("phase") != "select" || eim.getPlayerCount() == 0) return;
    eim.setProperty("phase", "beasts");
    eim.restartEventTimer(1800000);
    var lane = parseInt(eim.getProperty("lane"));
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) {
        var room = players.size() == 1 ? 0 : 2 - i % 3;
        movePlayer(eim, players.get(i), lane + 20 + room * 40);
    }
}
function changedMap(eim, player, mapId) {
    var lane = parseInt(eim.getProperty("lane"));
    var expected = parseInt(eim.getProperty("expected" + player.getId()));
    if (mapId == expected) return;
    var phase = eim.getProperty("phase");
    if (mapId == expected + 20 && (phase == "beasts" && (expected == lane + 20 || expected == lane + 60 || expected == lane + 100)
        || (phase == "intro2" || phase == "p2") && expected == lane + 140 || (phase == "intro3" || phase == "p3") && expected == lane + 180)) {
        eim.setProperty("expected" + player.getId(), "" + mapId);
        if (phase == "intro2") eim.setProperty("phase", "p2");
        if (phase == "intro3") eim.setProperty("phase", "p3");
        return;
    }
    if (phase == "beasts" && (mapId == lane + 40 || mapId == lane + 80 || mapId == lane + 120)) {
        var oldRoom = (expected - lane - 40) / 40;
        var newRoom = (mapId - lane - 40) / 40;
        if (oldRoom >= 0 && oldRoom <= 2 && eim.getProperty("Clear_B" + (oldRoom + 1)) == "1") {
            eim.setProperty("expected" + player.getId(), "" + mapId);
            return;
        }
    }
    eim.unregisterPlayer(player);
    disposeIfEmpty(eim);
}
function spawn(eim, map, id, x, y) {
    if (map.getMonsterById(id)) return;
    var mob = em.getMonster(id);
    eim.registerMonster(mob);
    map.spawnMonsterOnGroundBelow(mob, x, y);
}
function afterChangedMap(eim, player, mapId) {
    if (mapId != parseInt(eim.getProperty("expected" + player.getId()))) return;
    if (eim.getProperty("spawned" + mapId) == "1") return;
    var lane = parseInt(eim.getProperty("lane"));
    var boss = parseInt(eim.getProperty("boss"));
    var map = eim.getMapInstance(mapId);
    var phase = eim.getProperty("phase");
    if (phase == "beasts" && (mapId == lane + 40 || mapId == lane + 80 || mapId == lane + 120)) {
        var room = (mapId - lane - 40) / 40;
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + room, room == 0 ? 515 : room == 1 ? 0 : 535, room == 1 ? 405 : 106);
        spawn(eim, map, boss + room + 3, room == 0 ? 167 : 0, room == 1 ? 405 : 106);
    } else if (phase == "p2" && mapId == lane + 160) {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 7, 1026, 106);
        spawn(eim, map, boss + 8, 0, 106);
    } else if (phase == "p3" && mapId == lane + 200) {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 12, -312, 398);
        spawn(eim, map, boss + 13, 0, 398);
        spawn(eim, map, boss + 9, -1581, 362);
        spawn(eim, map, boss + 11, -598, 362);
        spawn(eim, map, boss + 10, 401, 362);
    } else if (phase == "reward" && mapId == lane + 220) {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 15, 486, 105);
    }
}
function monsterValue(eim, id) { return 0; }
function monsterKilled(mob, eim, hasKiller) {
    if (hasKiller === false) return;
    var boss = parseInt(eim.getProperty("boss"));
    var lane = parseInt(eim.getProperty("lane"));
    var id = mob.getId();
    var phase = eim.getProperty("phase");
    if (phase == "beasts" && id >= boss && id <= boss + 2) {
        var room = id - boss;
        if (eim.getProperty("Clear_B" + (room + 1)) == "1") return;
        eim.setProperty("Clear_B" + (room + 1), "1");
        var map = eim.getMapInstance(lane + 40 + room * 40);
        map.killAllMonsters();
        map.setReactorState("", 1, 0);
        eim.schedule("checkBeasts", 3000);
    } else if (phase == "p2" && id == boss + 7) {
        eim.setProperty("phase", "transition2");
        eim.getMapInstance(lane + 160).killAllMonsters();
        eim.schedule("enterPhaseThree", 5000);
    } else if (phase == "p3" && id >= boss + 9 && id <= boss + 11) {
        eim.setProperty("Clear_F" + (id - boss - 8), "1");
    } else if (phase == "p3" && id == boss + 12) {
        eim.setProperty("phase", "transition3");
        eim.getMapInstance(lane + 200).killAllMonsters();
        if (eim.getProperty("practice") == "1") {
            eim.disposeIfPlayerBelow(100, 410007025);
            return;
        }
        eim.setBossCleared();
        eim.restartEventTimer(300000);
        eim.schedule("enterReward", 12000);
    }
}
function moveAll(eim, target, phase) {
    eim.setProperty("phase", phase);
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) movePlayer(eim, players.get(i), target);
}
function checkBeasts(eim) {
    if (eim.getProperty("phase") != "beasts" || eim.getPlayerCount() == 0) return;
    var next = -1;
    for (var i = 0; i < 3; i++) if (next < 0 && eim.getProperty("Clear_B" + (i + 1)) != "1") next = i;
    var lane = parseInt(eim.getProperty("lane"));
    if (next < 0) {
        if (eim.getProperty("balanceLost") != "1") changeWillpower(eim, 300);
        moveAll(eim, lane + 140, "intro2");
    } else if (eim.getProperty("partySize") == "1") {
        var players = eim.getPlayers();
        var player = players.get(0);
        var expected = parseInt(eim.getProperty("expected" + player.getId()));
        var room = (expected - lane - 40) / 40;
        if (room >= 0 && room <= 2 && eim.getProperty("Clear_B" + (room + 1)) == "1")
            movePlayer(eim, player, lane + 20 + next * 40);
    }
}
function enterPhaseThree(eim) {
    if (eim.getProperty("phase") == "transition2" && eim.getPlayerCount() > 0)
        moveAll(eim, parseInt(eim.getProperty("lane")) + 180, "intro3");
}
function enterReward(eim) {
    if (eim.getProperty("phase") == "transition3" && eim.getPlayerCount() > 0)
        moveAll(eim, parseInt(eim.getProperty("lane")) + 220, "reward");
}
function changeWillpower(eim, amount) {
    var value = Math.max(0, Math.min(1000, parseInt(eim.getProperty("willpower")) + amount));
    eim.setProperty("willpower", "" + value);
    if (value == 0 && eim.getProperty("phase") != "failed") {
        eim.setProperty("phase", "failed");
        eim.restartEventTimer(5000);
    }
}
function playerDead(eim, player) {
    var phase = eim.getProperty("phase");
    if (phase == "select" || phase == "reward" || phase == "transition3" || phase == "failed") return;
    if (eim.getProperty("dead" + player.getId()) == "1") return;
    eim.setProperty("dead" + player.getId(), "1");
    var count = Math.max(1, Math.min(6, parseInt(eim.getProperty("partySize"))));
    var costs = [160, 100, 80, 70, 60, 50];
    changeWillpower(eim, -costs[count - 1]);
}
function playerRevive(eim, player) {
    if (eim.getProperty("phase") == "failed") return false;
    eim.setProperty("dead" + player.getId(), "0");
    return true;
}
function playerExit(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(410007025, 0);
    disposeIfEmpty(eim);
}
function playerDisconnected(eim, player) { eim.unregisterPlayer(player); disposeIfEmpty(eim); }
function disposeIfEmpty(eim) { if (eim.getPlayerCount() == 0) eim.dispose(); }
function scheduledTimeout(eim) {
    if (eim.getProperty("phase") == "select") { startCombat(eim); return; }
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) playerExit(eim, players.get(i));
    disposeIfEmpty(eim);
}
function dispose(eim) {}

function applyKalingHit(eim, spring, summer, fall, mental) {
    var phase = eim.getProperty("phase");
    if (phase != "beasts" && phase != "p2" && phase != "p3") return;
    var changes = [spring, summer, fall];
    for (var i = 0; i < 3; i++) {
        if (changes[i] <= 0) continue;
        shiftSeason(eim, i, changes[i]);
        shiftSeason(eim, (i + 2) % 3, -changes[i]);
    }
    if (mental > 0) changeWillpower(eim, -mental);
}
function shiftSeason(eim, index, amount) {
    var key = "season" + index;
    var value = Math.max(0, Math.min(1000, parseInt(eim.getProperty(key)) + amount));
    eim.setProperty(key, "" + value);
    if ((value == 0 || value == 1000) && eim.getProperty("lostSeason" + index) != "1") {
        eim.setProperty("lostSeason" + index, "1");
        eim.setProperty("balanceLost", "1");
        changeWillpower(eim, -350);
    }
}

function regionPulse(eim, season) {
    if (eim.getProperty("phase") != "p3" || season < 0 || season > 2) return;
    var amount = eim.getProperty("Clear_F" + (season + 1)) == "1" ? 50 : 25;
    shiftSeason(eim, season, amount);
    shiftSeason(eim, (season + 2) % 3, -amount);
}
