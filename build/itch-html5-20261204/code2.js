gdjs.End_32SceneCode = {};
gdjs.End_32SceneCode.localVariables = [];
gdjs.End_32SceneCode.idToCallbackMap = new Map();
gdjs.End_32SceneCode.GDEndPanelObjects1= [];
gdjs.End_32SceneCode.GDEndPanelObjects2= [];
gdjs.End_32SceneCode.GDEndPanelObjects3= [];
gdjs.End_32SceneCode.GDEndTitleObjects1= [];
gdjs.End_32SceneCode.GDEndTitleObjects2= [];
gdjs.End_32SceneCode.GDEndTitleObjects3= [];
gdjs.End_32SceneCode.GDEndTimeObjects1= [];
gdjs.End_32SceneCode.GDEndTimeObjects2= [];
gdjs.End_32SceneCode.GDEndTimeObjects3= [];
gdjs.End_32SceneCode.GDRetryBtnBgObjects1= [];
gdjs.End_32SceneCode.GDRetryBtnBgObjects2= [];
gdjs.End_32SceneCode.GDRetryBtnBgObjects3= [];
gdjs.End_32SceneCode.GDRetryBtnLabelObjects1= [];
gdjs.End_32SceneCode.GDRetryBtnLabelObjects2= [];
gdjs.End_32SceneCode.GDRetryBtnLabelObjects3= [];
gdjs.End_32SceneCode.GDMenuBtnBgObjects1= [];
gdjs.End_32SceneCode.GDMenuBtnBgObjects2= [];
gdjs.End_32SceneCode.GDMenuBtnBgObjects3= [];
gdjs.End_32SceneCode.GDMenuBtnLabelObjects1= [];
gdjs.End_32SceneCode.GDMenuBtnLabelObjects2= [];
gdjs.End_32SceneCode.GDMenuBtnLabelObjects3= [];
gdjs.End_32SceneCode.GDExportCreatorGhostObjects1= [];
gdjs.End_32SceneCode.GDExportCreatorGhostObjects2= [];
gdjs.End_32SceneCode.GDExportCreatorGhostObjects3= [];
gdjs.End_32SceneCode.GDGhostComparisonObjects1= [];
gdjs.End_32SceneCode.GDGhostComparisonObjects2= [];
gdjs.End_32SceneCode.GDGhostComparisonObjects3= [];
gdjs.End_32SceneCode.GDNewTiledSprite2Objects1= [];
gdjs.End_32SceneCode.GDNewTiledSprite2Objects2= [];
gdjs.End_32SceneCode.GDNewTiledSprite2Objects3= [];
gdjs.End_32SceneCode.GDDummy_9595BallObjects1= [];
gdjs.End_32SceneCode.GDDummy_9595BallObjects2= [];
gdjs.End_32SceneCode.GDDummy_9595BallObjects3= [];


