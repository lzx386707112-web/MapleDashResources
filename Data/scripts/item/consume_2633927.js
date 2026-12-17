var choices = [1190555, 1190556, 1190557, 1190558, 1190559]; var selected = -1;
function start() { var text = "请选择领取的装备：\r\n"; for (var i=0;i<choices.length;i++) text += "#L"+i+"##i"+choices[i]+"# #z"+choices[i]+"##l\r\n"; im.sendSimple(text); }
function action(mode,type,selection) { if(mode!=1){im.dispose();return;} if(selected<0){if(selection<0||selection>=choices.length){im.dispose();return;} selected=selection;im.sendYesNo("确认领取#z"+choices[selected]+"#？");return;} im.sendOk(im.exchangeUsedItem(choices[selected],1,1));im.dispose(); }
