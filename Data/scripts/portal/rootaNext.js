var target = 0;
function enter(pi) {
    var eim = pi.getEventInstance();
    if (!eim || pi.getMapId() != parseInt(eim.getProperty("garden"))) return false;
    if (pi.getMap().countMonsters() > 0) { pi.sendOk("需要全打好在庭園內的所有因符，才可以移動至下一個地方。"); pi.dispose(); return false; }
    target = parseInt(eim.getProperty("battle"));
    pi.sendYesNo("那就移動吧！");
    return true;
}
function action(mode, type, selection) {
    var eim = pi.getEventInstance();
    if (mode == 1 && target > 0 && eim && pi.getMapId() == parseInt(eim.getProperty("garden")) && pi.getMap().countMonsters() == 0) {
        var destination = target; target = 0; pi.warp(destination, 0);
    }
    target = 0; pi.dispose();
}
