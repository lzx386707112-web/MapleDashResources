var ROUTES = {410014100: 410014200, 410015200: 410015300};
function enter(pi) {
    var target = ROUTES[pi.getMapId()];
    if (!target) return false;
    pi.playPortalSound();
    pi.warp(target, "sp");
    return true;
}
