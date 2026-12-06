function start() {
    if (cm.getItemId() != 2430159 || cm.getQuestStatus(3182) != 1 || !cm.haveItem(2430159, 1)) { cm.dispose(); return; }
    if (cm.getMapId() != 211060400) { cm.sendOk("请到莫特所在的地方使用水晶。"); cm.dispose(); return; }
    cm.setQuestProgress(3182, "crystal", "211060400");
    cm.gainItem(2430159, -1);
    cm.sendOk("水晶的魔力解除了莫特身上的诅咒。请与莫特对话。");
    cm.dispose();
}
