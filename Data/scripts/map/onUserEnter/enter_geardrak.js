function start(ms) {
    if (ms.getMapId() != 410013701 || ms.getQuestStatus(36862) != 1) return;
    var required = ms.getQuestRequiredProgress(36862, "dummy");
    if (required && ms.getQuestProgress(36862, "dummy") != required) ms.setQuestProgress(36862, "dummy", required);
}
