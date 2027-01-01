var status = 0;
var selected = -1;
var equipment = [1215023, 1222121, 1242138, 1242140, 1252105, 1254027, 1262050, 1302354, 1312212, 1322263, 1332288, 1372236, 1382273, 1402267, 1412188, 1422196, 1432226, 1442284, 1452265, 1462251, 1472274, 1482231, 1492244, 1542127];
function start() {
    if (!cm.isItemScript() || cm.getItemId() != 2439614 || !cm.haveItem(2439614, 1)) { cm.dispose(); return; }
    equipment = cm.getGenesisWeaponChoices();
    if (equipment.length == 0) { cm.sendOk("当前职业尚无可领取的创世武器。"); cm.dispose(); return; }
    var menu = "请选择封印的创世武器。\r\n";
    for (var i = 0; i < equipment.length; i++) menu += "#L" + i + "##i" + equipment[i] + "# #z" + equipment[i] + "##l\r\n";
    cm.sendSimple(menu);
}
function action(mode, type, selection) {
    if (mode != 1 || status > 1) { status = 2; cm.dispose(); return; }
    if (status == 0) {
        if (selection < 0 || selection >= equipment.length || Math.floor(selection) != selection) { status = 2; cm.dispose(); return; }
        selected = selection; status = 1;
        cm.sendYesNo("确定领取 #i" + equipment[selected] + "# #z" + equipment[selected] + "#？");
        return;
    }
    status = 2;
    cm.sendOk(cm.exchangeUsedItem(equipment[selected], 1, 1));
    cm.dispose();
}
