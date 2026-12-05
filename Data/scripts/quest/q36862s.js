var phase = 0;
function departure() {
    return qm.getMapId() == 410003020 && qm.getNpc() == 3007080;
}
function start() {
    phase = 0;
    var state = qm.getQuestStatus(36862);
    if (state == 2) { qm.dispose(); return; }
    if (state == 1 && qm.getMapId() == 410013701) {
        var arrivalText = qm.getQuestText(36862, 2);
        if (!arrivalText) { qm.dispose(); return; }
        phase = 2;
        qm.sendNext(arrivalText);
        return;
    }
    if (!departure()) { qm.dispose(); return; }
    var text = qm.getQuestText(36862, state == 0 ? 0 : 1);
    if (!text) { qm.dispose(); return; }
    phase = state == 0 ? 1 : 3;
    if (phase == 1) qm.sendAcceptDecline(text);
    else qm.sendYesNo(text);
}
function action(mode, type, selection) {
    var step = phase;
    phase = 0;
    if (mode != 1) { qm.dispose(); return; }
    if (step == 2) {
        if (qm.getMapId() == 410013701 && qm.getQuestStatus(36862) == 1) qm.completeDataQuest(36862);
    } else if ((step == 1 || step == 3) && departure()) {
        if (step == 1 && !qm.startDataQuest(36862)) { qm.dispose(); return; }
        if (qm.getQuestStatus(36862) == 1) qm.warp(410013701, "sp");
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
