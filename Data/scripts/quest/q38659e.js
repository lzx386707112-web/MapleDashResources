var reading = false;
function valid() {
    return qm.getMapId() == 410007520 && qm.getNpc() == 3006432 && qm.getQuestStatus(38659) == 1 && qm.hasQuestNpcSpeechProgress(38659);
}
function start(mode, type, selection) {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(qm.getQuestText(38659, 2));
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(38659, "dir");
    if (required) {
        qm.setQuestProgress(38659, "dir", required);
        qm.completeDataQuest(38659);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
