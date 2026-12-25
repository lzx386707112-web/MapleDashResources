var waiting = false;
function eligible() {
    return cm.getMapId() == 310000000 && cm.getJobId() == 3200 && cm.getQuestStatus(23023) == 1 && !cm.haveItem(4032737, 1);
}
function start() {
    if (!eligible()) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext(cm.getQuestText(23023, 1));
}
function action(mode, type, selection) {
    if (waiting && mode == 1 && eligible()) {
        waiting = false;
        cm.warp(931000100, 0);
    }
    cm.dispose();
}
