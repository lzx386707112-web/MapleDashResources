var status = -1;

function start() { status = -1; action(1, 0, 0); }

function action(mode, type, selection) {
    if (mode != 1) { cm.dispose(); return; }
    status++;
    var eim = cm.getEventInstance();
    if (eim == null) {
        cm.sendOk("当前没有正在进行的航海。");
        cm.dispose();
        return;
    }
    if (status == 0) {
        var wave = eim.getIntProperty("wave");
        var remaining = cm.getPlayer().getMap().countMonsters();
        var routeName = eim.getProperty("routeName");
        var fighting = eim.getIntProperty("hordeActive") != 0;
        var seconds = Math.max(0, Math.ceil(eim.getTimeLeft() / 1000));
        var text = "#e航海状态#n\r\n航线：#b" + routeName + "#k\r\n";
        if (eim.getIntProperty("finished") != 0) {
            text += eim.getIntProperty("result") > 0 ? "状态：#b已安全到港#k\r\n" : "状态：#r航行失败#k\r\n";
        } else if (!fighting) {
            text += "状态：#b航行中#k\r\n已完成 " + wave + " 波。\r\n波次间隔 " + (eim.getIntProperty("sailingInterval") / 1000) + " 秒。\r\n剩余航程：" + seconds + " 秒\r\n";
        } else {
            text += "进度：第 " + wave + " 波\r\n剩余怪物：#r" + remaining + "#k\r\n本波剩余时间：" + seconds + " 秒\r\n";
        }
        text += "\r\n#L0##b离开本次航海#k#l";
        cm.sendSimple(text, "commerci:sea", { route: routeName, wave: wave, remaining: remaining, fighting: fighting,
            seconds: seconds, tier: eim.getIntProperty("vesselTier"), level: eim.getIntProperty("vesselLevel") });
        return;
    }
    if (selection == 0) eim.exitPlayer(cm.getPlayer());
    cm.dispose();
}
