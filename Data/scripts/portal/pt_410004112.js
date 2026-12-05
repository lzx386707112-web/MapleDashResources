function enter(pi) {
    if (pi.getMapId() != 410004112 || pi.getQuestStatus(36837) != 1 || !pi.hasQuestNpcSpeechProgress(36837)) return false;
    pi.warp(104000010, 0);
    return true;
}
