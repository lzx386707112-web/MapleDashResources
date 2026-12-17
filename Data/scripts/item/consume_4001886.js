function start(){im.sendYesNo("出售一枚力量结晶，获得100万枫币？");}
function action(mode,type,selection){if(mode==1)im.sendOk(im.sellLegacyCrystal());im.dispose();}
