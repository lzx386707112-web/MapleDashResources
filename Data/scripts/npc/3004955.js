var reading = false;
function valid() {
    return cm.getQuestStatus(39410) == 1 && cm.getNpc() == 3004955 && cm.getMapId() == 410000401;
}
function start() {
    reading = false;
    if (!valid()) { cm.dispose(); return; }
    var text = cm.getQuestText(39410, 2);
    if (!text) { cm.dispose(); return; }
    reading = true;
    cm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; cm.dispose(); return; }
    reading = false;
    if (!valid()) { cm.dispose(); return; }
    var required = cm.getQuestRequiredProgress(39410, "dummy");
    if (required) {
        cm.setQuestProgress(39410, "dummy", required);
        cm.completeDataQuest(39410);
    }
    cm.dispose();
}
