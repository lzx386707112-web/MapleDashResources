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
        qm.sendAcceptDecline(qm.getQuestText(current, qm.getQuestStatus(current)) + "\r\n" + points + (cost ? " / " + cost : ""));
    }
    if (next <= 0) qm.dispose();
}
function action(mode, type, selection) { qm.dispose(); }
