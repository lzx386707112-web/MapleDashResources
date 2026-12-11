var Commerce = Java.type("org.mapledash.commerci.ResourceData");
var status = -1;
var stage = "main";
var selectedRoute = -1;
var selectedGood = -1;

var AREA_ID = 32010;
var DENARO = 4310100;
var LOBBY_MAP = 865000001;
var MIN_LEVEL = 140;
var DAILY_STOCK = [6, 5, 4, 3, 1, 1];
var routeNames = ["多尔切", "露娜", "罗萨", "赫尔", "里恩", "维多利亚港"];
var routeEnergy = [];
for (var energyIndex = 0; energyIndex < 6; energyIndex++) routeEnergy.push(Commerce.get("local/" + energyIndex).energy);
var routeExperience = [150, 300, 450, 650, 850, 1250, 450, 450, 450];
var routeMinutes = [];
var routeSeconds = [];
for (var routeIndex = 0; routeIndex < 6; routeIndex++) {
    routeSeconds.push(Commerce.get("local/" + routeIndex)["time sec"]);
    routeMinutes.push(Math.ceil(routeSeconds[routeIndex] / 60));
}
var routeUnlockCost = [0];
for (var unlockIndex = 1; unlockIndex < 6; unlockIndex++) routeUnlockCost.push(Commerce.get("local/" + unlockIndex).active.coin);
var routeBaseReward = [20, 30, 45, 80, 150, 250, 45, 45, 45];
routeNames.push("金航路", "猎人航路", "丝绸航路");
for (var groupRoute = 100; groupRoute <= 102; groupRoute++) {
    routeEnergy.push(Commerce.get("local/" + groupRoute).energy);
    routeSeconds.push(Commerce.get("local/" + groupRoute)["time sec"]);
    routeMinutes.push(Math.ceil(Commerce.get("local/" + groupRoute)["time sec"] / 60));
}
var shipNames = ["货船", "帆船", "无型舰"];
var tierCargoLimit = [4, 4, 6];
var tierEnergyLimit = [100, 100, 120];
var goods = [
    { itemId: 3100000, name: "克梅勒茲產肥皂", currency: "meso", cost: 100000, profit: [2, 3, 4, 5, 6, 7] },
    { itemId: 3100001, name: "高品質皮革", currency: "meso", cost: 250000, profit: [1, 4, 6, 7, 8, 10] },
    { itemId: 3100003, name: "珍貴的藥草", currency: "meso", cost: 400000, profit: [1, 2, 7, 10, 11, 13] },
    { itemId: 3100008, name: "鮮魚罐頭", currency: "meso", cost: 600000, profit: [2, 2, 4, 9, 12, 15] },
    { itemId: 3100011, name: "寶物地圖", currency: "denaro", cost: 30, profit: [10, 12, 16, 20, 28, 40] },
    { itemId: 3100010, name: "五色鱗片", currency: "denaro", cost: 50, profit: [14, 18, 22, 28, 40, 65] }
];
var Short = Java.type("java.lang.Short");
var SimpleDateFormat = Java.type("java.text.SimpleDateFormat");
var Date = Java.type("java.util.Date");

function start() {
    status = -1;
    action(1, 0, 0);
}

function intValue(value, fallback) {
    var parsed = parseInt(value);
    return isNaN(parsed) ? fallback : parsed;
}

function intArray(value, length, defaults) {
    var source = value == null ? [] : String(value).split(",");
    var result = [];
    for (var i = 0; i < length; i++) result.push(intValue(source[i], defaults[i]));
    return result;
}

function todayKey() {
    return String(new SimpleDateFormat("yyyyMMdd").format(new Date()));
}

function defaultState() {
    return {
        day: todayKey(), tier: 0, level: 1, exp: 0,
        energy: 100, energyCap: 100, cargoCap: 2, unlockMask: 1,
        counts: [0, 0, 0, 0, 0, 0], stock: DAILY_STOCK.slice(0),
        cargo: [0, 0, 0, 0, 0, 0], pendingCoins: 0, pendingExp: 0,
        pendingItem: 0, pendingItemQty: 0, active: 0, activeRoute: -1,
        activeReward: 0, activeExp: 0, activeCargo: 0, report: "0|0|0|-1|0|0", groupRuns: 0
    };
}

