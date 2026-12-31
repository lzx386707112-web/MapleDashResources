function start(ms) {
    if (ms.getMapId() != 321000000 || ms.getJobId() != 10000) return;
    var player = ms.getPlayer();
    if (player.getJob().getId() != 10000) return;
    player.changeJob(10112);
    if (player.getJob().getId() != 10112) return;
    ms.warp(320000000, 0);
}
