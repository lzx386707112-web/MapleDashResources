function start(mode, type, selection) {
    if (mode == 1) {
        if (qm.claimDestinyCoupons) qm.claimDestinyCoupons();
        var current = 35852;
        while (current < 35857 && qm.getQuestStatus(current) == 2) current++;
        var points = qm.getQuestProgressInt(35858, "point", 0);
        var cost = qm.getQuestRequiredProgress(current, "point");
        qm.sendOk(qm.getQuestText(current, qm.getQuestStatus(current)) + "\r\n" + points + (cost ? " / " + cost : ""));
    }
    qm.dispose();
}
function action(mode, type, selection) { qm.dispose(); }
