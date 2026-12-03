gdjs.Title_32SceneCode = {};
gdjs.Title_32SceneCode.localVariables = [];
gdjs.Title_32SceneCode.idToCallbackMap = new Map();
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects1= [];
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects2= [];
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects3= [];
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects1= [];
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects2= [];
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects3= [];
gdjs.Title_32SceneCode.GDLEADERBOARDObjects1= [];
gdjs.Title_32SceneCode.GDLEADERBOARDObjects2= [];
gdjs.Title_32SceneCode.GDLEADERBOARDObjects3= [];
gdjs.Title_32SceneCode.GDSettingsPanelObjects1= [];
gdjs.Title_32SceneCode.GDSettingsPanelObjects2= [];
gdjs.Title_32SceneCode.GDSettingsPanelObjects3= [];
gdjs.Title_32SceneCode.GDSettingsTitleObjects1= [];
gdjs.Title_32SceneCode.GDSettingsTitleObjects2= [];
gdjs.Title_32SceneCode.GDSettingsTitleObjects3= [];
gdjs.Title_32SceneCode.GDMusicLabelObjects1= [];
gdjs.Title_32SceneCode.GDMusicLabelObjects2= [];
gdjs.Title_32SceneCode.GDMusicLabelObjects3= [];
gdjs.Title_32SceneCode.GDVolumeLabelObjects1= [];
gdjs.Title_32SceneCode.GDVolumeLabelObjects2= [];
gdjs.Title_32SceneCode.GDVolumeLabelObjects3= [];
gdjs.Title_32SceneCode.GDMusicSliderObjects1= [];
gdjs.Title_32SceneCode.GDMusicSliderObjects2= [];
gdjs.Title_32SceneCode.GDMusicSliderObjects3= [];
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects1= [];
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects2= [];
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects3= [];
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects1= [];
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects2= [];
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects3= [];
gdjs.Title_32SceneCode.GDCloseBtnBgObjects1= [];
gdjs.Title_32SceneCode.GDCloseBtnBgObjects2= [];
gdjs.Title_32SceneCode.GDCloseBtnBgObjects3= [];
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1= [];
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects2= [];
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects3= [];
gdjs.Title_32SceneCode.GDBallPlayLabelObjects1= [];
gdjs.Title_32SceneCode.GDBallPlayLabelObjects2= [];
gdjs.Title_32SceneCode.GDBallPlayLabelObjects3= [];
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects1= [];
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects2= [];
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects3= [];
gdjs.Title_32SceneCode.GDDummy_9595BallObjects1= [];
gdjs.Title_32SceneCode.GDDummy_9595BallObjects2= [];
gdjs.Title_32SceneCode.GDDummy_9595BallObjects3= [];


gdjs.Title_32SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Dummy_Ball"), gdjs.Title_32SceneCode.GDDummy_9595BallObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber((( gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length === 0 ) ? 0 :gdjs.Title_32SceneCode.GDDummy_9595BallObjects2[0].getWidth()));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber((( gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length === 0 ) ? 0 :gdjs.Title_32SceneCode.GDDummy_9595BallObjects2[0].getHeight()));
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber((( gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length === 0 ) ? 0 :gdjs.Title_32SceneCode.GDDummy_9595BallObjects2[0].getCenterXInScene()));
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber((( gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length === 0 ) ? 0 :gdjs.Title_32SceneCode.GDDummy_9595BallObjects2[0].getCenterYInScene()));
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(6).setString("idle");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsString() == "idle");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.distanceBetweenPositions(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) <= runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setString("hover");
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleX", runtimeScene.getScene().getVariables().getFromIndex(5), 0.94, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.12);
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleY", runtimeScene.getScene().getVariables().getFromIndex(4), 0.94, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.12);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsString() == "hover");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (gdjs.evtTools.common.distanceBetweenPositions(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) > runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() / 2);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setString("idle");
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleX", runtimeScene.getScene().getVariables().getFromIndex(5), 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.18);
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleY", runtimeScene.getScene().getVariables().getFromIndex(4), 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.18);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsString() == "idle");
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsString() == "hover");
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.distanceBetweenPositions(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) <= runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "MenuCloseCooldown") < 0.2);
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setString("pressed");
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleX", runtimeScene.getScene().getVariables().getFromIndex(5), 0.90, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.06);
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleY", runtimeScene.getScene().getVariables().getFromIndex(4), 0.86, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.06);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "universfield-spring-boing-229170.mp3", false, 80, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsString() == "pressed");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.common.distanceBetweenPositions(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) <= runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setString("launch");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "BallPlayStart");
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleX", runtimeScene.getScene().getVariables().getFromIndex(5), 1.06, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.14);
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleY", runtimeScene.getScene().getVariables().getFromIndex(4), 1.06, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.14);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsString() == "pressed");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{let isConditionTrue_2 = false;
isConditionTrue_2 = false;
isConditionTrue_2 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_2) {
isConditionTrue_2 = false;
{isConditionTrue_2 = (gdjs.evtTools.common.distanceBetweenPositions(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()) > runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() / 2);
}
}
isConditionTrue_1 = isConditionTrue_2;
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setString("idle");
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleX", runtimeScene.getScene().getVariables().getFromIndex(5), 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.18);
}
{gdjs.evtTools.tween.tweenVariableNumber3(runtimeScene, "BallScaleY", runtimeScene.getScene().getVariables().getFromIndex(4), 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutBack", ""), 0.18);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Dummy_Ball"), gdjs.Title_32SceneCode.GDDummy_9595BallObjects2);
{for(var i = 0, len = gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDDummy_9595BallObjects2[i].getBehavior("Resizable").setSize(runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber(), runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() * runtimeScene.getScene().getVariables().getFromIndex(4).getAsNumber());
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDDummy_9595BallObjects2[i].setCenterPositionInScene(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(),runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsString() == "launch");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "BallPlayStart") > 0.22;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


};gdjs.Title_32SceneCode.mapOfGDgdjs_9546Title_959532SceneCode_9546GDSettingsBtnBgObjects1Objects = Hashtable.newFrom({"SettingsBtnBg": gdjs.Title_32SceneCode.GDSettingsBtnBgObjects1});
gdjs.Title_32SceneCode.mapOfGDgdjs_9546Title_959532SceneCode_9546GDCloseBtnBgObjects1Objects = Hashtable.newFrom({"CloseBtnBg": gdjs.Title_32SceneCode.GDCloseBtnBgObjects1});
gdjs.Title_32SceneCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "MenuCloseCooldown");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "MenuCloseCooldown");
}
}

}


