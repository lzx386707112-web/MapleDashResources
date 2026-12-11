var status = -1;
var selectedSymbol = 0;
var symbols = [
    [1713000, "真实符文：赛尔尼温"],
    [1713001, "真实符文：阿尔克斯"],
    [1713002, "真实符文：奥迪温"],
    [1713003, "真实符文：桃源境"],
    [1713004, "真实符文：亚特利亚"],
    [1713005, "真实符文：卡西翁"]
];

function start() {
    status = -1;
    action(1, 0, 0);
}

function action(mode, type, selection) {
    if (mode <= 0) {
        cm.dispose();
        return;
    }
    status++;

    var couponId = cm.getItemId();
    if (couponId <= 0) couponId = 2633336;
    var owned = cm.getItemCount(couponId);
    if (owned <= 0) {
        cm.sendOk("背包里没有 #i" + couponId + ":# #t" + couponId + ":#。");
        cm.dispose();
        return;
    }

    if (status == 0) {
        var text = "请选择要兑换的真实符文（当前持有 " + owned + " 张）：\r\n\r\n";
        for (var i = 0; i < symbols.length; i++) {
            text += "#L" + i + "##i" + symbols[i][0] + ":# #b" + symbols[i][1] + "#k#l\r\n";
        }
        cm.sendSimple(text);
        return;
    }

    if (status == 1) {
        if (selection < 0 || selection >= symbols.length) {
            cm.dispose();
            return;
        }
        selectedSymbol = symbols[selection][0];
        var maxExchange = owned > 100 ? 100 : owned;
        cm.sendGetNumber("请输入要兑换 #i" + selectedSymbol + ":# #b" + symbols[selection][1] + "#k 的数量：", 1, 1, maxExchange);
        return;
    }

    if (status == 2) {
        var qty = parseInt(selection, 10);
        if (isNaN(qty) || qty < 1 || qty > owned) {
            cm.sendOk("兑换数量无效或交换券不足。");
            cm.dispose();
            return;
        }
        if (!cm.canHold(selectedSymbol, qty)) {
            cm.sendOk("装备栏空间不足，请至少空出 " + qty + " 格后再试。");
            cm.dispose();
            return;
        }
        cm.gainItem(couponId, -qty);
        cm.gainItem(selectedSymbol, qty);
        cm.sendOk("已兑换 #i" + selectedSymbol + ":# #t" + selectedSymbol + ":# x" + qty + "。");
        cm.dispose();
    }
}
