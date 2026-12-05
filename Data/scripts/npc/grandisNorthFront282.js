var reading = false;
function valid() {
    return cm.getMapId() == 410007522 && cm.getNpc() == 3006412 && cm.getQuestStatus(38634) == 1;
}
function start() {
    reading = false;
    if (!valid()) { cm.dispose(); return; }
    reading = true;
    cm.sendNext(cm.getQuestText(38634, 2));
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; cm.dispose(); return; }
    reading = false;
    if (!valid()) { cm.dispose(); return; }
    var required = cm.getQuestRequiredProgress(38634, "dir");
    if (required) {
        cm.setQuestProgress(38634, "dir", required);
        cm.completeDataQuest(38634);
    }
    cm.dispose();
}
