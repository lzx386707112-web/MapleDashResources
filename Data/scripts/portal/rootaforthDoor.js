var pending = false;
function enter(pi) {
    if (pi.getMapId() != 105200000 || pi.getEventInstance()) return false;
    pending = true;
    pi.showRootAbyssBossMenu(7);
    return true;
}
function action(mode, type, selection) {
    if (!pending) return;
    pending = false;
    if (mode != 1 || (selection != 1 && selection != 3) || pi.getMapId() != 105200000 || pi.getEventInstance()) { pi.dispose(); return; }
    if (pi.getLevel() < (selection == 3 ? 180 : 125)) { pi.sendOk("等級不足，無法挑戰此難度。"); pi.dispose(); return; }
    if (pi.getQuestStatus(30007) != 2) { pi.sendOk("請先完成[露塔必思]任務。"); pi.dispose(); return; }
    if (!pi.haveItem(4033611, 1)) { pi.sendOk("需要持有#i4033611# #t4033611#才能進入。"); pi.dispose(); return; }
    var manager = pi.getEventManager("RootAbyss282Vellum" + (selection == 3 ? "Chaos" : "Normal"));
    if (!manager || !manager.startInstance(pi.getPlayer())) { pi.sendOk("現在無法進入，請稍後再試。"); pi.dispose(); return; }
    pi.gainItem(4033611, -1);
    pi.dispose();
}
