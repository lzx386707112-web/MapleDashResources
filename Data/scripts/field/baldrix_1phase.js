var SPAWN = {
    410014100: [-43, 13, 0],
    410014200: [-2, -23, 1],
    410014300: [-2, -23, 2],
    410015200: [-43, 13, 0],
    410015300: [-2, -23, 1],
    410015400: [-2, -23, 2]
};

let event = stage.getEvent();
if (event != null) {
    let id = map.getId();
    let point = SPAWN[id];
    if (point != null) {
        let key = "spawned_" + id;
        if (event.getVariable(key) == null) {
            event.setVariable(key, true);
            let mobId = parseInt(event.getVariable("boss1")) + point[2] * 2;
            let mob = map.makeMob(mobId);
            map.spawnMob(mob, point[0], point[1]);
            map.startEvent();
        }
    }
}
