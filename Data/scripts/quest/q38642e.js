var reading = false;
function valid() {
    return qm.getQuestStatus(38642) == 1 && qm.getNpc() == 3006421 && qm.getMapId() == 410007527;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(38642, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(38642, "dir");
    if (required) {
        qm.setQuestProgress(38642, "dir", required);
        qm.completeDataQuest(38642);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
