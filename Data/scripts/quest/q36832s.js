var waiting = false;
var completing = false;

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36832, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36832, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (completing) qm.completeRequiredItemQuest(36832);
    else qm.startDataQuest(36832);
    qm.dispose();
}
