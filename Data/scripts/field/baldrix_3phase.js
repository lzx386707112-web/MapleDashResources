var SPAWN = {
    410014900: [-2, -23],
    410016000: [-2, -23]
};

let event = stage.getEvent();
if (event != null) {
    let id = map.getId();
    let point = SPAWN[id];
    if (point != null) {
        let key = "spawned_" + id;
        if (event.getVariable(key) == null) {
            event.setVariable(key, true);
            let mobId = parseInt(event.getVariable("boss3"));
            let mob = map.makeMob(mobId);
            map.spawnMob(mob, point[0], point[1]);
            map.startEvent();
        }
    }
}
