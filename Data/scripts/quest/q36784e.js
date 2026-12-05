var reading = false;
function valid() {
    return qm.getQuestStatus(36784) == 1 && qm.getNpc() == 3006847 && qm.getMapId() == 410013600;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(36784, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(36784, "clr");
    if (required) {
        qm.setQuestProgress(36784, "clr", required);
        qm.completeDataQuest(36784);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
