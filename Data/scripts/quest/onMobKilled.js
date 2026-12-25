// User-confirmed missing 282 rule: a real kill during quest 1463, any difficulty.
// IDs: TMS282.5 world/boss/Magnus.java EASY/NORMAL/HARD spawn definitions.
function onMobKilled(mobId) {
    if (mobId == 9300457 || mobId == 9300458) {
        if (qm.getMapId() != 926030010 || !qm.isQuestStarted(23271) || qm.isQuestExpired(23271) || !qm.haveItem(4032974) || qm.haveItem(4032975)) return 0;
        var mages = qm.getQuestProgressInt(23271, "9300457") + (mobId == 9300457 ? 1 : 0);
        var leaders = qm.getQuestProgressInt(23271, "9300458") + (mobId == 9300458 ? 1 : 0);
        if (mages < 2 || leaders < 1) return 0;
        if (qm.canHold(4032975, 1)) qm.gainItem(4032975, 1);
        if (!qm.haveItem(4032975)) qm.playerMessage(5, "请在其他栏空出一格，再使用出口领取炼金术禁书。");
        return 23271;
    }
    if (mobId == 8645453) {
        if (qm.getMapId() != 993218240 || !qm.isQuestStarted(36966) || qm.mapMobCount() != 0) return 0;
        qm.warp(140000000, 0);
        return 36966;
    }
    if (mobId == 8645442 || mobId == 8645443) {
        if (qm.getMapId() != 993218210 || !qm.isQuestStarted(36964) || qm.mapMobCount() != 0) return 0;
        if (!qm.haveItem(4037303)) qm.gainItem(4037303, 1);
        if (!qm.haveItem(4037303)) {
            qm.playerMessage(5, "请在其他栏空出一个位置，再使用出口领取红珠玉。");
            return 0;
        }
        qm.warp(140000000, 0);
        return 36964;
    }
    if (mobId !== 8880010 && mobId !== 8880002 && mobId !== 8880000) return 0;
    if (!qm.isQuestStarted(1463)) return 0;
    if (qm.getQuestProgressInt(1463, "info0") >= 1) return 0;
    qm.setQuestProgress(1463, "info0", "1");
    return 1463;
}
