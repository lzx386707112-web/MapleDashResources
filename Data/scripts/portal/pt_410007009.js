var routes = {"410007009":{"map":410007010,"portal":"west00","level":270,"quest":38313}};
function enter(pi) {
    var route = routes[pi.getMapId()];
    if (!route) return false;
    if (route.level > 0 && pi.getLevel() < route.level) { pi.playerMessage(5, "等级不足，无法前往该地区。"); return false; }
    if (route.quest > 0 && pi.getQuestStatus(route.quest) != 2) { pi.playerMessage(5, "请先完成该地区的前置任务。"); return false; }
    pi.warp(route.map, route.portal);
    return true;
}
