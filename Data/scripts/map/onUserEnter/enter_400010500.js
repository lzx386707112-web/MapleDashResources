function start(ms) {
    if (ms.getMapId() != 400010500 || ms.getQuestStatus(36732) != 1) return;
    var required = ms.getQuestRequiredProgress(36732, "dir");
    if (required && ms.getQuestProgress(36732, "dir") != required) ms.setQuestProgress(36732, "dir", required);
}
