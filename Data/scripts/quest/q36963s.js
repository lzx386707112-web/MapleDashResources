var phase = 0;
function start(mode, type, selection) {
    if (mode != 1) { qm.dispose(); return; }
    if (phase == 0) { phase = 1; qm.sendAcceptDecline(qm.getQuestText(36963, 0)); }
    else { qm.startDataQuest(36963); qm.dispose(); }
}
