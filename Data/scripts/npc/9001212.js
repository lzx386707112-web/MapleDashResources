function start(){cm.sendYesNo("回收一枚力量结晶可获得100万枫币。是否出售？");}
function action(mode,type,selection){if(mode==1)cm.sendOk(cm.sellLegacyCrystal());cm.dispose();}
