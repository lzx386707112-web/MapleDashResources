var reading = false;
function valid() {
    return qm.getQuestStatus(38638) == 1 && qm.getNpc() == 3006416 && qm.getMapId() == 410007525;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(38638, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(38638, "clear");
    if (required) {
        qm.setQuestProgress(38638, "clear", required);
        qm.completeDataQuest(38638);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
