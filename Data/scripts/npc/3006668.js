var waiting = false;
function start() {
    if (cm.getMapId() != 410004110 || cm.getQuestStatus(36827) != 1 || !(true)) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext(cm.getQuestText(36827, 1));
}
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; cm.dispose(); return; }
    waiting = false;
    if (cm.getMapId() == 410004110 && cm.getQuestStatus(36827) == 1 && (true)) {
        cm.setQuestProgress(36827, "dummy", "1");
        cm.getPlayer().saveCharToDB();
    }
    cm.dispose();
}
