var confirmed = false;

function start(mode, type, selection) {
    if (confirmed) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(34120) == 2) {
        qm.dispose();
        return;
    }
    confirmed = true;
    qm.sendAcceptDecline(qm.getQuestText(34120, 0));
}

function action(mode, type, selection) {
    if (mode != 1 || !confirmed || qm.getQuestStatus(34120) == 2) {
        qm.dispose();
        return;
    }
    confirmed = false;
    if (qm.getQuestStatus(34120) == 0) qm.startQuest(34120);
    if (qm.completeSummaryItemQuest(34120)) qm.sendOk(qm.getQuestText(34120, 2));
    qm.dispose();
}

function end(mode, type, selection) {
    start(mode, type, selection);
}
