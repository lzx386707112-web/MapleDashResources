function init() {}

function setup(level, lobby) {
    var eim = em.newInstance("RenShipGuard282_" + lobby);
    eim.setProperty("renShipGuard282", "1");
    eim.setIntProperty("kills", 0);
    eim.setIntProperty("lotusha", 0);
    eim.getMapInstance(410004110);
    return eim;
}

function playerEntry(eim, player) {
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(36828) || !api.isQuestCompleted(36827)) {
        leave(eim, player);
        return;
    }
    if (api.getQuestProgress(36828, "guardCleared") == "1") {
        leave(eim, player);
        return;
    }
    var map = eim.getMapInstance(410004110);
    player.changeMap(map, map.getPortal(0));
    var LifeFactory = Java.type("org.gms.server.life.LifeFactory");
    map.spawnMonsterOnGroundBelow(LifeFactory.getMonster(8645383), 496, 287);
}

function monsterKilled(mob, eim, hasKiller) {
    if (!hasKiller || eim.getPlayerCount() != 1) return;
    var player = eim.getPlayers().get(0);
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(36828) || api.getQuestProgress(36828, "guardCleared") == "1") return;
    if (mob.getId() != 8645383) return;
    api.setQuestProgress(36828, "guardCleared", "1");
    player.saveCharToDB();
    leave(eim, player);
}

function leave(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(410004110, 0);
    player.saveCharToDB();
    if (eim.getPlayerCount() == 0) eim.dispose();
}

function changedMap(eim, player, mapId) {
    if (mapId == 410004110) return;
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