function stateKey() {
    return Short.valueOf(String(AREA_ID));
}

function encodeState(s) {
    return [
        "C1", s.day, s.tier, s.level, s.exp, s.energy, s.energyCap,
        s.cargoCap, s.unlockMask, s.counts.join(","), s.stock.join(","),
        s.cargo.join(","), s.pendingCoins, s.pendingExp, s.pendingItem,
        s.pendingItemQty, s.active, s.activeRoute, s.activeReward,
        s.activeExp, s.activeCargo
    ].join("|") + "|" + s.report + "|" + s.groupRuns;
}

function decodeState(raw) {
    if (raw == null) return defaultState();
    var p = String(raw).split("|");
    if (p.length < 21 || p[0] != "C1") return defaultState();
    var s = defaultState();
    s.day = p[1];
    s.tier = Math.max(0, Math.min(2, intValue(p[2], 0)));
    s.level = Math.max(1, Math.min(10, intValue(p[3], 1)));
    s.exp = Math.max(0, intValue(p[4], 0));
    s.energyCap = Commerce.get("vessel/" + s.tier).energy;
    s.energy = Math.max(0, Math.min(s.energyCap, intValue(p[5], s.energyCap)));
    s.cargoCap = Commerce.get("vessel/" + s.tier + "/level/" + s.level).cargo;
    s.unlockMask = intValue(p[8], 1) | 1;
    s.counts = intArray(p[9], 6, [0, 0, 0, 0, 0, 0]);
    s.stock = intArray(p[10], 6, DAILY_STOCK);
    s.cargo = intArray(p[11], 6, [0, 0, 0, 0, 0, 0]);
    s.pendingCoins = Math.max(0, intValue(p[12], 0));
    s.pendingExp = Math.max(0, intValue(p[13], 0));
    s.pendingItem = Math.max(0, intValue(p[14], 0));
    s.pendingItemQty = Math.max(0, intValue(p[15], 0));
    s.active = intValue(p[16], 0) == 1 ? 1 : 0;
    s.activeRoute = intValue(p[17], -1);
    s.activeReward = Math.max(0, intValue(p[18], 0));
    s.activeExp = Math.max(0, intValue(p[19], 0));
    s.activeCargo = Math.max(0, intValue(p[20], 0));
    s.report = intArray(p.slice(21, 27).join(","), 6, [0, 0, 0, -1, 0, 0]).join("|");
    s.groupRuns = Math.max(0, intValue(p[27], 0));
    return s;
}

function saveState(player, s) {
    player.getAreaInfos().put(stateKey(), encodeState(s));
}

function loadState(player) {
    var s = decodeState(player.getAreaInfos().get(stateKey()));
    var changed = false;
    if (s.day != todayKey()) {
        s.day = todayKey();
        s.energy = s.energyCap;
        s.stock = DAILY_STOCK.slice(0);
        s.groupRuns = 0;
        changed = true;
    }
    if (s.active == 1 && player.getMapId() == LOBBY_MAP) {
        s.active = 0;
        s.activeRoute = -1;
        s.activeReward = 0;
        s.activeExp = 0;
        s.activeCargo = 0;
        changed = true;
    }
    if (changed) saveState(player, s);
    return s;
}

function cargoUsed(s) {
    var total = 0;
    for (var i = 0; i < s.cargo.length; i++) total += s.cargo[i];
    return total;
}

function cargoReward(s, route) {
    var reward = routeBaseReward[route];
    for (var i = 0; i < goods.length; i++) reward += s.cargo[i] * goods[i].profit[route < 6 ? route : 2];
    return Math.floor(reward * (s.tier == 2 ? 1.2 : s.tier == 1 ? 1.1 : 1));
}

function currencyText(good) {
    return good.currency == "meso"
        ? good.cost.toLocaleString() + " 金币"
        : good.cost + " 枚凯梅尔兹金币";
}

