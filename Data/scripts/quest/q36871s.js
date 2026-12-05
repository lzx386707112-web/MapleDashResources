var phase = 0;
function valid() {
    return qm.getMapId() == 410013725 && qm.getNpc() == 3007097;
}
function start(mode, type, selection) {
    if (!valid()) { qm.dispose(); return; }
    var state = qm.getQuestStatus(36871);
    if (state == 2) { qm.dispose(); return; }
    if (state == 1) { showReport(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(36871, 0));
}
function showReport() {
    phase = 2;
    qm.sendNext(qm.getQuestText(36871, 2));
}
function action(mode, type, selection) {
    if (!valid()) { phase = 0; qm.dispose(); return; }
    if (mode != 1) { phase = 0; qm.dispose(); return; }
    if (phase == 1) {
        phase = 0;
        if (!qm.startDataQuest(36871)) { qm.dispose(); return; }
        showReport();
        return;
    }
    if (phase != 2 || qm.getQuestStatus(36871) != 1) { qm.dispose(); return; }
    phase = 0;
    var expected = qm.getQuestRequiredProgress(36871, "dummy");
    if (expected != "") {
        qm.setQuestProgress(36871, "dummy", expected);
        qm.completeDataQuest(36871);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
