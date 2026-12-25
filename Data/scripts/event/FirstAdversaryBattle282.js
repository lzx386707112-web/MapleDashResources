var lanes = {0: 410020000, 1: 410021000, 2: 410022000, 4: 410023000};
var bosses = {0: 8881700, 1: 8881730, 2: 8881760, 4: 8881790};
var Lobby = 410007019;
var MaxWill = 1000;
var DeathWill = 200;
var OrderStart = 500;
var OrderDrain = 5;
var OrderMax = 1000;
var CycleDelay = 137000;
var CycleWarningDelay = 4000;
var CycleDamageBase = 30;
var CycleDamageDelta = [6, 3, 0, -3, -6];
var CycleWillPenalty = [0, 0, 0, 100, 100];
var CycleOrderDelta = [20, 10, 0, -10, -20];
var HitOrderLoss = 20;
var GuardOrderGain = 100;
var GuardElementOrderGain = 200;
var RewardDelay = 12000;
var FailureDelay = 5000;
var Timeout = 1800000;

function init() {}
function getMaxLobbies() { return 8; }

function setup(difficulty, lobby) {
    if (lanes[difficulty] === undefined) return null;
    var eim = em.newInstance("FirstAdversaryBattle282_" + lobby);
    var lane = lanes[difficulty];
    eim.setProperty("difficulty", "" + difficulty);
    eim.setProperty("lane", "" + lane);
    eim.setProperty("boss", "" + bosses[difficulty]);
    eim.setProperty("phase", "entry");
    eim.setProperty("stage", "0");
    eim.setProperty("order", "" + OrderStart);
    eim.setProperty("cycle", "0");
    eim.setProperty("warning", "0");
    eim.setProperty("element", "0");
    eim.setProperty("cycleTier", "2");
    eim.setProperty("cycleDamagePct", "0");
    eim.setProperty("partySize", "1");
    eim.setProperty("partyWill", "" + MaxWill);
    eim.setProperty("cycleBuff", "0");
    eim.setProperty("practice", "0");
    for (var offset = 0; offset <= 600; offset += 100) eim.getInstanceMap(lane + offset).resetFully();
    eim.startEventTimer(Timeout);
    return eim;
}

function movePlayer(eim, player, target) {
    eim.setProperty("expected" + player.getId(), "" + target);
    player.changeMap(eim.getMapInstance(target), 0);
}

function moveAll(eim, target, phase) {
    eim.setProperty("phase", phase);
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) movePlayer(eim, players.get(i), target);
}

function playerEntry(eim, player) {
    var key = "will" + player.getId();
    if (eim.getProperty(key) == null) eim.setProperty(key, "" + MaxWill);
    eim.setProperty("partyWill", "" + MaxWill);
    eim.setProperty("dead" + player.getId(), "0");
    movePlayer(eim, player, parseInt(eim.getProperty("lane")));
}

function afterSetup(eim) {
    eim.setProperty("partySize", "" + eim.getPlayerCount());
    if (eim.getProperty("phase") == "entry") eim.setProperty("phase", "intro1");
}

