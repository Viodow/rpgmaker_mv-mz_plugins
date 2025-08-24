/*:
* @plugindesc Simple pathfinding enhancer for Events
* @author Viodow
* @help
* With this plugin (for RPGmaker MV & MZ) you can change the search limit
* for events and let the "Move to Player"-Movement-Command be adjusted
* for a better Pathfinding.
* 
* Default RPGmaker MV/MZ search limit for events is 12...
* Higher search limit = better, but it MAY/CAN lower the performance.
* 
* ------------------------------------------------------------
* 
* Version: 1.0
* Date (dd.mm.yyyy): 24.08.2025
* 
* - You can do everything you want with this plugin
* - You can use it commercially
* - You DON'T need to credit me
* 
* It's just a short & simple plugin. ^^
* 
* @target MV
* 
* @param changeSearchLimit
* @text Change the search limit
* @desc Set a value for the search limit - higher = better
* @type number
* @default 150
* 
* @param adjustMoveTowardPlayer
* @text Adjust "Move to Player"-Movement-Command
* @desc Can enhance the pathfinding (it's just a simple little change / adjustment)
* @type boolean
* @default true
*/

(() => {
	const pluginName = "Viodow_SimplePathfindingEnhancer";
	let Viodow_changeSearchLimit = Number(PluginManager.parameters(pluginName).changeSearchLimit);
	let Viodow_adjustMoveTowardPlayer = PluginManager.parameters(pluginName).adjustMoveTowardPlayer;
	
	Game_Character.prototype.searchLimit = function() {
		return Viodow_changeSearchLimit;
	};
	
	Game_Character.prototype.moveTowardPlayer = function() {
		if (Viodow_adjustMoveTowardPlayer == "true") {
			this.moveStraight(this.findDirectionTo($gamePlayer.x,$gamePlayer.y));
		} else {
			this.moveTowardCharacter($gamePlayer);
		};
	};
})();