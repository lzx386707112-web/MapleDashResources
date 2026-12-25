var questId = 23000;
var speeches = [[{"text": "你好，#h0#？今天沒有課程為什麼來學校了？是不是作業做不下去了？來，不用為難說出來吧。\r\n#L0##b怎樣才能快速升到10級呢？我覺得校長應該知道，希望校長能幫助我。#l\n#k", "answer": 0, "feedback": {}}, {"text": "到10級…？嗯，你就是他說的…啊，沒有。提高級別的方法非常簡單。經歷各種不同的經驗很快就能提高。\r\n#L0##b經驗？你是說經驗值嗎？怎樣才能累積經驗值呢？請告訴我快速累積經驗的方法！#l\n#k", "answer": 0, "feedback": {}}, {"text": "累積經驗的方法很多，但是我想推薦給#h0#的方法是去幫助村裡的人。去找需要幫助的人幫忙就能很快提高級別。能做到吧？"}], [{"text": "已經幫了很多人的忙了。怎麼樣？有沒有什麼感觸？雖然有點累，但是幫助別人是不是件開心的事情？\r\n#L0##b太厉害了！才做了几件事，Edelstein 就比以前更好了！#l\n#L1#真不知道為什麼就讓我去做這種事，麻煩死了。#l\n#L2#不管如何，我現在只想休息。#l\n#k", "answer": 0, "feedback": {"1": "什麼。覺得麻煩嗎？好好想想吧。看到別人開心的樣子，你自己難道不感到欣慰嗎？", "2": "哎呀，看來很累了。先去休息一會再來吧。"}}, {"text": "#h0#，我就知道你會這麼說。"}]];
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
