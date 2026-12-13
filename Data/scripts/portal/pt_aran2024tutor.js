function enter(pi) {
    var routes = {
        "140090010": [36901, 140090011],
        "140090011": [36902, 140090012],
        "140090012": [36903, 140090013],
        "140090013": [36904, 140000000]
    };
    var route = routes[pi.getMapId()];
    if (!route) return false;
    if (pi.getQuestStatus(route[0]) != 2) {
        pi.playerMessage(5, "请先完成当前地图的教学任务。");
        return false;
    }
    pi.warp(route[1], 0);
    return true;
}
