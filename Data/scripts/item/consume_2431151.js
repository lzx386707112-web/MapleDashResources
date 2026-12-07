function start() {
    if (im.getQuestStatus(30004) != 1 || !im.haveItem(2431151, 1)) {
        im.dispose(); return;
    }
    im.gainItem(2431151, -1);
    im.setQuestProgress(30004, "oldscroll", "2");
    im.warp(105040300, 0);
    im.dispose();
}
