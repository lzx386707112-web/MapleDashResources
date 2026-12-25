var phase = 0;
function start(mode, type, selection) {
    if (phase == 1) { action(mode, type, selection); return; }
    if (mode != 1 || phase != 0) { qm.dispose(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(qm.getQuest(), 0));
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 2; qm.dispose(); return; }
    phase = 2;
    if (qm.startDataQuest(qm.getQuest())) qm.setQuestProgress(35858, "start", "1");
    else qm.sendOk(qm.getQuestText(qm.getQuest(), 1));
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