gdjs.End_32SceneCode.mapOfGDgdjs_9546End_959532SceneCode_9546GDRetryBtnBgObjects1Objects = Hashtable.newFrom({"RetryBtnBg": gdjs.End_32SceneCode.GDRetryBtnBgObjects1});
gdjs.End_32SceneCode.mapOfGDgdjs_9546End_959532SceneCode_9546GDMenuBtnBgObjects1Objects = Hashtable.newFrom({"MenuBtnBg": gdjs.End_32SceneCode.GDMenuBtnBgObjects1});
gdjs.End_32SceneCode.mapOfGDgdjs_9546End_959532SceneCode_9546GDExportCreatorGhostObjects1Objects = Hashtable.newFrom({"ExportCreatorGhost": gdjs.End_32SceneCode.GDExportCreatorGhostObjects1});
gdjs.End_32SceneCode.userFunc0x135a350 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const json=runtimeScene.getGame().getVariables().get("CreatorGhostRecordedJSON").getAsString();
  if (json) {
    const blob=new Blob([json],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");
    link.href=url;
    link.download="bounce-back-creator-ghost.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
};
gdjs.End_32SceneCode.eventsList0 = function(runtimeScene) {

{


gdjs.End_32SceneCode.userFunc0x135a350(runtimeScene);

}


};gdjs.End_32SceneCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ExportCreatorGhost"), gdjs.End_32SceneCode.GDExportCreatorGhostObjects2);
{for(var i = 0, len = gdjs.End_32SceneCode.GDExportCreatorGhostObjects2.length ;i < len;++i) {
    gdjs.End_32SceneCode.GDExportCreatorGhostObjects2[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("ExportCreatorGhost"), gdjs.End_32SceneCode.GDExportCreatorGhostObjects2);
{for(var i = 0, len = gdjs.End_32SceneCode.GDExportCreatorGhostObjects2.length ;i < len;++i) {
    gdjs.End_32SceneCode.GDExportCreatorGhostObjects2[i].hide();
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ExportCreatorGhost"), gdjs.End_32SceneCode.GDExportCreatorGhostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.End_32SceneCode.mapOfGDgdjs_9546End_959532SceneCode_9546GDExportCreatorGhostObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.End_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}

}

};gdjs.End_32SceneCode.userFunc0x930a70 = function GDJSInlineCode(runtimeScene) {
"use strict";
  const globals=runtimeScene.getGame().getVariables();
  const label=runtimeScene.getObjects("GhostComparison")[0];
  if(label) {
    label.hide(true);
    if(!globals.get("CreatorGhostReadyToExport").getAsBoolean()) {
      try {
        const data=JSON.parse(globals.get("CreatorGhostJSON").getAsString()||"null");
        if(data && Number.isFinite(data.duration)) {
          const delta=globals.get("FinalTime").getAsNumber()-data.duration;
          label.setString(Math.abs(delta)<0.01?"TIED THE CREATOR":(delta<0?"BEAT CREATOR BY ":"CREATOR AHEAD BY ")+Math.abs(delta).toFixed(2)+"s");
          label.hide(false);
        }
      } catch(_) {}
    }
  }
};
gdjs.End_32SceneCode.eventsList2 = function(runtimeScene) {

{


gdjs.End_32SceneCode.userFunc0x930a70(runtimeScene);

}


};gdjs.End_32SceneCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EndTime"), gdjs.End_32SceneCode.GDEndTimeObjects1);
{for(var i = 0, len = gdjs.End_32SceneCode.GDEndTimeObjects1.length ;i < len;++i) {
    gdjs.End_32SceneCode.GDEndTimeObjects1[i].getBehavior("Text").setText("YOUR TIME: " + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber()) + "s");
}
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "2fcc3ba83d5dc889db171f33bd30a9888bb609d397fcba47ac4bb56ef3353492_07 - the town where i got the magic bottle (chiptune).aac", 1, true, runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber(), 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RetryBtnBg"), gdjs.End_32SceneCode.GDRetryBtnBgObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.End_32SceneCode.mapOfGDgdjs_9546End_959532SceneCode_9546GDRetryBtnBgObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MenuBtnBg"), gdjs.End_32SceneCode.GDMenuBtnBgObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.End_32SceneCode.mapOfGDgdjs_9546End_959532SceneCode_9546GDMenuBtnBgObjects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Title Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "Space");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.window.setGameResolutionResizeMode(runtimeScene, "");
}
{gdjs.evtTools.window.setGameResolutionSize(runtimeScene, 800, 1024);
}
{gdjs.evtTools.window.setWindowSize(runtimeScene, 800, 1024, false);
}
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 1, "", 0);
}
{gdjs.evtTools.camera.setCameraX(runtimeScene, 400, "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, 512, "", 0);
}
}

}


