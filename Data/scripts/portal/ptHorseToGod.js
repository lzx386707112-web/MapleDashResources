var ROUTES = {410014200: 410014300, 410015300: 410015400};
function enter(pi) {
    var target = ROUTES[pi.getMapId()];
    if (!target) return false;
    pi.playPortalSound();
    pi.warp(target, "sp");
    return true;
}
