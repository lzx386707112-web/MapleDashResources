var phase = 0;
function end(mode, type, selection) {
    if (mode != 1) { qm.dispose(); return; }
    if (qm.getQuestStatus(36962) != 1) { qm.dispose(); return; }
    if (qm.getQuestProgress(36962, "clear") != "cl" && qm.getQuestStatus(21202) != 2) {
        qm.sendOk(qm.getQuestText(36962, 1));
        qm.dispose();
        return;
    }
    if (phase == 0) { phase = 1; qm.sendYesNo(qm.getQuestText(36962, 2)); return; }
    if (qm.getJobId() == 2100 && !qm.haveItem(1142130) && !qm.canHold(1142130)) {
        qm.sendOk("请先在装备栏空出一个位置，再来恢复能力。");
        qm.dispose();
        return;
    }
    qm.setQuestProgress(36962, "clear", "cl");
    if (qm.completeDataQuest(36962) && qm.getJobId() == 2100) {
        qm.changeJobById(2110);
        if (!qm.haveItem(1142130)) qm.gainItem(1142130, 1);
    }
    qm.dispose();
}
