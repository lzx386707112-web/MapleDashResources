function start() { im.sendYesNo("消耗 100 个#z4009837#兑换 1 个#z1113316#？"); }
function action(mode, type, selection) { if (mode == 1) im.sendOk(im.exchangeUsedItem(1113316, 1, 100)); im.dispose(); }
