var waiting = false;
function start() {
    if (cm.getMapId() != 410004101 || cm.getQuestStatus(36823) != 1 || !(true)) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext(cm.getQuestText(36823, 1));
}
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; cm.dispose(); return; }
    waiting = false;
    if (cm.getMapId() == 410004101 && cm.getQuestStatus(36823) == 1 && (true)) {
        cm.setQuestProgress(36823, "guild", "1");
        cm.getPlayer().saveCharToDB();
    }
    cm.dispose();
}
