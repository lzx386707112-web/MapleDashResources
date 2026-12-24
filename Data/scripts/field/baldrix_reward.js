var CRYSTAL = {
    410015000: 8881624,
    410016100: 8881674
};

let event = stage.getEvent();
if (event != null) {
    let id = map.getId();
    let mobId = CRYSTAL[id];
    if (mobId != null) {
        let key = "reward_" + id;
        if (event.getVariable(key) == null) {
            event.setVariable(key, true);
            let mob = map.makeMob(mobId);
            map.spawnMob(mob, -89, 498);
        }
    }
}
