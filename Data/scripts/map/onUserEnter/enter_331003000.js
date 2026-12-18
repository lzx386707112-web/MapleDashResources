function start(ms) {
    if (ms.getMapId() != 331003000) return;
    if (!ms.getMap().containsNPC(1531064)) ms.spawnNpc(1531064, 416, 47);
    ms.playSound("Sound/Field.img/flowervioleta/wink");
}
