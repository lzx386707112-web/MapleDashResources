var waiting = false;
function start() {
    if (cm.getMapId() != 410004100 || cm.getQuestStatus(36823) != 1 || !(cm.getQuestProgress(36823, "guild") == "1")) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext(cm.getQuestText(36823, 1));
}
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; cm.dispose(); return; }
    waiting = false;
    if (cm.getMapId() == 410004100 && cm.getQuestStatus(36823) == 1 && (cm.getQuestProgress(36823, "guild") == "1")) {
        cm.setQuestProgress(36823, "merchant", "1");
        cm.setQuestProgress(36823, "dummy", "1");
        cm.getPlayer().saveCharToDB();
    }
    cm.dispose();
}
