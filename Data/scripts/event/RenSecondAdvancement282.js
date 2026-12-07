function init() {}

function setup(level, lobby) {
    var eim = em.newInstance("RenSecondAdvancement282_" + lobby);
    eim.setProperty("renSecondAdvancement282", "1");
    eim.setIntProperty("kills", 0);
    eim.setIntProperty("lotusha", 0);
    eim.getMapInstance(993267332);
    return eim;
}

function playerEntry(eim, player) {
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(36833) || !api.isQuestCompleted(36832)) {
        leave(eim, player);
        return;
    }
    if (api.getQuestProgress(36833, "battleCleared") == "1") {
        leave(eim, player);
        return;
    }
    var map = eim.getMapInstance(993267332);
    player.changeMap(map, map.getPortal(0));
    var LifeFactory = Java.type("org.gms.server.life.LifeFactory");
    for (var i = 0; i < 4; i++) {
        map.spawnMonsterOnGroundBelow(LifeFactory.getMonster(8645382), -300 + i * 200, 367);
    }
    map.spawnMonsterOnGroundBelow(LifeFactory.getMonster(8645384), 235, 367);
    player.dropMessage(5, "擊退羅圖沙與四名雷普士兵。倒下或離開後可從任務列表重新挑戰。");
}

function monsterKilled(mob, eim, hasKiller) {
    if (!hasKiller || eim.getPlayerCount() != 1) return;
    var player = eim.getPlayers().get(0);
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(36833) || api.getQuestProgress(36833, "battleCleared") == "1") return;
    if (mob.getId() == 8645382) eim.setIntProperty("kills", Math.min(4, eim.getIntProperty("kills") + 1));
    else if (mob.getId() == 8645384) eim.setIntProperty("lotusha", 1);
    else return;
    if (eim.getIntProperty("kills") < 4 || eim.getIntProperty("lotusha") != 1) return;
    api.setQuestProgress(36833, "battleCleared", "1");
    api.setQuestProgress(36833, "dummy", "1");
    player.saveCharToDB();
    leave(eim, player);
}

function leave(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(410004105, 0);
    player.saveCharToDB();
    if (eim.getPlayerCount() == 0) eim.dispose();
}

function changedMap(eim, player, mapId) {
    if (mapId == 993267332) return;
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
