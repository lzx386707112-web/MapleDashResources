var questId = 23011;
var sourceJob = 3000;
var targetJob = 3200;
var speeches = {"0": ["呵呵…不是在街上而是在本部這樣見面真是高興啊。要不再自我介紹一下？我是末日反抗軍的魔法師教育教官#p2151001#。為了隱藏身分做著不符合性格的事情真是難受死了。煉獄巫師竟然是美化人員，像話嗎？", "聽說過#b煉獄巫師#k嗎？恩，肯定沒有吧。這是當然的啊。魔法師一般是發出咒語使用魔法的人。如果不是像城市這樣的特殊情況，不會有用這麼不正常的方法成長的魔法師吧。", "現在說明一下煉獄巫師吧？煉獄巫師是…戰鬥的魔法師！哈哈，這是肯定的？不是說單純地用魔法進行攻擊。我們和一般魔法師不同，#b在短時間內連續使出攻擊魔法擊敗敵人#k。#b體力也很好#k。", "煉獄巫師使用魔法，但更接近戰士。#b也有很多輔助魔法，但也只是攻擊手段#k，站在其他人的前面用整個身體接受敵人的攻擊，還以相同攻擊的，最適合末日反抗軍的攻擊性魔法師，這就是煉獄巫師。", "有些人說這不像魔法師…那又怎樣？對我們來說目前急需的就是對付黑色翅膀的力量。怎麼樣？你是不是也需要這種力量？那麼就讓你成為煉獄巫師吧。來，如果願意請接受吧。"], "1": ["末日反抗軍的法師跟一般的法師非常不一樣。透過更多的體力、更多樣化的Buff、以及連續攻擊，可進行接近戰士的快速與強力戰鬥的#b法師，煉獄巫師#k！如果想轉職為煉獄巫師，再次和#p2151001#說話吧。\r\n\r\n#b如果想轉職為非煉獄巫師的職業，放棄任務後，請和其他轉職官說話。#k\r\n"]};
var accepted = ["呵呵…不是因為太帥，才先答應的吧？再考慮考慮吧。強大需要付出相對的代價。煉獄巫師也一樣。需要短距離攻擊和複雜的控制。這樣也要成為煉獄巫師嗎？再想想後找我吧。"];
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
