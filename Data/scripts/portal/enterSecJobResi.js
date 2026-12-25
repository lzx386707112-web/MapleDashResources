function enter(pi) {
    if (pi.getMapId() != 310000000 || pi.getJobId() != 3200 || pi.getQuestStatus(23023) != 1) return false;
    if (pi.haveItem(4032737, 1)) return false;
    pi.openNpc(2151001, "ResistanceAirport282");
    return true;
}