{


gdjs.Title_32SceneCode.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MusicSlider"), gdjs.Title_32SceneCode.GDMusicSliderObjects1);
gdjs.copyArray(runtimeScene.getObjects("VolumeLabel"), gdjs.Title_32SceneCode.GDVolumeLabelObjects1);
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "2fcc3ba83d5dc889db171f33bd30a9888bb609d397fcba47ac4bb56ef3353492_07 - the town where i got the magic bottle (chiptune).aac", 1, true, runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber(), 1);
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDMusicSliderObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDMusicSliderObjects1[i].SetValue(runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDVolumeLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDVolumeLabelObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber()) + "%");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("SettingsBtnBg"), gdjs.Title_32SceneCode.GDSettingsBtnBgObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Title_32SceneCode.mapOfGDgdjs_9546Title_959532SceneCode_9546GDSettingsBtnBgObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BallPlayLabel"), gdjs.Title_32SceneCode.GDBallPlayLabelObjects1);
gdjs.copyArray(runtimeScene.getObjects("CloseBtnBg"), gdjs.Title_32SceneCode.GDCloseBtnBgObjects1);
gdjs.copyArray(runtimeScene.getObjects("CloseBtnLabel"), gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1);
gdjs.copyArray(runtimeScene.getObjects("Dummy_Ball"), gdjs.Title_32SceneCode.GDDummy_9595BallObjects1);
gdjs.copyArray(runtimeScene.getObjects("MusicLabel"), gdjs.Title_32SceneCode.GDMusicLabelObjects1);
gdjs.copyArray(runtimeScene.getObjects("MusicSlider"), gdjs.Title_32SceneCode.GDMusicSliderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SettingsPanel"), gdjs.Title_32SceneCode.GDSettingsPanelObjects1);
gdjs.copyArray(runtimeScene.getObjects("SettingsTitle"), gdjs.Title_32SceneCode.GDSettingsTitleObjects1);
gdjs.copyArray(runtimeScene.getObjects("VolumeLabel"), gdjs.Title_32SceneCode.GDVolumeLabelObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDDummy_9595BallObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDDummy_9595BallObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDBallPlayLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDBallPlayLabelObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDSettingsPanelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDSettingsPanelObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDSettingsTitleObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDSettingsTitleObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDMusicLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDMusicLabelObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDVolumeLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDVolumeLabelObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDMusicSliderObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDMusicSliderObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDCloseBtnBgObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDCloseBtnBgObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("CloseBtnBg"), gdjs.Title_32SceneCode.GDCloseBtnBgObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Title_32SceneCode.mapOfGDgdjs_9546Title_959532SceneCode_9546GDCloseBtnBgObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BallPlayLabel"), gdjs.Title_32SceneCode.GDBallPlayLabelObjects1);
/* Reuse gdjs.Title_32SceneCode.GDCloseBtnBgObjects1 */
gdjs.copyArray(runtimeScene.getObjects("CloseBtnLabel"), gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1);
gdjs.copyArray(runtimeScene.getObjects("Dummy_Ball"), gdjs.Title_32SceneCode.GDDummy_9595BallObjects1);
gdjs.copyArray(runtimeScene.getObjects("MusicLabel"), gdjs.Title_32SceneCode.GDMusicLabelObjects1);
gdjs.copyArray(runtimeScene.getObjects("MusicSlider"), gdjs.Title_32SceneCode.GDMusicSliderObjects1);
gdjs.copyArray(runtimeScene.getObjects("SettingsPanel"), gdjs.Title_32SceneCode.GDSettingsPanelObjects1);
gdjs.copyArray(runtimeScene.getObjects("SettingsTitle"), gdjs.Title_32SceneCode.GDSettingsTitleObjects1);
gdjs.copyArray(runtimeScene.getObjects("VolumeLabel"), gdjs.Title_32SceneCode.GDVolumeLabelObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(false);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "MenuCloseCooldown");
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDDummy_9595BallObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDDummy_9595BallObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDBallPlayLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDBallPlayLabelObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDSettingsPanelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDSettingsPanelObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDSettingsTitleObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDSettingsTitleObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDMusicLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDMusicLabelObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDVolumeLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDVolumeLabelObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDMusicSliderObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDMusicSliderObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDCloseBtnBgObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDCloseBtnBgObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("MusicSlider"), gdjs.Title_32SceneCode.GDMusicSliderObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Title_32SceneCode.GDMusicSliderObjects1.length;i<l;++i) {
    if ( gdjs.Title_32SceneCode.GDMusicSliderObjects1[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.Title_32SceneCode.GDMusicSliderObjects1[k] = gdjs.Title_32SceneCode.GDMusicSliderObjects1[i];
        ++k;
    }
}
gdjs.Title_32SceneCode.GDMusicSliderObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Title_32SceneCode.GDMusicSliderObjects1 */
gdjs.copyArray(runtimeScene.getObjects("VolumeLabel"), gdjs.Title_32SceneCode.GDVolumeLabelObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber((( gdjs.Title_32SceneCode.GDMusicSliderObjects1.length === 0 ) ? 0 :gdjs.Title_32SceneCode.GDMusicSliderObjects1[0].Value(null)));
}
{gdjs.evtTools.sound.setMusicOnChannelVolume(runtimeScene, 1, runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber());
}
{for(var i = 0, len = gdjs.Title_32SceneCode.GDVolumeLabelObjects1.length ;i < len;++i) {
    gdjs.Title_32SceneCode.GDVolumeLabelObjects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(5).getAsNumber()) + "%");
}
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


};

