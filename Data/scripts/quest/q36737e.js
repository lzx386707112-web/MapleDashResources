var reading = false;
function valid() {
    return qm.getQuestStatus(36737) == 1 && qm.getNpc() == 3000000 && qm.getMapId() == 400000000;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(36737, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(36737, "dir");
    if (required) {
        qm.setQuestProgress(36737, "dir", required);
        qm.completeDataQuest(36737);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