function changedMap(eim, player, mapId) {
    var raw = eim.getProperty("expected" + player.getId());
    if (raw == null) { eim.unregisterPlayer(player); disposeIfEmpty(eim); return; }
    var expected = parseInt(raw);
    if (mapId == expected) return;
    var lane = parseInt(eim.getProperty("lane"));
    var phase = eim.getProperty("phase");
    if (expected == lane && mapId == lane + 100 && (phase == "entry" || phase == "intro1")) {
        eim.setProperty("expected" + player.getId(), "" + mapId);
        eim.setProperty("phase", "p1");
        return;
    }
    if (expected == lane + 100 && mapId == lane + 200 && (phase == "p1" || phase == "intro2")) {
        eim.setProperty("expected" + player.getId(), "" + mapId);
        eim.setProperty("phase", "intro2");
        return;
    }
    if (expected == lane + 200 && mapId == lane + 300 && (phase == "intro2" || phase == "p2")) {
        eim.setProperty("expected" + player.getId(), "" + mapId);
        eim.setProperty("phase", "p2");
        return;
    }
    if (expected == lane + 300 && mapId == lane + 400 && (phase == "p2" || phase == "intro3")) {
        eim.setProperty("expected" + player.getId(), "" + mapId);
        eim.setProperty("phase", "intro3");
        return;
    }
    if (expected == lane + 400 && mapId == lane + 500 && (phase == "intro3" || phase == "p3")) {
        eim.setProperty("expected" + player.getId(), "" + mapId);
        eim.setProperty("phase", "p3");
        return;
    }
    if (expected == lane + 500 && mapId == lane + 600 && (phase == "p3" || phase == "reward")) {
        eim.setProperty("expected" + player.getId(), "" + mapId);
        eim.setProperty("phase", "reward");
        return;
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

function inBattle(eim, stage) {
    var phase = eim.getProperty("phase");
    return phase == (stage == 1 ? "p1" : stage == 2 ? "p2" : "p3");
}

function startGauge(eim, stage) {
    eim.setProperty("stage", "" + stage);
    eim.setProperty("cycleBuff", "0");
    eim.setProperty("order", "" + OrderStart);
    eim.setProperty("warning", "0");
    eim.setProperty("cycle", "0");
    eim.setProperty("cycleTier", "2");
    eim.setProperty("cycleDamagePct", "0");
    eim.setProperty("element", "" + (stage % 3));
    eim.schedule("drain" + stage, 500);
    eim.schedule("warn" + stage, CycleDelay - CycleWarningDelay);
    eim.schedule("resolve" + stage, CycleDelay);
}

function afterChangedMap(eim, player, mapId) {
    var raw = eim.getProperty("expected" + player.getId());
    if (raw == null || mapId != parseInt(raw)) return;
    if (eim.getProperty("spawned" + mapId) == "1") return;
    var lane = parseInt(eim.getProperty("lane"));
    var boss = parseInt(eim.getProperty("boss"));
    var phase = eim.getProperty("phase");
    var map = eim.getMapInstance(mapId);
    if (mapId == lane + 100 && phase == "p1") {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss, 0, 0);
        startGauge(eim, 1);
    } else if (mapId == lane + 300 && phase == "p2") {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 5, 0, 0);
        startGauge(eim, 2);
    } else if (mapId == lane + 500 && phase == "p3") {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 10, 0, 0);
        startGauge(eim, 3);
    } else if (mapId == lane + 600 && phase == "reward") {
        eim.setProperty("spawned" + mapId, "1");
        spawn(eim, map, boss + 15, 0, 0);
    }
}

function monsterValue(eim, id) { return 0; }

function monsterKilled(mob, eim, hasKiller) {
    if (hasKiller === false) return;
    var boss = parseInt(eim.getProperty("boss"));
    var lane = parseInt(eim.getProperty("lane"));
    var id = mob.getId();
    var phase = eim.getProperty("phase");
    if (phase == "p1" && id == boss) {
        eim.setProperty("phase", "transition1");
        eim.getMapInstance(lane + 100).killAllMonsters();
        eim.schedule("enterIntro2", 1000);
    } else if (phase == "p2" && id == boss + 5) {
        eim.setProperty("phase", "transition2");
        eim.getMapInstance(lane + 300).killAllMonsters();
        eim.schedule("enterIntro3", 1000);
    } else if (phase == "p3" && id == boss + 10) {
        eim.setProperty("phase", "transition3");
        eim.getMapInstance(lane + 500).killAllMonsters();
        if (isPractice(eim)) {
            eim.schedule("leavePractice", RewardDelay);
        } else {
            eim.setBossCleared();
            eim.restartEventTimer(300000);
            eim.schedule("enterReward", RewardDelay);
        }
    }
}

function isPractice(eim) {
    return eim.getProperty("practice") == "1";
}

function leavePractice(eim) {
    if (eim.getProperty("phase") != "transition3" || !isPractice(eim)) return;
    exitAll(eim);
}

function enterIntro2(eim) {
    if (eim.getProperty("phase") == "transition1" && eim.getPlayerCount() > 0)
        moveAll(eim, parseInt(eim.getProperty("lane")) + 200, "intro2");
}

function enterIntro3(eim) {
    if (eim.getProperty("phase") == "transition2" && eim.getPlayerCount() > 0)
        moveAll(eim, parseInt(eim.getProperty("lane")) + 400, "intro3");
}

function enterReward(eim) {
    if (eim.getProperty("phase") == "transition3" && eim.getPlayerCount() > 0)
        moveAll(eim, parseInt(eim.getProperty("lane")) + 600, "reward");
}

function changeOrder(eim, delta) {
    var value = Math.max(0, Math.min(OrderMax, parseInt(eim.getProperty("order")) + delta));
    eim.setProperty("order", "" + value);
    return value;
}

function damageOrder(eim) {
    var phase = eim.getProperty("phase");
    if (phase != "p1" && phase != "p2" && phase != "p3") return parseInt(eim.getProperty("order"));
    var loss = eim.getProperty("destinyChallengeQuest") == "35880" ? HitOrderLoss * 1.5 : HitOrderLoss;
    return changeOrder(eim, -loss);
}

function guardSuccess(eim, matched) {
    var phase = eim.getProperty("phase");
    if (phase != "p1" && phase != "p2" && phase != "p3") return parseInt(eim.getProperty("order"));
    var gain = matched ? GuardElementOrderGain : GuardOrderGain;
    var order = changeOrder(eim, gain);
    eim.setProperty("guard", "" + (parseInt(eim.getProperty("guard") || "0") + 1));
    return order;
}

