var waiting = false;
function eligible() {
    var job = cm.getJobId();
    return cm.getMapId() == 310000000 && (job == 3000 || job == 3001) && cm.getQuestStatus(23010) == 1;
}
function start() {
    if (!eligible()) { cm.dispose(); return; }
    waiting = true;
    cm.sendNext(cm.getQuestText(23010, 1));
}
function action(mode, type, selection) {
    if (waiting && mode == 1 && eligible()) {
        waiting = false;
        cm.setQuestProgress(23010, "pipe", "1");
        cm.warp(310010000, "out00");
    }
    cm.dispose();
}
