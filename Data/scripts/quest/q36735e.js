var reading = false;
function valid() {
    return qm.getQuestStatus(36735) == 1 && qm.getNpc() == 3000000 && qm.getMapId() == 400000000;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(36735, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(36735, "dir");
    if (required) {
        qm.setQuestProgress(36735, "dir", required);
        qm.completeDataQuest(36735);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
