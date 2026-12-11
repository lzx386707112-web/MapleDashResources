var status = -1;
var modeAction = "";
var symbolId = 1712002;
var regionName = "啾啾艾尔兰";
var minLevel = 210;
var claimQuest = 34290;
var dailyQuest = 34291;
var dailyCount = 8;

function todayKey() {
    return "" + Math.floor(Date.now() / 86400000);
}

function start() {
    status = -1;
    modeAction = "";
    action(1, 0, 0);
}

function action(mode, type, selection) {
    if (mode <= 0) {
        cm.dispose();
        return;
    }
    status++;

    if (status == 0) {
        if (cm.getLevel() < minLevel) {
            cm.sendOk("需要达到 #rLv." + minLevel + "#k 才能接受「" + regionName + "」的秘法符文任务。");
            cm.dispose();
            return;
        }
        if (cm.getQuestProgress(claimQuest, "claimed") != "1") {
            modeAction = "claim";
            cm.sendYesNo("欢迎来到" + regionName + "！是否立即领取本地区的首次秘法符文 #i" + symbolId + ":# #t" + symbolId + ":# x1？");
            return;
        }
        if (cm.getQuestProgress(dailyQuest, "day") == todayKey()) {
            cm.sendOk("今天的「" + regionName + "」每日秘法符文任务已完成，请明天再来。");
            cm.dispose();
            return;
        }
        modeAction = "daily";
        cm.sendYesNo("是否完成今日「" + regionName + "」调查，领取 #i" + symbolId + ":# #t" + symbolId + ":# x" + dailyCount + " 与 #i2630437:# #t2630437:# x2？");
        return;
    }

    if (status == 1) {
        if (modeAction == "claim") {
            if (!cm.canHold(symbolId, 1)) {
                cm.sendOk("装备栏空间不足，请至少空出 1 格后再试。");
                cm.dispose();
                return;
            }
            cm.gainItem(symbolId, 1);
            cm.setQuestProgress(claimQuest, "claimed", "1");
            cm.sendOk("已发放 #i" + symbolId + ":# #t" + symbolId + ":# x1。");
            cm.dispose();
            return;
        }
        if (modeAction == "daily") {
            if (!cm.canHold(symbolId, dailyCount) || !cm.canHold(2630437, 2)) {
                cm.sendOk("背包空间不足，请至少空出 " + dailyCount + " 格装备栏与 1 格消耗栏后再试。");
                cm.dispose();
                return;
            }
            cm.gainItem(symbolId, dailyCount);
            cm.gainItem(2630437, 2);
            cm.setQuestProgress(dailyQuest, "day", todayKey());
            cm.sendOk("已完成今日「" + regionName + "」调查！获得 #i" + symbolId + ":# x" + dailyCount + " 与 #i2630437:# x2。");
            cm.dispose();
        }
    }
}
