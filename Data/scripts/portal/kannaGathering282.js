function enter(pi) {
    var job = pi.getJobId();
    if (job != 4002 && job != 4200 && job != 4210 && job != 4211 && job != 4212 && job != 4213 && job != 4214) return false;
    if (pi.getMapId() != 874010017 || pi.isQuestCompleted(68534)) return false;
    if (!pi.isQuestCompleted(68533) || pi.getLevel() < 15) {
        pi.playerMessage(5, "先完成幸盛的训练，达到15级后再一起前往红叶冈。");
        return false;
    }
    pi.saveOrUpdateCharacterExtendValue("kannaGatheringEntered282", "1");
    pi.getPlayer().saveCharToDB();
    pi.openNpc(9402392, "KannaStory282");
    return true;
}
