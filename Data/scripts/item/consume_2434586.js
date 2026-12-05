var status = 0;
var selected = -1;
var source = 2434586;
var cost = 5;
var equipment = [1003797, 1003798, 1003799, 1003800, 1003801];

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
