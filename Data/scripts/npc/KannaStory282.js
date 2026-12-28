var quest = 0;
var page = 0;
var lines = [];
var phase = "";
var steps = [68530,68531,68532,68533,68534,68535,68536];
var home = {68530:874010017,68531:874010017,68532:874010017,68533:874010017,68534:874010019,68535:874010021,68536:874010023};
var battle = {68532:874010300,68534:874010400,68535:874010500,68536:874010600};
var dialogue = {
68530:["幸盛：醒醒！你听得见我的声音吗？","神那在幸盛的呼唤声中醒来。她仍然虚弱，记忆也缺失了。","幸盛递来100瓶嫩芽药水。喝下药水后，神那开始恢复体力。"],
68531:["恢复之后，神那询问樱乃公主的下落。幸盛把自己知道的情况告诉她。","幸盛：战争还没有结束。先穿好装备，做好准备吧。"],
68532:["就在一切终于开始安定下来的时候，织田军发动了袭击。","幸盛：从织田斥候处取得一份侦察日志，再带回来交给我。"],
68533:["战斗很短暂，但神那感觉到自己的力量恢复了一些。","幸盛试着帮神那回忆起训练的内容。"],
68534:["在前往红叶冈见樱乃公主的路上，神那和幸盛遇到了一群遭到织田军伏击的毛利士兵。","他们冲进战团。击退16名织田忍者，援救毛利士兵。"],
68535:["遵照樱乃公主的命令，神那准备再次进攻本能寺。","毛利元就：从南门开始进攻，击退50名织田守备队！"],
68536:["本能寺之战仍在继续。","毛利元就：进入院内广场，击退50名织田武士！"]
};
function isKanna(){var job=cm.getJobId();return job==4002||job==4200||job==4210||job==4211||job==4212||job==4213||job==4214;}
function save(){cm.getPlayer().saveCharToDB();}
function first(){for(var i=0;i<steps.length;i++)if(!cm.isQuestCompleted(steps[i]))return steps[i];return 0;}
function currentNpc(){return quest>=68535?9401182:9402392;}
function present(){cm.sendNext(lines[page]);}
function equipmentText(){var items=cm.getQuestRequiredEquips(68531);var text="幸盛：请先打开装备栏，亲自穿好以下七件装备，再来找我。";for(var i=0;i<items.length;i++)text+="\r\n#i"+items[i]+"# #t"+items[i]+"#";return text;}
function beginBattle(){
    var instance=cm.getPlayer().getEventInstance();
    if(instance){cm.sendOk("请先离开当前活动，再开始剧情战斗。");cm.dispose();return;}
    cm.saveOrUpdateCharacterExtendValue("kannaBattleQuest282",""+quest);
    save();
    var manager=cm.getEventManager("KannaStory282");
    if(!manager||!manager.startInstance(cm.getPlayer()))cm.sendOk("暂时无法进入战斗，请稍后再试。");
    cm.dispose();
}
function start(){
    if(!isKanna()){cm.dispose();return;}
    quest=first();
    if(!quest){cm.sendOk("本能寺之战尚未结束。请从任务列表继续「怪物之夜」。");cm.dispose();return;}
    if(quest>=68534&&cm.getLevel()<15){cm.sendOk("幸盛：先在附近继续训练，达到15级后再一起前往红叶冈。");cm.dispose();return;}
    var map=cm.getMapId();
    if(quest==68534&&!cm.isQuestStarted(quest)&&cm.getCharacterExtendValue("kannaGatheringEntered282")!="1"){cm.sendOk("幸盛：从陌生丘陵右上方的传送门出发，一起前往红叶冈。");cm.dispose();return;}
    if(map!=home[quest]&&map!=battle[quest]&&!(quest==68534&&map==874010017)){cm.warp(home[quest],0);save();cm.dispose();return;}
    if(cm.isQuestStarted(quest)){
        if(quest==68531){phase="equipment";cm.sendNext(equipmentText());return;}
        if(quest==68532&&cm.haveItem(4037454,1)){phase="finish";lines=["幸盛：辛苦了，把织田斥候的侦察日志交给我吧。"];present();return;}
        if(quest==68533){phase="finish";lines=["幸盛：回想起训练的感觉，逐渐找回失去的力量吧。"];present();return;}
        if(battle[quest]){
            var mobs=cm.getQuestRequiredMobs(quest);
            var ready=quest!=68532&&mobs.length>0;
            for(var i=0;i<mobs.length;i++)if(cm.getQuestProgressInt(quest,""+mobs[i].mob)<mobs[i].count)ready=false;
            if(ready){phase="finish";lines=[quest==68534?"织田忍者被击退。神那与樱乃公主进行了简短的会面。":"织田军已被击退，继续向本能寺深处前进吧。"];present();return;}
            if(map==battle[quest]){cm.sendOk("先完成战斗目标。拿到侦察日志或击退任务要求的敌人后，再继续剧情。");cm.dispose();return;}
            phase="battle";lines=["准备好继续迎战织田军了吗？"];present();return;
        }
        phase="finish";
    }else phase="start";
    lines=dialogue[quest];page=0;present();
}
function finish(){
    if(quest==68531)cm.setQuestProgress(cm.getQuestProgressRecord(quest),"end","2");
    if(quest>=68534&&quest<=68536){
        var required=cm.getQuestRequiredMobs(quest);
        if(required.length==0){cm.dispose();return;}
        for(var i=0;i<required.length;i++)if(cm.getQuestProgressInt(quest,""+required[i].mob)<required[i].count){cm.sendOk("请先完成战斗目标，再继续剧情。");cm.dispose();return;}
        cm.setQuestProgress(cm.getQuestProgressRecord(quest),"end","2");
    }
    if(!cm.completeDataQuest(quest)){cm.sendOk(quest==68531?equipmentText():"还没有满足任务目标，请完成后再来。");cm.dispose();return;}
    save();
    var instance=cm.getPlayer().getEventInstance();
    if(instance&&instance.getProperty("kannaStory282")=="1"){instance.unregisterPlayer(cm.getPlayer());instance.dispose();}
    if(quest==68532)cm.warp(874010017,0);
    else if(quest==68534)cm.warp(874010021,0);
    else if(quest==68535)cm.warp(874010023,0);
    else if(quest==68536)cm.warp(807000000,0);
    save();cm.dispose();
}
function action(mode,type,selection){
    if(mode!=1){cm.dispose();return;}
    if(quest!=first()){cm.dispose();return;}
    if(page+1<lines.length){page++;present();return;}
    if(phase=="finish"||phase=="equipment"){finish();return;}
    if(phase=="battle"){beginBattle();return;}
    if(phase!="start"||!cm.startDataQuest(quest)){cm.dispose();return;}
    save();
    if(quest==68530){phase="finish";lines=["幸盛：恢复一些了吗？这里是陌生的山丘。先休息一下，再继续谈吧。"];page=0;present();return;}
    if(quest==68531){cm.sendOk(equipmentText());cm.dispose();return;}
    if(quest==68533){cm.sendOk("再与幸盛对话，回忆训练的内容。");cm.dispose();return;}
    beginBattle();
}
