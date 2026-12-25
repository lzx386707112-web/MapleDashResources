function enter(pi) {
    if (pi.getMapId() != 926030010) return false;
    if (pi.isQuestStarted(23271) && !pi.isQuestExpired(23271) && pi.haveItem(4032974) && !pi.haveItem(4032975) &&
        pi.getQuestProgressInt(23271, "9300457") >= 2 && pi.getQuestProgressInt(23271, "9300458") >= 1) {
        if (pi.canHold(4032975, 1)) pi.gainItem(4032975, 1);
        if (!pi.haveItem(4032975)) {
            pi.playerMessage(5, "请在其他栏空出一格，再使用出口领取炼金术禁书。");
            return false;
        }
    }
    pi.warp(260020300, "in_23271");
    return true;
}
