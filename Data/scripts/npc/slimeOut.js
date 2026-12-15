function start() {
    cm.sendYesNo("要在這裡退場嗎？");
}
function action(mode, type, selection) {
    if (mode == 1 && (cm.getMapId() == 160020000 || cm.getMapId() == 160040000)) cm.warp(160000000, 2);
    cm.dispose();
}
