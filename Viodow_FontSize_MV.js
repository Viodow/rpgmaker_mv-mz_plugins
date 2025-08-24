/*:
* @plugindesc Change steps for font sizing and/or change default font sizes
* MV-Version!
* @author Viodow
* @help
* With this plugin you can change the steps for the font sizing,
* so you can make your text 'x' smaller and 'y' bigger using \} and \{.
* 
* Also, you can change the default font size.
* Warning: Window-Size / Message-Box, etc. will be not affected / scaled!
* 
* To deactivate one of those "features" just use the value 0.
* RPGmaker MV default font-size: 28
* 
* - Change default system font size
* (titlescreen, menu & options, name input, etc. - should affect everything)
* 
* - Change text-message font size
* (only change text-message and scroll-text)
* 
* - Change Battle-Text-Message font size
* (only change text-message in battles)
* 
* - Change Number-Input font size
* (only change number-input font size - also affects the text-message)
* 
* ------------------------------------------------------------
* 
* - Plugin-Commands (MV) - Change the settings later ingame:
* 
* makeFontBigger x
* 
* makeFontSmaller x
* 
* maxFontSize x
* 
* minFontSize x
* 
* defaultSystemFontSize x
* 
* resetDefaultSystemFontSize
* 
* (replace x with a number)
* 
* Example: makeFontBigger 5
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
* @param makeFontBigger
* @text Make font bigger
* @desc Size / value by which to increase the font size (\{)
* To deactivate this just use: 0
* @type number
* @default 4
* 
* @param makeFontSmaller
* @text Make font smaller
* @desc Size / value by which to decrease the font size (\})
* To deactivate this just use: 0
* @type number
* @default 4
* 
* @param maxFontSize
* @text Max. font size
* @desc Max. size of the font (\{)
* Only in combination with "Make font bigger"
* @type number
* @default 100
* 
* @param minFontSize
* @text Min. font size
* @desc Min. size of the font (\})
* Only in combination with "Make font smaller"
* @type number
* @default 8
* 
* @param defaultSystemFontSize
* @text Default System font size
* @desc Set the default font size for all system stuff (default 28).
* To deactivate this just use: 0
* @type number
* @default 0
* 
* @param defaultMessageFontSize
* @text Default Message font size
* @desc Set the default font size for text-message & scroll-text.
* Deactivate this / use Default System font size, just use: 0
* @type number
* @default 0
* 
* @param defaultBattleMessageFontSize
* @text Default Battle-Message font size
* @desc Set the default font size for text-message in battles.
* Deactivate this / use Default System font size, just use: 0
* @type number
* @default 0
* 
* @param defaultNumberInputFontSize
* @text Default Number-Input font size
* @desc Set the default font size for Number-Input.
* Deactivate this / use Default System font size, just use: 0
* @type number
* @default 0
*/

