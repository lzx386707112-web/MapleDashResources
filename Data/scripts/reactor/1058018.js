function act() {
    var eim = rm.getEventInstance();
    if (!eim || !eim.getProperty("battle")) return;
    eim.invokeScriptFunction("reactorSummon", eim, rm.getMap().getId(), rm.getReactor().getId());
}
