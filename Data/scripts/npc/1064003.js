var status = -1;
var modeSel = -1;
var itemSel = -1;

var NORMAL_COIN = 4310064;
var CHAOS_COIN = 4310065;

var normalOffers = [
    { item: 1152220, cost: 15 },
    { item: 1152221, cost: 30 }
];

var chaosOffers = [
    { item: 1152220, cost: 1 },
    { item: 1152221, cost: 2 }
];

var mesoOffers = [
    { item: 2020013, price: 5600 },
    { item: 2020014, price: 8100 },
    { item: 2020015, price: 10200 }
];

function start() {
    status = -1;
    action(1, 0, 0);
}

function action(mode, type, selection) {
    if (mode !== 1) {
        cm.dispose();
        return;
    }
    status++;
    if (status === 0) {
        var msg = "我的袋子裝有各種物品！要看看哪一類？\r\n#b";
        msg += "#L0#使用 #i" + NORMAL_COIN + "# #z" + NORMAL_COIN + "# 兌換裝備#l\r\n";
        msg += "#L1#使用 #i" + CHAOS_COIN + "# #z" + CHAOS_COIN + "# 兌換裝備#l\r\n";
        msg += "#L2#購買藥水（楓幣）#l#k";
        cm.sendSimple(msg);
        return;
    }
    if (status === 1) {
        modeSel = selection;
        if (modeSel === 0 || modeSel === 1) {
            var coin = modeSel === 0 ? NORMAL_COIN : CHAOS_COIN;
            var list = modeSel === 0 ? normalOffers : chaosOffers;
            var text = "請選擇要兌換的裝備（目前持有 #b" + cm.itemQuantity(coin) + "#k 個 #z" + coin + "#）：\r\n#b";
            for (var i = 0; i < list.length; i++) {
                text += "#L" + i + "##i" + list[i].item + "# #z" + list[i].item + "#（需要 " + list[i].cost + " 個 #z" + coin + "#）#l\r\n";
            }
            cm.sendSimple(text + "#k");
            return;
        }
        if (modeSel === 2) {
            var shop = "請選擇要購買的藥水：\r\n#b";
            for (var j = 0; j < mesoOffers.length; j++) {
                shop += "#L" + j + "##i" + mesoOffers[j].item + "# #z" + mesoOffers[j].item + "#（" + mesoOffers[j].price + " 楓幣）#l\r\n";
            }
            cm.sendSimple(shop + "#k");
            return;
        }
        cm.dispose();
        return;
    }
    if (status === 2) {
        itemSel = selection;
        if (modeSel === 0 || modeSel === 1) {
            var coinId = modeSel === 0 ? NORMAL_COIN : CHAOS_COIN;
            var offers = modeSel === 0 ? normalOffers : chaosOffers;
            if (itemSel < 0 || itemSel >= offers.length) {
                cm.dispose();
                return;
            }
            var offer = offers[itemSel];
            cm.sendYesNo("確定要使用 #b" + offer.cost + " 個 #z" + coinId + "##k 兌換 #i" + offer.item + "# #z" + offer.item + "# 嗎？");
            return;
        }
        if (modeSel === 2) {
            if (itemSel < 0 || itemSel >= mesoOffers.length) {
                cm.dispose();
                return;
            }
            var potion = mesoOffers[itemSel];
            cm.sendGetNumber("要購買幾個 #i" + potion.item + "# #z" + potion.item + "#？（單價 " + potion.price + " 楓幣）", 1, 1, 100);
            return;
        }
        cm.dispose();
        return;
    }
    if (status === 3) {
        if (modeSel === 0 || modeSel === 1) {
            var cId = modeSel === 0 ? NORMAL_COIN : CHAOS_COIN;
            var oList = modeSel === 0 ? normalOffers : chaosOffers;
            var chosen = oList[itemSel];
            if (!cm.haveItem(cId, chosen.cost)) {
                cm.sendOk("#z" + cId + "# 數量不足。");
                cm.dispose();
                return;
            }
            if (!cm.canHold(chosen.item, 1)) {
                cm.sendOk("裝備欄空間不足，請先整理背包。");
                cm.dispose();
                return;
            }
            cm.gainItem(cId, -chosen.cost);
            cm.gainItem(chosen.item, 1);
            cm.sendOk("兌換完成，獲得 #i" + chosen.item + "# #z" + chosen.item + "#。");
            cm.dispose();
            return;
        }
        if (modeSel === 2) {
            var qty = selection;
            var pOffer = mesoOffers[itemSel];
            if (qty < 1 || qty > 100) {
                cm.dispose();
                return;
            }
            var total = pOffer.price * qty;
            if (cm.getMeso() < total) {
                cm.sendOk("楓幣不足。");
                cm.dispose();
                return;
            }
            if (!cm.canHold(pOffer.item, qty)) {
                cm.sendOk("消耗欄空間不足，請先整理背包。");
                cm.dispose();
                return;
            }
            cm.gainMeso(-total);
            cm.gainItem(pOffer.item, qty);
            cm.sendOk("購買完成，獲得 " + qty + " 個 #i" + pOffer.item + "# #z" + pOffer.item + "#。");
            cm.dispose();
            return;
        }
    }
    cm.dispose();
}