(() => {
	const pluginName = "Viodow_FontSize_MV";
	let Viodow_makeFontBigger = Number(PluginManager.parameters(pluginName).makeFontBigger);
	let Viodow_makeFontSmaller = Number(PluginManager.parameters(pluginName).makeFontSmaller);
	let Viodow_maxFontSize = Number(PluginManager.parameters(pluginName).maxFontSize);
	let Viodow_minFontSize = Number(PluginManager.parameters(pluginName).minFontSize);
	let Viodow_defaultSystemFontSize = Number(PluginManager.parameters(pluginName).defaultSystemFontSize);
	let Viodow_defaultMessageFontSize = Number(PluginManager.parameters(pluginName).defaultMessageFontSize);
	let Viodow_defaultBattleMessageFontSize = Number(PluginManager.parameters(pluginName).defaultBattleMessageFontSize);
	let Viodow_defaultNumberInputFontSize = Number(PluginManager.parameters(pluginName).defaultNumberInputFontSize);
	
	if (Viodow_defaultSystemFontSize > 0) {	
		Window_Base.prototype.standardFontSize = function() {
			Viodow_defaultSystemFontSize > 0 ? return Viodow_defaultSystemFontSize : return 28;
		};
	};
	
	if (Viodow_makeFontBigger > 0) {	
		Window_Base.prototype.makeFontBigger = function() {
			if (this.contents.fontSize <= Viodow_maxFontSize) this.contents.fontSize += Viodow_makeFontBigger;
		};
	};
	
	if (Viodow_makeFontSmaller > 0) {
		Window_Base.prototype.makeFontSmaller = function() {
			if (this.contents.fontSize >= Viodow_minFontSize) this.contents.fontSize -= Viodow_makeFontSmaller;
		};
	};
	
	if (Viodow_defaultMessageFontSize > 0 || Viodow_defaultBattleMessageFontSize > 0 || Viodow_defaultNumberInputFontSize > 0) {
		Window_Base.prototype.resetFontSettings = function() {
			this.contents.fontFace = this.standardFontFace();
			if (Viodow_defaultMessageFontSize > 0 && $gameMessage.isBusy() && !$gameTroop._inBattle && !$gameMessage.isNumberInput()) {
				this.contents.fontSize = Viodow_defaultMessageFontSize;
			} else if (Viodow_defaultBattleMessageFontSize > 0 && $gameMessage.isBusy() && $gameTroop._inBattle) {
				this.contents.fontSize = Viodow_defaultBattleMessageFontSize;
			} else if (Viodow_defaultNumberInputFontSize > 0 && $gameMessage.isNumberInput()) {
				this.contents.fontSize = Viodow_defaultNumberInputFontSize;
			} else {
				this.contents.fontSize = this.standardFontSize();
			};
			this.resetTextColor();
		};
	};
	
	//Plugin Commands (MV)
	if (Utils.RPGMAKER_NAME == "MV") {
		var _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
		Game_Interpreter.prototype.pluginCommand = function(command, args) {
			_Game_Interpreter_pluginCommand.call(this, command, args);
			
			if (command === 'makeFontBigger') {
				if (args.length >= 1) {
					Viodow_makeFontBigger = Number(args[0]);
					Window_Base.prototype.makeFontBigger = function() {
						if (this.contents.fontSize <= Viodow_maxFontSize) {
							this.contents.fontSize += Viodow_makeFontBigger;
						};
					};
				};
			} else if (command === 'makeFontSmaller') {
				if (args.length >= 1) {
					Viodow_makeFontSmaller = Number(args[0]);
					Window_Base.prototype.makeFontSmaller = function() {
						if (this.contents.fontSize >= Viodow_minFontSize) {
							this.contents.fontSize -= Viodow_makeFontSmaller;
						};
					};
				};
			} else if (command === 'maxFontSize') {
				if (args.length >= 1) {
					Viodow_maxFontSize = Number(args[0]);
					Window_Base.prototype.makeFontBigger = function() {
						if (this.contents.fontSize <= Viodow_maxFontSize) {
							this.contents.fontSize += Viodow_makeFontBigger;
						};
					};
				};
			} else if (command === 'minFontSize') {
				if (args.length >= 1) {
					Viodow_minFontSize = Number(args[0]);
					Window_Base.prototype.makeFontSmaller = function() {
						if (this.contents.fontSize >= Viodow_minFontSize) {
							this.contents.fontSize -= Viodow_makeFontSmaller;
						};
					};
				};
			} else if (command === 'defaultSystemFontSize') {
				if (args.length >= 1) {
					Window_Base.prototype.standardFontSize = function() {
						return Number(args[0]);
					};
				};
			} else if (command === 'resetDefaultFontSize') {
				Window_Base.prototype.standardFontSize = function() {
					if (Viodow_defaultSystemFontSize > 0) {
						return Viodow_defaultSystemFontSize
					} else {
						return 28;
					};
				};
			};
		};
	};
})();