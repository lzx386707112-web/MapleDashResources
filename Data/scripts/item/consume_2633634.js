var choices = [[1113306, 1, 5], [1122430, 1, 5], [1012632, 1, 10], [1022278, 1, 10], [1182285, 1, 10], [1032316, 1, 23], [1132308, 1, 23], [2633926, 1, 24]];
var cost = 50;
var flag = 0;
var randomMode = true;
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
