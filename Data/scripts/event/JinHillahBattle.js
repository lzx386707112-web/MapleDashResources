var minPlayers = 1, maxPlayers = 6;
var minLevel = 250, maxLevel = 275;

var entryMap = 450010900;
var exitMap = 450011990;
var eventTime = 30;

const JinHillah = Java.type('org.gms.server.life.HillahBattle282');

function init() {
    setEventRequirements();
}

function getMaxLobbies() {
    return 1;
}

function setEventRequirements() {
    var reqStr = "";
    reqStr += "\r\n   组队人数: " + minPlayers + " ~ " + maxPlayers;
    reqStr += "\r\n   等级要求: " + minLevel + " ~ " + maxLevel;
    reqStr += "\r\n   时间限制: " + eventTime + " 分钟";
    reqStr += "\r\n   难度: 普通 / 困难（队长在开始前选）";
    em.setProperty("party", reqStr);
}

function setup(channel) {
    var eim = em.newInstance("JinHillahBattle" + channel);
    eim.setProperty("canJoin", 1);
    var difficulty = em.getProperty("difficulty");
    if (difficulty == null) difficulty = "0";
    eim.setProperty("difficulty", difficulty);
    return eim;
}

function afterSetup(eim) {
    eim.startEventTimer(eventTime * 60000);
}

function playerEntry(eim, player) {
    var difficulty = eim.getIntProperty("difficulty");
    if (difficulty < 0 || difficulty > 1) difficulty = 0;
    JinHillah.begin(difficulty);
    eim.dropMessage(5, "[远征队] 难度：" + modeName(difficulty) + "，进入欲望祭坛。");
}

function changedMap(eim, player, mapid) {
    var difficulty = eim.getIntProperty("difficulty");
    var allowed = difficulty == 1
        ? mapid == 450010400 || mapid == 450010500 || mapid == 450010550
        : mapid == 450010900 || mapid == 450010930 || mapid == 450010950;
    if (!allowed) {
        eim.unregisterPlayer(player);
        eim.dropMessage(5, "[远征队] 你离开了真‧希拉的战斗场地。");
        eim.disposeIfPlayerBelow(1, exitMap);
    }
}

function playerDead(eim, player) {}
function playerRevive(eim, player) {}
function changedLeader(eim, leader) {}
function leftParty(eim, player) {}
function disbandParty(eim) {}
function allMonstersDead(eim) {}
function killed(eim, player, mobid) {}
function monsterKilled(mob, eim) {}

function monsterValue(eim, mobId) {
    switch (mobId) {
        case 8880450: case 8880410: case 8950120: case 8950121:
            return 1;
        default:
            return 0;
    }
}

function playerExit(eim, player) {
    eim.unregisterPlayer(player);
    eim.disposeIfPlayerBelow(1, exitMap);
    player.changeMap(exitMap, 0);
}

function playerDisconnected(eim, player) {
    playerExit(eim, player);
}

function scheduledTimeout(eim) {
    end(eim);
}

function end(eim) {
    JinHillah.stop();
    var players = eim.getPlayers();
    for (var i = 0; i < players.size(); i++) {
        playerExit(eim, players.get(i));
    }
    eim.dispose();
}

function dispose(eim) {
    JinHillah.stop();
}

function modeName(difficulty) {
    if (difficulty === 1) return "困难";
    return "普通";
}
