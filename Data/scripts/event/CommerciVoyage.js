var isPq = true;
var minPlayers = 1, maxPlayers = 6;
const GameConfig = Java.type('org.gms.config.GameConfig');
var minLevel = 140, maxLevel = GameConfig.getServerInt("mxj_max_level");
var exitMap = 865000001;
var recruitMap = 865000001;
var stateAreaId = 32010;
var routeMaps = [865000100, 865000200, 865000300, 865000400, 865000501, 865000900, 865000502, 865000505, 865000508];
var routeNames = ["多尔切", "露娜", "罗萨", "赫尔", "里恩", "维多利亚港", "金航路", "猎人航路", "丝绸航路"];
var Commerce = Java.type("org.mapledash.commerci.ResourceData");
var hpMultipliers = [1, 8, 20, 60, 130, 200, 20, 20, 20];
var maxLobbies = 8;
var Short = Java.type('java.lang.Short');

function init() {}
function getMaxLobbies() { return maxLobbies; }
function setEventRequirements() {}
function setEventExclusives(eim) { eim.setExclusiveItems([]); }
function setEventRewards(eim) { eim.setEventRewards(1, [], []); }

function getEligibleParty(party) {
    var eligible = [];
    var hasLeader = false;
    if (party.size() > 0) {
        var members = party.toArray();
        for (var i = 0; i < party.size(); i++) {
            var member = members[i];
            if (member.getMapId() == recruitMap
                    && member.getLevel() >= minLevel
                    && member.getLevel() <= maxLevel) {
                if (member.isLeader()) hasLeader = true;
                eligible.push(member);
            }
        }
    }
    if (!hasLeader || eligible.length < minPlayers || eligible.length > maxPlayers) eligible = [];
    return Java.to(eligible, Java.type("org.gms.net.server.world.PartyCharacter[]"));
}

function setup(difficulty, lobbyId) {
    var route = parseInt(difficulty) - 1;
    if (route < 0 || route >= routeMaps.length) throw new Error("Invalid voyage route");
    var eim = em.newInstance("CommerciVoyage" + lobbyId);
    eim.setIntProperty("route", route);
    eim.setProperty("routeName", routeNames[route]);
    eim.setIntProperty("sailingInterval", 7000);
    eim.setIntProperty("result", 0);
    eim.setIntProperty("wave", 0);
    eim.setIntProperty("actualElapsed", 0);
    eim.setIntProperty("monstersDefeated", 0);
    eim.setIntProperty("hordeActive", 0);
    eim.setIntProperty("grossoSpawned", 0);
    eim.setIntProperty("livyatanSpawned", 0);
    eim.setIntProperty("waveTransition", 0);
    eim.setIntProperty("finished", 0);
    eim.setIntProperty("bossDefeated", 0);
    var map = eim.getInstanceMap(routeMaps[route]);
    map.resetPQ(1);
    map.killAllMonsters();
    setEventRewards(eim);
    setEventExclusives(eim);
    return eim;
}

