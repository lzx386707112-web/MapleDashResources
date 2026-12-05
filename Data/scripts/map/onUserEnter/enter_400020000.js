function start(ms) {
    if (ms.getMapId() != 400020000 || ms.getQuestStatus(36750) != 1) return;
    var required = ms.getQuestRequiredProgress(36750, "clear");
    if (required && ms.getQuestProgress(36750, "clear") != required) ms.setQuestProgress(36750, "clear", required);
}
