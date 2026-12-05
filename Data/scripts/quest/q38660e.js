var reading = false;
function start(mode, type, selection) {
    reading = false;
    if (qm.getQuestStatus(38660) != 1 || qm.getNpc() != 3006405) { qm.dispose(); return; }
    reading = true;
    qm.sendNext(qm.getQuestText(38660, 2));
}
function action(mode, type, selection) {
    if (!reading || mode != 1) { reading = false; qm.dispose(); return; }
    reading = false;
    if (qm.getQuestStatus(38660) != 1 || qm.getNpc() != 3006405) { qm.dispose(); return; }
    var expected = qm.getQuestRequiredProgress(38660, "dir");
    if (expected != "") {
        qm.setQuestProgress(38660, "dir", expected);
        qm.completeDataQuest(38660);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(mode, type, selection); }
