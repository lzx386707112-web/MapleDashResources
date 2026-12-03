function init() {}

function setup(level, lobby) {
    var eim = em.newInstance("HayatoPrologue282_" + lobby);
    eim.setProperty("hayatoPrologue282", "1");
    eim.setIntProperty("kills", 0);
    eim.getMapInstance(874010200);
    return eim;
}

function playerEntry(eim, player) {
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(68505) || !api.isQuestCompleted(68504)) {
        leave(eim, player);
        return;
    }
    if (api.getQuestProgress(68505, "gateCleared") == "1") {
        leave(eim, player);
        return;
    }
    var map = eim.getMapInstance(874010200);
    player.changeMap(map, map.getPortal(0));
    var LifeFactory = Java.type("org.gms.server.life.LifeFactory");
    for (var i = 0; i < 5; i++) {
        map.spawnMonsterOnGroundBelow(LifeFactory.getMonster(9602577), -700 + i * 240, 84);
    }
    player.dropMessage(5, "擊退五名東門守兵。倒下或離開後可從任務列表重新挑戰。");
}

function monsterKilled(mob, eim, hasKiller) {
    if (!hasKiller || mob.getId() != 9602577 || eim.getPlayerCount() != 1) return;
    var kills = eim.getIntProperty("kills");
    if (kills >= 5) return;
    var player = eim.getPlayers().get(0);
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(68505) || api.getQuestProgress(68505, "gateCleared") == "1") return;
    kills++;
    eim.setIntProperty("kills", kills);
    if (kills < 5) return;
    api.setQuestProgress(68505, "gateCleared", "1");
    player.saveCharToDB();
    leave(eim, player);
}

function leave(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(874010011, 0);
    player.saveCharToDB();
    if (eim.getPlayerCount() == 0) eim.dispose();
}

function changedMap(eim, player, mapId) {
    if (mapId == 874010200) return;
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
