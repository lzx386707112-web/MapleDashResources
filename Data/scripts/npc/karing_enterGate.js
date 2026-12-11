var pending = false;
function start() {
    if (cm.getMapId() != 410007025 || cm.getEventInstance()) { cm.dispose(); return; }
    pending = true;
    cm.showBossSelectMenu(31);
}
function action(mode, type, selection) {
    if (!pending) return;
    pending = false;
    if (mode != 1 || selection != 0 && selection != 1 && selection != 2 && selection != 4 || cm.getMapId() != 410007025 || cm.getEventInstance()) { cm.dispose(); return; }
    if (cm.getLevel() < 275) { cm.sendOk("等級不足，無法挑戰此難度。"); cm.dispose(); return; }
    var party = cm.getParty();
    if (party && !cm.isLeader()) { cm.sendOk("請讓組隊長申請進入。"); cm.dispose(); return; }
    if (party) {
        var members = party.getMembers();
        if (members.size() < 1 || members.size() > 6) { cm.sendOk("需要一至六人的隊伍才能挑戰。"); cm.dispose(); return; }
        for (var i = 0; i < members.size(); i++) {
            var member = members.get(i);
            if (member.getMapId() != cm.getMapId() || member.getLevel() < 275) {
                cm.sendOk("請確認所有隊員都在此地圖，且符合等級要求。"); cm.dispose(); return;
            }
        }
    }
    var manager = cm.getEventManager("KalingBattle282");
    var started = manager && (party ? manager.startInstance(party, cm.getMap(), selection) : manager.startInstance(-1, cm.getPlayer(), cm.getPlayer(), selection));
    if (!started) { cm.sendOk("現在無法進入，請稍後再試。"); cm.dispose(); return; }
    cm.dispose();
}
