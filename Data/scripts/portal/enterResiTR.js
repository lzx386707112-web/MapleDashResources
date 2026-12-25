var options = [];
function rooms(player) {
    var list = [];
    if (player.getMapId() != 310010010) return list;
    if (player.isQuestStarted(23118) && !player.isQuestExpired(23118) && !player.getQuestProgressInt(23118, "9300413")) list.push(931000400);
    if (player.isQuestStarted(23231) || player.isQuestStarted(23235)) list.push(310010100);
    if (player.isQuestStarted(23232) || player.isQuestStarted(23236)) list.push(310010200);
    if (player.isQuestStarted(23233)) list.push(310010300);
    if (player.isQuestStarted(23234)) list.push(310010400);
    return list;
}
function enter(pi) {
    options = rooms(pi);
    if (!options.length) return false;
    if (options.length == 1) travel(pi, options[0]);
    else {
        var menu = "";
        for (var i = 0; i < options.length; i++) menu += "#L" + i + "##m" + options[i] + "##l\r\n";
        pi.sendSimple(menu);
    }
    return true;
}
function travel(player, map) {
    if (map == 931000400) player.getMap(map).resetFully();
    player.warp(map, 0);
}
function action(mode, type, selection) {
    if (mode == 1 && type == 4 && selection >= 0 && selection < options.length) {
        var eligible = rooms(pi);
        for (var i = 0; i < eligible.length; i++) if (options[selection] == eligible[i]) travel(pi, eligible[i]);
    }
    pi.dispose();
}
