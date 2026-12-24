// 入口地圖找回城點：回到進入 Boss 前保存的 BOSSPQ 位置。
function enter(pi) {
    var targetMap = pi.getPlayer().getSavedLocation("BOSSPQ");
    pi.getPlayer().clearSavedLocation("BOSSPQ");
    if (targetMap < 0 || targetMap == 999999999 || targetMap == 410007601) {
        targetMap = 100000000;
    }
    pi.playPortalSound();
    pi.warp(targetMap, 0);
    return true;
}
