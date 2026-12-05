var phase = 0;
function start(mode, type, selection) {
    var state = qm.getQuestStatus(36861);
    if (state == 2) { qm.dispose(); return; }
    if (state == 1) { showReport(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(36861, 0));
}
function showReport() {
    phase = 2;
    qm.sendNext(qm.getQuestText(36861, 2));
}
function action(mode, type, selection) {
    if (mode != 1) { phase = 0; qm.dispose(); return; }
    if (phase == 1) {
        phase = 0;
        if (!qm.startDataQuest(36861)) { qm.dispose(); return; }
        showReport();
        return;
    }
    if (phase != 2 || qm.getQuestStatus(36861) != 1) { qm.dispose(); return; }
    phase = 0;
    var expected = qm.getQuestRequiredProgress(36861, "dummy");
    if (expected != "") {
        qm.setQuestProgress(36861, "dummy", expected);
        qm.completeDataQuest(36861);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
