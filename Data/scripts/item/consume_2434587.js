var status = 0;
var selected = -1;
var source = 2434587;
var cost = 15;
var equipment = [1212063, 1213016, 1214016, 1215019, 1222058, 1232057, 1242060, 1242061, 1252015, 1254023, 1262016, 1272015, 1282015, 1292016, 1302275, 1312153, 1322203, 1332225, 1342082, 1362090, 1372177, 1382208, 1402196, 1403016, 1404016, 1412135, 1422140, 1432167, 1442223, 1452205, 1462193, 1472214, 1482168, 1492179, 1522094, 1532098, 1542063, 1552063, 1582016, 1592018];

function start() {
    if (!cm.isItemScript() || cm.getItemId() !== source) {
        status = 2;
        cm.dispose();
        return;
    }
    if (!cm.haveItem(source, cost)) {
        cm.sendOk("需要 #b" + cost + " 个 #z" + source + "##k。");
        status = 2;
        cm.dispose();
        return;
    }
    var menu = "请选择想要兑换的装备。\r\n";
    for (var i = 0; i < equipment.length; i++) {
        menu += "#L" + i + "##i" + equipment[i] + "# #z" + equipment[i] + "##l\r\n";
    }
    cm.sendSimple(menu);
}

function action(mode, type, selection) {
    if (mode !== 1 || status > 1) {
        status = 2;
        cm.dispose();
        return;
    }
    if (status === 0) {
        if (selection < 0 || selection >= equipment.length || Math.floor(selection) !== selection) {
            status = 2;
            cm.dispose();
            return;
        }
        selected = selection;
        status = 1;
        cm.sendYesNo("使用 #b" + cost + " 个 #z" + source + "##k，兑换 #i" + equipment[selected] + "# #z" + equipment[selected] + "#？");
        return;
    }
    status = 2;
    cm.sendOk(cm.exchangeUsedItem(equipment[selected], 1, cost, "cra_exchange_" + source, 10, "1:25,2:30,3:30,4:14,5:1", "2:30,3:50,4:19,5:1"));
    cm.dispose();
}
