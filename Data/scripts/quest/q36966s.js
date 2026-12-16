var phase = 0;
function start(mode, type, selection) {
    if (mode != 1) { qm.dispose(); return; }
    if (phase == 0) { phase = 1; qm.sendAcceptDecline(qm.getQuestText(36966, 1)); return; }
    if (qm.startDataQuest(36966)) {
        qm.getMap(993218240).resetFully();
        qm.warp(993218240, 0);
    }
    qm.dispose();
}
