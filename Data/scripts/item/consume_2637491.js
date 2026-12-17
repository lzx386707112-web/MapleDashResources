function start(){im.sendYesNo("开启黑色接力箱子？80%无奖励，15%获得16个特殊名誉勋章，5%获得32个。");}
function action(mode,type,selection){if(mode==1)im.sendOk(im.openRelayBox());im.dispose();}
