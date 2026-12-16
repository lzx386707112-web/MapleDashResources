var phase = 0;
function end(mode, type, selection) {
    if (mode != 1 || !qm.isQuestStarted(36964) || qm.getJobId() != 2110) { qm.dispose(); return; }
    if (!qm.haveItem(4037303)) {
        qm.sendOk(qm.getQuestText(36964, 1));
        qm.dispose();
        return;
    }
    if (phase == 0) { phase = 1; qm.sendYesNo(qm.getQuestText(36964, 2)); return; }
    if (!qm.haveItem(1142131) && !qm.canHold(1142131)) {
        qm.sendOk("请先在装备栏空出一个位置。");
    } else if (qm.completeRequiredItemQuest(36964)) {
        qm.changeJobById(2111);
        if (!qm.haveItem(1142131)) qm.gainItem(1142131, 1);
    }
    qm.dispose();
}
