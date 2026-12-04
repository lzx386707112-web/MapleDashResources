function start() {
    cm.sendYesNo("要透過次元傳送門前往萬神殿嗎？");
}

function action(mode, type, selection) {
    if (mode == 1) cm.warp(400000000, "sp");
    cm.dispose();
}
