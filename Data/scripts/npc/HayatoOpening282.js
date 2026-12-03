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
        874010001
    ],
    [
        68502,
        "[劍豪]信長包圍網",
        "為了救出紋櫻公主後且阻止第六天魔王，曉之陣制定了誓死的作戰。",
        874010002
    ],
    [
        68503,
        "[劍豪]邁向本能寺",
        "終於在決定行動的當天。兩個信號彈劃開天空，元就進攻本能寺南門。",
        874010003
    ],
    [
        68504,
        "[劍豪]夜襲",
        "在本能寺東門與信玄下定決心的劍豪利用晴明的陰陽術照亮本能寺的天空當作信號，藉此展開了奇襲。",
        874010010
    ],
    [
        68505,
        "[劍豪]清晨的英雄",
        "劍豪在瞬間殲滅了本能寺東門的守備隊，並且開啟了東門。",
        874010011
    ],
    [
        68506,
        "[劍豪]宿敵",
        "突破東牆前進的信玄和劍豪遇到了明智光秀。",
        874010013
    ],
    [
        68507,
        "[劍豪]美濃的蝮蛇",
        "劍豪在本能寺大殿遇見了信長的正室濃姬。",
        874010015
    ],
    [
        68508,
        "[劍豪]白夜",
        "進入本能寺大殿的劍豪遇見了信長，但眼前卻突然出現耀眼的光芒，他就這樣失去了意識。",
        874010015
    ],
    [
        68509,
        "[劍豪]次元移動",
        "劍豪因耀眼的光芒與未知的力量影響而失去了意識，在時空與次元的縫隙中漂泊。",
        874010016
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
    ]
];
var chapter = 0;
var page = 0;
var pages = [];
var waitingForEquipment = false;
var closing = false;
var offerExit = false;

function isHayato() {
    var job = cm.getJobId();
    return job == 4001 || job == 4100 || job == 4110 || job == 4111 || job == 4112 || job == 4113;
}

function preparePrologue() {
    if (!isHayato() || cm.getCharacterExtendValue("hayatoOpeningRepair282") == "1") return;
    var originalVersion = cm.getCharacterExtendValue("hayatoPrologueVersion282");
    var legacyPrologue = cm.isQuestCompleted(68500) && (originalVersion != "2" ||
        (cm.isQuestCompleted(68505) && cm.getQuestProgress(68505, "gateCleared") != "1"));
    var legacyOpening = cm.isQuestCompleted(68512) && cm.getQuestProgress(68512, "battleCleared") != "1";
    if (legacyPrologue || legacyOpening) {
        var Quest = Java.type("org.gms.server.quest.Quest");
        if (legacyPrologue) {
            for (var id = 68500; id <= 68509; id++) Quest.getInstance(id).reset(cm.getPlayer());
        }
        if (legacyOpening) {
            for (var next = 68510; next <= 68513; next++) Quest.getInstance(next).reset(cm.getPlayer());
        }
        cm.saveOrUpdateCharacterExtendValue("hayatoOpeningPage282", "");
    }
    cm.saveOrUpdateCharacterExtendValue("hayatoPrologueVersion282", "2");
    cm.saveOrUpdateCharacterExtendValue("hayatoOpeningRepair282", "1");
    save();
}

function firstUnfinished() {
    for (var i = 0; i < chapters.length; i++) {
        if (!cm.isQuestCompleted(chapters[i][0])) return i;
    }
    return chapters.length;
}

function save() {
    cm.getPlayer().saveCharToDB();
}

function firstJob() {
    if (cm.getJobId() != 4001) return;
    cm.changeJobById(4100);
    cm.resetStats();
    cm.getPlayer().gainSp(1);
}

function equipment() {
    return cm.getQuestRequiredEquips(68511);
}

function equipmentText() {
    var items = equipment();
    var message = "幸盛：請先打開裝備欄，親自穿上以下裝備，再來找我。";
    for (var i = 0; i < items.length; i++) {
        message += "\r\n#i" + items[i] + "# #t" + items[i] + "#";
    }
    return message;
}

function equipped() {
    var items = equipment();
    if (items.length == 0) return false;
    for (var i = 0; i < items.length; i++) {
        if (!cm.getPlayer().haveItemEquipped(items[i])) return false;
    }
    return true;
}

function issueEquipment() {
    if (cm.getCharacterExtendValue("hayatoOpeningEquipment282") == "1") return true;
    var items = equipment();
    var missing = [];
    for (var i = 0; i < items.length; i++) {
        if (!cm.haveItemWithId(items[i], true)) missing.push(items[i]);
    }
    if (items.length == 0 || !cm.canHoldAll(missing)) {
        cm.sendOk("幸盛：請先在裝備背包騰出足夠的空位，再來領取裝備。");
        cm.dispose();
        return false;
    }
    for (var j = 0; j < missing.length; j++) cm.gainItem(missing[j], 1);
    cm.saveOrUpdateCharacterExtendValue("hayatoOpeningEquipment282", "1");
    save();
    return true;
}

