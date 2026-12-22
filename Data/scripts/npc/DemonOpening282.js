var page = 0;
var lines = [
    "軍團長！您去哪裡了？我還以為阿卡伊農真的對您出手了……",
    "最近這裡的氣氛很奇怪。您制服了時間神殿的女神，阿卡伊農一直對您懷恨在心。他只是弄瞎了女神的眼睛，卻仍然認為所有功勞都應該歸他……真是愚蠢。"
];
function start() {
    if (cm.getMapId() != 927000000 || cm.getJobId() != 3001) { cm.dispose(); return; }
    page = 0;
    cm.sendNext(lines[page]);
}
function action(mode, type, selection) {
    if (mode != 1 || cm.getMapId() != 927000000 || cm.getJobId() != 3001) { cm.dispose(); return; }
    page++;
    if (page < lines.length) cm.sendNext(lines[page]);
    else if (page == lines.length) cm.sendYesNo("黑魔法師背棄了約定。失去過去力量的你，是否願意以惡魔獵手的身分重新出發，與末日反抗軍共同對抗黑色翅膀？");
    else {
        if (!cm.canHoldAll([1322122, 1099000, 1142341, 2001527], [1, 1, 1, 30])) {
            cm.sendOk("請先在裝備欄空出三格。"); cm.dispose(); return;
        }
        if (cm.getLevel() < 10) cm.getPlayer().setLevel(10);
        cm.changeJobById(3100);
        if (cm.getJobId() != 3100) { cm.dispose(); return; }
        cm.gainItem(1322122, 1);
        cm.gainItem(1099000, 1);
        cm.gainItem(1142341, 1);
        cm.gainItem(2001527, 30);
        cm.getQuestRecord(23977).setCustomData("1");
        cm.getPlayer().saveCharToDB();
        cm.warp(310010000, 0);
        cm.dispose();
    }
}
