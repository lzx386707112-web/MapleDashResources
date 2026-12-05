var reading = false;
function valid() {
    return qm.getQuestStatus(36680) == 1;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(36680, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(36680, "dir");
    if (required) {
        qm.setQuestProgress(36680, "dir", required);
        qm.completeDataQuest(36680);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
