var waiting = false;
var completing = false;

function start(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(36829, 0));
}

function end(mode, type, selection) {
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(36829, 2));
}

function action(mode, type, selection) {
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (completing) qm.completeDataQuest(36829);
    else qm.startDataQuest(36829);
    qm.dispose();
}
