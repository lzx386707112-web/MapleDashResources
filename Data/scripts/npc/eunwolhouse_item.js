var reading = false;
function valid() {
    return cm.getMapId() == 410000001 && cm.getNpc() == 3002013 && cm.getQuestStatus(38168) == 1;
}
function start() {
    reading = false;
    if (cm.getMapId() == 410000001 && cm.getNpc() == 3002013 && cm.getQuestStatus(38163) == 1) {
        cm.sendOk(cm.getQuestText(38163, 0));
        cm.dispose();
        return;
    }
    if (!valid()) { cm.dispose(); return; }
    reading = true;
    cm.sendNext(cm.getQuestText(38168, 2));
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; cm.dispose(); return; }
    reading = false;
    if (!valid()) { cm.dispose(); return; }
    var required = cm.getQuestRequiredProgress(38168, "talk");
    if (required) {
        cm.setQuestProgress(38168, "talk", required);
        cm.completeDataQuest(38168);
    }
    cm.dispose();
}
