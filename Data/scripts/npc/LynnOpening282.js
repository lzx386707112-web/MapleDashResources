var page = -1;
var active = false;
function start() {
    if (cm.getMapId() != 875010000 || cm.getJobId() != 17001 || cm.getQuestStatus(66908) == 2) { cm.dispose(); return; }
    active = true;
    page = 0;
    cm.sendNext(cm.getQuestText(66908, 0));
}
function action(mode, type, selection) {
    if (!active || mode != 1 || cm.getMapId() != 875010000 || cm.getJobId() != 17001) { active = false; cm.dispose(); return; }
    page++;
    if (page < 3) { cm.sendNext(cm.getQuestText(66908, page)); return; }
    active = false;
    if (cm.getQuestStatus(66908) == 0 && !cm.startDataQuest(66908)) { cm.dispose(); return; }
    if (cm.getQuestStatus(66908) == 1) cm.completeDataQuest(66908);
    cm.dispose();
}
