var destinations = [["弓箭手村", 100000000], ["魔法森林", 101000000], ["勇士之村", 102000000], ["墮落城市", 103000000], ["維多利亞港", 104000000], ["鯨魚號", 120000000], ["耶雷弗", 130000000], ["瑞恩", 140000000], ["天空之城", 200000000], ["冰原雪域", 211000000], ["玩具城", 220000000], ["地球防衛本部", 221000000], ["童話村", 222000000], ["水世界", 230000000], ["神木村", 240000000], ["桃花仙境", 250000000], ["靈藥幻境", 251000000], ["納希綠洲城", 260000000], ["瑪迦提亞城", 261000000], ["埃德爾斯坦", 310000000], ["萬神殿", 400000000], ["天堂", 310070000], ["野蠻之星", 402000000], ["賽爾尼溫", 410000500], ["阿爾克斯", 410003000], ["奧迪溫", 410007000]];
var waiting = false;
function start() {
    if (cm.getMapId() != 230050000) { cm.dispose(); return; }
    var menu = "";
    for (var i = 0; i < destinations.length; i++) {
        menu += "#L" + i + "#" + destinations[i][0] + "#l\r\n";
    }
    waiting = true;
    cm.sendSimple(menu);
}
function action(mode, type, selection) {
    var accepted = waiting && mode == 1 && cm.getMapId() == 230050000;
    waiting = false;
    if (accepted && selection >= 0 && selection < destinations.length && selection % 1 == 0) {
        cm.warp(destinations[selection][1], 0);
    }
    cm.dispose();
}
