// 林波戰鬥中斷離開 [9091039/9091040/9091041/9091042]
function start() {
    cm.sendYesNo("是否中斷戰鬥離開？\r\n#b(如果點擊「是」將移往地圖。)#k");
}
function action(mode, type, selection) {
    if (mode == 1) {
        if (cm.getEventInstance && cm.getEventInstance()) cm.warp(410007601, 0);
        else cm.warp(410007601, 0);
    }
    cm.dispose();
}
