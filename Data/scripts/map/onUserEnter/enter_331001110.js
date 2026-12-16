function start(ms) {
    var player = ms.getPlayer();
    if (player.getJob().getId() != 14000) return;
    if (player.getLevel() < 10) player.setLevel(10);
    player.changeJob(14200);
}
