var phase = 0;
var question = 0;
var questions = [
    "第一題。尖耳狐狸最喜歡吃什麼？\r\n#L0#乾毛毛蟲#l\r\n#L1#斑點翅膀#l\r\n#L2#麻雀蛋#l\r\n#L3#老鼠尾巴#l\r\n#L4#生肝#l",
    "答對了！我們最喜歡生肝。第二題，我們信奉哪一位神？\r\n#L0#老虎神#l\r\n#L1#狐狸神#l\r\n#L2#狼神#l\r\n#L3#山神#l\r\n#L4#不信奉神#l",
    "答對了，尖耳狐狸信奉狐狸神。最後一題，我們擁有什麼能力？\r\n#L0#操控精靈的能力#l\r\n#L1#操控時間的能力#l\r\n#L2#操控動物的能力#l\r\n#L3#無視別人的能力#l\r\n#L4#超級可愛的能力#l"
];
var answers = [4, 1, 0];
function start(mode, type, selection) {
    if (phase != 0) { action(mode, type, selection); return; }
    if (qm.getQuestStatus(38174) == 2) { qm.dispose(); return; }
    question = 0;
    phase = 1;
    qm.sendAcceptDecline("你正在接受狐狸的考驗啊。只要通過這個選擇題測驗，我就給你我的腳印。現在要開始嗎？");
}
function action(mode, type, selection) {
    if (mode != 1) { phase = 0; qm.dispose(); return; }
    if (phase == 1) {
        if (qm.getQuestStatus(38174) == 0 && !qm.startDataQuest(38174)) { phase = 0; qm.dispose(); return; }
        if (qm.getQuestStatus(38174) != 1) { phase = 0; qm.dispose(); return; }
        phase = 2;
        qm.sendSimple(questions[question]);
    } else if (phase == 2) {
        if (selection != answers[question]) {
            phase = 0;
            qm.sendOk("答錯了！再多了解一下狐狸們的事情吧。");
            qm.dispose();
            return;
        }
        question++;
        if (question < questions.length) { qm.sendSimple(questions[question]); return; }
        phase = 3;
        qm.sendNext("答對了，我們擁有操控精靈的能力。聽說你也從狐狸神那裡得到了精靈，要好好運用這份力量。我的考驗到此結束，這是我的腳印。接下來去找#p3002009#接受考驗吧。");
    } else if (phase == 3) {
        phase = 0;
        if (qm.getQuestStatus(38174) != 1) { qm.dispose(); return; }
        var required = qm.getQuestRequiredProgress(38174, "quiz");
        if (!required) { qm.dispose(); return; }
        qm.setQuestProgress(38174, "quiz", required);
        if (qm.completeDataQuest(38174)) qm.sendOk(qm.getQuestText(38174, 2));
        qm.dispose();
    }
}
function end(mode, type, selection) { start(mode, type, selection); }
