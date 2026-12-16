var phase = 0;
function start(mode, type, selection) {
    if (mode != 1) { qm.dispose(); return; }
    if (phase == 0) { phase = 1; qm.sendAcceptDecline(qm.getQuestText(36965, 0)); return; }
    if (qm.startDataQuest(36965)) qm.completeDataQuest(36965);
    qm.dispose();
}
