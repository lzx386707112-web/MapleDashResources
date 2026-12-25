function enter(pi) {
    if (pi.getMapId() != 260020300 || !pi.isQuestStarted(23271) || !pi.haveItem(4032974) || pi.haveItem(4032975)) return false;
    if (pi.isQuestExpired(23271) || pi.getQuestProgressInt(23271, "desertEntered")) {
        pi.playerMessage(5, "追踪失败，请放弃任务并重新接取。");
        return false;
    }
    pi.warp(926030000, 0);
    return true;
}