function showMain() {
    var s = loadState(cm.getPlayer());
    stage = "main";
    var text = "#e凯梅尔兹贸易#n\r\n";
    text += "舰船：#b" + shipNames[s.tier] + " Lv." + s.level + "#k  ";
    text += "能量：#r" + s.energy + "/" + s.energyCap + "#k\r\n";
    text += "船舱：#b" + cargoUsed(s) + "/" + s.cargoCap + "#k  ";
    text += "凯梅尔兹金币：#b" + cm.itemQuantity(DENARO) + "#k\r\n\r\n";
    text += "#L0##b进行贸易#k#l\r\n";
    text += "#L1#查看舰船状态#l\r\n";
    text += "#L2#购买并装载贸易品#l\r\n";
    text += "#L3#查看或清空船舱#l\r\n";
    text += "#L6#升级船只#l";
    commerceSimple(text);
}

function showStatus() {
    var s = loadState(cm.getPlayer());
    var text = "#e舰船状态#n\r\n";
    text += "船型：#b" + shipNames[s.tier] + "#k\r\n";
    text += "等级：#b" + s.level + "/10#k\r\n";
    text += "经验：#b" + (s.level == 10 ? "已满级" : s.exp + "/" + Commerce.get("vessel/" + s.tier + "/level/" + (s.level + 1))["sailing exp"]) + "#k\r\n";
    text += "当前能量：#r" + s.energy + "/" + s.energyCap + "#k（每日 00:00 恢复）\r\n";
    text += "船舱：#b" + cargoUsed(s) + "/" + s.cargoCap + "#k\r\n\r\n";
    text += "#e航线进度#n\r\n";
    for (var i = 0; i < routeNames.length; i++) {
        var unlocked = i >= 6 || (s.unlockMask & (1 << i)) != 0;
        text += routeNames[i] + "：" + (unlocked ? "#b已解锁#k" : "#r未解锁#k");
        text += "，完成 " + (i < 6 ? s.counts[i] : 0) + " 次\r\n";
    }
    if (s.pendingCoins > 0 || s.pendingExp > 0 || s.pendingItem > 0) {
        text += "\r\n#r有航海收益尚未向仔北卢领取。#k";
    }
    commerceOk(text);
    cm.dispose();
}

function showRoutes() {
    var s = loadState(cm.getPlayer());
    stage = "route";
    var text = "#e选择目的地#n\r\n已装载 " + cargoUsed(s) + "/" + s.cargoCap + " 格货物。\r\n";
    for (var i = 0; i < routeNames.length; i++) {
        var unlocked = i >= 6 || (s.unlockMask & (1 << i)) != 0;
        text += "#L" + i + "#" + (unlocked ? "#b" : "#r[未解锁] ");
        text += routeNames[i] + "#k - " + routeEnergy[i] + " 能量，约 " + routeMinutes[i];
        text += " 分钟，舰船经验 " + routeExperience[i] + "#l\r\n";
    }
    commerceSimple(text);
}

function showGoods() {
    var s = loadState(cm.getPlayer());
    stage = "good";
    var free = s.cargoCap - cargoUsed(s);
    var text = "#e购买并装载贸易品#n\r\n船舱剩余：#b" + free + " 格#k\r\n";
    text += "每日供应会在 00:00 刷新，已装船货物不会被清除。\r\n\r\n";
    for (var i = 0; i < goods.length; i++) {
        text += "#L" + i + "##b" + goods[i].name + "#k#l - " + currencyText(goods[i]);
        text += "，今日剩余 #r" + s.stock[i] + "#k\r\n";
    }
    text += "\r\n#L100##b装货完成，选择航线#k#l";
    commerceSimple(text);
}

function showCargo() {
    var s = loadState(cm.getPlayer());
    var used = cargoUsed(s);
    var text = "#e当前船舱#n  " + used + "/" + s.cargoCap + "\r\n";
    if (used == 0) {
        commerceOk(text + "尚未装载贸易品。");
        cm.dispose();
        return;
    }
    for (var i = 0; i < goods.length; i++) {
        if (s.cargo[i] > 0) text += goods[i].name + " x " + s.cargo[i] + "\r\n";
    }
    text += "\r\n#e预计到港收益（含航线基础奖励）#n\r\n";
    for (var r = 0; r < routeNames.length; r++) {
        text += routeNames[r] + "：#b" + cargoReward(s, r) + "#k 枚凯梅尔兹金币\r\n";
    }
    text += "\r\n#L99##r清空船舱（不返还购买费用）#k#l";
    stage = "cargo";
    commerceSimple(text);
}

