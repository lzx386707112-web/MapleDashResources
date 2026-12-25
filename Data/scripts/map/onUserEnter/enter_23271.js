function start(ms) {
    if (ms.getMapId() != 926030000 || !ms.isQuestStarted(23271) || ms.isQuestExpired(23271) || !ms.haveItem(4032974) || ms.haveItem(4032975)) return;
    if (ms.getQuestProgressInt(23271, "desertEntered")) return;
    ms.setQuestProgress(23271, "desertEntered", "1");
    ms.scheduleMapWarp(926030000, 926030010, 1500);
}
