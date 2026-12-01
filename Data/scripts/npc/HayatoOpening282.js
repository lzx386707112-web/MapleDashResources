var chapters = [
    [
        68500,
        "[劍豪]時期是戰國時代。",
        "時期是戰國時代，遠古眾神衰弱的日本隨著織田信長開拓的霸道之路迎向了混沌時代。",
        874010000
    ],
    [
        68501,
        "[劍豪]曉之陣",
        "戰國時代1575年，安倍晴明的最後一個後代松山紋櫻組成了反信長的組織「曉之陣」。",
        874010000
    ],
    [
        68502,
        "[劍豪]信長包圍網",
        "為了救出紋櫻公主後且阻止第六天魔王，曉之陣制定了誓死的作戰。",
        874010000
    ],
    [
        68503,
        "[劍豪]邁向本能寺",
        "終於在決定行動的當天。兩個信號彈劃開天空，元就進攻本能寺南門。",
        874010000
    ],
    [
        68504,
        "[劍豪]夜襲",
        "在本能寺東門與信玄下定決心的劍豪利用晴明的陰陽術照亮本能寺的天空當作信號，藉此展開了奇襲。",
        874010000
    ],
    [
        68505,
        "[劍豪]清晨的英雄",
        "劍豪在瞬間殲滅了本能寺東門的守備隊，並且開啟了東門。",
        874010000
    ],
    [
        68506,
        "[劍豪]宿敵",
        "突破東牆前進的信玄和劍豪遇到了明智光秀。",
        874010000
    ],
    [
        68507,
        "[劍豪]美濃的蝮蛇",
        "劍豪在本能寺大殿遇見了信長的正室濃姬。",
        874010000
    ],
    [
        68508,
        "[劍豪]白夜",
        "進入本能寺大殿的劍豪遇見了信長，但眼前卻突然出現耀眼的光芒，他就這樣失去了意識。",
        874010000
    ],
    [
        68509,
        "[劍豪]次元移動",
        "劍豪因耀眼的光芒與未知的力量影響而失去了意識，在時空與次元的縫隙中漂泊。",
        874010000
    ],
    [
        68510,
        "[劍豪]陌生丘陵",
        "劍豪在幸盛的呼喊聲中睜開雙眼。記憶與身體都還沒恢復的劍豪喝下幸盛給的藥水後恢復體力。",
        874010017
    ],
    [
        68511,
        "[劍豪]日本與「這邊」",
        "恢復體力的劍豪向紋櫻公主問候，幸盛說明了這段期間發生的事。幸盛說戰爭還沒結束，並且讓劍豪披上盔甲。",
        874010017
    ],
    [
        68512,
        "[劍豪]新的開始",
        "好不容易終於清醒了，織田軍發動了襲擊。",
        874010017
    ],
    [
        68513,
        "[劍豪]無法施力",
        "雖然只是短暫的戰鬥，但劍豪感覺到自己的力量正漸漸恢復中，幸盛指導他再次喚醒這段期間的訓練感。",
        874010017
    ],
    [
        68514,
        "[劍豪]群雄集結",
        "劍豪和幸盛為了去見紋櫻公主而前往楓葉丘陵，途中看見了元就和士兵遭到織田軍的忍者襲擊，然後就加入了戰鬥，之後和紋櫻公主短暫見了面。",
        874010019
    ],
    [
        68515,
        "[劍豪]正面突破",
        "劍豪奉紋櫻公主之命，再次突擊本能寺。",
        874010021
    ],
    [
        68516,
        "[劍豪]深入敵陣",
        "繼續戰鬥攻略本能寺。",
        874010023
    ]
];
var chapter = 0;

function isHayato() {
    var job = cm.getJobId();
    return job == 4001 || job == 4100 || job == 4110 || job == 4111 || job == 4112 || job == 4113;
}

function firstUnfinished() {
    for (var i = 0; i < chapters.length; i++) {
        if (!cm.isQuestCompleted(chapters[i][0])) return i;
    }
    return chapters.length;
}

function recover() {
    var player = cm.getPlayer();
    if (cm.getLevel() < 10) player.setLevel(10);
    player.updateHp(player.getCurrentMaxHp());
    player.updateMp(player.getCurrentMaxMp());
}

function firstJob() {
    if (cm.getLevel() < 10) cm.getPlayer().setLevel(10);
    if (cm.getJobId() != 4001) return;
    cm.changeJobById(4100);
    cm.resetStats();
    cm.getPlayer().gainSp(1);
}

function clearStoryItem() {
    var count = cm.itemQuantity(4037454);
    if (count > 0) cm.gainItem(4037454, -count);
}

function showChapter() {
    chapter = firstUnfinished();
    if (chapter == chapters.length) {
        firstJob();
        clearStoryItem();
        cm.getPlayer().saveCharToDB();
        cm.warp(807000000, 0);
        return;
    }
    var current = chapters[chapter];
    if (cm.getMapId() != current[3]) {
        cm.warp(current[3], 0);
        return;
    }
    if (!cm.isQuestStarted(current[0])) cm.forceStartQuest(current[0]);
    var message = "#e" + current[1] + "#n\r\n\r\n" + current[2];
    if (current[0] == 68500) {
        message += "\r\n\r\n此處以原任務文字推進開場故事，不重現戰鬥與過場演出。每次按下一步都會保存進度；中途離開會回到陌生丘陵，可找幸盛繼續。";
    }
    if (current[0] == 68512) {
        message += "\r\n\r\n文字劇情模式以確認這一段故事取代戰鬥及任務道具交付，不發放替代道具。";
    }
    if (current[0] == 68513) {
        message += "\r\n\r\n確認後恢復劍豪一轉身分。可在技能視窗使用一轉技能點學習三連斬。";
    }
    if (current[0] == 68514) {
        message += "\r\n\r\n文字劇情模式直接銜接這段故事，不要求練到15級，也不額外發放升級獎勵。";
    }
    if (current[0] == 68516) {
        message += "\r\n\r\n確認後離開開場劇情，前往可以自由行動的楓葉丘陵。";
    }
    cm.sendNext(message);
}

function start() {
    if (!isHayato()) {
        cm.sendOk("這段故事屬於劍豪。你可以使用地圖傳送門離開。");
        cm.dispose();
        return;
    }
    cm.saveOrUpdateCharacterExtendValue("hayatoOpeningPaused282", "0");
    showChapter();
}

function action(mode, type, selection) {
    if (mode != 1) {
        cm.saveOrUpdateCharacterExtendValue("hayatoOpeningPaused282", "1");
        cm.getPlayer().saveCharToDB();
        cm.warp(874010017, 0);
        return;
    }
    var current = chapters[chapter];
    if (!cm.isQuestCompleted(current[0])) {
        if (current[0] == 68510) recover();
        if (current[0] == 68512) clearStoryItem();
        if (current[0] == 68513) firstJob();
        cm.forceCompleteQuest(current[0]);
        if (current[0] <= 68509 || current[0] == 68511 || current[0] >= 68514) {
            cm.setQuestProgress(current[0], "end", "2");
        }
        cm.getPlayer().saveCharToDB();
    }
    showChapter();
}
