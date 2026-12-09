function start() {
    if (cm.getPlayer().getMapId() == 271041100) {
        cm.sendYesNo("要离开希纳斯殿堂吗？");
    } else {
        cm.dispose();
    }
}

function action(mode, type, selection) {
    if (mode == 1 && cm.getPlayer().getMapId() == 271041100) cm.warp(271040000, 0);
    cm.dispose();
}
