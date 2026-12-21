var phase = 0;
function start(mode, type, selection) {
    if (mode != 1 || phase != 0) { qm.dispose(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(35652, 1));
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 2; qm.dispose(); return; }
    phase = 2;
    if (qm.getQuestStatus(35652) == 0 && !qm.startDataQuest(35652)) { qm.dispose(); return; }
    if (qm.getQuestStatus(35652) != 1) { qm.dispose(); return; }
    if (qm.getQuestProgressInt(35652, "boxGranted") == 1) {
        var weapon = qm.getQuestProgressInt(35652, "sealedWeapon");
        if (!qm.haveItem(2439614, 1) && weapon > 0 && qm.haveItem(weapon, 1)) qm.completeDataQuest(35652);
        qm.dispose(); return;
    }
    if (!qm.haveItem(2439614, 1)) {
        if (!qm.canHold(2439614, 1)) { qm.sendOk("请先在消耗栏空出位置。"); qm.dispose(); return; }
        qm.gainItem(2439614, 1);
    }
    if (qm.haveItem(2439614, 1)) qm.setQuestProgress(35652, "boxGranted", "1");
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
