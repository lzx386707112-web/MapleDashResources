function start() { im.sendYesNo("消耗 100 个#z4037194#兑换 10 个#z2000005#？"); }
function action(mode, type, selection) { if (mode == 1) im.sendOk(im.exchangeUsedItem(2000005, 10, 100)); im.dispose(); }
