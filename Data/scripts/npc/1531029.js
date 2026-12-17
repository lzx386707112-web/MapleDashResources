var waiting = false;
function start() {
    if (cm.getQuestStatus(22749) != 2) { cm.sendOk(cm.getQuestText(22749, 0)); cm.dispose(); return; }
    waiting = true;
    cm.sendYesNo(cm.getQuestText(22749, 2));
}
function action(mode, type, selection) {
    if (waiting && mode == 1 && cm.getQuestStatus(22749) == 2) cm.warp(331001000, 0);
    waiting = false;
    cm.dispose();
}
