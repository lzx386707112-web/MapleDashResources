var reading = false;
function valid() {
    return qm.getMapId() == 410007526 && qm.getNpc() == 3006419 && qm.getQuestStatus(38641) == 1 && qm.hasQuestNpcSpeechProgress(38641);
}
function start(mode, type, selection) {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(qm.getQuestText(38641, 2));
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(38641, "clear");
    if (required) {
        qm.setQuestProgress(38641, "clear", required);
        qm.completeDataQuest(38641);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
