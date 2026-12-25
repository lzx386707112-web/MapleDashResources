var maps={68532:874010300,68534:874010400,68535:874010500,68536:874010600};
var homes={68532:874010017,68534:874010019,68535:874010021,68536:874010023};
var positions={68532:[291,423,557,691,814],68534:[-700,-450,-200,50,300,550,800],68535:[-956,-805,-633,-480,-310,-161,-12,137,281,410,564,739,891],68536:[-1154,-1039,-876,-698,-506,-200,-23,147,307,465,634,804,980]};
function init(){}
function setup(level,lobby){var eim=em.newInstance("KannaStory282_"+lobby);eim.setProperty("kannaStory282","1");return eim;}
function valid(player,id){var api=player.getAbstractPlayerInteraction(),j=api.getJobId();return(j==4002||j==4200||j==4210||j==4211||j==4212||j==4213||j==4214)&&api.isQuestStarted(id);}
function dropLog(eim,player,dropper,point){
    if(eim.getProperty("logDropped")=="1"||player.haveItem(4037454,1))return;
    var Item=Java.type("org.gms.client.inventory.Item");
    eim.getMapInstance(874010300).spawnItemDrop(dropper,player,new Item(4037454,0,1),point,false,false);
    eim.setProperty("logDropped","1");
}
function spawn(eim,player){
    var id=eim.getIntProperty("quest"),api=player.getAbstractPlayerInteraction();
    var map=eim.getMapInstance(maps[id]),xs=positions[id];
    var mobs=id==68532?[{mob:9602577,count:1}]:api.getQuestRequiredMobs(id);
    if(mobs.length!=1)return;
    var mob=mobs[0].mob,total=mobs[0].count;
    var killed=id==68532?0:api.getQuestProgressInt(id,""+mob);
    var left=total-killed;
    if(left<=0)return;
    var LifeFactory=Java.type("org.gms.server.life.LifeFactory");
    var count=Math.min(left,xs.length);
    for(var i=0;i<count;i++)map.spawnMonsterOnGroundBelow(LifeFactory.getMonster(mob),xs[i],id==68534?32:id==68536?51:92);
}
function playerEntry(eim,player){
    var api=player.getAbstractPlayerInteraction(),id=parseInt(api.getCharacterExtendValue("kannaBattleQuest282"),10);
    if(!maps[id]||!valid(player,id)){eim.unregisterPlayer(player);eim.dispose();return;}
    eim.setIntProperty("quest",id);
    var map=eim.getMapInstance(maps[id]);
    eim.setProperty("preparing","1");
    map.allowSummonState(false);map.killAllMonsters();
    player.changeMap(map,map.getPortal(0));
    eim.setProperty("preparing","0");
    if(id==68532&&api.getQuestProgress(68532,"logEarned")=="1")dropLog(eim,player,player,map.getPortal(0).getPosition());
    else spawn(eim,player);
}
function monsterKilled(mob,eim,hasKiller){
    if(!hasKiller||eim.getPlayerCount()!=1)return;
    var player=eim.getPlayers().get(0),id=eim.getIntProperty("quest");
    if(!valid(player,id))return;
    var api=player.getAbstractPlayerInteraction();
    var required=id==68532?[{mob:9602577,count:1}]:api.getQuestRequiredMobs(id);
    if(required.length!=1||mob.getId()!=required[0].mob)return;
    player.saveCharToDB();
    if(id==68532){api.setQuestProgress(id,"logEarned","1");player.saveCharToDB();dropLog(eim,player,mob,mob.getPosition());player.dropMessage(5,"拾取织田斥候的侦察日志，再找幸盛交付。");return;}
    if(api.getQuestProgressInt(id,""+mob.getId())>=required[0].count){
        eim.getMapInstance(maps[id]).killAllMonsters();
        api.openNpc(id>=68535?9401182:9402392,"KannaStory282");
    }
}
function allMonstersDead(eim){if(eim.getProperty("preparing")!="1"&&eim.getPlayerCount()==1&&eim.getIntProperty("quest")!=68532)spawn(eim,eim.getPlayers().get(0));}
function leave(eim,player){var id=eim.getIntProperty("quest");eim.unregisterPlayer(player);player.changeMap(homes[id]||874010017,0);player.saveCharToDB();if(eim.getPlayerCount()==0)eim.dispose();}
function changedMap(eim,player,mapId){if(mapId==maps[eim.getIntProperty("quest")])return;eim.unregisterPlayer(player);if(eim.getPlayerCount()==0)eim.dispose();}
function playerRevive(eim,player){leave(eim,player);}
function playerDisconnected(eim,player){leave(eim,player);}
function playerExit(eim,player){leave(eim,player);}
function playerDead(eim,player){}
function monsterValue(eim,mobId){return 0;}
function cancelSchedule(){}
function dispose(eim){}
