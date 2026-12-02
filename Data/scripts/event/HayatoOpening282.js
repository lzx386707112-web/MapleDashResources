function init() {}

function setup(level, lobby) {
    var eim = em.newInstance("HayatoOpening282_" + lobby);
    eim.setProperty("hayatoOpening282", "1");
    eim.setIntProperty("kills", 0);
    eim.getMapInstance(874010300);
    return eim;
}

function dropLog(eim, player, dropper, point) {
    if (eim.getProperty("logDropped") == "1" || player.haveItem(4037454, 1)) return;
    var Item = Java.type('org.gms.client.inventory.Item');
    eim.getMapInstance(874010300).spawnItemDrop(dropper, player, new Item(4037454, 0, 1), point, false, false);
    eim.setProperty("logDropped", "1");
}

function playerEntry(eim, player) {
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(68512) || !api.isQuestCompleted(68511)) {
        leave(eim, player);
        return;
    }
    var map = eim.getMapInstance(874010300);
    player.changeMap(map, map.getPortal(0));
    if (api.getQuestProgress(68512, "battleCleared") == "1") {
        map.killAllMonsters();
        dropLog(eim, player, player, map.getPortal(0).getPosition());
    }
}

function monsterKilled(mob, eim, hasKiller) {
    if (!hasKiller || mob.getId() != 9602577 || eim.getPlayerCount() != 1) return;
    if (eim.getIntProperty("kills") >= 5) return;
    var player = eim.getPlayers().get(0);
    var api = player.getAbstractPlayerInteraction();
    if (!api.isQuestStarted(68512)) return;
    var kills = eim.getIntProperty("kills") + 1;
    eim.setIntProperty("kills", kills);
    if (kills < 5) return;
    api.setQuestProgress(68512, "battleCleared", "1");
    player.saveCharToDB();
    dropLog(eim, player, mob, mob.getPosition());
    player.dropMessage(5, "偵查兵已全數擊退。請拾取地上的偵查日誌，再找幸盛交付。");
}

function leave(eim, player) {
    eim.unregisterPlayer(player);
    player.changeMap(874010017, 0);
    player.saveCharToDB();
    if (eim.getPlayerCount() == 0) eim.dispose();
}

function changedMap(eim, player, mapId) {
    if (mapId == 874010300) return;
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
