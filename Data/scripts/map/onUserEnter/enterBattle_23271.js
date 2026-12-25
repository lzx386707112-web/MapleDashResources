function start(ms) {
    if (ms.getMapId() != 926030010) return;
    ms.setPortalScript("out00", "DemonDesertExit282");
    if (!ms.isQuestStarted(23271) || ms.isQuestExpired(23271) || !ms.haveItem(4032974) || ms.haveItem(4032975)) return;
    if (!ms.getQuestProgressInt(23271, "desertEntered") || ms.getQuestProgressInt(23271, "battleEntered")) return;
    ms.setQuestProgress(23271, "battleEntered", "1");
    ms.spawnMonster(9300457, 540, 275);
    ms.spawnMonster(9300457, 689, 236);
    ms.spawnMonster(9300458, 802, 215);
}
