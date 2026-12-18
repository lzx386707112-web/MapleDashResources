var boarding = false;
function start() {
    boarding = cm.getPlayer().getLevel() >= 230;
    if (boarding) cm.sendYesNo("要搭乘飞鱼前往#b魔菈斯·记忆沼泽#k吗？");
    else cm.sendOk("达到#b230级#k后，就可以搭乘飞鱼前往魔菈斯。");
}
function action(mode, type, selection) {
    if (boarding && mode == 1 && cm.getPlayer().getLevel() >= 230) cm.warp(450006000, 0);
    cm.dispose();
}
