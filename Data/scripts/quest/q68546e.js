var waiting = false;
var completing = false;
var Quest = Java.type("org.gms.server.quest.Quest");
var quest = Quest.getInstance(68546);
function kannaReady() {
    var job = qm.getJobId();
    return job != 4200 && (job < 4210 || job > 4214) || qm.getQuestStatus(68545) == 2;
}

function start(mode, type, selection) {
    if (!kannaReady()) { waiting = false; qm.sendOk("请先完成「[晓之阵]夜晚的鬼怪」，再继续这项剧情任务。"); qm.dispose(); return; }
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(68546) == 2 || qm.getQuestStatus(68546) == 0 && !quest.canStart(qm.getPlayer(), 0)) {
        qm.dispose();
        return;
    }
    completing = false;
    waiting = true;
    qm.sendAcceptDecline(qm.getQuestText(68546, 0));
}

function end(mode, type, selection) {
    if (!kannaReady()) { waiting = false; qm.sendOk("请先完成「[晓之阵]夜晚的鬼怪」，再继续这项剧情任务。"); qm.dispose(); return; }
    if (waiting) {
        action(mode, type, selection);
        return;
    }
    if (qm.getQuestStatus(68546) != 1) {
        qm.dispose();
        return;
    }
    completing = true;
    waiting = true;
    qm.sendNext(qm.getQuestText(68546, 2));
}

function action(mode, type, selection) {
    if (!kannaReady()) { waiting = false; qm.sendOk("请先完成「[晓之阵]夜晚的鬼怪」，再继续这项剧情任务。"); qm.dispose(); return; }
    if (mode != 1 || !waiting) {
        waiting = false;
        qm.dispose();
        return;
    }
    waiting = false;
    if (!completing) {
        if (!kannaReady()) { qm.dispose(); return; }
        if (qm.getQuestStatus(68546) == 0) {
            if (!quest.canStart(qm.getPlayer(), 0)) {
                qm.dispose();
                return;
            }
            qm.forceStartQuest(68546);
        }
        if (qm.getQuestStatus(68546) != 1) {
            qm.dispose();
            return;
        }
        completing = true;
        waiting = true;
        qm.sendNext(qm.getQuestText(68546, 2));
        return;
    } else {
        if (qm.getQuestStatus(68546) != 1) {
            qm.dispose();
            return;
        }
        qm.setQuestProgress(68546, "end", "2");
        if (quest.canComplete(qm.getPlayer(), 9130021)) qm.forceCompleteQuest(68546);
    }
    qm.getPlayer().saveCharToDB();
    qm.dispose();
}
