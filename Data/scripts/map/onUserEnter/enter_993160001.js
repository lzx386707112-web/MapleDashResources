function start(ms) {
    if (ms.getMapId() != 993160001 || ms.getQuestStatus(39510) != 1) return;
    var required = ms.getQuestRequiredProgress(39510, "move");
    if (required && ms.getQuestProgress(39510, "move") != required) ms.setQuestProgress(39510, "move", required);
}
