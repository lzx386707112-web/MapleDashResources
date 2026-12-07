var leaving = false;
function enter(pi) {
    if (pi.getMapId() == 105200000) {
        pi.warp(105040000, "root00");
        return true;
    }
    var eim = pi.getEventInstance();
    if (!eim) return false;
    var map = pi.getMapId();
    if (map != parseInt(eim.getProperty("garden")) && map != parseInt(eim.getProperty("battle"))) return false;
    leaving = true; pi.sendYesNo("將Boss消滅了之後再走不是更好嗎…你真的確定要離開嗎？");
    return true;
}
function action(mode, type, selection) {
    var eim = pi.getEventInstance();
    if (mode == 1 && leaving && eim) { leaving = false; eim.invokeScriptFunction("playerExit", eim, pi.getPlayer()); }
    leaving = false; pi.dispose();
}
