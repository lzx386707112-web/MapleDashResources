var pending = false;
function enter(pi) {
    if (pi.getMapId() != 105300303 || pi.getEventInstance()) return false;
    pending = true;
    pi.showBossSelectMenu(15);
    return true;
}
function action(mode, type, selection) {
    if (!pending) return;
    pending = false;
    if (mode != 1 || (selection != 1 && selection != 2) || pi.getMapId() != 105300303) {
        pi.dispose();
        return;
    }
    if (pi.getLevel() < 190) {
        pi.sendOk("等級不足，無法挑戰此難度。");
        pi.dispose();
        return;
    }
    pi.warp(selection == 1 ? 350160200 : 350160100, 0);
    pi.dispose();
}
