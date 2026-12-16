function end(mode, type, selection) {
    if (mode == 1 && qm.completeDataQuest(36963)) qm.sendOk(qm.getQuestText(36963, 2));
    qm.dispose();
}