function elementSet(eim) {
    var stage = parseInt(eim.getProperty("stage") || "0");
    var cycle = parseInt(eim.getProperty("cycle") || "0");
    var value = (stage + cycle + 1) % 3;
    eim.setProperty("element", "" + value);
    eim.setProperty("elementSet", "" + (parseInt(eim.getProperty("elementSet") || "0") + 1));
    return value;
}

function setReactor(eim) {
    eim.setProperty("reactor", "1");
    return 1;
}

function drainStage(eim, stage) {
    if (!inBattle(eim, stage)) return;
    var order = parseInt(eim.getProperty("order"));
    var floor = order >= 800 ? 800 : order >= 600 ? 600 : order >= 400 ? 400 : order >= 200 ? 200 : 0;
    changeOrder(eim, Math.max(floor - order, -OrderDrain));
    eim.schedule("drain" + stage, 1000);
}

function drain1(eim) { drainStage(eim, 1); }
function drain2(eim) { drainStage(eim, 2); }
function drain3(eim) { drainStage(eim, 3); }

function warnStage(eim, stage) {
    if (!inBattle(eim, stage)) return;
    eim.setProperty("warning", "1");
}

function warn1(eim) { warnStage(eim, 1); }
function warn2(eim) { warnStage(eim, 2); }
function warn3(eim) { warnStage(eim, 3); }

function resolveStage(eim, stage) {
    if (!inBattle(eim, stage)) return;
    var order = parseInt(eim.getProperty("order"));
    var tier = order >= 800 ? 0 : order >= 600 ? 1 : order >= 400 ? 2 : order >= 200 ? 3 : 4;
    var cycle = parseInt(eim.getProperty("cycle")) + 1;
    eim.setProperty("warning", "0");
    eim.setProperty("cycle", "" + cycle);
    eim.setProperty("cycleTier", "" + tier);
    eim.setProperty("cycleDamagePct", "" + (CycleDamageBase + CycleDamageDelta[tier]));
    eim.setProperty("cycleBuff", "" + CycleOrderDelta[tier]);
    eim.setProperty("element", "" + ((stage + cycle) % 3));
    eim.setProperty("order", "" + (order < 600 ? OrderStart : order));
    var penalty = stage == 1 && tier == 4 ? 200 : CycleWillPenalty[tier];
    if (penalty > 0) {
        var players = eim.getPlayers();
        for (var i = 0; i < players.size(); i++) loseWill(eim, players.get(i).getId(), penalty);
        if (eim.getProperty("phase") == "failed") return;
    }
    eim.schedule("warn" + stage, CycleDelay - CycleWarningDelay);
    eim.schedule("resolve" + stage, CycleDelay);
}

function resolve1(eim) { resolveStage(eim, 1); }
function resolve2(eim) { resolveStage(eim, 2); }
function resolve3(eim) { resolveStage(eim, 3); }

function loseWill(eim, id, amount) {
    var key = "will" + id;
    var current = parseInt(eim.getProperty(key) || "1000");
    var value = Math.max(0, current - amount);
    eim.setProperty(key, "" + value);
    eim.setProperty("partyWill", "" + value);
    if (value <= 0 && eim.getProperty("phase") != "failed") fail(eim);
    return value;
}

function fail(eim) {
    eim.setProperty("phase", "failed");
    var lane = parseInt(eim.getProperty("lane"));
    for (var offset = 100; offset <= 600; offset += 100) eim.getMapInstance(lane + offset).killAllMonsters();
    eim.restartEventTimer(FailureDelay);
}

function playerDead(eim, player) {
    var phase = eim.getProperty("phase");
    if (phase != "p1" && phase != "p2" && phase != "p3") return;
    if (eim.getProperty("dead" + player.getId()) == "1") return;
    eim.setProperty("dead" + player.getId(), "1");
    loseWill(eim, player.getId(), DeathWill);
}

function playerRevive(eim, player) {
    if (eim.getProperty("phase") == "failed") return false;
    eim.setProperty("dead" + player.getId(), "0");
    return true;
}

function playerExit(eim, player) {
    eim.unregisterPlayer(player);
    if (player.getMapId() != Lobby) player.changeMap(410007019, 0);
    disposeIfEmpty(eim);
}

function exitAll(eim) {
    var players = eim.getPlayers();
    var list = [];
    for (var i = 0; i < players.size(); i++) list.push(players.get(i));
    for (var j = 0; j < list.length; j++) playerExit(eim, list[j]);
}

function playerDisconnected(eim, player) {
    eim.unregisterPlayer(player);
    disposeIfEmpty(eim);
}

function disposeIfEmpty(eim) {
    if (eim.getPlayerCount() == 0 && !eim.isDisposed()) eim.dispose();
}

function scheduledTimeout(eim) {
    exitAll(eim);
}

function dispose(eim) {}
