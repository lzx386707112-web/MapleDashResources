var rings = [1113098, 1113099, 1113100, 1113101, 1113102, 1113103, 1113104, 1113105, 1113106, 1113107, 1113108, 1113109, 1113110, 1113111, 1113112, 1113113, 1113114, 1113115, 1113116, 1113117, 1113118, 1113119, 1113120, 1113121, 1113122, 1113123, 1113124, 1113125, 1113126, 1113127, 1113128, 1113329, 1113344, 1113345, 1113346, 1113347, 1113348, 1113349];
var level = 0;
var reward = 0;
function start() {
    im.sendSimple("请选择奖励：\r\n#L3#3级特殊技能戒指#l\r\n#L4#4级特殊技能戒指#l\r\n#L0##i2539001# #z2539001##l");
}
function action(mode, type, selection) {
    if (mode != 1) { im.dispose(); return; }
    if (reward) {
        if (type == 1) im.sendOk(im.exchangeUsedItem(reward, 1, 1, "", 0, "", "", 0, level));
        im.dispose();
        return;
    }
    if (type != 4) { im.dispose(); return; }
    if (level == 0) {
        if (selection == 3 || selection == 4) {
            level = selection;
            var text = "请选择一枚" + level + "级戒指：\r\n";
            for (var i = 0; i < rings.length; i++) text += "#L" + i + "##i" + rings[i] + "# #z" + rings[i] + "##l\r\n";
            im.sendSimple(text);
            return;
        }
        if (selection != 0) { im.dispose(); return; }
        reward = 2539001;
    } else {
        if (selection < 0 || selection >= rings.length) { im.dispose(); return; }
        reward = rings[selection];
    }
    im.sendYesNo("确认消耗一个箱子，领取" + (level ? level + "级" : "") + "#z" + reward + "#？");
}
