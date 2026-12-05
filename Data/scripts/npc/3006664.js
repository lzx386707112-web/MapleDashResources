var waiting = false;
function start() {
    if (cm.getMapId() != 410004110 || cm.getQuestStatus(36828) != 1 || cm.getQuestProgress(36828, "guardCleared") == "1") { cm.dispose(); return; }
    waiting = true;
    cm.sendAcceptDecline(cm.getQuestText(36828, 0));
}
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; cm.dispose(); return; }
    waiting = false;
    if (cm.getMapId() == 410004110 && cm.getQuestStatus(36828) == 1 && cm.getQuestProgress(36828, "guardCleared") != "1") {
        var event = cm.getEventManager("RenShipGuard282");
        if (event) event.startInstance(cm.getPlayer());
    }
    cm.dispose();
}