gdjs.Title_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Title_32SceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects1.length = 0;
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects2.length = 0;
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects3.length = 0;
gdjs.Title_32SceneCode.GDLEADERBOARDObjects1.length = 0;
gdjs.Title_32SceneCode.GDLEADERBOARDObjects2.length = 0;
gdjs.Title_32SceneCode.GDLEADERBOARDObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsPanelObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsPanelObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsPanelObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsTitleObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsTitleObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsTitleObjects3.length = 0;
gdjs.Title_32SceneCode.GDMusicLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDMusicLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDMusicLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDVolumeLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDVolumeLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDVolumeLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDMusicSliderObjects1.length = 0;
gdjs.Title_32SceneCode.GDMusicSliderObjects2.length = 0;
gdjs.Title_32SceneCode.GDMusicSliderObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnBgObjects1.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnBgObjects2.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnBgObjects3.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDBallPlayLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDBallPlayLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDBallPlayLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects3.length = 0;
gdjs.Title_32SceneCode.GDDummy_9595BallObjects1.length = 0;
gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length = 0;
gdjs.Title_32SceneCode.GDDummy_9595BallObjects3.length = 0;

gdjs.Title_32SceneCode.eventsList1(runtimeScene);
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects1.length = 0;
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects2.length = 0;
gdjs.Title_32SceneCode.GDOperatorPlusBitmapTextObjects3.length = 0;
gdjs.Title_32SceneCode.GDLEADERBOARDObjects1.length = 0;
gdjs.Title_32SceneCode.GDLEADERBOARDObjects2.length = 0;
gdjs.Title_32SceneCode.GDLEADERBOARDObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsPanelObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsPanelObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsPanelObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsTitleObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsTitleObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsTitleObjects3.length = 0;
gdjs.Title_32SceneCode.GDMusicLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDMusicLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDMusicLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDVolumeLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDVolumeLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDVolumeLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDMusicSliderObjects1.length = 0;
gdjs.Title_32SceneCode.GDMusicSliderObjects2.length = 0;
gdjs.Title_32SceneCode.GDMusicSliderObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnBgObjects3.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDSettingsBtnLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnBgObjects1.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnBgObjects2.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnBgObjects3.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDCloseBtnLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDBallPlayLabelObjects1.length = 0;
gdjs.Title_32SceneCode.GDBallPlayLabelObjects2.length = 0;
gdjs.Title_32SceneCode.GDBallPlayLabelObjects3.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects1.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects2.length = 0;
gdjs.Title_32SceneCode.GDNewTiledSprite2Objects3.length = 0;
gdjs.Title_32SceneCode.GDDummy_9595BallObjects1.length = 0;
gdjs.Title_32SceneCode.GDDummy_9595BallObjects2.length = 0;
gdjs.Title_32SceneCode.GDDummy_9595BallObjects3.length = 0;


return;

}

gdjs['Title_32SceneCode'] = gdjs.Title_32SceneCode;
