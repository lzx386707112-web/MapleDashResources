var waiting = false;
function start() {
    if (cm.getMapId() != 211061001 || cm.getQuestStatus(3178) != 1) { cm.dispose(); return; }
    waiting = true;
    cm.sendYesNo("要和我一起通过秘密通道，去见凡雷恩吗？");
}
function action(mode, type, selection) {
    if (waiting && mode == 1 && cm.getQuestStatus(3178) == 1 && cm.getMapId() == 211061001) cm.warp(921140000, 0);
    waiting = false;
    cm.dispose();
}
