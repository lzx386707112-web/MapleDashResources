var next = 0;
function start(mode, type, selection) {
    if (next > 0) {
        var id = next;
        next = -1;
        if (mode == 1) qm.openGenesisStage(id);
        qm.dispose(); return;
    }
    if (next < 0) { qm.dispose(); return; }
    if (mode == 1) {
        if (qm.claimDestinyCoupons) qm.claimDestinyCoupons();
        var current = qm.nextGenesisStage();
        if (current <= 0) { qm.sendOk(qm.getQuestText(35883, 2)); qm.dispose(); return; }
        next = current;
        var points = qm.getQuestProgressInt(35878, "point", 0);
        var cost = qm.getQuestRequiredProgress(current, "point");
        var status = qm.getQuestStatus(current);
        var text = qm.getQuestText(current, status);
        if (cost) {
            var cleared = qm.getQuestProgressInt(35878, "clear", 0) == parseInt(qm.getQuestRequiredProgress(current, "clear"), 10);
            text += "\r\n命运挑战击杀：" + (cleared ? "已完成" : "未完成");
            text += "\r\n敌对者的决心：" + points + " / " + cost + "（交付时扣除）";
            if (points < cost) text += "\r\n使用 #t2831546#，每张增加 1 点。";
            if (status == 1 && (!cleared || points < cost)) {
                next = -1;
                qm.sendOk(text);
                return;
            }
        }
        qm.sendAcceptDecline(text);
    }
    if (next <= 0) qm.dispose();
}
function action(mode, type, selection) { qm.dispose(); }
