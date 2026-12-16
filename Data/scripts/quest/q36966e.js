var phase = 0;
function end(mode, type, selection) {
    if (mode != 1 || !qm.isQuestStarted(36966) || qm.getJobId() != 2111) { qm.dispose(); return; }
    if (qm.getQuestProgressInt(36966, "8645453") < 1) {
        if (phase == 0) { phase = 1; qm.sendYesNo("是否再次进入战斗，平息暴走的玛哈？"); return; }
        qm.getMap(993218240).resetFully();
        qm.warp(993218240, 0);
    } else {
        if (phase == 0) { phase = 1; qm.sendYesNo(qm.getQuestText(36966, 2)); return; }
        if (qm.completeDataQuest(36966)) qm.changeJobById(2112);
    }
    qm.dispose();
}
