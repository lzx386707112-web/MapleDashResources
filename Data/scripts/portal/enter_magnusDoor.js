var pending = false;
function enter(pi) {
    if (pi.getMapId() != 401060000 || pi.getEventInstance()) return false;
    pending = true;
    pi.showBossSelectMenu(10);
    return true;
}
function action(mode, type, selection) {
    if (!pending) return;
    pending = false;
    if (mode != 1 || selection < 0 || selection > 2 || pi.getMapId() != 401060000 || pi.getEventInstance()) { pi.dispose(); return; }
    var levels = [115, 155, 175];
    if (pi.getLevel() < levels[selection]) { pi.sendOk("等級不足，無法挑戰此難度。"); pi.dispose(); return; }
    var party = pi.getParty();
    if (party && !pi.isLeader()) { pi.sendOk("請讓組隊長申請進入。"); pi.dispose(); return; }
    if (party) {
        var members = party.getMembers();
        if (members.size() > 6) { pi.sendOk("最多六人可以一起挑戰。"); pi.dispose(); return; }
        for (var i = 0; i < members.size(); i++) {
            var member = members.get(i);
            if (member.getMapId() != pi.getMapId() || member.getLevel() < levels[selection]) {
                pi.sendOk("請確認所有隊員都在此地圖，且符合等級要求。"); pi.dispose(); return;
            }
        }
    }
    var manager = pi.getEventManager("MagnusBattle282");
    var started = manager && (party ? manager.startInstance(party, pi.getMap(), selection) : manager.startInstance(-1, pi.getPlayer(), pi.getPlayer(), selection));
    if (!started) { pi.sendOk("現在無法進入，請稍後再試。"); pi.dispose(); return; }
    pi.dispose();
}
