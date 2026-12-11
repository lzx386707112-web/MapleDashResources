/*
 * 世界任务
 */
const ExpTable = Java.type('org.gms.constants.game.ExpTable');
// 配置参数
var 任务定义 = im.runScript("common/worldQuestData", "getDefinition");
var 任务需要的道具 = 任务定义.requirements;

var startItemId = 任务定义.startItemId;
var itemId
var 奖励 = 任务定义.rewards;
var 首次完成金币 = 任务定义.firstMeso;  // 1000W金币
var 重复完成金币 = 任务定义.repeatMeso;   // 200W金币
var 基础任务ID = 任务定义.questBase;  // 任务ID基础值，用于标记完成状态
var 当前任务 = -1;  // 当前任务编号（1-25）
var 任务索引 = 当前任务 - 1;  // 转换为数组索引（0-24）
var 经验奖励 = 任务定义.exp;  // 千W经验

// 内部变量
var status = -1;
var icon = "#fUI/UIWindow.img/QuestIcon/7/0#";
var icon_exp = "#fUI/UIWindow.img/QuestIcon/8/0#";

function start() {
    获取奖励经验();
    显示当前任务详情();
}

function action(mode, type, selection) {
    获取奖励经验();
    if (mode === -1) {
        im.dispose();
        return;
    }

    if (mode === 0) {
        // 玩家取消操作
        im.dispose();
        return;
    }

    if (status === 0) {
        // 处理任务提交
        处理任务提交();
    }
}

/**
 * 显示当前任务的详情信息
 */
function 显示当前任务详情() {
    //获取当前点击的任务品id
    itemId = im.getItemId();
    任务索引 = itemId - startItemId
    当前任务 = 任务索引 + 1;
    if (任务索引 < 0 || 当前任务 <= 0 || 当前任务 > 25) {
        im.sendOk(`未知错误，请联系管理员=` + 任务索引 + " $ " + 当前任务);
        im.dispose();
    }

    var 任务ID = 基础任务ID + 任务索引;
    var isCompleted = im.isQuestCompleted(任务ID);
    // var isCompleted =true;
    var 任务状态 = isCompleted ? "[已完成，重复完成奖励降低]#k" : "[未完成]#k";

    // 构建道具需求文本
    var 道具需求文本 = "";
    for (var i = 0; i < 任务需要的道具[任务索引].length; i++) {
        var 道具ID = 任务需要的道具[任务索引][i][0];
        var 所需数量 = 任务需要的道具[任务索引][i][1];
        var 持有数量 = im.getPlayer().getItemQuantity(道具ID, false);
        道具需求文本 += `#v${道具ID}##t${道具ID}##k: 需要 ${所需数量} 个, 当前持有 ${持有数量} 个\r\n`;
    }

    // 构建奖励文本
    var 奖励文本 = icon + ` × ${isCompleted ? 重复完成金币 : 首次完成金币} W \r\n`;
    if (!isCompleted) {
        奖励文本 += icon_exp + ` × ${经验奖励}\r\n#b(等级越高获取的经验越多,最高5000W经验)#k\r\n`;
        for (var j = 0; j < 奖励.length; j++) {
            var 奖励ID = 奖励[j][0];
            var 奖励个数 = 奖励[j][1];
            奖励文本 += `#v${奖励ID}##t${奖励ID}##k × ${奖励个数}\r\n`;
        }
    }
    // 构建任务详情
    var 任务详情 = `#r#e【世界任务${当前任务}】   #n#b${任务状态} \r\n\r\n` +
        `任务要求：\r\n\r\n${道具需求文本}\r\n` +
        `完成奖励：\r\n\r\n${奖励文本}\r\n` +
        (isCompleted ? "该任务已完成，再次提交可获得部分金币奖励" : "是否提交所有任务道具完成任务？");

    status = 0;
    im.sendYesNo(任务详情);
}

/**
 * 处理任务提交逻辑
 */
function 处理任务提交() {
    var 任务ID = 基础任务ID + 任务索引;
    var 道具列表 = 任务需要的道具[任务索引];

    // 检查所有道具是否满足数量要求
    for (var i = 0; i < 道具列表.length; i++) {
        var 道具ID = 道具列表[i][0];
        var 所需数量 = 道具列表[i][1];
        var 持有数量 = im.getPlayer().getItemQuantity(道具ID, false);

        if (持有数量 < 所需数量) {
            im.sendOk(`#v${道具ID}##t${道具ID}##k 数量不足！需要 ${所需数量} 个, 当前只有 ${持有数量} 个`);
            im.dispose();
            return;
        }
    }

    // 检查背包空间
    if (im.isNotCanHold(4)) {  // 检查其他类型背包
        return;
    }

    // 扣除任务道具
    for (var j = 0; j < 道具列表.length; j++) {
        im.gainItem(道具列表[j][0], -道具列表[j][1]);
    }
    im.gainItem(itemId, -1);
    // 判断是否首次完成
    var 首次完成 = !im.isQuestCompleted(任务ID);
    var 金币奖励 = 首次完成 ? 首次完成金币 : 重复完成金币;

    // 发放奖励
    if (首次完成) {
        // 首次完成发放道具奖励
        for (var k = 0; k < 奖励.length; k++) {
            im.gainItem(奖励[k][0], 奖励[k][1]);
        }
        //发放经验奖励
        im.gainExp(经验奖励);
        // 标记任务完成
        im.completeQuest(任务ID);
    }
    // 发放金币奖励
    im.getPlayer().gainMeso(金币奖励 * 10000);
    // 构建完成提示
    var 完成提示 = `恭喜你完成#r#e【世界任务${当前任务}】#n#k！\r\n获得奖励：\r\n\r\n`;
    完成提示 += icon + ` × ${金币奖励} W\r\n`;
    if (首次完成) {
        完成提示 += icon_exp + ` × ${经验奖励}\r\n`;
        for (var m = 0; m < 奖励.length; m++) {
            完成提示 += `#v${奖励[m][0]}##t${奖励[m][0]}##k × ${奖励[m][1]}\r\n`;
        }
    }
    im.sendOk(完成提示);
    sendSuperMegaphone(im.getPlayer(), 3, "世界任务", `恭喜肝帝${im.getPlayer().getName()}完成世界任务${当前任务}!`)
    im.dispose();
}



function 获取奖励经验() {
    let levelExp = getNeedExp();
    if (levelExp < 经验奖励) {
        经验奖励 = levelExp;
    }
}

function getNeedExp() {
    return ExpTable.getExpNeededForLevel(im.getPlayer().getLevel());
}
function sendSuperMegaphone(player, typeOrTitle, titleOrContent, content) {
    if (player.checkoutBroadcast()) {
        return;
    }
    var title = content === undefined ? typeOrTitle : titleOrContent;
    var message = content === undefined ? titleOrContent : content;
    var fullMessage = "[" + title + "] : " + message;
    var Server = Java.type("org.gms.net.server.Server");
    var PacketCreator = Java.type("org.gms.util.PacketCreator");

    // 5072000（高质地喇叭）使用类型 3 的全服喇叭封包。
    Server.getInstance().broadcastMessage(
        player.getWorld(),
        PacketCreator.serverNotice(
            3,
            player.getClient().getChannel(),
            player.getName() + " : " + fullMessage,
            true
        )
    );
}
