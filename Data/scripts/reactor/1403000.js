function act() {
    if (rm.getMap().getId() != 140090013) return;
    var materials = [4037290, 4037291];
    for (var i = 0; i < materials.length; i++) {
        if (rm.needsQuestItem(36904, materials[i])) {
            rm.dropQuestItem(36904, materials[i]);
            return;
        }
    }
}
