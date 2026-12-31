function ready() { return cm.getMapId() == 940011000 && (cm.getJobId() == 6001 || cm.getJobId() == 6500); }
function start() {
    if (!ready()) { cm.dispose(); return; }
    cm.sendYesNo("#eWould you like to skip the tutorial questline.");
}
function action(mode, type, selection) {
    if (!ready() || mode != 1) { cm.dispose(); return; }
    var player = cm.getPlayer();
    if (player.getLevel() < 10) player.setLevel(10);
    player.changeJob(6500);
    cm.gainItem(1142495, 1);
    cm.warp(400000000, 0);
    cm.dispose();
}
