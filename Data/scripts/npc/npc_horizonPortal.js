// Original Npc/1540941.img info/script/0; shares the confirmed portal rule.
function start() {
    if (!cm.runScript("portal/pt_horizonPortal", "enter")) {
        cm.sendOk("地平線目前尚未開啟。\r\n\r\n請先到#b時間神殿#k找#b旁觀者#k，接取五轉任務#b「祝福女神的庇佑與你同在」#k，再回來進入。\r\n\r\n任務編號：1461。");
    }
    cm.dispose();
}
