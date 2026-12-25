var next = 0;
var trial = false;
function start(mode, type, selection) {
    if (mode != 1) { qm.dispose(); return; }
    if (next > 0) {
        var id = next;
        next = -1;
        var practice = selection == 3 && id >= 35660;
        if (trial && (selection == 1 || practice)) {
            var stage = id - 35657;
            var party = qm.getParty();
            var ok = (!party || party.getMembers().size() == 1) && qm.canGenesisTrial(id);
            if (ok && stage <= 3) {
                var manager = qm.getEventManager(stage == 3 ? "MagnusBattle282" : "GenesisGuard282");
                ok = manager && manager.startInstance(-1, qm.getPlayer(), qm.getPlayer(), stage - 1, practice);
            }
            if (!ok || !qm.beginGenesisTrial(id, practice)) qm.sendOk("请在单人状态下离开其他副本后再进入试炼。");
        } else if (!trial || selection == 2) qm.openGenesisStage(id);
        qm.dispose(); return;
    }
    if (next < 0) { qm.dispose(); return; }
    next = qm.nextGenesisStage();
    if (next <= 0) { qm.sendOk(qm.getQuestText(35650, 2)); qm.dispose(); return; }
    var page = qm.getQuestText(next, qm.getQuestStatus(next));
    var required = qm.getQuestRequiredProgress(next, "point");
    if (required) page += "\r\n黑暗痕迹 " + qm.getQuestProgressInt(35650, "point", 0) + " / " + required;
    trial = next >= 35658 && next <= 35665 && qm.getQuestStatus(next) == 1 && qm.getQuestProgressInt(35650, "clear", 0) == next - 35658;
    if (trial) qm.sendSimple(page + "#L1#进入创世武器试炼#l" + (next >= 35660 ? "  #L3#练习模式#l" : "") + "  #L2#查看任务#l");
    else qm.sendAcceptDecline(page);
}
