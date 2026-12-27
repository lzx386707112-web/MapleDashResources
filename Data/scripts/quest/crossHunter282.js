var pending = false;
var closed = false;
function start(mode, type, selection) {
    if (closed) return;
    if (pending) { action(mode, type, selection); return; }
    var id = qm.getQuest();
    var opening = qm.isStart();
    var text = qm.getQuestText(id, opening ? 0 : 1);
    if (!text) text = qm.getQuestText(id, 1);
    if (opening && id == 31174) text += "\r\n請把藥交給倒下的精靈遊俠，再回來報告。";
    if (opening && id == 31178) text += "\r\n從時間神殿的入口進入，擊敗阿卡伊農的分身。";
    if (id == 31179) text += "\r\n#i1112679:# #t1112679:# ×1\r\n#i3700034:# #t3700034:# ×1";
    pending = true;
    if (opening) qm.sendAcceptDecline(text);
    else qm.sendYesNo(text);
}
function end(mode, type, selection) { start(mode, type, selection); }
function action(mode, type, selection) {
    if (!pending || closed) return;
    pending = false;
    closed = true;
    if (mode == 1) {
        var id = qm.getQuest();
        var opening = qm.isStart();
        var ok = opening ? qm.startDataQuest(id) : qm.completeDataQuest(id);
        if (!ok) qm.sendOk("請先確認任務條件和背包空間，再試一次。");
        else if (opening && id == 31176) qm.spawnMonster(9300487, 345, 2);
        else if (!opening) {
            if (id == 31165) qm.setQuestProgress(31181, "entered", "1");
            var report = qm.getQuestText(id, 2);
            if (report) qm.sendOk(report);
        }
    }
    qm.dispose();
}
