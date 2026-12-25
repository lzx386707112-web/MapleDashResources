var EXIT_MAP = 410013608;
var PHASE_1_DIR = 410014000;
var PHASE_1_A = 410014100;
var PHASE_1_B = 410014200;
var PHASE_1_C = 410014300;
var PHASE_2_DIR = 410014400;
var PHASE_2_A = 410014500;
var PHASE_2_B = 410014600;
var PHASE_2_C = 410014700;
var PHASE_3_DIR = 410014800;
var PHASE_3 = 410014900;
var REWARD = 410015000;
var DIFFICULTY = 0;
var BOSS_1 = 8881601;
var BOSS_2 = 8881615;
var BOSS_3 = 8881621;
var LOG_BOSS = 8881624;

var TIME_LIMIT = 30 * 60 * 1000;
var party;
var members;
var endTime;
var practiceMode;
var clear = false;
var currentPhase = 0;
var clearedPhase = 0;
var BOSS_LOG;
var damageAccu = {};
var damageAll = 0;

function init(attachment) {
    event.initMap(PHASE_1_DIR, PHASE_1_A, PHASE_1_B, PHASE_1_C, PHASE_2_DIR, PHASE_2_A, PHASE_2_B, PHASE_2_C, PHASE_3_DIR, PHASE_3, REWARD);
    party = attachment[0];
    practiceMode = attachment[1];
    BOSS_LOG = attachment[2];
    event.setPracticeMode(practiceMode);
    event.initLimboEvent();
    members = party.getLocalMembers();
    event.getMap(PHASE_1_A).setOverrideFirstEnter("baldrix_1phase");
    event.getMap(PHASE_1_B).setOverrideFirstEnter("baldrix_1phase");
    event.getMap(PHASE_1_C).setOverrideFirstEnter("baldrix_1phase");
    event.getMap(PHASE_2_A).setOverrideFirstEnter("baldrix_2phase");
    event.getMap(PHASE_2_B).setOverrideFirstEnter("baldrix_2phase");
    event.getMap(PHASE_2_C).setOverrideFirstEnter("baldrix_2phase");
    event.getMap(PHASE_3).setOverrideFirstEnter("baldrix_3phase");
    event.getMap(REWARD).setOverrideFirstEnter("baldrix_reward");
    event.setVariable("difficulty", DIFFICULTY);
    event.setVariable("boss1", "" + BOSS_1);
    event.setVariable("boss2", "" + BOSS_2);
    event.setVariable("boss3", "" + BOSS_3);
    event.startTimer("kick", TIME_LIMIT);
    endTime = new Date().getTime() + TIME_LIMIT;
    for (let i = 0; i < members.length; i++) {
        if (!practiceMode) event.registerUser(members[i].getCharacterId());
        members[i].setEvent(event);
        members[i].changeMap(PHASE_1_DIR, 0);
        damageAccu[members[i].getCharacterId()] = 1;
        damageAll += 1;
    }
    event.startTimer("ToPhase1", 1500);
}

function phaseOfMap(id) {
    if (id == PHASE_1_A || id == PHASE_1_B || id == PHASE_1_C) return 1;
    if (id == PHASE_2_A || id == PHASE_2_B || id == PHASE_2_C) return 2;
    if (id == PHASE_3) return 3;
    return 0;
}

function isPhaseBoss(base, id) {
    return id == base || id == base + 2 || id == base + 4;
}

function logClear(mob) {
    for (let i = 0; i < members.length; i++) members[i].addBossClearLog(mob.getDataId());
}

function mobDied(mob) {
    let id = mob.getDataId();
    if (currentPhase != clearedPhase + 1) return;
    if (currentPhase == 1 && isPhaseBoss(BOSS_1, id)) {
        clearedPhase = 1;
        if (!practiceMode) logClear(mob);
        event.startTimer("To_Intro2", 500);
    } else if (currentPhase == 2 && isPhaseBoss(BOSS_2, id)) {
        clearedPhase = 2;
        if (!practiceMode) logClear(mob);
        event.startTimer("To_Intro3", 500);
    } else if (currentPhase == 3 && id == BOSS_3 && !clear) {
        clearedPhase = 3;
        clear = true;
        if (!practiceMode) {
            logClear(mob);
            for (let i = 0; i < members.length; i++) members[i].runScript('boss/clear');
        }
        event.startTimer("To_Reward", 3000);
    }
}

function warpAll(map) {
    for (let i = 0; i < members.length; i++) members[i].changeMap(map, 0);
}

function removePlayer(playerId, changeMap) {
    for (let i = 0; i < members.length; i++) {
        if (members[i].getCharacterId() == playerId) {
            members[i].cancelDebuff(237, 1);
            members[i].setEvent(null);
            if (changeMap) members[i].changeMap(EXIT_MAP, 0);
            members.splice(i, 1);
            break;
        }
    }
    if (members.length <= 0) event.destroyEvent();
}

function playerDisconnected(stage) {
    removePlayer(stage.getCharacterId(), false);
}

function playerChangedMap(stage, destination) {
    let id = destination.getId();
    currentPhase = phaseOfMap(id);
    if (id == PHASE_1_DIR || id == PHASE_1_A || id == PHASE_1_B || id == PHASE_1_C || id == PHASE_2_DIR
        || id == PHASE_2_A || id == PHASE_2_B || id == PHASE_2_C || id == PHASE_3_DIR || id == PHASE_3 || id == REWARD) {
        stage.showTimer((endTime - new Date().getTime()) / 1000);
    } else {
        removePlayer(stage.getCharacterId(), false);
    }
}

function partyMemberDischarged(party, stage) {
    if (party.getLeaderId() == stage.getCharacterId()) kick();
    else removePlayer(stage.getCharacterId(), true);
}

function kick() {
    for (let i = 0; i < members.length; i++) {
        members[i].setEvent(null);
        members[i].changeMap(EXIT_MAP, 0);
    }
    event.destroyEvent();
}

function timerExpired(key) {
    switch (key) {
        case "ToPhase1":
            warpAll(PHASE_1_A);
            break;
        case "To_Intro2":
            warpAll(PHASE_2_DIR);
            event.startTimer("ToPhase2", 1500);
            break;
        case "ToPhase2":
            warpAll(PHASE_2_A);
            break;
        case "To_Intro3":
            warpAll(PHASE_3_DIR);
            event.startTimer("ToPhase3", 1500);
            break;
        case "ToPhase3":
            warpAll(PHASE_3);
            break;
        case "To_Reward":
            warpAll(REWARD);
            break;
        case "kick":
            kick();
            break;
    }
}

function deinit() {
    let maps = [PHASE_1_A, PHASE_1_B, PHASE_1_C, PHASE_2_A, PHASE_2_B, PHASE_2_C, PHASE_3];
    for (let i = 0; i < maps.length; i++) event.getMap(maps[i]).endEvent();
    for (let i = 0; i < members.length; i++) {
        members[i].cancelDebuff(237, 1);
        members[i].setEvent(null);
    }
    if (!practiceMode) event.updateAllUserBossClear(LOG_BOSS, clear);
}
