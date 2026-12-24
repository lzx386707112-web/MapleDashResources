var SPAWN = {
    410014500: [-2, -23, 0],
    410014600: [-2, -23, 1],
    410014700: [-2, -23, 2],
    410015600: [-2, -23, 0],
    410015700: [-2, -23, 1],
    410015800: [-2, -23, 2]
};

let event = stage.getEvent();
if (event != null) {
    let id = map.getId();
    let point = SPAWN[id];
    if (point != null) {
        let key = "spawned_" + id;
        if (event.getVariable(key) == null) {
            event.setVariable(key, true);
            let mobId = parseInt(event.getVariable("boss2")) + point[2] * 2;
            let mob = map.makeMob(mobId);
            map.spawnMob(mob, point[0], point[1]);
            map.startEvent();
        }
    }
}
