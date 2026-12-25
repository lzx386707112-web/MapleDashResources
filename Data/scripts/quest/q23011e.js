var questId = 23011;
var speeches = [[{"text": "呵呵…不是在街上而是在本部這樣見面真是高興啊。要不再自我介紹一下？我是末日反抗軍的魔法師教育教官#p2151001#。為了隱藏身分做著不符合性格的事情真是難受死了。煉獄巫師竟然是美化人員，像話嗎？"}, {"text": "聽說過#b煉獄巫師#k嗎？恩，肯定沒有吧。這是當然的啊。魔法師一般是發出咒語使用魔法的人。如果不是像城市這樣的特殊情況，不會有用這麼不正常的方法成長的魔法師吧。"}, {"text": "現在說明一下煉獄巫師吧？煉獄巫師是…戰鬥的魔法師！哈哈，這是肯定的？不是說單純地用魔法進行攻擊。我們和一般魔法師不同，#b在短時間內連續使出攻擊魔法擊敗敵人#k。#b體力也很好#k。"}, {"text": "煉獄巫師使用魔法，但更接近戰士。#b也有很多輔助魔法，但也只是攻擊手段#k，站在其他人的前面用整個身體接受敵人的攻擊，還以相同攻擊的，最適合末日反抗軍的攻擊性魔法師，這就是煉獄巫師。"}, {"text": "有些人說這不像魔法師…那又怎樣？對我們來說目前急需的就是對付黑色翅膀的力量。怎麼樣？你是不是也需要這種力量？那麼就讓你成為煉獄巫師吧。來，如果願意請接受吧。"}], [{"text": "反抗者魔法师与普通魔法师截然不同。更多的血量、更多的增益、连续攻击的技能，让战斗法师在速度与力量上可与战士媲美！如果你想成为战斗法师，再去和 Brighton 谈谈。\r\n\r\n如果你想选别的职业，放弃任务去和别的转职教官谈吧。"}]];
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