function resourceRoute(route) { return route < 6 ? route : route + 94; }
function eventMap(eim) { return eim.getInstanceMap(routeMaps[eim.getIntProperty("route")]); }
function setSail(eim, moving) {
    var players = eim.getPlayers(), tier = 0;
    if (players.size() > 0) {
        var raw = players.get(0).getAreaInfos().get(stateKey());
        if (raw != null) tier = Math.max(0, Math.min(2, intValue(String(raw).split("|")[2], 0)));
    }
    eim.setIntProperty("vesselTier", tier);
    if (players.size() > 0) eim.setIntProperty("vesselLevel", intValue(String(players.get(0).getAreaInfos().get(stateKey())).split("|")[3], 1));
    var map = eventMap(eim), sail = map.getReactorByName("sail");
    var ship = map.getReactorByName("ship"), cannon = map.getReactorByName("cannon");
    if (ship != null && ship.getState() != tier) ship.resetReactorActions(tier);
    if (cannon != null && cannon.getState() != tier) cannon.resetReactorActions(tier);
    var sailState = tier + (moving ? 3 : 0);
    if (sail != null && sail.getState() != sailState) sail.resetReactorActions(sailState);
}
function hasMob(data, id) {
    for (var key in data.mob) if (data.mob[key] == id) return true;
    return false;
}
function spawnMob(eim, id, x, y) {
    var multiplier = id == 9390825 || id == 9390826 ? 20 : id == 9390857 ? 80 : id == 9390859 ? 160 : 1;
    var hp = id == 9390858 ? 1 : 1000000000 * hpMultipliers[eim.getIntProperty("route")] * multiplier;
    return eventMap(eim).spawnMob(id, x, y, false, hp);
}
function spawnWave(eim) {
    if (eim.getIntProperty("finished") != 0 || eim.getIntProperty("hordeActive") != 0) return;
    var remainingVoyage = eim.getIntProperty("remainingVoyage") - 7000;
    eim.setIntProperty("remainingVoyage", remainingVoyage);
    eim.setIntProperty("actualElapsed", eim.getIntProperty("actualElapsed") + 7000);
    if (remainingVoyage <= 0) { completeVoyage(eim, true); return; }
    var route = eim.getIntProperty("route"), data = Commerce.get("local/" + resourceRoute(route));
    var progress = (eim.getIntProperty("duration") - remainingVoyage) * 100 / eim.getIntProperty("duration");
    if (route >= 6 && remainingVoyage <= 57000) progress = 100;
    var times = [];
    for (var time in data["time adv"]) times.push(parseInt(time) * 1000);
    if (route >= 6) times = [40000, 50000];
    if (times.length == 0) throw new Error("Missing voyage horde time");
    var limit = times[Math.floor(Math.random() * times.length)];
    eim.setIntProperty("hordeLimit", limit);
    eim.restartEventTimer(limit);
    eim.setIntProperty("hordeActive", 1);
    eim.setIntProperty("wave", eim.getIntProperty("wave") + 1);
    setSail(eim, false);
    if (progress >= 45 && eim.getIntProperty("grossoSpawned") == 0 && hasMob(data, 9390857)) {
        eim.setIntProperty("grossoSpawned", 1);
        spawnMob(eim, 9390857, 285, 365);
        spawnMob(eim, 9390858, 48, 395);
    } else if (progress >= 90 && eim.getIntProperty("livyatanSpawned") == 0 && hasMob(data, 9390859)) {
        eim.setIntProperty("livyatanSpawned", 1);
        spawnMob(eim, 9390859, 635, 365);
    } else if (Math.random() < 0.30) {
        spawnMob(eim, hasMob(data, 9390826) && Math.random() < 0.5 ? 9390826 : 9390825, 635, 365);
    } else {
        var mix = Math.random() < 0.5, pirates = Math.random() < 0.5;
        var x = Math.random() < 0.5 ? 421 : -200, y = x == 421 ? 100 : 235;
        for (var i = 0; i < 30; i++) spawnMob(eim, mix ? (i < 15 ? 9390823 : 9390824) : (pirates ? 9390823 : 9390824), x, y);
    }
    eim.dropMessage(5, "[航海] 第 " + eim.getIntProperty("wave") + " 波，限时 " + (limit / 1000) + " 秒。");

}
function afterSetup(eim) {
    var data = Commerce.get("local/" + resourceRoute(eim.getIntProperty("route")));
    eim.setIntProperty("duration", data["time sec"] * 1000);
    eim.setIntProperty("remainingVoyage", data["time sec"] * 1000);
    eim.startEventTimer(data["time sec"] * 1000);
    setSail(eim, true);
    eim.dropMessage(5, "[航海] 已出航。每波限时击退敌人；提前击退可缩短航程。");
    eim.schedule("spawnWave", 7000);
}
function playerEntry(eim, player) { player.changeMap(eim.getMapInstance(routeMaps[eim.getIntProperty("route")]), 0); }
function scheduledTimeout(eim) { if (eim.getIntProperty("hordeActive") != 0) failVoyage(eim); else completeVoyage(eim, true); }
function changedMap(eim, player, mapid) {
    if (mapid != routeMaps[eim.getIntProperty("route")]) {
        abandonVoyage(player);
        eim.unregisterPlayer(player);
        if (eim.getPlayerCount() < 1) end(eim);
    }
}
function changedLeader(eim, leader) {}
function playerDead(eim, player) { failVoyage(eim); }
function playerRevive(eim, player) { failVoyage(eim); }
function playerDisconnected(eim, player) { abandonVoyage(player); if (eim.getIntProperty("route") >= 6) failVoyage(eim); eim.unregisterPlayer(player); if (eim.getPlayerCount() < 1) end(eim); }
function leftParty(eim, player) { if (eim.getIntProperty("route") >= 6) failVoyage(eim); playerExit(eim, player); if (eim.getPlayerCount() < 1) end(eim); }
function disbandParty(eim) { failVoyage(eim); }
function monsterValue(eim, mobId) { return 1; }
function playerUnregistered(eim, player) {}
function playerExit(eim, player) { abandonVoyage(player); eim.unregisterPlayer(player); player.changeMap(exitMap, 0); }

function monsterKilled(mob, eim) {
    if (eim.getIntProperty("finished") != 0 || eim.getIntProperty("hordeActive") == 0) return;
    if (eim.getTimeLeft() <= 0) { failVoyage(eim); return; }
    eim.setIntProperty("monstersDefeated", eim.getIntProperty("monstersDefeated") + 1);
    var map = eventMap(eim);
    if (mob.getId() == 9390857 || mob.getId() == 9390859) eim.setIntProperty("bossDefeated", 1);
    if (mob.getId() == 9390857) map.killMonster(9390858);
    if (eim.getIntProperty("hordeActive") == 0) return;
    if (map.countMonsters() > 0) return;
    eim.setIntProperty("hordeActive", 0);
    var shortened = Math.max(0, eim.getTimeLeft());
    eim.setIntProperty("actualElapsed", eim.getIntProperty("actualElapsed") + eim.getIntProperty("hordeLimit") - shortened);
    var remaining = Math.max(0, eim.getIntProperty("remainingVoyage") - eim.getIntProperty("hordeLimit"));
    eim.setIntProperty("remainingVoyage", remaining);
    setSail(eim, true);
    if (remaining <= 0) { completeVoyage(eim, true); return; }
    eim.restartEventTimer(remaining);
    eim.dropMessage(5, "[航海] 威胁已清除，航程缩短 " + Math.floor(shortened / 1000) + " 秒，7 秒后继续。");
    eim.schedule("spawnWave", 7000);
}