function askShipUpgrade() {
    var s = loadState(cm.getPlayer());
    if (s.tier >= 2) {
        commerceOk("你已经拥有最高级的无型舰。");
        cm.dispose();
        return;
    }
    if (s.level < 10) {
        commerceOk("船只达到 10 级后才能升阶。当前为 " + shipNames[s.tier] + " Lv." + s.level + "。");
        cm.dispose();
        return;
    }
    var cost = Commerce.get("vessel/" + (s.tier + 1)).coin;
    stage = "shipUpgrade";
    commerceYesNo("将 #b" + shipNames[s.tier] + "#k升级为 #b" + shipNames[s.tier + 1] + "#k，需要 #r" + cost + " 枚凯梅尔兹金币#k。升级后船只等级重置为 1，并开放更高的船舱与能量上限。是否升级？");
}

function unlockRoute(route) {
    var s = loadState(cm.getPlayer());
    var previous = route - 1;
    if (route <= 0 || (s.unlockMask & (1 << route)) != 0) {
        commerceOk("该航线已经解锁。");
        cm.dispose();
        return;
    }
    if ((s.unlockMask & (1 << previous)) == 0 || s.counts[previous] < 5) {
        commerceOk("需要先解锁并完成 #b" + routeNames[previous] + "#k 5 次。当前完成 " + s.counts[previous] + " 次。");
        cm.dispose();
        return;
    }
    var cost = routeUnlockCost[route];
    if (!cm.haveItem(DENARO, cost)) {
        commerceOk("解锁需要 #r" + cost + " 枚凯梅尔兹金币#k。你目前只有 " + cm.itemQuantity(DENARO) + " 枚。");
        cm.dispose();
        return;
    }
    cm.gainItem(DENARO, -cost);
    s.unlockMask |= (1 << route);
    saveState(cm.getPlayer(), s);
    commerceOk("已解锁 #b" + routeNames[route] + "#k 航线。");
    cm.dispose();
}

function getVoyageMembers() {
    var party = cm.getParty();
    if (party == null || party.getPartyMembersOnline().size() <= 1) return [cm.getPlayer()];
    if (!cm.isLeader()) return "请让队长来选择航线并发起航海。";
    var result = [];
    var online = party.getPartyMembersOnline();
    for (var i = 0; i < online.size(); i++) {
        var member = online.get(i).getPlayer();
        if (member == null || member.getMapId() != LOBBY_MAP || member.getLevel() < MIN_LEVEL) {
            return "多人航海时，所有在线队员都需要达到 140 级，并与队长一起位于交易所。";
        }
        result.push(member);
    }
    return result;
}

function validateVoyageMember(player, route) {
    var s = loadState(player);
    if (player.getMapId() != LOBBY_MAP || player.getLevel() < MIN_LEVEL) return player.getName() + " 需要达到 140 级并位于交易所。";
    if (route >= 6 && s.groupRuns >= 3) return player.getName() + " 今日的独立组队航海次数已用完（每日 3 次）。";
    if (route < 6 && (s.unlockMask & (1 << route)) == 0) return player.getName() + " 尚未解锁 " + routeNames[route] + "。";
    if (s.energy < routeEnergy[route]) return player.getName() + " 的舰船能量不足。";
    if (cargoUsed(s) <= 0) return player.getName() + " 尚未装载贸易品。";
    if (s.pendingCoins > 0 || s.pendingExp > 0 || s.pendingItem > 0) return player.getName() + " 尚有航海收益未领取。";
    if (s.active != 0) return player.getName() + " 已经处于航海状态。";
    return null;
}