function dialogPages(current) {
    if (current[0] == 68510) return [
        "幸盛：醒醒！你聽得見我的聲音嗎？",
        "#h #在幸盛的呼喊聲中睜開雙眼。記憶與身體都還沒恢復，眼前卻是一座陌生的丘陵。",
        "幸盛遞來了藥水。\r\n\r\n喝下藥水，先恢復體力吧。"
    ];
    if (current[0] == 68511) return [
        "幸盛：我是共同參加本能寺攻略戰的尼子家家臣，我名為山中幸盛。",
        "恢復體力後，劍豪向紋櫻公主問候。幸盛說明了這段期間發生的事。",
        "幸盛：戰爭還沒結束。先披上盔甲，做好準備吧。"
    ];
    if (current[0] == 68512) return [
        "好不容易終於清醒了，織田軍卻發動了襲擊。",
        "幸盛：擊退眼前的織田軍偵查兵，拾取他們留下的#b#t4037454##k，再帶回來交給我。\r\n\r\n準備好了就出發吧。"
    ];
    if (current[0] == 68513) return [
        "雖然只是短暫的戰鬥，但劍豪感覺到自己的力量正漸漸恢復中。",
        "幸盛：兩個世界的法則並不相同，我們還無法完全發揮原本的力量。\r\n\r\n重新喚醒訓練的感覺，適應這個世界吧。",
        "確認後完成劍豪一轉，並前往楓葉丘陵。"
    ];
    if (current[0] == 68505) return [
        "信玄：東門守備隊擋住了去路。擊退五名守兵，我們才能開門前進。",
        cm.getQuestProgress(68505, "gateCleared") == "1"
            ? "東門守備隊已被擊退。現在打開東門，與信玄一同前往內院。"
            : "準備好後進入東門戰場。中途離開或倒下可以重新挑戰，完成戰鬥前不會推進劇情。"
    ];
    if (current[0] == 68506) return ["信玄與劍豪突破東門，在內院遇見明智光秀。", "光秀：你們來晚了。儀式已經開始。\r\n信玄：這裡交給我，快去大殿救公主！"];
    if (current[0] == 68507) return ["濃姬擋在大殿入口。\r\n濃姬：再往前走，你將無法回頭。", "劍豪握緊刀柄，穿過大殿入口，繼續尋找紋櫻公主。"];
    if (current[0] == 68508) return ["大殿深處，信長啟動了儀式。劍豪朝紋櫻公主奔去。", "耀眼的白光吞沒大殿。劍豪失去了意識。"];
    if (current[0] == 68509) return ["劍豪在時空與次元的縫隙中漂泊。", "遠處傳來呼喊聲。循著那個聲音，離開這片意識的縫隙……"];
    return [current[2], "確認後前往下一個場景。"];
}

function showPage() {
    var current = chapters[chapter];
    cm.saveOrUpdateCharacterExtendValue("hayatoOpeningPage282", current[0] + ":" + page);
    save();
    var message = "#e" + current[1] + "#n\r\n\r\n" + pages[page];
    if (page > 0) cm.sendNextPrev(message);
    else cm.sendNext(message + (current[0] <= 68509 ? "\r\n\r\n中斷後可從進行中的任務列表繼續。" : ""));
}

function showChapter() {
    chapter = firstUnfinished();
    if (chapter == chapters.length) {
        if (cm.getMapId() >= 874010000 && cm.getMapId() <= 874010017) {
            cm.warp(807000000, 0);
            save();
        } else cm.dispose();
        return;
    }
    var current = chapters[chapter];
    if (current[0] >= 68510 && cm.getLevel() < 10) {
        cm.getPlayer().setLevel(10);
        save();
    }
    if (cm.getMapId() != current[3] && !(current[0] == 68512 && cm.getMapId() == 874010300)) {
        cm.warp(current[3], 0);
        save();
        return;
    }
    var wasStarted = cm.isQuestStarted(current[0]);
    if (!wasStarted) cm.forceStartQuest(current[0]);
    waitingForEquipment = current[0] == 68511 && cm.getCharacterExtendValue("hayatoOpeningEquipment282") == "1";
    if (waitingForEquipment) {
        if (equipped()) cm.sendNext("幸盛：裝備已經穿戴齊全了。準備好就繼續吧。");
        else { closing = true; cm.sendOk(equipmentText()); }
        return;
    }
    pages = dialogPages(current);
    if (current[0] == 68512 && cm.getMapId() == 874010017 && wasStarted) {
        pages = ["幸盛：準備好迎戰了嗎？擊退五名偵查兵，拾取偵查日誌後回來找我。確認後前往戰鬥。"];
    }
    if (current[0] == 68512 && cm.getMapId() == 874010300) {
        closing = true;
        if (cm.getQuestProgress(68512, "battleCleared") == "1" && cm.haveItem(4037454, 1)) {
            closing = false;
            pages = ["幸盛：辛苦了！把#b#t4037454##k交給我吧。"];
        } else {
            offerExit = true;
            cm.sendSimple("幸盛：先擊退所有偵查兵，再拾取地上的#b#t4037454##k，拿到後回來找我。\r\n\r\n#L0#繼續戰鬥#l\r\n#L1#先離開，稍後重新挑戰#l");
            return;
        }
    }
    var saved = cm.getCharacterExtendValue("hayatoOpeningPage282");
    var parts = saved ? saved.split(":") : [];
    page = parts.length == 2 && parts[0] == "" + current[0] ? parseInt(parts[1], 10) : 0;
    if (!(page >= 0 && page < pages.length)) page = 0;
    showPage();
}

