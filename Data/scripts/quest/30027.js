var confirmed = false;
var completing = false;
function start(mode, type, selection) {
    if (confirmed) { action(mode, type, selection); return; }
    var id = qm.getQuest();
    if (id == 30013 && qm.getQuestStatus(30012) != 2) {
        qm.sendOk(qm.getQuestText(30012, 1)); qm.dispose(); return;
    }
    completing = !qm.isStart();
    confirmed = true;
    if (completing) qm.sendYesNo(qm.getQuestText(id, 2));
    else qm.sendAcceptDecline(qm.getQuestText(id, 0) || qm.getQuestText(id, 1));
}
function action(mode, type, selection) {
    if (!confirmed || mode != 1) { confirmed = false; qm.dispose(); return; }
    confirmed = false;
    var id = qm.getQuest();
    var settled = completing ? (qm.getQuestRequiredItems(id).length > 0 ? qm.completeRequiredItemQuest(id) : qm.completeDataQuest(id)) : qm.startDataQuest(id);
    if (settled && !completing && id == 30027) qm.completeDataQuest(id);
    if (settled && !completing && id == 30013) {
        qm.setQuestProgress(id, "restart", "1");
        qm.warp(130000000, 0);
    }
    if (settled) qm.sendOk(qm.getQuestText(id, completing ? 2 : 1));
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
