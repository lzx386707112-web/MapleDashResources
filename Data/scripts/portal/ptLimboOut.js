// 戰鬥地圖內的離開點提示（實際離場由入口圖傳送點/NPC 完成）。
function enter(pi) {
    pi.playerMessage(5, "戰鬥正在進行中。如欲離開，請點擊傳送點。");
    return false;
}
