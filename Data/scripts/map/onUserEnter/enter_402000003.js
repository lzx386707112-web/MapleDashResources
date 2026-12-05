function start(ms) {
    if (ms.getMapId() != 402000003 || ms.getQuestStatus(37120) != 1) return;
    var required = ms.getQuestRequiredProgress(37120, "MPclear");
    if (required && ms.getQuestProgress(37120, "MPclear") != required) ms.setQuestProgress(37120, "MPclear", required);
}
