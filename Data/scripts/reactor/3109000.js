function act() {
    if (rm.getMap().getId() != 931000410 || rm.getReactor().getState() != 10) return;
    var api = rm.getPlayer().getAbstractPlayerInteraction();
    if (api.getMapId() != 931000410 || !api.isQuestStarted(23120)) return;
    api.setQuestProgress(23130, "waterFull", "1");
    rm.playerMessage(5, "水箱装满了。回去向修亚勒报告吧。");
}
