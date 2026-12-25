var phase = 0;
function start(mode, type, selection) {
    if (phase == 1) { action(mode, type, selection); return; }
    if (mode != 1 || phase != 0) { qm.dispose(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(35666, 1));
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 2; qm.dispose(); return; }
    phase = 2;
    if (qm.getQuestStatus(35666) == 0 && !qm.startDataQuest(35666)) { qm.dispose(); return; }
    if (!qm.completeGenesisFirstRelease()) qm.sendOk("请保留最初领取的封印创世武器，解除锁定并完成当前方块或星火选择后重试。");
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
