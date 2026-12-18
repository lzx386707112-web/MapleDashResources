var questId=22704, phase=0;
function start(mode,type,selection){if(phase!=0){action(mode,type,selection);return;}if(qm.getQuestStatus(questId)==2){qm.dispose();return;} phase=1;qm.sendAcceptDecline(qm.getQuestText(questId,0));}
function action(mode,type,selection){if(phase!=1||mode!=1){phase=0;qm.dispose();return;} phase=0;if(qm.getQuestStatus(questId)==1||qm.startDataQuest(questId)){if(qm.completeDataQuest(questId)){qm.increaseEquipInvSlot(8);qm.increaseConsumeInvSlot(8);qm.increaseSetupInvSlot(8);qm.increaseEtcInvSlot(8);}qm.sendOk(qm.getQuestText(questId,2));}qm.dispose();}
function end(mode,type,selection){start(mode,type,selection);}
