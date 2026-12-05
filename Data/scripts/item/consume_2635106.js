var waiting = false;
function eligible() {
    var required = cm.getQuestRequiredProgress(38315, "paper");
    return cm.getItemId() == 2635106 && cm.getQuestStatus(38315) == 1 && required &&
        parseInt(required, 10) > 0 && cm.getItemCount(2635106) >= parseInt(required, 10);
}
function start() {
    waiting = false;
    if (!eligible()) { cm.dispose(); return; }
    var required = cm.getQuestRequiredProgress(38315, "paper");
    if (cm.getQuestProgress(38315, "paper") == required) { cm.dispose(); return; }
    var text = cm.getQuestText(38315, 2);
    if (!text) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext(text);
}
function action(mode, type, selection) {
    if (!waiting || mode != 1 || !eligible()) { waiting = false; cm.dispose(); return; }
    waiting = false;
    var required = cm.getQuestRequiredProgress(38315, "paper");
    if (cm.getQuestProgress(38315, "paper") != required) cm.setQuestProgress(38315, "paper", required);
    cm.dispose();
}
