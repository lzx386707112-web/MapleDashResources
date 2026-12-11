var status = -1;
var selectedIndex = -1;
var selectedAction = "";

var regions = [
    { id: 1712001, name: "消逝的旅途", minLevel: 200, mapPrefix: 450001, claimQuest: 34190, dailyQuest: 34191, dailyCount: 8 },
    { id: 1712002, name: "啾啾艾尔兰", minLevel: 210, mapPrefix: 450002, claimQuest: 34290, dailyQuest: 34291, dailyCount: 8 },
    { id: 1712003, name: "拉契尔恩",   minLevel: 220, mapPrefix: 450003, claimQuest: 34390, dailyQuest: 34391, dailyCount: 8 },
    { id: 1712004, name: "阿尔卡娜",   minLevel: 225, mapPrefix: 450005, claimQuest: 34490, dailyQuest: 34491, dailyCount: 8 },
    { id: 1712005, name: "魔菈斯",     minLevel: 230, mapPrefix: 450006, claimQuest: 34590, dailyQuest: 34591, dailyCount: 8 },
    { id: 1712006, name: "艾斯佩拉",   minLevel: 235, mapPrefix: 450007, claimQuest: 34690, dailyQuest: 34691, dailyCount: 8 }
];

function todayKey() {
    return "" + Math.floor(Date.now() / 86400000);
}

function currentRegionIndex() {
    var mapId = cm.getMapId();
    var prefix = Math.floor(mapId / 1000);
    for (var i = 0; i < regions.length; i++) {
        if (regions[i].mapPrefix == prefix) return i;
    }
    return 0;
}

function start() {
    status = -1;
    selectedIndex = -1;
    selectedAction = "";
    action(1, 0, 0);
}

function action(mode, type, selection) {
    if (mode <= 0) {
        cm.dispose();
        return;
    }
    status++;

    if (status == 0) {
        var idx = currentRegionIndex();
        var cur = regions[idx];
        var today = todayKey();
        var text = "#b#e神秘河秘法符文管理#n#k\r\n当前地区：#r" + cur.name + "#k\r\n\r\n";
        for (var i = 0; i < regions.length; i++) {
            var r = regions[i];
            var claimed = cm.getQuestProgress(r.claimQuest, "claimed") == "1";
            var doneToday = cm.getQuestProgress(r.dailyQuest, "day") == today;
            var tag = !claimed ? "#r[可领首次徽章]#k" : (doneToday ? "#g[今日已完成]#k" : "#b[可领每日徽章]#k");
            text += "#L" + i + "##i" + r.id + ":# " + r.name + "（Lv." + r.minLevel + "） " + tag + "#l\r\n";
        }
        cm.sendSimple(text);
        return;
    }

    if (status == 1) {
        if (selection < 0 || selection >= regions.length) {
            cm.dispose();
            return;
        }
        selectedIndex = selection;
        var r = regions[selectedIndex];
        var level = cm.getPlayer().getLevel();
        if (level < r.minLevel) {
            cm.sendOk("需要达到 #rLv." + r.minLevel + "#k 才能领取「" + r.name + "」的秘法符文。");
            cm.dispose();
            return;
        }
        var claimed = cm.getQuestProgress(r.claimQuest, "claimed") == "1";
        if (!claimed) {
            selectedAction = "claim";
            cm.sendYesNo("确定要领取「" + r.name + "」的首次秘法符文 #i" + r.id + ":# #t" + r.id + ":# x1 吗？");
            return;
        }
        var today = todayKey();
        if (cm.getQuestProgress(r.dailyQuest, "day") == today) {
            cm.sendOk("今天已经完成过「" + r.name + "」的每日秘法符文任务了，请明天再来。");
            cm.dispose();
            return;
        }
        selectedAction = "daily";
        cm.sendYesNo("是否提交「" + r.name + "」今日调查报告，领取 #i" + r.id + ":# #t" + r.id + ":# x" + r.dailyCount + " 与 #i2630437:# #t2630437:# x2？");
        return;
    }

    if (status == 2) {
        var r = regions[selectedIndex];
        if (selectedAction == "claim") {
            if (!cm.canHold(r.id, 1)) {
                cm.sendOk("装备栏空间不足，请至少空出 1 格后再试。");
                cm.dispose();
                return;
            }
            cm.gainItem(r.id, 1);
            cm.setQuestProgress(r.claimQuest, "claimed", "1");
            cm.sendOk("已发放 #i" + r.id + ":# #t" + r.id + ":# x1。打开符文窗穿戴后即可通过合并同类符文升级。");
            cm.dispose();
            return;
        }
        if (selectedAction == "daily") {
            if (!cm.canHold(r.id, r.dailyCount) || !cm.canHold(2630437, 2)) {
                cm.sendOk("背包空间不足，请至少空出 " + r.dailyCount + " 格装备栏与 1 格消耗栏后再试。");
                cm.dispose();
                return;
            }
            cm.gainItem(r.id, r.dailyCount);
            cm.gainItem(2630437, 2);
            cm.setQuestProgress(r.dailyQuest, "day", todayKey());
            cm.sendOk("已完成「" + r.name + "」今日调查！获得 #i" + r.id + ":# x" + r.dailyCount + " 与 #i2630437:# x2。");
            cm.dispose();
        }
    }
}
