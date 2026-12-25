var trial = 0;
function ready() {
    return cm.getJobId() == 3111 && cm.getQuestStatus(trial) == 1 && cm.getMapId() == 220050300;
}
function start() {
    trial = cm.getGender() == 1 ? 23219 : 23215;
    if (!ready()) { cm.dispose(); return; }
    cm.sendYesNo("准备好进入时间的裂隙，面对过去的自己了吗？");
}
function action(mode, type, selection) {
    if (trial && mode == 1 && ready()) cm.warp(927000100, 0);
    trial = 0;
    cm.dispose();
}
