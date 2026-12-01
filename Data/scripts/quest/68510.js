function start(mode, type, selection) {
    if (mode < 0) {
        qm.dispose();
        return;
    }
    qm.openNpc(9402392, "HayatoOpening282");
}

function end(mode, type, selection) {
    start(mode, type, selection);
}
