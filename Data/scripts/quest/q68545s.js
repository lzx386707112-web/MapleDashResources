var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(68545);
function kannaReady() {
    var job = qm.getJobId();
    return job != 4200 && (job < 4210 || job > 4214) || qm.getQuestStatus(68536) == 2;
}
function start(mode, type, selection) {
    if (!kannaReady()) { waiting = false; qm.sendOk("请先完成「[阴阳师]深入敌阵」，再继续这项剧情任务。"); qm.dispose(); return; }
    if (waiting) { action(mode, type, selection); return; }
    if (qm.getQuestStatus(68545) == 2 || qm.getQuestStatus(68545) == 0 && !quest.canStart(qm.getPlayer(), 0)) { qm.dispose(); return; }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(68545, 0));
}
function end(mode, type, selection) {
    if (!kannaReady()) { waiting = false; qm.sendOk("请先完成「[阴阳师]深入敌阵」，再继续这项剧情任务。"); qm.dispose(); return; }
    if (waiting) { action(mode, type, selection); return; }
    if (qm.getMapId() != 874010023 || qm.getQuestStatus(68545) != 1 || qm.getQuestProgress(68545, "battleCleared") != "1") { qm.dispose(); return; }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(68545, 2));
}
function action(mode, type, selection) {
    if (!kannaReady()) { waiting = false; qm.sendOk("请先完成「[阴阳师]深入敌阵」，再继续这项剧情任务。"); qm.dispose(); return; }
    if (mode != 1 || !waiting) { waiting = false; qm.dispose(); return; }
    waiting = false;
    if (!completing) {
        if (!kannaReady()) { qm.dispose(); return; }
        if (qm.getQuestStatus(68545) == 0 && !qm.startDataQuest(68545)) { qm.dispose(); return; }
        if (qm.getQuestStatus(68545) != 1) { qm.dispose(); return; }
        if (qm.getQuestProgress(68545, "battleCleared") == "1") qm.warp(874010023, 0);
        else { var event = qm.getEventManager("HayatoBattle68545282"); if (event) event.startInstance(qm.getPlayer()); }
    } else if (qm.getMapId() == 874010023 && qm.getQuestProgress(68545, "battleCleared") == "1") qm.completeDataQuest(68545);
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
