var waiting = false;
function eligible() {
    return cm.getMapId() == 310000000 && cm.getQuestStatus(23005) == 1 && cm.haveItem(4032783, 1);
}
function start() {
    if (!eligible()) { cm.dispose(); return; }
    waiting = true;
    cm.sendYesNo("把傳單貼在埃德爾斯坦佈告欄上嗎？");
}
function action(mode, type, selection) {
    if (!waiting) { cm.dispose(); return; }
    waiting = false;
    if (mode == 1 && eligible()) {
        cm.gainItem(4032783, -1);
        cm.setQuestProgress(23006, "posted", "1");
    }
    cm.dispose();
}
