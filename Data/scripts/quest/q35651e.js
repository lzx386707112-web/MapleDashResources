var phase = 0;
function start(mode, type, selection) {
    if (phase == 1) { action(mode, type, selection); return; }
    if (mode != 1 || phase != 0) { qm.dispose(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(qm.getQuest(), 1));
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 2; qm.dispose(); return; }
    phase = 2;
    var id = qm.getQuest();
    if (qm.getQuestStatus(id) == 0) qm.startDataQuest(id);
    if (qm.getQuestStatus(id) == 1 && qm.completeDataQuest(id)) qm.setQuestProgress(35650, "start", "1");
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
