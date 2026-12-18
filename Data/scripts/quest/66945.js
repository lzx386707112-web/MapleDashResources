var Q = 66945;
var waiting = false;
var originMap = 0;
function start(mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    if (!(qm.getJobId() == 17001 || qm.getJobId() >= 17200 && qm.getJobId() <= 17214) || qm.getQuestStatus(66908) != 2) { qm.dispose(); return; }
    originMap = qm.getMapId();
    waiting = true;
    qm.sendYesNo(qm.getQuestText(Q, 0));
}
function end(mode, type, selection) { start(mode, type, selection); }
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    waiting = false;
    if (qm.getMapId() != originMap || !(qm.getJobId() == 17001 || qm.getJobId() >= 17200 && qm.getJobId() <= 17214) || qm.getQuestStatus(66908) != 2) { qm.dispose(); return; }
    var destination = qm.getQuestStatus(66933) == 2 ? 875010500 : qm.getQuestStatus(66930) > 0 ? 875010420 : qm.getQuestStatus(66926) > 0 ? 875010410 : qm.getQuestStatus(66913) > 0 ? 875010400 : 875010000;
    if (destination == 875010400 && qm.getQuestStatus(66916) > 0 && qm.getQuestStatus(66917) != 2) destination = 875010700;
    if (qm.getQuestStatus(Q) == 0 && !qm.startDataQuest(Q)) { qm.dispose(); return; }
    qm.warp(destination, 0);
    qm.dispose();
}
