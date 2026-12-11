function start() {
    cm.sendYesNo("要在這裡退場嗎？");
}
function action(mode, type, selection) {
    if (mode == 1) cm.warp(410007025, 0);
    cm.dispose();
}
