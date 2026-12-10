var Q = 36855;
var waiting = false;
var originMap = 0;

function start(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    if (qm.getQuestStatus(Q) == 2) { qm.dispose(); return; }
    var required = qm.getQuestRequiredItems(Q, true);
    if (required.length != 1 || qm.haveItemWithId(required[0].item, true)) { qm.dispose(); return; }
    originMap = qm.getMapId();
    waiting = true;
    qm.sendYesNo(qm.getQuestText(Q, 0) + "\r\n\r\n補領需要 #b" + qm.getQuestRequiredMeso(Q) + "#k 楓幣。是否補領？");
}

function end(mode, type, selection) {
    start(mode, type, selection);
}

function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    waiting = false;
    if (qm.getMapId() != originMap || qm.getQuestStatus(Q) == 2) { qm.dispose(); return; }
    var required = qm.getQuestRequiredItems(Q, true);
    if (required.length != 1 || qm.haveItemWithId(required[0].item, true)) { qm.dispose(); return; }
    if (qm.getMeso() < qm.getQuestRequiredMeso(Q)) {
        qm.sendOk("楓幣不足，請準備好補領費用後再來。");
        qm.dispose();
        return;
    }
    if (!qm.canHold(required[0].item, 1)) {
        qm.sendOk("裝備欄空間不足，請騰出一格後再來。");
        qm.dispose();
        return;
    }
    if (qm.getQuestStatus(Q) == 0 && !qm.startDataQuest(Q)) { qm.dispose(); return; }
    if (qm.completeDataQuest(Q)) qm.sendOk(qm.getQuestText(Q, 2));
    qm.dispose();
}
