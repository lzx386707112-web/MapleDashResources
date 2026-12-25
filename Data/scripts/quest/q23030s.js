var questId = 23030;
var speeches = [[{"text": "好久不見啊，#h0#。一段時間沒見的確成長很多啊。竟然60級了... 真的是沒想過的變化呀。有你這樣的學生身為老師非常開心啊。"}, {"text": "對了，我擔心沒有聯絡到你才告訴你，針對成績優秀的學生正進行#b特殊課程現場學習#k。如果有時間去聽一聽怎麼樣？對你會有幫助的。"}], [{"text": "好久不見，#h0#。哎呀~這段時間已經成長了不少啊？我們的小朋友什麼時候能長成你這樣啊…咳~不久前還鬧著要到屋頂上去呢…"}, {"text": "對了，可不是來聊天的。這次有個新的任務要給你。比較有難度，看你上次成功盜取情報，決定把這次任務交給你。怎麼樣？能做到吧？如果覺得困難可以放棄。"}]];
var phase = -1;
var page = 0;
function show() {
    var lines = speeches[phase];
    var line = lines[page];
    if (line.feedback) qm.sendSimple(line.text);
    else if (page + 1 < lines.length) qm.sendNext(line.text);
    else qm.sendAcceptDecline(line.text);
}
function begin(next, mode, type, selection) {
    if (phase == next) { action(mode, type, selection); return; }
    if (phase != -1 || qm.getQuestStatus(questId) != next) { qm.dispose(); return; }
    phase = next;
    show();
}
function start(mode, type, selection) { begin(0, mode, type, selection); }
function end(mode, type, selection) { begin(1, mode, type, selection); }
function action(mode, type, selection) {
    if (phase < 0 || mode != 1 || qm.getQuestStatus(questId) != phase) { phase = -2; qm.dispose(); return; }
    var lines = speeches[phase];
    var line = lines[page];
    if (line.feedback && (type != 4 || selection != line.answer)) {
        phase = -2;
        if (line.feedback[selection]) qm.sendOk(line.feedback[selection]);
        qm.dispose(); return;
    }
    if (++page < lines.length) { show(); return; }
    var completing = phase == 1;
    phase = -2;
    if (!completing) {
        if (!qm.startDataQuest(questId)) { qm.dispose(); return; }
    }
    if (completing || questId == 23052) {
        if (qm.completeDataQuest(questId)) qm.sendOk(qm.getQuestText(questId, 2));
    } else qm.sendOk(qm.getQuestText(questId, 1));
    qm.dispose();
}
