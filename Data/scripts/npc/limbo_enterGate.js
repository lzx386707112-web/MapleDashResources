// 林波入口大門 [3006558]：開啟難度選擇窗（普通/困難），確認後啟動林波事件。
var pending = false;
function start() {
    if (cm.getMapId() != 410007601 || cm.getEventInstance()) { cm.dispose(); return; }
    pending = true;
    cm.showBossSelectMenu(33);
}
function action(mode, type, selection) {
    if (!pending) return;
    pending = false;
    if (mode != 1 || (selection != 1 && selection != 2) || cm.getMapId() != 410007601 || cm.getEventInstance()) { cm.dispose(); return; }
    if (cm.getLevel() < 285) { cm.sendOk("等級不足，無法挑戰此難度。"); cm.dispose(); return; }
    var party = cm.getParty();
    if (party && !cm.isLeader()) { cm.sendOk("請讓組隊長申請進入。"); cm.dispose(); return; }
    if (party) {
        var members = party.getMembers();
        if (members.size() < 1 || members.size() > 3) { cm.sendOk("需要一至三人的隊伍才能挑戰。"); cm.dispose(); return; }
        for (var i = 0; i < members.size(); i++) {
            var member = members.get(i);
            if (member.getMapId() != cm.getMapId() || member.getLevel() < 285) {
                cm.sendOk("請確認所有隊員都在此地圖，且符合等級要求。"); cm.dispose(); return;
            }
        }
    }
    var practice = cm.isBossPractice ? cm.isBossPractice() : false;
    var started = cm.startLimboBattle(selection - 1, practice);
    if (cm.clearBossPractice) cm.clearBossPractice();
    if (!started) { cm.sendOk("現在無法進入，請稍後再試。"); cm.dispose(); return; }
    cm.dispose();
}
