var garden = 105200600;
var battle = garden + 10;
var boss = 8900000;
function init() {}
function setup(difficulty, lobby) {
    var eim = em.newInstance("RootAbyss282PierreChaos_" + lobby);
    eim.setProperty("garden", "" + garden);
    eim.setProperty("battle", "" + battle);
    eim.setProperty("clear", "0");
    eim.setProperty("summoned", "0");
    eim.getInstanceMap(garden).resetFully();
    eim.getInstanceMap(battle).resetFully();
    eim.getInstanceMap(battle).allowSummonState(false);
    eim.startEventTimer(1200000);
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
    eim.getMapInstance(battle).spawnMonsterOnGroundBelow(monster, 497, 551);
}
function changedMap(eim, player, map) {
    if (map == battle && eim.getProperty("tea" + player.getId()) != "1") {
        var guest = player.getAbstractPlayerInteraction();
        if (guest.getQuestStatus(30016) == 1) {
            guest.setQuestProgress(30016, "clear", "clear");
            eim.setProperty("tea" + player.getId(), "1");
        }
    }
    if (map == battle && true && eim.getProperty("summoned") == "0") {
        eim.setProperty("summoned", "pending");
        eim.schedule("summonBoss", 2000);
    }
    if (map != garden && map != battle && map != -1) {
        eim.unregisterPlayer(player);
        if (eim.getPlayerCount() == 0) eim.dispose();
    }
}
function playerExit(eim, player) { eim.unregisterPlayer(player); player.changeMap(105200000, 0); if (eim.getPlayerCount() == 0) eim.dispose(); }
function playerRevive(eim, player) {
    var key = "lives" + player.getId();
    var remaining = parseInt(eim.getProperty(key)) - 1;
    eim.setProperty(key, "" + remaining);
    if (remaining > 0) return true;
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
    if (id < boss || id > boss + 2) return 0;
    if (eim.getProperty("pierreFinal") != "1") return 0;
    if (eim.getProperty("clear") == "1") return 0;
    eim.setProperty("clear", "1");
    eim.setBossCleared();
    var chest = em.getMonster(8900003);
    eim.registerMonster(chest);
    eim.getMapInstance(battle).spawnMonsterOnGroundBelow(chest, 497, 551);
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) {
        var api = players.get(i).getAbstractPlayerInteraction();
        if (eim.getProperty("practice") != "1" && api.getQuestStatus(15096) == 1) {
            var target = "8900003";
            var limit = parseInt(api.getQuestRequiredProgress(15096, target));
            var progress = api.getQuestProgressInt(15096, target);
            if (progress < limit) api.setQuestProgress(15096, target, "" + (progress + 1));
        }
        if (api.getQuestStatus(30010) == 1) api.setQuestProgress(30010, "clear", "clear");
    }
    eim.stopEventTimer();
    eim.startEventTimer(300000);
    return 0;
}
