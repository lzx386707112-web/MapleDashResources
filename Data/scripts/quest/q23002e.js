var questId = 23002;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["喔喔，怎麼辦？我，我，要做的嗎？但是，我…我很害怕蟲，所以不小心的話，在花盆裡出現蚯蚓的話，會昏倒的！怎麼辦？\\r\\n#L0##b（很快的速度來自言自語。小心的對話一下。）#l\\n#k", "嚇到！你是誰？！啊… 是#h0#喔。嚇到了嗎…找我有什麼事嗎？ 嗯？校長分附你拜託村民的是而來的？那，那麼這次你！\\r\\n#L0##b…這次？#l\\n#k", "沒，沒什麼。這次決心幫助別人了，那麼可以拜託你一下事情嗎？是打倒怪物的事情…應，應該不會很難！"], "1": ["打倒了#o0150001#！這樣蚯蚓、毛毛蟲、蚜蟲這些就不會出現了嗎？太好了…街道會變的更安全。但因這樣而不出門的人應該很少…那你覺得在這街道最需要的東西是什麼？\\r\\n#L0##b乾淨的風景#l\\n#L1#可以安心走的舒適感#l\\n#L2#必須要寬廣…？#l\\n#k", "果然如此？每踏出一步的時候，感覺到不安感的話應該不是一個很好的路。尤其像現在有在被監視的地方…好像任何風吹草動也會逮捕你…"]};
var accepted = ["啊，太好了．．．那可以幫我往左邊走，打倒位於#b#m310020100##k的#r#o0150001# 5隻#k嗎？它們把市區弄成很亂，所以村莊的人民覺得非常不舒服．．．別擔心，他們並不是很強的怪物。", "恩？你是說要我打倒他們不就好了？但，但我有不能打倒它們的原因！所，所以拜託你幫忙擊倒#o0150001#5隻！"];
var rejectedAnswer = "";
var finishing = false;
var page = 0;
var waiting = false;
function show() {
    var lines = speeches[finishing ? "1" : "0"];
    if (finishing && questId == 23005 && page == 0) { qm.sendSimple(lines[page]); return; }
    if (page < lines.length - 1) qm.sendNext(lines[page]);
    else qm.sendAcceptDecline(lines[page]);
}
function begin(mode) {
    if (waiting) { action(mode, 0, 0); return; }
    var state = qm.getQuestStatus(questId);
    if ((finishing ? state != 1 : state != 0) || (sourceJob && qm.getJobId() != sourceJob)) {
        qm.dispose(); return;
    }
    waiting = true;
    page = 0;
    show();
}
function start(mode, type, selection) { begin(mode); }
function end(mode, type, selection) { finishing = true; begin(mode); }
function action(mode, type, selection) {
    if (!waiting || mode != 1) { waiting = false; qm.dispose(); return; }
    if (finishing && questId == 23005 && page == 0 && (type != 4 || selection != 1)) {
        waiting = false;
        qm.sendOk(rejectedAnswer);
        qm.dispose(); return;
    }
    var lines = speeches[finishing ? "1" : "0"];
    if (page < lines.length - 1) { page++; show(); return; }
    waiting = false;
    var state = qm.getQuestStatus(questId);
    if ((finishing ? state != 1 : state != 0) || (sourceJob && qm.getJobId() != sourceJob)) {
        qm.dispose(); return;
    }
    if (finishing) {
        if (qm.completeDataQuest(questId)) {
            if (targetJob) qm.changeJobById(targetJob);
            qm.sendOk(qm.getQuestText(questId, 2));
        }
    } else if (qm.startDataQuest(questId)) {
        qm.sendOk(accepted.length ? accepted.join("\r\n\r\n") : qm.getQuestText(questId, 1));
    }
    qm.dispose();
}
