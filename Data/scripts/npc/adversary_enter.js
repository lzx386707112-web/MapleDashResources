var pending = false;
var choosingDestiny = false;
function start() {
    if (cm.getMapId() != 410007019 || cm.getEventInstance()) { cm.dispose(); return; }
    pending = true;
    cm.showBossSelectMenu(35);
}
function action(mode, type, selection) {
    if (!pending) return;
    var challenge = 0;
    var practiceChoice = false;
    if (choosingDestiny) {
        choosingDestiny = false;
        if (mode != 1 || selection < 0 || selection > 2) { pending = false; cm.dispose(); return; }
        challenge = selection == 0 ? 0 : 35880;
        practiceChoice = selection == 2;
        selection = 2;
    } else if (mode == 1 && selection == 2 && cm.getQuestStatus && cm.getQuestStatus(35880) == 1 && cm.getLevel() >= 275 && (!cm.getParty() || cm.getParty().getMembers().size() == 1)) {
        choosingDestiny = true;
        cm.sendSimple(cm.getQuestText(35880, 1) + "\r\n#L0#普通入场#l\r\n#L1#命运挑战#l\r\n#L2#命运挑战（练习）#l");
        return;
    }
    pending = false;
    if (mode != 1 || selection != 0 && selection != 1 && selection != 2 && selection != 4 || cm.getMapId() != 410007019 || cm.getEventInstance()) { cm.dispose(); return; }
    if (cm.getLevel() < 270) { cm.sendOk("等級不足，無法挑戰此難度。"); cm.dispose(); return; }
    var party = cm.getParty();
    if (challenge && (cm.getQuestStatus(challenge) != 1 || party && party.getMembers().size() != 1)) { cm.dispose(); return; }
    if (party && !cm.isLeader()) { cm.sendOk("請讓組隊長申請進入。"); cm.dispose(); return; }
    if (party) {
        var members = party.getMembers();
        if (members.size() < 1 || members.size() > 3) { cm.sendOk("需要一至三人的隊伍才能挑戰。"); cm.dispose(); return; }
        for (var i = 0; i < members.size(); i++) {
            var member = members.get(i);
            if (member.getMapId() != cm.getMapId() || member.getLevel() < 270) {
                cm.sendOk("請確認所有隊員都在此地圖，且符合等級要求。"); cm.dispose(); return;
            }
        }
    }
    var practice = challenge ? practiceChoice : cm.isBossPractice ? cm.isBossPractice() : false;
    var manager = cm.getEventManager("FirstAdversaryBattle282");
    var started = manager && (party ? manager.startInstance(party, cm.getMap(), selection, practice) : manager.startInstance(-1, cm.getPlayer(), cm.getPlayer(), selection, practice));
    if (cm.clearBossPractice) cm.clearBossPractice();
    if (started && challenge) cm.markDestinyChallenge(challenge);
    if (!started) { cm.sendOk("現在無法進入，請稍後再試。"); cm.dispose(); return; }
    cm.dispose();
}
