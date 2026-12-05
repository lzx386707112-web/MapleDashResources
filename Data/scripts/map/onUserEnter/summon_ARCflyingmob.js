function start(ms) {
    if (ms.getMapId() != 410007522 || ms.getQuestStatus(38634) != 1) return;
    var required = ms.getQuestRequiredProgress(38634, "dir");
    if (required && ms.getQuestProgress(38634, "dir") != required) ms.openNpc(3006412, "grandisNorthFront282");
}
