var ROUTES = {410014300: 410014100, 410015400: 410015200};
function enter(pi) {
    var target = ROUTES[pi.getMapId()];
    if (!target) return false;
    pi.playPortalSound();
    pi.warp(target, "sp");
    return true;
}
