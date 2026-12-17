var phase = 0;
var questId = 22001;
var finishing = false;
function start(mode, type, selection) {
    if (phase != 0) { action(mode, type, selection); return; }
    if (qm.getQuestStatus(questId) == 2) { qm.dispose(); return; }
    if (qm.getQuestStatus(questId) == 1) finishing = true;
    if (finishing && qm.getQuestStatus(questId) != 1) { qm.dispose(); return; }
    phase = 1;
    qm.sendAcceptDecline(qm.getQuestText(questId, finishing ? 1 : 0));
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 0; qm.dispose(); return; }
    phase = 0;
    if (!finishing && !qm.canHold(4032447, 1)) { qm.sendOk("请先整理背包空间。"); qm.dispose(); return; }
    if (finishing) {
        if (qm.completeDataQuest(questId)) qm.sendOk(qm.getQuestText(questId, 2));
    } else if (qm.getQuestStatus(questId) == 0 && qm.startDataQuest(questId)) {
        qm.gainItem(4032447, 1);
        qm.sendOk(qm.getQuestText(questId, 1));
    }
    qm.dispose();
}
function end(mode, type, selection) { finishing = true; start(mode, type, selection); }
