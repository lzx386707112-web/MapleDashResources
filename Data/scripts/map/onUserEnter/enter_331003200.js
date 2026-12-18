function start(ms) {
    if (ms.getMapId() != 331003200) return;
    if (!ms.getMap().containsNPC(1531067)) ms.spawnNpc(1531067, 699, 47);
    for (var i = 0; i < 5; i++) {
        ms.spawnMonster(2700303, 250, 57);
        ms.spawnMonster(2700304, 300, 57);
        ms.spawnMonster(2700305, 350, 57);
    }
    ms.playSound("Sound/Field.img/flowervioleta/wink");
}
