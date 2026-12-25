function enter(pi) {
    if (pi.getMapId() == 310000000 && pi.getQuestStatus(23121) == 1 && pi.haveItem(4032744)) {
        if (pi.getQuestProgressInt(23131, "delivered")) pi.warp(310000010, 0);
        else {
            pi.getMap(931000420).resetFully();
            pi.warp(931000420, 0);
        }
        return true;
    }
    if (pi.getMapId() != 310000000 || pi.getJobId() != 3200 || pi.getQuestStatus(23023) != 1) return false;
    if (pi.haveItem(4032737, 1)) return false;
    pi.openNpc(2151001, "ResistanceAirport282");
    return true;
}
