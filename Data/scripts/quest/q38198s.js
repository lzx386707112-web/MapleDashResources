var titles = {"38198":"[被遺忘的英雄，隱月] 前往尖耳狐狸村"};
var confirmed = false;
var completing = false;
function start(mode, type, selection) {
    if (confirmed) { action(mode, type, selection); return; }
    var id = qm.getQuest();
    completing = !qm.isStart();
    confirmed = true;
    var text = qm.getQuestText(id, completing ? 2 : 0) || qm.getQuestText(id, 1) || titles[id];
    if (completing) qm.sendYesNo(text);
    else qm.sendAcceptDecline(text);
}
function action(mode, type, selection) {
    if (!confirmed || mode != 1) { confirmed = false; qm.dispose(); return; }
    confirmed = false;
    var id = qm.getQuest();
    var settled = completing ? qm.completeDataQuest(id) : qm.startDataQuest(id);
    if (settled) {
        qm.sendOk(qm.getQuestText(id, completing ? 2 : 1));
        if (!completing) qm.warp(410000000, 0);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
