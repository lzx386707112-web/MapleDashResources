var questId=22849, phase=0;
function start(){if(cm.getQuestStatus(questId)!=1){cm.sendOk("電腦目前沒有可查看的資料。");cm.dispose();return;}phase=1;cm.sendYesNo("是否查看杰伊電腦中的資料？");}
function action(mode,type,selection){if(phase!=1||mode!=1){phase=0;cm.dispose();return;}phase=0;if(cm.getQuestStatus(questId)!=1){cm.dispose();return;}cm.setQuestProgress(questId,"pc","1");cm.completeQuest(questId);cm.sendOk(cm.getQuestText(questId,2));cm.dispose();}
