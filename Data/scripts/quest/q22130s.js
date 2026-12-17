var phase = 0;
var questId = 22130;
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
    if (finishing) {
        if (qm.completeDataQuest(questId)) qm.showIntroInCurrentField("Effect/Direction4.img/promotion/Scene1");
    } else if (qm.getQuestStatus(questId) == 0 && qm.startDataQuest(questId)) {
        
        if (qm.completeDataQuest(questId)) qm.showIntroInCurrentField("Effect/Direction4.img/promotion/Scene1");
    }
    qm.dispose();
}
function end(mode, type, selection) { finishing = true; start(mode, type, selection); }
