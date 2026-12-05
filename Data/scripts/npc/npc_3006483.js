var reading = false;
function valid() {
    return cm.getMapId() == 410007622 && cm.getNpc() == 3006483 && cm.getQuestStatus(38718) == 1;
}
function start() {
    reading = false;
    if (!valid()) { cm.dispose(); return; }
    var required = cm.getQuestRequiredProgress(38718, "clear2");
    var text = cm.getQuestText(38718, 1);
    if (!required || !text || cm.getQuestProgress(38718, "clear2") == required) { cm.dispose(); return; }
    reading = true;
    cm.sendNext(text);
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; cm.dispose(); return; }
    reading = false;
    if (!valid()) { cm.dispose(); return; }
    var required = cm.getQuestRequiredProgress(38718, "clear2");
    if (required && cm.getQuestProgress(38718, "clear2") != required) cm.setQuestProgress(38718, "clear2", required);
    cm.dispose();
}
