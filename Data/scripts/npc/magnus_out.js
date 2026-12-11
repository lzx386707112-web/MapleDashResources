var pending = false;
function start() {
    var map = cm.getMapId();
    if (map != 401060100 && map != 401060200 && map != 401060300) { cm.dispose(); return; }
    pending = true;
    cm.sendYesNo(cm.mapMobCount() == 0 ? "結束戰鬥，要出去了嗎？" : "要出去了嗎？");
}
function action(mode, type, selection) {
    if (!pending) return;
    pending = false;
    var map = cm.getMapId();
    if (mode == 1 && (map == 401060100 || map == 401060200 || map == 401060300)) cm.warp(401060000, 1);
    cm.dispose();
}
