var boarding = false;

function start() {
    boarding = cm.getLevel() >= 225;
    if (boarding) {
        cm.sendYesNo("要搭乘飞鱼前往#b阿尔卡娜·精灵之树所在地#k吗？");
    } else {
        cm.sendOk("达到#b225级#k后，就可以搭乘飞鱼前往阿尔卡娜。");
    }
}

function action(mode, type, selection) {
    if (boarding && mode == 1 && cm.getLevel() >= 225) {
        cm.warp(450005000, 0);
    }
    cm.dispose();
}
