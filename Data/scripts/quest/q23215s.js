var phase = 0;
function start(mode, type, selection) {
    if (phase != 0) { action(mode, type, selection); return; }
    if (qm.getJobId() != 3111 || qm.getQuestStatus(23215) == 2) { qm.dispose(); return; }
    phase = 1;
    qm.sendAcceptDecline("準備好接受下一階段的修煉了嗎？");
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 0; qm.dispose(); return; }
    phase = 0;
    if (qm.getJobId() != 3111) { qm.dispose(); return; }
    if (qm.getQuestStatus(23215) == 0 && !qm.startDataQuest(23215)) { qm.dispose(); return; }
    if (qm.getQuestStatus(23215) == 1) qm.warp(220050300, 0);
    qm.dispose();
}
function end(mode, type, selection) { qm.dispose(); }
