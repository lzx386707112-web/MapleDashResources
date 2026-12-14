var phase = 0;
function start(mode, type, selection) {
    if (phase != 0) { action(mode, type, selection); return; }
    var state = qm.getQuestStatus(38186);
    if (state == 2) { qm.dispose(); return; }
    if (state == 1) { showReport(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(38186, 0));
}
function showReport() {
    phase = 2;
    qm.sendNext(qm.getQuestText(38186, 2));
}
function action(mode, type, selection) {
    if (mode != 1) { phase = 0; qm.dispose(); return; }
    if (phase == 1) {
        phase = 0;
        if (!qm.startDataQuest(38186)) { qm.dispose(); return; }
        showReport();
        return;
    }
    if (phase != 2 || qm.getQuestStatus(38186) != 1) { qm.dispose(); return; }
    phase = 0;
    var expected = qm.getQuestRequiredProgress(38186, "dir");
    if (expected != "") {
        qm.setQuestProgress(38186, "dir", expected);
        qm.completeDataQuest(38186);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
