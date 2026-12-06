var waiting = false;
function start() {
    if (cm.getMapId() != 921140001 || cm.getQuestStatus(3178) != 1) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext("我不会停止复仇……把这个吊坠带给伊菲亚吧。");
}
function action(mode, type, selection) {
    if (!waiting || mode != 1 || cm.getMapId() != 921140001 || cm.getQuestStatus(3178) != 1) { cm.dispose(); return; }
    waiting = false;
    if (!cm.haveItem(4032839, 1)) {
        if (!cm.canHold(4032839, 1)) { cm.sendOk("请先空出其他栏的位置。"); cm.dispose(); return; }
        cm.gainItem(4032839, 1);
    }
    cm.warp(211061001, 0);
    cm.dispose();
}
