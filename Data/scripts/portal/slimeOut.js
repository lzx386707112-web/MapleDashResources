var pending = null;
function enter(pi) {
    var eim = pi.getEventInstance();
    var map = pi.getMapId();
    if (!eim || (map != 160050000 && map != 160060000) || map != parseInt(eim.getProperty("reward"))) return false;
    pending = map;
    var text = "已消滅守護天使綠水靈。要回去嗎？";
    if (eim.getProperty("phase") != "opened") text += "\r\n#r※ 未獲得獎勵，現在離開將無法獲得獎勵。";
    pi.sendYesNo(text);
    return true;
}
function action(mode, type, selection) {
    var eim = pi.getEventInstance();
    if (mode == 1 && pending && eim && pi.getMapId() == pending && pending == parseInt(eim.getProperty("reward"))) pi.warp(160000000, 2);
    pending = null;
    pi.dispose();
}
