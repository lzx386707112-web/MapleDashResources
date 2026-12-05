var destinations = [{"map":400000000,"name":"萬神殿","level":0,"quest":0},{"map":401000000,"name":"赫力席母奪回總部","level":0,"quest":0},{"map":401040000,"name":"黃金地帶黑市","level":0,"quest":0},{"map":402000000,"name":"不法之徒的村莊","level":0,"quest":0},{"map":402000500,"name":"亞修羅姆村莊","level":0,"quest":34900},{"map":402000600,"name":"克拉班避難處","level":0,"quest":0},{"map":410000000,"name":"尖耳狐狸村","level":0,"quest":0},{"map":410000200,"name":"商店街","level":0,"quest":0},{"map":410000300,"name":"噴水池廣場","level":0,"quest":0},{"map":410000401,"name":"1樓西方通道","level":0,"quest":0},{"map":410004000,"name":"陽光繽紛的高原","level":0,"quest":0},{"map":410004100,"name":"瓦洛拉","level":0,"quest":0},{"map":410007505,"name":"埃里莫斯商店街","level":0,"quest":0},{"map":410000500,"name":"賽爾尼溫廣場","level":260,"quest":39803},{"map":410000800,"name":"殘破的賽爾尼溫廣場","level":260,"quest":39912},{"map":410003010,"name":"沒落荒野都市","level":265,"quest":38101},{"map":410007000,"name":"研究者的城市","level":270,"quest":38309},{"map":410007020,"name":"罪人的樂園","level":275,"quest":38391},{"map":410007520,"name":"作戰本部","level":280,"quest":38632},{"map":410007600,"name":"伊修彼拉之眼","level":285,"quest":38684},{"map":410013600,"name":"眾神之墓","level":290,"quest":36980},{"map":410013700,"name":"克羅諾斯沉睡之處","level":295,"quest":36872},{"map":104020000,"name":"六条岔道","level":0,"quest":0}];
var permission = false;
function start() {
    if (cm.getMapId() == 410000358 && cm.getNpc() == 3004027 && cm.getQuestStatus(39633) == 1) {
        var required = cm.getQuestRequiredProgress(39633, "x");
        if (required && cm.getQuestProgress(39633, "x") != required) {
            permission = true;
            cm.sendNext(cm.getQuestText(39633, 2));
            return;
        }
    }
    var text = "请选择目的地：";
    for (var i = 0; i < destinations.length; i++) {
        var route = destinations[i];
        if (route.map != cm.getMapId()) text += "\r\n#L" + i + "#" + route.name + "#l";
    }
    cm.sendSimple(text);
}
function action(mode, type, selection) {
    if (permission) {
        permission = false;
        if (mode == 1 && cm.getMapId() == 410000358 && cm.getNpc() == 3004027 && cm.getQuestStatus(39633) == 1) {
            var required = cm.getQuestRequiredProgress(39633, "x");
            if (required) cm.setQuestProgress(39633, "x", required);
        }
        cm.dispose();
        return;
    }
    if (mode != 1 || selection < 0 || selection >= destinations.length) { cm.dispose(); return; }
    var route = destinations[selection];
    if (route.level > 0 && cm.getLevel() < route.level) { cm.sendOk("等级不足，无法前往该地区。"); cm.dispose(); return; }
    if (route.quest > 0 && cm.getQuestStatus(route.quest) != 2) { cm.sendOk("请先完成该地区的前置任务。"); cm.dispose(); return; }
    cm.warp(route.map, "sp");
    cm.dispose();
}
