function start(ms) {
    if (ms.getMapId() != 940011000) return;
    var job = ms.getJobId();
    if (job != 6001 && job != 6500) return;
    ms.beginMapConversation(9201535, "AngelicOpening282");
}
