function start(ms) {
    if (ms.getMapId() != 331003100) return;
    if (!ms.getMap().containsNPC(1531065)) ms.spawnNpc(1531065, 373, 47);
    if (!ms.getMap().containsNPC(1531066)) ms.spawnNpc(1531066, 680, 47);
    for (var x = 250; x <= 270; x += 10) ms.spawnMonster(2700303, x, 57);
    for (var x = 280; x <= 300; x += 10) ms.spawnMonster(2700304, x, 57);
    for (var x = 310; x <= 340; x += 10) ms.spawnMonster(2700305, x, 57);
    ms.playSound("Sound/Field.img/flowervioleta/wink");
}
