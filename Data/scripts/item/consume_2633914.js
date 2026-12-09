var choices = [[1404018, 1, 1], [1214018, 1, 1], [4310217, 1, 1], [1592020, 1, 1], [1582023, 1, 1], [1552119, 1, 1], [1542117, 1, 1], [1532150, 1, 1], [1522143, 1, 1], [1492235, 1, 1], [1482221, 1, 1], [1472265, 1, 1], [1462243, 1, 1], [1452257, 1, 1], [1442274, 1, 1], [1432218, 1, 1], [1422189, 1, 1], [1412181, 1, 1], [1402259, 1, 1], [1382265, 1, 1], [1372228, 1, 1], [1362140, 1, 1], [1342104, 1, 1], [1332279, 1, 1], [1322255, 1, 1], [1312203, 1, 1], [1302343, 1, 1], [1292018, 1, 1], [1282017, 1, 1], [1272017, 1, 1], [1262039, 1, 1], [1252098, 1, 1], [1242122, 1, 1], [1242121, 1, 1], [1232113, 1, 1], [1222113, 1, 1], [1213018, 1, 1], [1212120, 1, 1]];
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
