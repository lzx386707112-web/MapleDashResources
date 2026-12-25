var phase = -1;
var choice = false;
var rewards = [];
function begin(next, mode, type, selection) {
    if (phase == next) { action(mode, type, selection); return; }
    if (phase != -1) { qm.dispose(); return; }
    var id = qm.getQuest();
    phase = next;
    var text = qm.getQuestText(id, next);
    if (next == 0) {
        if (id == 23245) text += "\r\n#L0#偶像？#l\r\n#L1#Kids?#l";
        else if (id == 23254) text += "\r\n#L0#小丑？#l\r\n#L1#City Hall?#l\r\n#L2#我不相信。#l";
        else if (id == 23215 || id == 23219) text += "\r\n#L0#Yes#l\r\n#L1#No#l";
        else { qm.sendAcceptDecline(text); return; }
        choice = true;
        qm.sendSimple(text);
        return;
    }
    if (id == 23302 || id == 23303) text += "\r\n需要支付 " + qm.getQuestRequiredMeso(id) + " 金币。";
    if (id == 23111 || id == 23119) {
        choice = true;
        qm.sendSimple(text + "\r\n#L1#蟑螂、Dance、午覺#l\r\n#L0#午覺、Dance、蟑螂#l");
        return;
    }
    rewards = qm.getQuestRewardChoices(id);
    if (rewards.length) {
        for (var i = 0; i < rewards.length; i++) text += "\r\n#L" + i + "##i" + rewards[i] + "# #t" + rewards[i] + "##l";
        qm.sendSimple(text); return;
    }
    qm.sendAcceptDecline(text);
}
function start(mode, type, selection) { begin(0, mode, type, selection); }
function end(mode, type, selection) { begin(1, mode, type, selection); }
function action(mode, type, selection) {
    var finishing = phase == 1;
    if (phase < 0 || mode != 1 || (choice && (type != 4 || selection != 1))) {
        phase = -2; qm.dispose(); return;
    }
    phase = -2;
    var id = qm.getQuest();
    if (!finishing) {
        if (!qm.startDataQuest(id)) { qm.dispose(); return; }
        finishing = id == 23977 || id == 23300 || id == 23301;
    }
    if (rewards.length && (type != 4 || selection < 0 || selection >= rewards.length)) { qm.dispose(); return; }
    if (finishing && !qm.completeDataQuest(id, rewards.length ? selection : -1)) { qm.dispose(); return; }
    qm.sendOk(qm.getQuestText(id, finishing ? 2 : 1));
    qm.dispose();
}
