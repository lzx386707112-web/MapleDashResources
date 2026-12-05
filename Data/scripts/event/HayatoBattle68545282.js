function init() {}

function setup(level, lobby) {
    var eim = em.newInstance("HayatoBattle68545282_" + lobby);
    eim.setProperty("renSecondAdvancement282", "1");
    eim.setIntProperty("kills", 0);
    eim.setIntProperty("lotusha", 0);
    eim.getMapInstance(874010023);
    return eim;
}

function playerEntry(eim, player) {
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(68545)) {
        leave(eim, player);
        return;
    }
    if (api.getQuestProgress(68545, "battleCleared") == "1") {
        leave(eim, player);
        return;
    }
    var map = eim.getMapInstance(874010023);
    player.changeMap(map, map.getPortal(0));
    var LifeFactory = Java.type("org.gms.server.life.LifeFactory");
    map.spawnMonsterOnGroundBelow(LifeFactory.getMonster(9602581), -254, 133);
    player.dropMessage(5, "擊退敵人後，從任務列表完成委託。倒下或離開後可重新挑戰。");
}

function monsterKilled(mob, eim, hasKiller) {
    if (!hasKiller || eim.getPlayerCount() != 1) return;
    var player = eim.getPlayers().get(0);
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(68545) || api.getQuestProgress(68545, "battleCleared") == "1") return;
    if (mob.getId() != 9602581) return;
    api.setQuestProgress(68545, "battleCleared", "1");
    player.saveCharToDB();
    leave(eim, player);
}

function leave(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(874010023, 0);
    player.saveCharToDB();
    if (eim.getPlayerCount() == 0) eim.dispose();
}

function changedMap(eim, player, mapId) {
    if (mapId == 874010023) return;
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
