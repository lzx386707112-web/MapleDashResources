function start() {
    cm.sendYesNo("要透過次元傳送門返回六條岔道嗎？");
}

function action(mode, type, selection) {
    if (mode == 1) cm.warp(104020000, "fromPantheon00");
    cm.dispose();
}
