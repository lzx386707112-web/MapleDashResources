var limit = 0;
function start() {
    var item = cm.getItemId();
    var first = item == 2639423;
    var record = first ? 35858 : 35878;
    var cap = first ? 3000 : 15000;
    var points = cm.getQuestProgressInt(record, "point", 0);
    limit = Math.min(cm.getItemCount(item), cap - points);
    if (limit <= 0 || cm.getQuestStatus(first ? 35853 : 35879) != 2 || cm.getQuestStatus(first ? 35857 : 35883) == 2) {
        cm.sendOk("当前无法兑换。敌对者的决心 " + points + " / " + cap);
        cm.dispose(); return;
    }
    cm.sendGetNumber("敌对者的决心 " + points + " / " + cap + "，请选择兑换数量。", 1, 1, limit);
}
function action(mode, type, selection) {
    if (mode == 1 && selection > 0 && selection <= limit && !cm.redeemDestinyCoupons(selection)) cm.sendOk("兑换失败，请检查任务进度和交换券数量。");
    limit = 0;
    cm.dispose();
}
