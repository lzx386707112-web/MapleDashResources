function start(ms) {
    if (ms.getMapId() != 410000402 || ms.getQuestStatus(39422) != 1) return;
    var required = ms.getQuestRequiredProgress(39422, "dummy");
    if (required && ms.getQuestProgress(39422, "dummy") != required) ms.setQuestProgress(39422, "dummy", required);
}
