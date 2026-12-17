function init() {}

function setup(level, lobby) {
    var eim = em.newInstance("LynnBattle66931_" + lobby);
    eim.setProperty("lynnBattle66931", "1");
    eim.setIntProperty("kills", 0);
    eim.setIntProperty("lotusha", 0);
    eim.getMapInstance(875010420);
    return eim;
}

function playerEntry(eim, player) {
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(66931) || !api.isQuestCompleted(66930)) {
        leave(eim, player);
        return;
    }
    if (api.getQuestProgress(66931, "storyReady") == "1") {
        leave(eim, player);
        return;
    }
    var map = eim.getMapInstance(875010420);
    player.changeMap(map, map.getPortal(0));
    var LifeFactory = Java.type("org.gms.server.life.LifeFactory");
    map.spawnMonsterOnGroundBelow(LifeFactory.getMonster(9601996), 1199, -219);
}

function monsterKilled(mob, eim, hasKiller) {
    if (!hasKiller || eim.getPlayerCount() != 1) return;
    var player = eim.getPlayers().get(0);
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(66931) || api.getQuestProgress(66931, "storyReady") == "1") return;
    if (mob.getId() != 9601996) return;
    api.setQuestProgress(66931, "storyReady", "1");
    player.saveCharToDB();
    leave(eim, player);
}

function leave(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(875010420, 0);
    player.saveCharToDB();
    if (eim.getPlayerCount() == 0) eim.dispose();
}

function changedMap(eim, player, mapId) {
    if (mapId == 875010420) return;
    eim.unregisterPlayer(player);
    if (eim.getPlayerCount() == 0) eim.dispose();
}

function playerRevive(eim, player) { leave(eim, player); }
function playerDisconnected(eim, player) { leave(eim, player); }
function playerExit(eim, player) { leave(eim, player); }
function playerDead(eim, player) {}
function monsterValue(eim, mobId) { return 0; }
function allMonstersDead(eim) {}
function cancelSchedule() {}
function dispose(eim) {}
