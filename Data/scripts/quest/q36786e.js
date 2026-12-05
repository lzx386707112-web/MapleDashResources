var phase = 0;
var selected = "";
function valid() {
    return qm.getQuestStatus(36786) == 1 && qm.getNpc() == 3006847 && qm.getMapId() == 410013600;
}
function start() {
    phase = 0;
    selected = "";
    if (!valid()) { qm.dispose(); return; }
    phase = 1;
    qm.sendSimple("#L0#確認第二條記錄#l\r\n#L1#確認第三條記錄#l");
}
function action(mode, type, selection) {
    if (mode != 1 || !valid()) { phase = 0; selected = ""; qm.dispose(); return; }
    if (phase == 1) {
        phase = 0;
        if (selection != 0 && selection != 1) { qm.dispose(); return; }
        var text = qm.getQuestText(36786, 2);
        if (!text) { qm.dispose(); return; }
        selected = selection == 0 ? "clr1" : "clr2";
        phase = 2;
        qm.sendNext(text);
        return;
    }
    if (phase != 2) { qm.dispose(); return; }
    phase = 0;
    var key = selected;
    selected = "";
    var required = qm.getQuestRequiredProgress(36786, key);
    if (required) {
        qm.setQuestProgress(36786, key, required);
        var first = qm.getQuestRequiredProgress(36786, "clr1");
        var second = qm.getQuestRequiredProgress(36786, "clr2");
        if (first && second && qm.getQuestProgress(36786, "clr1") == first &&
            qm.getQuestProgress(36786, "clr2") == second) qm.completeDataQuest(36786);
    }
    qm.dispose();
}
function end(mode, type, selection) { start(); }
