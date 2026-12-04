function act() {
    var map = rm.getMap().getId();
    if (map != 105200300 && map != 105200700) return;
    var api = rm.getPlayer().getAbstractPlayerInteraction();
    if (api.getQuestStatus(30018) != 1) return;
    var target = parseInt(api.getQuestRequiredProgress(30018, "rose"));
    if (!(target > 0)) return;
    var current = api.getQuestProgressInt(30018, "rose");
    if (current < target) api.setQuestProgress(30018, "rose", "" + (current + 1));
}