function stateKey() { return Short.valueOf(String(stateAreaId)); }

function intValue(value, fallback) {
    var parsed = parseInt(value);
    return isNaN(parsed) ? fallback : parsed;
}

function parseState(raw) {
    if (raw == null) return null;
    var p = String(raw).split("|");
    if (p.length < 21 || p[0] != "C1") return null;
    return {
        parts: p,
        counts: String(p[9]).split(","),
        cargoCap: Math.max(2, intValue(p[7], 2)),
        cargo: String(p[11]).split(","),
        pendingCoins: Math.max(0, intValue(p[12], 0)),
        pendingExp: Math.max(0, intValue(p[13], 0)),
        pendingItem: Math.max(0, intValue(p[14], 0)),
        pendingItemQty: Math.max(0, intValue(p[15], 0)),
        active: intValue(p[16], 0),
        activeRoute: intValue(p[17], -1),
        activeReward: Math.max(0, intValue(p[18], 0)),
        activeExp: Math.max(0, intValue(p[19], 0))
    };
}

function saveCompletedVoyage(player, route, rewardPercent, bossDefeated) {
    var key = stateKey();
    var state = parseState(player.getAreaInfos().get(key));
    if (state == null || state.active != 1 || state.activeRoute != route) return;
    var reward = Math.max(1, Math.floor(state.activeReward * rewardPercent / 100));
    state.pendingCoins += reward;
    state.pendingExp += state.activeExp;
    if (route < 6) state.counts[route] = intValue(state.counts[route], 0) + 1;
    state.parts[9] = state.counts.join(",");
    state.parts[11] = state.cargo.join(",");
    state.parts[12] = String(state.pendingCoins);
    state.parts[13] = String(state.pendingExp);
    state.parts[14] = String(state.pendingItem);
    state.parts[15] = String(state.pendingItemQty);
    state.parts[16] = "0";
    state.parts[17] = "-1";
    state.parts[18] = "0";
    state.parts[19] = "0";
    state.parts[20] = "0";
    player.getAreaInfos().put(key, state.parts.join("|"));
}

function abandonVoyage(player) {
    var state = parseState(player.getAreaInfos().get(stateKey()));
    if (state == null || state.active != 1) return;
    state.parts[16] = "0"; state.parts[17] = "-1"; state.parts[18] = "0";
    state.parts[19] = "0"; state.parts[20] = "0";
    player.getAreaInfos().put(stateKey(), state.parts.join("|"));
}
function completeVoyage(eim, clearedAllWaves) {
    if (eim.getIntProperty("finished") != 0) return;
    eim.setIntProperty("finished", 1);
    eim.setIntProperty("result", 1);
    eim.setIntProperty("hordeActive", 0);
    eim.stopEventTimer();
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) {
        var player = players.get(i);
        saveCompletedVoyage(player, eim.getIntProperty("route"), 100, false);
        var state = parseState(player.getAreaInfos().get(stateKey()));
        if (state != null) {
            state.parts[21] = String(eim.getIntProperty("duration"));
            state.parts[22] = String(eim.getIntProperty("actualElapsed"));
            state.parts[23] = String(eim.getIntProperty("monstersDefeated"));
            state.parts[24] = String(eim.getIntProperty("route"));
            player.getAreaInfos().put(stateKey(), state.parts.join("|"));
        }
    }
    eventMap(eim).killAllMonsters();
    setSail(eim, false);
    eim.dropMessage(5, "[航海] 已安全到港，请回交易所领取收益。");
    eim.setEventCleared();
    eim.schedule("finishVoyage", 3000);
}
function failVoyage(eim) {
    if (eim.getIntProperty("finished") != 0) return;
    eim.setIntProperty("finished", 1);
    eim.setIntProperty("result", -1);
    eim.setIntProperty("hordeActive", 0);
    eim.stopEventTimer();
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) abandonVoyage(players.get(i));
    eventMap(eim).killAllMonsters();
    setSail(eim, false);
    eim.dropMessage(5, "[航海] 航行失败，已消耗的能源和货物不返还。");
    eim.schedule("finishVoyage", 3000);
}

function finishVoyage(eim) { end(eim); }

function end(eim) {
    var players = eim.getPlayers();
    for (var i = players.size() - 1; i >= 0; i--) playerExit(eim, players.get(i));
    eim.dispose();
}
function clearPQ(eim) { completeVoyage(eim, true); }
function allMonstersDead(eim) {}
function cancelSchedule() {}
function dispose(eim) {}
