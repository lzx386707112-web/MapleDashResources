var page = 0;
var lines = [
    "軍團長！您去哪裡了？我還以為阿卡伊農真的對您出手了……",
    "最近這裡的氣氛很奇怪。您制服了時間神殿的女神，阿卡伊農一直對您懷恨在心。他只是弄瞎了女神的眼睛，卻仍然認為所有功勞都應該歸他……真是愚蠢。",
    "前往秘密广场。离开广场，向埃德尔斯坦西边的公园走就能练级。达到 10 级后，回到秘密广场找 Mastema 进行一转。"
];
function ready() { return cm.getMapId() == 927000000 && cm.getJobId() == 3001; }
function start() {
    if (!ready()) { cm.dispose(); return; }
    page = 0;
    cm.sendNext(lines[page]);
}
function action(mode, type, selection) {
    if (!ready()) { cm.dispose(); return; }
    if (mode == 1 && ++page < lines.length) { cm.sendNext(lines[page]); return; }
    cm.warp(310010000, 0);
    cm.dispose();
}
