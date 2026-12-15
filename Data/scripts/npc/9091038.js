function start() {
    var id = cm.getMapId();
    var reward = id == 350068600 || id == 350067600 || id == 350066600;
    var text = reward ? "已消滅史烏。要回去嗎？" : "要在這裡退場嗎？";
    if (reward && cm.getMap().countMonsters() > 0) text += "\r\n#r※ 未獲得獎勵。現在離開將無法獲得獎勵。#k";
    cm.sendYesNo(text);
}
function action(mode, type, selection) {
    if (mode == 1) cm.warp(350060300, 0);
    cm.dispose();
}
