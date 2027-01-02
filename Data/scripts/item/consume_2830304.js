var choices = [[1005980, 1, 1], [1005981, 1, 1], [1005982, 1, 1], [1005983, 1, 1], [1005984, 1, 1], [1042433, 1, 1], [1042434, 1, 1], [1042435, 1, 1], [1042436, 1, 1], [1042437, 1, 1], [1062285, 1, 1], [1062286, 1, 1], [1062287, 1, 1], [1062288, 1, 1], [1062289, 1, 1], [1152212, 1, 1], [1152213, 1, 1], [1152214, 1, 1], [1152215, 1, 1], [1152216, 1, 1]];
var cost = 10;
var flag = 0;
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
