var questId = 23033;
var speeches = [[{"text": "準備好進行任務了嗎？這次任務比較複雜。從村子一直往右邊走就有發電所和礦山，這你也知道吧？這都是我們村的，但現在被黑色翅膀們搶走了…"}, {"text": "禁止人們出入後，不知道在做什麼勾當，從發電所發到村子的能源越來越少了。因此村民的生活變得更加不便。調查了黑色翅膀們到底在做什麼，終於得到了答案。"}, {"text": "黑色翅膀們在發電所製作了非常巨大的#r#o9001032##k，把我們村的能源傳送到別的地方。不知道要用在什麼地方，但肯定不會是好事…"}, {"text": "現在知道這次任務是什麼了吧？這次任務是進入#b發電所地下動力室#k，破壞黑色翅膀想要搶走我們村能源的那個#o9001032#。需要在短時間內完成，也不能投入過多的人力。知道為什麼嗎？"}, {"text": "黑色翅膀作為根據地的發電所，對我們村子來說是非常重要的設施。在戰鬥中如果發電所爆炸的話就完蛋了。可不只是失去發電所這麼簡單。與發電所相連的線路會連續爆炸，會毀滅整個村子的。"}, {"text": "黑色翅膀們第一個佔據發電所，也是為了用它來威脅我們。在破壞村莊的威脅下，議長只能在同意黑色翅膀統治村莊的條約上簽了字…咳。"}, {"text": "總之，這次任務是在末日反抗軍中難度最高的任務之一。再給你一次機會。如果沒有信心可以放棄。因為除了你還會危及到其他人。怎麼樣？這樣也要去做嗎？"}], [{"text": "黑翼正在把发电厂的能量从 Edelstein 改道输送到别处。你的任务是破坏 Energy Conducting Device（能量传导装置）。计划如下：\r\n\r\n1. 伪装成黑翼潜入矿山。\r\n2. 进入 Power Plant Security（发电厂保安区）的发电机房。\r\n3. 干掉 Energy Conducting Device 后返回。\r\n\r\n这不是件轻松的事，但只要按步骤执行，并非不可能。好，行动开始。\r\n\r\nEnergy Conducting Device #a230331# / 1\r\n\r\n* 如果任务无法继续，请放弃并重新开始。"}]];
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
