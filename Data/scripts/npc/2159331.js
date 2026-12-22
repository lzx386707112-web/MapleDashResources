var phase = 0;
function start() {
    if (cm.getJobId() != 3111 || cm.getQuestStatus(23215) != 1 || cm.getMapId() != 220050300) { cm.dispose(); return; }
    phase = 1;
    cm.sendYesNo("準備好進入時間的裂縫，面對過去的自己了嗎？");
}
function action(mode, type, selection) {
    if (phase == 1 && mode == 1 && cm.getJobId() == 3111 && cm.getQuestStatus(23215) == 1 && cm.getMapId() == 220050300)
        cm.warp(927000100, 0);
    phase = 0;
    cm.dispose();
}