{


gdjs.End_32SceneCode.eventsList1(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.End_32SceneCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.End_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.End_32SceneCode.GDEndPanelObjects1.length = 0;
gdjs.End_32SceneCode.GDEndPanelObjects2.length = 0;
gdjs.End_32SceneCode.GDEndPanelObjects3.length = 0;
gdjs.End_32SceneCode.GDEndTitleObjects1.length = 0;
gdjs.End_32SceneCode.GDEndTitleObjects2.length = 0;
gdjs.End_32SceneCode.GDEndTitleObjects3.length = 0;
gdjs.End_32SceneCode.GDEndTimeObjects1.length = 0;
gdjs.End_32SceneCode.GDEndTimeObjects2.length = 0;
gdjs.End_32SceneCode.GDEndTimeObjects3.length = 0;
gdjs.End_32SceneCode.GDRetryBtnBgObjects1.length = 0;
gdjs.End_32SceneCode.GDRetryBtnBgObjects2.length = 0;
gdjs.End_32SceneCode.GDRetryBtnBgObjects3.length = 0;
gdjs.End_32SceneCode.GDRetryBtnLabelObjects1.length = 0;
gdjs.End_32SceneCode.GDRetryBtnLabelObjects2.length = 0;
gdjs.End_32SceneCode.GDRetryBtnLabelObjects3.length = 0;
gdjs.End_32SceneCode.GDMenuBtnBgObjects1.length = 0;
gdjs.End_32SceneCode.GDMenuBtnBgObjects2.length = 0;
gdjs.End_32SceneCode.GDMenuBtnBgObjects3.length = 0;
gdjs.End_32SceneCode.GDMenuBtnLabelObjects1.length = 0;
gdjs.End_32SceneCode.GDMenuBtnLabelObjects2.length = 0;
gdjs.End_32SceneCode.GDMenuBtnLabelObjects3.length = 0;
gdjs.End_32SceneCode.GDExportCreatorGhostObjects1.length = 0;
gdjs.End_32SceneCode.GDExportCreatorGhostObjects2.length = 0;
gdjs.End_32SceneCode.GDExportCreatorGhostObjects3.length = 0;
gdjs.End_32SceneCode.GDGhostComparisonObjects1.length = 0;
gdjs.End_32SceneCode.GDGhostComparisonObjects2.length = 0;
gdjs.End_32SceneCode.GDGhostComparisonObjects3.length = 0;
gdjs.End_32SceneCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.End_32SceneCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.End_32SceneCode.GDNewTiledSprite2Objects3.length = 0;
gdjs.End_32SceneCode.GDDummy_9595BallObjects1.length = 0;
gdjs.End_32SceneCode.GDDummy_9595BallObjects2.length = 0;
gdjs.End_32SceneCode.GDDummy_9595BallObjects3.length = 0;

gdjs.End_32SceneCode.eventsList3(runtimeScene);
gdjs.End_32SceneCode.GDEndPanelObjects1.length = 0;
gdjs.End_32SceneCode.GDEndPanelObjects2.length = 0;
gdjs.End_32SceneCode.GDEndPanelObjects3.length = 0;
gdjs.End_32SceneCode.GDEndTitleObjects1.length = 0;
gdjs.End_32SceneCode.GDEndTitleObjects2.length = 0;
gdjs.End_32SceneCode.GDEndTitleObjects3.length = 0;
gdjs.End_32SceneCode.GDEndTimeObjects1.length = 0;
gdjs.End_32SceneCode.GDEndTimeObjects2.length = 0;
gdjs.End_32SceneCode.GDEndTimeObjects3.length = 0;
gdjs.End_32SceneCode.GDRetryBtnBgObjects1.length = 0;
gdjs.End_32SceneCode.GDRetryBtnBgObjects2.length = 0;
gdjs.End_32SceneCode.GDRetryBtnBgObjects3.length = 0;
gdjs.End_32SceneCode.GDRetryBtnLabelObjects1.length = 0;
gdjs.End_32SceneCode.GDRetryBtnLabelObjects2.length = 0;
gdjs.End_32SceneCode.GDRetryBtnLabelObjects3.length = 0;
gdjs.End_32SceneCode.GDMenuBtnBgObjects1.length = 0;
gdjs.End_32SceneCode.GDMenuBtnBgObjects2.length = 0;
gdjs.End_32SceneCode.GDMenuBtnBgObjects3.length = 0;
gdjs.End_32SceneCode.GDMenuBtnLabelObjects1.length = 0;
gdjs.End_32SceneCode.GDMenuBtnLabelObjects2.length = 0;
gdjs.End_32SceneCode.GDMenuBtnLabelObjects3.length = 0;
gdjs.End_32SceneCode.GDExportCreatorGhostObjects1.length = 0;
gdjs.End_32SceneCode.GDExportCreatorGhostObjects2.length = 0;
gdjs.End_32SceneCode.GDExportCreatorGhostObjects3.length = 0;
gdjs.End_32SceneCode.GDGhostComparisonObjects1.length = 0;
gdjs.End_32SceneCode.GDGhostComparisonObjects2.length = 0;
gdjs.End_32SceneCode.GDGhostComparisonObjects3.length = 0;
gdjs.End_32SceneCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.End_32SceneCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.End_32SceneCode.GDNewTiledSprite2Objects3.length = 0;
gdjs.End_32SceneCode.GDDummy_9595BallObjects1.length = 0;
gdjs.End_32SceneCode.GDDummy_9595BallObjects2.length = 0;
gdjs.End_32SceneCode.GDDummy_9595BallObjects3.length = 0;


return;

}

gdjs['End_32SceneCode'] = gdjs.End_32SceneCode;
