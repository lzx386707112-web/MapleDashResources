function ready() { return cm.getMapId() == 931050900 && cm.getJobId() == 3002; }
function start() {
    if (!ready()) { cm.dispose(); return; }
    cm.sendYesNo("#eWould you like to skip the tutorial questline.");
}
function action(mode, type, selection) {
    if (!ready() || mode != 1) { cm.dispose(); return; }
    var player = cm.getPlayer();
    if (player.getLevel() < 10) player.setLevel(10);
    player.changeJob(3600);
    cm.gainItem(1142575, 1);
    cm.warp(310010000, 0);
    cm.dispose();
}
