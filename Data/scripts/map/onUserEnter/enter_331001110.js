function start(ms) {
    var player = ms.getPlayer();
    if (ms.getMapId() != 331001110) return;
    if (player.getJob().getId() == 14000) {
        if (player.getLevel() < 10) player.setLevel(10);
        if (player.getLevel() < 10) return;
        player.changeJob(14200);
    }
    if (player.getJob().getId() != 14200 || player.getLevel() < 10) return;
    if (ms.getQuestStatus(22700) != 2) ms.forceCompleteQuest(22700);
    if (ms.getQuestStatus(22700) != 2) return;
    ms.setQuestProgress(22700, "V01", "1");
    ms.setQuestProgress(22700, "V02", "1");
    ms.setQuestProgress(22700, "kinetuto", "1");
    ms.warp(331001120, 0);
}
