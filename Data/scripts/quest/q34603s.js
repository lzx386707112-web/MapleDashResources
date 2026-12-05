var titles = {"34603":"[卡蒂娜] 接受治療吧！"};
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
    if (!completing && !qm.haveItem(2437264) && !qm.canHold(2437264, 1)) {
        qm.sendOk(qm.getQuestText(id, 0));
        qm.dispose();
        return;
    }
    var settled = completing ? qm.completeDataQuest(id) : qm.startDataQuest(id);
    if (settled && !completing && !qm.haveItem(2437264)) qm.gainItem(2437264, 1);
    if (settled) qm.sendOk(qm.getQuestText(id, completing ? 2 : 1));
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
