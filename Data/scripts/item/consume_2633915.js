var choices = [[1004808, 1, 1], [1053063, 1, 1], [1073158, 1, 1], [1082695, 1, 1], [1102940, 1, 1], [1152196, 1, 1], [1004809, 1, 1], [1053064, 1, 1], [1073159, 1, 1], [1082696, 1, 1], [1102941, 1, 1], [1152197, 1, 1], [1004810, 1, 1], [1053065, 1, 1], [1073160, 1, 1], [1082697, 1, 1], [1102942, 1, 1], [1152198, 1, 1], [1004811, 1, 1], [1053066, 1, 1], [1073161, 1, 1], [1082698, 1, 1], [1102943, 1, 1], [1152199, 1, 1], [1004812, 1, 1], [1053067, 1, 1], [1073162, 1, 1], [1082699, 1, 1], [1102944, 1, 1], [1152200, 1, 1]];
var cost = 1;
var flag = 8;
var randomMode = false;
var selected = -1;
function start() {
    if (randomMode) {
        im.sendYesNo("消耗" + cost + "个材料随机兑换一件奖励？");
    } else {
        var text = "请选择奖励（消耗" + cost + "个）：\r\n";
        for (var i = 0; i < choices.length; i++) text += "#L" + i + "##i" + choices[i][0] + "# #z" + choices[i][0] + "##l\r\n";
        im.sendSimple(text);
    }
}
function action(mode, type, selection) {
    if (mode != 1) { im.dispose(); return; }
    if (!randomMode && selected < 0) {
        if (selection < 0 || selection >= choices.length) { im.dispose(); return; }
        selected = selection;
        im.sendYesNo("确认兑换#i" + choices[selected][0] + "# #z" + choices[selected][0] + "#？");
        return;
    }
    if (randomMode) {
        var total = 0;
        for (var i = 0; i < choices.length; i++) total += choices[i][2];
        var pick = Math.random() * total;
        selected = choices.length - 1;
        for (var j = 0; j < choices.length; j++) {
            pick -= choices[j][2];
            if (pick < 0) { selected = j; break; }
        }
    }
    im.sendOk(im.exchangeUsedItem(choices[selected][0], choices[selected][1], cost, "", 0, "", "", flag));
    im.dispose();
}
