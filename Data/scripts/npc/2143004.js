const ExpeditionType = Java.type('org.gms.server.expeditions.ExpeditionType');
var exped = ExpeditionType.CYGNUS;
var choosingDifficulty = false;
var confirmingExit = false;

function start() {
    var player = cm.getPlayer();
    var mapId = player.getMapId();
    if (mapId == 271040100 || mapId == 271041100) {
        confirmingExit = true;
        cm.sendYesNo("要离开希纳斯殿堂吗？");
        return;
    }
    if (mapId != 271040000) {
        cm.dispose();
        return;
    }
    var expedition = cm.getExpedition(exped);
    if (expedition != null && expedition.isInProgress()) {
        var names = ["CygnusEasyBattle", "CygnusBattle"];
        var instance = null;
        for (var i = 0; i < names.length; i++) {
            var manager = cm.getEventManager(names[i]);
            if (manager != null) {
                instance = manager.getInstance(names[i] + player.getClient().getChannel());
                if (instance != null) break;
            }
        }
        if (expedition.contains(player) && instance != null && instance.getIntProperty("canJoin") == 1) {
            instance.registerPlayer(player);
        } else {
            cm.sendOk("希纳斯远征正在进行中，请稍后再试。");
        }
        cm.dispose();
        return;
    }
    if (expedition != null && !expedition.isLeader(player)) {
        cm.sendOk(expedition.contains(player) ? "你已加入希纳斯远征，请等待队长选择难度并开启战斗。" : expedition.addMember(player));
        cm.dispose();
        return;
    }
    choosingDifficulty = true;
    cm.sendSimple("请选择希纳斯的挑战难度：#b\r\n#L0#简单#l\r\n#L1#普通#l");
}

function action(mode, type, selection) {
    var player = cm.getPlayer();
    if (!choosingDifficulty) {
        if (confirmingExit && mode == 1 && (player.getMapId() == 271040100 || player.getMapId() == 271041100)) {
            cm.warp(271040000, 0);
        }
        confirmingExit = false;
        cm.dispose();
        return;
    }
    choosingDifficulty = false;
    if (mode != 1 || (selection != 0 && selection != 1) || player.getMapId() != 271040000) {
        cm.dispose();
        return;
    }
    var em = cm.getEventManager(selection == 0 ? "CygnusEasyBattle" : "CygnusBattle");
    if (em == null) {
        cm.sendOk("希纳斯远征暂时无法开启，请稍后重试。");
        cm.dispose();
        return;
    }
    var expedition = cm.getExpedition(exped);
    if (expedition == null) {
        if (cm.createExpedition(exped) != 0) {
            cm.sendOk("创建希纳斯远征失败，请稍后重试。");
            cm.dispose();
            return;
        }
        expedition = cm.getExpedition(exped);
    }
    if (expedition == null || !expedition.isLeader(player) || expedition.isInProgress()) {
        cm.sendOk("请由远征队长选择难度并开启战斗。");
        cm.dispose();
        return;
    }
    em.setProperty("leader", player.getName());
    em.setProperty("channel", player.getClient().getChannel());
    if (!em.startInstance(expedition)) {
        cm.sendOk("希纳斯远征正在进行中，请稍后再试。");
    }
    cm.dispose();
}
