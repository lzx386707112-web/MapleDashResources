var garden = 105200500;
var battle = garden + 10;
var inside = garden + 20;
var boss = 8910000;
function init() {}
function setup(difficulty, lobby) {
    var eim = em.newInstance("RootAbyss282BanbanChaos_" + lobby);
    eim.setProperty("garden", "" + garden);
    eim.setProperty("battle", "" + battle);
    eim.setProperty("inside", "" + inside);
    eim.setProperty("innerActive", "0");
    eim.setProperty("innerOpen", "0");
    eim.setProperty("clear", "0");
    eim.setProperty("summoned", "0");
    eim.getInstanceMap(garden).resetFully();
    eim.getInstanceMap(battle).resetFully();
    eim.getInstanceMap(inside).resetFully();
    eim.getInstanceMap(battle).allowSummonState(false);
    eim.startEventTimer(600000);
    return eim;
}
function playerEntry(eim, player) { eim.setProperty("lives" + player.getId(), "5"); player.changeMap(eim.getMapInstance(garden), 0); }
function reactorSummon(eim, map, reactor) {
    if (map != battle || eim.getProperty("clear") != "0" || eim.getProperty("summoned") != "0") return;
    var expected = boss == 8910100 ? 1058016 : boss == 8910000 ? 1058017 : boss == 8920100 ? 1058018 : boss == 8920000 ? 1058019 : boss == 8930100 ? 1058020 : boss == 8930000 ? 1058021 : 0;
    if (expected == 0 || reactor != expected) return;
    eim.setProperty("summoned", "pending");
    summonBoss(eim);
}
function summonBoss(eim) {
    if (eim.getProperty("summoned") != "pending") return;
    eim.setProperty("summoned", "1");
    var monster = em.getMonster(boss);
    eim.registerMonster(monster);
    eim.getMapInstance(battle).spawnMonsterOnGroundBelow(monster, -135, 455);
}
function changedMap(eim, player, map) {
    if (map == battle && false && eim.getProperty("summoned") == "0") {
        eim.setProperty("summoned", "pending");
        eim.schedule("summonBoss", 2000);
    }
    if (map != garden && map != battle && map != inside) {
        eim.unregisterPlayer(player);
        if (eim.getPlayerCount() == 0) eim.dispose();
    }
}
function playerExit(eim, player) { eim.unregisterPlayer(player); player.changeMap(105200000, 0); if (eim.getPlayerCount() == 0) eim.dispose(); }
function playerRevive(eim, player) {
    var key = "lives" + player.getId();
    var remaining = parseInt(eim.getProperty(key)) - 1;
    eim.setProperty(key, "" + remaining);
    if (remaining > 0) {
        if (player.getMapId() == inside) player.changeMap(eim.getMapInstance(battle), 0);
        return true;
    }
    player.respawn(eim, 105200000);
    if (eim.getPlayerCount() == 0) eim.dispose();
    return false;
}
function playerDisconnected(eim, player) { eim.unregisterPlayer(player); if (eim.getPlayerCount() == 0) eim.dispose(); }
function scheduledTimeout(eim) {
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) playerExit(eim, players.get(i));
    eim.dispose();
}
function monsterValue(eim, id) {
    if (id == 7120110 && eim.getMapInstance(garden).countMonsters() == 0 && eim.getProperty("gardenCleared") != "1") {
        eim.setProperty("gardenCleared", "1");
        var gardeners = eim.getPlayers();
        for (var g = 0; g < gardeners.size(); g++) {
            var gardener = gardeners.get(g).getAbstractPlayerInteraction();
            if (gardener.getQuestStatus(30015) == 1) gardener.setQuestProgress(30015, "clear", "clear");
        }
        return 0;
    }
    if (id == 8910001 && eim.getProperty("innerActive") == "1") {
        eim.setProperty("innerOpen", "0");
        eim.schedule("finishInnerWorld", 3000);
        return 0;
    }
    if (id != boss) return 0;
    if (eim.getProperty("clear") == "1") return 0;
    eim.setProperty("clear", "1");
    finishInnerWorld(eim);
    eim.setBossCleared();
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) {
        var api = players.get(i).getAbstractPlayerInteraction();
        if (eim.getProperty("practice") != "1" && api.getQuestStatus(15096) == 1) {
            var target = "8910000";
            var limit = parseInt(api.getQuestRequiredProgress(15096, target));
            var progress = api.getQuestProgressInt(15096, target);
            if (progress < limit) api.setQuestProgress(15096, target, "" + (progress + 1));
        }
        if (api.getQuestStatus(30009) == 1) api.setQuestProgress(30009, "clear", "clear");
        if (api.getQuestStatus(30014) == 1) api.setQuestProgress(30014, "clear", "clear");
    }
    eim.stopEventTimer();
    eim.startEventTimer(300000);
    return 0;
}

function startInnerWorld(eim, duration, portal) {
    if (eim.getProperty("clear") != "0" || eim.getProperty("summoned") != "1" || eim.getProperty("innerActive") == "1" || eim.getProperty("innerCycle") == "1") return false;
    if (duration <= 0 || portal < 1 || portal > 9) return false;
    eim.setProperty("innerCycle", "1");
    eim.setProperty("innerActive", "1");
    eim.setProperty("innerOpen", "1");
    eim.setProperty("innerPortal", "Pt0" + portal);
    var map = eim.getMapInstance(inside);
    map.resetFully();
    var monster = em.getMonster(8910001);
    eim.registerMonster(monster);
    map.spawnMonsterOnGroundBelow(monster, -50, 245);
    eim.schedule("closeInnerWorld", duration);
    eim.schedule("releaseInnerWorld", 22000);
    return true;
}
function closeInnerWorld(eim) { eim.setProperty("innerOpen", "0"); }
function finishInnerWorld(eim) {
    if (eim.getProperty("innerActive") != "1") return;
    eim.setProperty("innerActive", "0");
    eim.setProperty("innerOpen", "0");
    eim.getMapInstance(inside).killAllMonsters();
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) {
        var player = players.get(i);
        if (player.getMapId() == inside) player.changeMap(eim.getMapInstance(battle), 0);
    }
}

function releaseInnerWorld(eim) {
    finishInnerWorld(eim);
    eim.setProperty("innerCycle", "0");
}
