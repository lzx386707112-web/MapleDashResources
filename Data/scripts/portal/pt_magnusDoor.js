var pending = false;
function enter(pi) {
    var map = pi.getMapId();
    if (map != 401060100 && map != 401060200 && map != 401060300) return false;
    if (pi.mapMobCount() > 0) { pi.playerMessage(5, "戰鬥進行中。想要退場的話請點擊傳送點。"); return true; }
    pending = true;
    pi.sendYesNo("結束戰鬥，要出去了嗎？");
    return true;
}
function action(mode, type, selection) {
    if (!pending) return;
    pending = false;
    var map = pi.getMapId();
    if (mode == 1 && (map == 401060100 || map == 401060200 || map == 401060300)) pi.warp(401060000, 1);
    pi.dispose();
}
