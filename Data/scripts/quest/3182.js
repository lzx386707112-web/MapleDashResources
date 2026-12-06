var status = -1;

function start(mode, type, selection) {
    if (mode == -1) {
        qm.dispose();
        return;
    }
    if (mode == 0 && type > 0) {
        qm.dispose();
        return;
    }
    if (mode == 1) {
        status++;
    } else {
        status--;
    }
    if (status == 0) {
        qm.sendNext("把这颗水晶带到莫特身边使用，就能解除狮子王的诅咒。");
    } else {
        if (qm.startDataQuest(qm.getQuest())) qm.setQuestProgress(3182, "crystal", "");
        qm.dispose();
    }
}

function end(mode, type, selection) {
    if (mode == -1) {
        qm.dispose();
        return;
    }
    if (mode == 0 && type > 0) {
        qm.dispose();
        return;
    }
    if (mode == 1) {
        status++;
    } else {
        status--;
    }
    if (status == 0) {
        if (qm.getQuestProgress(3182, "crystal") != "211060400") {
            qm.sendOk("请先在莫特所在的地方使用水晶。");
            qm.dispose();
            return;
        }
        qm.completeDataQuest(qm.getQuest());
        qm.dispose();
    }
}
