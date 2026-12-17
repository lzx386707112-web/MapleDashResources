function start(){cm.sendYesNo('消耗20个初级能量硬币及2个特殊能量硬币，兑换1枚航海师硬币？');}
function action(mode,type,selection){if(mode==1)cm.sendOk(cm.exchangeBossMaterial());cm.dispose();}
