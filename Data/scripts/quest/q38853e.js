var reading = false;
function valid() {
    return qm.getQuestStatus(38853) == 1 && qm.getNpc() == 3001100 && qm.getMapId() == 401040000;
}
function start() {
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var text = qm.getQuestText(38853, 2);
    if (!text) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (!valid()) { qm.dispose(); return; }
    var required = qm.getQuestRequiredProgress(38853, "dir");
    if (required) {
        qm.setQuestProgress(38853, "dir", required);
        qm.completeDataQuest(38853);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