function launchVoyage(route) {
    var members = getVoyageMembers();
    if (typeof members == "string") {
        commerceOk(members);
        cm.dispose();
        return;
    }
    if (route >= 6 && (members.length < 2 || members.length > 6)) {
        commerceOk("独立组队航线需要 2 至 6 名队员共同出航。");
        cm.dispose();
        return;
    }
    var backups = [];
    for (var i = 0; i < members.length; i++) {
        var problem = validateVoyageMember(members[i], route);
        if (problem != null) {
            commerceOk(problem);
            cm.dispose();
            return;
        }
    }
    for (var j = 0; j < members.length; j++) {
        var player = members[j];
        var s = loadState(player);
        backups.push(encodeState(s));
        s.energy -= routeEnergy[route];
        if (route >= 6) s.groupRuns++;
        s.active = 1;
        s.activeRoute = route;
        s.activeReward = cargoReward(s, route);
        s.activeExp = routeExperience[route];
        var base = Math.floor(routeBaseReward[route] * (s.tier == 2 ? 1.2 : s.tier == 1 ? 1.1 : 1));
        s.report = [0, 0, 0, route, base, s.activeReward - base].join("|");
        s.activeCargo = cargoUsed(s);
        s.cargo = [0, 0, 0, 0, 0, 0];
        saveState(player, s);
    }

    var em = cm.getEventManager("CommerciVoyage");
    var started = false;
    try {
        if (em != null) {
            var party = cm.getParty();
            if (party == null || members.length == 1) started = em.startInstance(-1, cm.getPlayer(), cm.getPlayer(), route + 1);
            else started = em.startInstance(party, cm.getPlayer().getMap(), route + 1);
        }
    } catch (error) {
        started = false;
    }
    if (!started) {
        for (var k = 0; k < members.length; k++) members[k].getAreaInfos().put(stateKey(), backups[k]);
        commerceOk("当前航海大厅正在释放，请稍后再试。能源和货物没有被扣除。");
    }
    cm.dispose();
}

