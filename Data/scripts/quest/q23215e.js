var phase = 0;
var questId = 23215;
var sourceJob = 3111;
var targetJob = 3112;
function start(mode, type, selection) { end(mode, type, selection); }
function end(mode, type, selection) {
    if (phase != 0) { action(mode, type, selection); return; }
    if (qm.getJobId() != sourceJob || qm.getQuestStatus(questId) != 1) { qm.dispose(); return; }
    var quest = Java.type("org.gms.server.quest.Quest").getInstance(questId);
    if (!quest.canComplete(qm.getPlayer(), 0)) { qm.dispose(); return; }
    if (!qm.canHold(1142344, 1) || !qm.canHold(1099004, 1)) { qm.sendOk("請在裝備欄空出兩格後再來。"); qm.dispose(); return; }
    phase = 1;
    qm.sendYesNo("修煉已經完成。要接受這份力量，進行轉職嗎？");
}
function action(mode, type, selection) {
    if (phase != 1 || mode != 1) { phase = 0; qm.dispose(); return; }
    phase = 0;
    if (qm.getJobId() != sourceJob || qm.getQuestStatus(questId) != 1) { qm.dispose(); return; }
    var quest = Java.type("org.gms.server.quest.Quest").getInstance(questId);
    if (!quest.canComplete(qm.getPlayer(), 0) || !qm.canHold(1142344, 1) || !qm.canHold(1099004, 1)) { qm.dispose(); return; }
    qm.changeJobById(targetJob);
    if (qm.getJobId() != targetJob) { qm.dispose(); return; }
    if (qm.completeDataQuest(questId)) {
        qm.gainItem(1142344, 1);
        qm.gainItem(1099004, 1);
        qm.getPlayer().saveCharToDB();
        qm.sendOk("轉職完成。新的力量已經回到你的身上。");
    }
    qm.dispose();
}
