var waiting = false;
function eligible() {
    return cm.getItemId() == 2437264 && cm.getQuestStatus(34603) == 1 && cm.haveItem(2437264);
}
function start() {
    if (!eligible()) { cm.dispose(); return; }
    var required = cm.getQuestRequiredProgress(34603, "clear");
    if (!required || cm.getQuestProgress(34603, "clear") == required) { cm.dispose(); return; }
    var text = cm.getQuestText(34603, 2);
    if (!text) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext(text);
}
function action(mode, type, selection) {
    if (!waiting || mode != 1 || !eligible()) { waiting = false; cm.dispose(); return; }
    waiting = false;
    var required = cm.getQuestRequiredProgress(34603, "clear");
    if (required && cm.getQuestProgress(34603, "clear") != required) cm.setQuestProgress(34603, "clear", required);
    cm.dispose();
}
