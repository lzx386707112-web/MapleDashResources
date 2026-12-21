var questId = 23049;
var sourceJob = 0;
var targetJob = 0;
var speeches = {"0": ["唉…現在好點了。讓我慢慢說。在我入侵之前還在開發中，阻止開發才是任務，實際進來時黑色翅膀的新武器已經開發完成了。看起來非常可怕的#r#o9001035##k…", "我雖然知道可能力不從…但是我認為最重要的是儘量阻止那個武器送到外部去，想一個人去破壞它。結果？你也知道，失敗了。新武器製造的毒非常強大。最終被關來監獄裡了。", "現在還有#t4032740#，離開這裡就很簡單了…但是不能放下那麼危險的武器就出去。如果噴出毒氣的話，我們村子就完蛋了。無論如何要除掉那個黑色翅膀的新武器！"], "1": ["黑色翅膀的新武器已經完成了。察覺到新武器的危險性後，#p2151001#嘗試破壞該武器，但反而被敵人抓到且關進監牢。不能放任不管！破壞#r黑色翅膀的新武器#k後，和#p2151001#一起返回村子吧！\r\n\r\n#o9001035##r #a230491##k\r\n\r\n#b(※ 若是進行過程中離開地圖，從#r#m310060220##b尋找隱藏的實驗室入口進入吧。)\r\n"]};
var accepted = ["老實說…我也不知道你能不能做到。那麼劇烈的毒到底人類能不能戰勝？雖然這樣想…但你是在我的弟子中最突出的傢伙，我想相信你一次。", "新武器就在#b門後面#k。我想應該是用與測試新武器性能的最後實驗體吧？在他們用新武器殺死我們之前，要趕快除掉新武器！拜託了！"];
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
