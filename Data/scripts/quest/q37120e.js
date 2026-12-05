var reading = false;
function valid() {
    return qm.getQuestStatus(37120) == 1 && qm.getNpc() == 3004047 && qm.getMapId() == 402000003;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(37120, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(37120, "MPclear");
    if (required) {
        qm.setQuestProgress(37120, "MPclear", required);
        qm.completeDataQuest(37120);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
