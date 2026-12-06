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
        qm.sendNext("请和我一起经过密道去见国王。接取后再与我对话，就能进入密道。");
    } else {
        qm.startDataQuest(qm.getQuest());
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
        if (!qm.haveItem(4032839, 1)) {
            qm.sendOk("还没有把吊坠带回来。");
            qm.dispose();
            return;
        }
        qm.completeDataQuest(qm.getQuest());
        qm.dispose();
    }
}