function startBattle() {
    var instance = cm.getPlayer().getEventInstance();
    if (instance && instance.getProperty("hayatoOpening282") == "1") {
        cm.warp(874010300, 0);
        save();
        cm.dispose();
        return;
    }
    if (instance) {
        cm.sendOk("請先離開目前的活動，再來開始戰鬥。");
        cm.dispose();
        return;
    }
    var manager = cm.getEventManager("HayatoOpening282");
    if (!manager || !manager.startInstance(cm.getPlayer())) {
        cm.sendOk("目前無法進入戰鬥，請稍後再試。");
        cm.dispose();
        return;
    }
    save();
    cm.dispose();
}

function completeChapter() {
    var id = chapters[chapter][0];
    if (id <= 68509 && cm.getMapId() != chapters[chapter][3]) {
        cm.dispose();
        return;
    }
    if (id == 68505 && cm.getQuestProgress(68505, "gateCleared") != "1") {
        var active = cm.getPlayer().getEventInstance();
        if (active) {
            cm.sendOk("請先離開目前的活動，再重新挑戰東門守備隊。");
            cm.dispose();
            return;
        }
        var gate = cm.getEventManager("HayatoPrologue282");
        if (!gate || !gate.startInstance(cm.getPlayer())) cm.sendOk("暫時無法進入東門戰場，請稍後重試。");
        save();
        cm.dispose();
        return;
    }
    if (id == 68511) {
        if (!issueEquipment()) return;
        if (!equipped()) {
            closing = true;
            cm.sendOk(equipmentText());
            return;
        }
    }
    if (id == 68512) {
        if (cm.getMapId() != 874010300) {
            startBattle();
            return;
        }
        if (cm.getQuestProgress(68512, "battleCleared") != "1" || !cm.haveItem(4037454, 1)) {
            cm.dispose();
            return;
        }
        cm.gainItem(4037454, -1);
    }
    if (id == 68510) {
        cm.getPlayer().updateHp(cm.getPlayer().getCurrentMaxHp());
        cm.getPlayer().updateMp(cm.getPlayer().getCurrentMaxMp());
    }
    if (id == 68513) firstJob();
    cm.forceCompleteQuest(id);
    if (id == 68509) cm.setQuestProgress(68500, "end", "2");
    if (id == 68511) cm.setQuestProgress(68511, "end", "2");
    cm.saveOrUpdateCharacterExtendValue("hayatoOpeningPage282", "");
    save();
    if (id == 68512) {
        var instance = cm.getPlayer().getEventInstance();
        if (instance && instance.getProperty("hayatoOpening282") == "1") {
            instance.unregisterPlayer(cm.getPlayer());
            instance.dispose();
        }
        cm.warp(874010017, 0);
        save();
        return;
    }
    if (id == 68513) {
        cm.warp(807000000, 0);
        save();
        return;
    }
    if (id >= 68510) {
        cm.dispose();
        return;
    }
    if (id == 68509) {
        if (cm.getLevel() < 10) cm.getPlayer().setLevel(10);
        cm.saveOrUpdateCharacterExtendValue("hayatoOpeningAuto282", "1");
        cm.warp(874010017, 0);
        save();
        return;
    }
    cm.saveOrUpdateCharacterExtendValue("hayatoOpeningAuto282", "1");
    if (chapters[chapter + 1][3] == cm.getMapId()) showChapter();
    else {
        cm.warp(chapters[chapter + 1][3], 0);
        save();
    }
}

function start() {
    if (!isHayato()) {
        cm.dispose();
        return;
    }
    preparePrologue();
    cm.saveOrUpdateCharacterExtendValue("hayatoOpeningPaused282", "0");
    showChapter();
}

function action(mode, type, selection) {
    if (mode < 0) {
        cm.saveOrUpdateCharacterExtendValue("hayatoOpeningPaused282", "1");
        save();
        cm.dispose();
        return;
    }
    if (offerExit && mode == 1 && selection == 1) {
        var instance = cm.getPlayer().getEventInstance();
        if (instance && instance.getProperty("hayatoOpening282") == "1") {
            instance.unregisterPlayer(cm.getPlayer());
            instance.dispose();
        }
        cm.warp(874010017, 0);
        save();
        return;
    }
    if (closing) {
        cm.dispose();
        return;
    }
    if (waitingForEquipment) {
        if (mode == 1) completeChapter();
        else cm.dispose();
        return;
    }
    if (mode == 0) {
        if (page > 0) page--;
        showPage();
        return;
    }
    if (mode != 1) return;
    if (page + 1 < pages.length) {
        page++;
        showPage();
        return;
    }
    completeChapter();
}