function action(mode, type, selection) {
    if (mode == 0) { showMain(); return; }
    if (mode != 1) {
        cm.dispose();
        return;
    }
    if (status == -1) {
        status = 0;
        showMain();
        return;
    }

    if (stage == "main") {
        if (selection == 0) showRoutes();
        else if (selection == 1) showStatus();
        else if (selection == 2) showGoods();
        else if (selection == 3) showCargo();
        else if (selection == 6) askShipUpgrade();
        return;
    }

    if (stage == "route") {
        selectedRoute = intValue(selection, -1);
        if (selectedRoute < 0 || selectedRoute >= routeNames.length) {
            cm.dispose();
            return;
        }
        var routeState = loadState(cm.getPlayer());
        if (selectedRoute < 6 && (routeState.unlockMask & (1 << selectedRoute)) == 0) {
            var previous = selectedRoute - 1;
            if (routeState.counts[previous] < 5) {
                commerceOk("解锁 #b" + routeNames[selectedRoute] + "#k 需要先完成 #b" + routeNames[previous] + "#k 5 次。当前完成 " + routeState.counts[previous] + " 次。");
                cm.dispose();
                return;
            }
            stage = "unlockRoute";
            commerceYesNo("解锁 #b" + routeNames[selectedRoute] + "#k 需要一次性支付 #r" + routeUnlockCost[selectedRoute] + " 枚凯梅尔兹金币#k。是否解锁？");
            return;
        }
        if (cargoUsed(routeState) <= 0) {
            showGoods();
            return;
        }
        stage = "launch";
        commerceYesNo("目的地：#b" + routeNames[selectedRoute] + "#k\r\n消耗能量：#r" + routeEnergy[selectedRoute] + "#k\r\n预计基础时间：" + routeMinutes[selectedRoute] + " 分钟\r\n预计收益：#b" + cargoReward(routeState, selectedRoute) + " 枚凯梅尔兹金币#k\r\n\r\n怪物会在途中分波出现。消灭怪物会缩短航行时间；每波必须在限时内清除，否则航行失败。确认出航吗？");
        return;
    }
    if (stage == "unlockRoute") {
        unlockRoute(selectedRoute);
        return;
    }
    if (stage == "launch") {
        launchVoyage(selectedRoute);
        return;
    }
    if (stage == "good") {
        if (selection == 100) {
            if (selectedRoute < 0) showRoutes();
            else { stage = "route"; action(1, 4, selectedRoute); }
            return;
        }
        selectedGood = intValue(selection, -1);
        var buyState = loadState(cm.getPlayer());
        if (selectedGood < 0 || selectedGood >= goods.length || buyState.stock[selectedGood] <= 0) {
            commerceOk("该贸易品今日已经售罄。");
            cm.dispose();
            return;
        }
        var maxBuy = Math.min(buyState.stock[selectedGood], buyState.cargoCap - cargoUsed(buyState));
        if (maxBuy <= 0) {
            commerceOk("船舱已满。");
            cm.dispose();
            return;
        }
        stage = "goodQuantity";
        cm.sendGetNumber("要购买并装载多少份 #b" + goods[selectedGood].name + "#k？\r\n单价：" + currencyText(goods[selectedGood]) + "\r\n最多可装载 " + maxBuy + " 份。", 1, 1, maxBuy, "commerci:quantity", commerceModel());
        return;
    }
    if (stage == "goodQuantity") {
        var quantity = intValue(selection, 0);
        var s = loadState(cm.getPlayer());
        var max = Math.min(s.stock[selectedGood], s.cargoCap - cargoUsed(s));
        if (quantity <= 0 || quantity > max) {
            commerceOk("购买数量无效。");
            cm.dispose();
            return;
        }
        var good = goods[selectedGood];
        var totalCost = good.cost * quantity;
        if (good.currency == "meso") {
            if (cm.getMeso() < totalCost) {
                commerceOk("金币不足，需要 " + totalCost.toLocaleString() + " 金币。");
                cm.dispose();
                return;
            }
            cm.gainMeso(-totalCost);
        } else {
            if (!cm.haveItem(DENARO, totalCost)) {
                commerceOk("凯梅尔兹金币不足，需要 " + totalCost + " 枚。");
                cm.dispose();
                return;
            }
            cm.gainItem(DENARO, -totalCost);
        }
        s.stock[selectedGood] -= quantity;
        s.cargo[selectedGood] += quantity;
        saveState(cm.getPlayer(), s);
        showGoods();
        return;
    }
    if (stage == "cargo") {
        if (selection == 99) {
            var clearState = loadState(cm.getPlayer());
            clearState.cargo = [0, 0, 0, 0, 0, 0];
            saveState(cm.getPlayer(), clearState);
            commerceOk("船舱已经清空，购买费用不予返还。");
        }
        cm.dispose();
        return;
    }
    if (stage == "shipUpgrade") {
        var shipState = loadState(cm.getPlayer());
        var shipCost = shipState.tier >= 2 ? 0 : Commerce.get("vessel/" + (shipState.tier + 1)).coin;
        if (shipState.tier >= 2 || shipState.level < 10 || !cm.haveItem(DENARO, shipCost)) commerceOk("无法升级船只，请确认等级和凯梅尔兹金币数量。");
        else {
            cm.gainItem(DENARO, -shipCost);
            shipState.tier++;
            shipState.level = 1;
            shipState.exp = 0;
            shipState.cargoCap = Commerce.get("vessel/" + shipState.tier + "/level/1").cargo;
            shipState.energyCap = Commerce.get("vessel/" + shipState.tier).energy;
            shipState.energy = Math.min(shipState.energy, shipState.energyCap);
            saveState(cm.getPlayer(), shipState);
            commerceOk("船只已升级为 #b" + shipNames[shipState.tier] + "#k。现在可以继续扩充船舱和能量上限。");
        }
        cm.dispose();
        return;
    }
    cm.dispose();
}

function commerceSimple(text) { cm.sendSimple(text, "commerci:" + stage, commerceModel()); }
function commerceYesNo(text) { cm.sendYesNo(text, "commerci:" + stage, commerceModel()); }
function commerceOk(text) { cm.sendOk(text, "commerci:notice", commerceModel()); }

function commerceModel() {
    var s = loadState(cm.getPlayer());
    return { state: s, goods: goods, routes: routeNames, energy: routeEnergy, minutes: routeMinutes, seconds: routeSeconds, experience: routeExperience, ship: shipNames[s.tier], coins: cm.itemQuantity(DENARO), selectedRoute: selectedRoute, selectedGood: selectedGood, reward: selectedRoute >= 0 ? cargoReward(s, selectedRoute) : 0 };
}
