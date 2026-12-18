var Q = 66925;
var waiting = false;
var completing = false;
var originMap = 0;
var storyPage = 0;
function open(completion, mode, type, selection) {
    if (waiting) { action(mode, type, selection); return; }
    var state = qm.getQuestStatus(Q);
    if (state == 2 || (completion && state != 1)) { qm.dispose(); return; }
    completing = completion;
    storyPage = 0;
    originMap = qm.getMapId();
    waiting = true;
    var text = qm.getQuestText(Q, completion ? 2 : 0);
    if (!text) text = qm.getQuestText(Q, 1);
    if (completion) qm.sendNext(qm.getQuestText(Q, 1) || text);
    else qm.sendAcceptDecline(text);
}
function start(mode, type, selection) { open(false, mode, type, selection); }
function end(mode, type, selection) { open(true, mode, type, selection); }
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    if (completing && storyPage == 0 && qm.getMapId() == originMap && qm.getQuestStatus(Q) == 1) {
        storyPage = 1;
        qm.sendNext(qm.getQuestText(Q, 2));
        return;
    }
    waiting = false;
    if (qm.getMapId() != originMap) { qm.dispose(); return; }
    if (completing) {
        if (qm.getQuestStatus(Q) == 1 && qm.completeDataQuest(Q)) {
            qm.sendOk(qm.getQuestText(Q, 2));
        }
    } else if (qm.getQuestStatus(Q) == 0 && qm.startDataQuest(Q)) {
        qm.sendOk(qm.getQuestText(Q, 1));
        if (originMap != 875010400) qm.warp(875010400, 0);
    }
    qm.dispose();
}
