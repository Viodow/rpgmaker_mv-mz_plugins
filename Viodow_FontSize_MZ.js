/*:
* @plugindesc Change steps for font sizing and/or change default font sizes
* MZ-Version!
* @author Viodow
* @help
* With this plugin you can change the steps for the font sizing,
* so you can make your text 'x' smaller and 'y' bigger using \} and \{.
* 
* Also, you can change the default font size.
* Warning: Window-Size / Message-Box, etc. will be not affected / scaled!
* 
* To deactivate one of those "features" just use the value 0.
* RPGmaker MZ default font-size: 26
* 
* - Change default system font size (in-game / via plugin-command)
* (to change the default system font size go into "Database" -> "System 2")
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
* @param defaultMessageFontSize
* @text Default Message font size
* @desc Set the default font size for text-message & scroll-text.
* Deactivate this / use Default System font size, use: 0
* @type number
* @default 0
* 
* @param defaultBattleMessageFontSize
* @text Default Battle-Message font size
* @desc Set the default font size for text-message in battles.
* Deactivate this / use Default System font size, use: 0
* @type number
* @default 0
* 
* @param defaultNumberInputFontSize
* @text Default Number-Input font size
* @desc Set the default font size for Number-Input.
* Deactivate this / use Default System font size, use: 0
* @type number
* @default 0
* 
* @target MZ
* 
* @command change_FontSizeSettings
* @text Change Plugin-Settings
* @desc Change / adjust or reset the settings
* 
* @arg change_makeFontBigger
* @text makeFontBigger
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default 0
* 
* @arg change_makeFontSmaller
* @text makeFontSmaller
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default 0
* 
* @arg change_maxFontSize
* @text maxFontSize
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default 0
* 
* @arg change_minFontSize
* @text minFontSize
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default 0
* 
* @arg change_defaultSystemFontSize
* @text defaultSystemFontSize
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default 0
* 
* @arg change_defaultMessageFontSize
* @text defaultMessageFontSize
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default reset
* 
* @arg change_defaultBattleMessageFontSize
* @text defaultBattleMessageFontSize
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default 0
* 
* @arg change_defaultNumberInputFontSize
* @text defaultNumberInputFontSize
* @desc Input a Number (0 = don't change)
* or input text like 'reset' = reset this setting
* @type number
* @default 0
*/

(() => {
	const pluginName = "Viodow_FontSize_MZ";
	let Viodow_makeFontBigger = Number(PluginManager.parameters(pluginName).makeFontBigger);
	let Viodow_makeFontSmaller = Number(PluginManager.parameters(pluginName).makeFontSmaller);
	let Viodow_maxFontSize = Number(PluginManager.parameters(pluginName).maxFontSize);
	let Viodow_minFontSize = Number(PluginManager.parameters(pluginName).minFontSize);
	let Viodow_defaultSystemFontSize = 0;
	let Viodow_defaultMessageFontSize = Number(PluginManager.parameters(pluginName).defaultMessageFontSize);
	let Viodow_defaultBattleMessageFontSize = Number(PluginManager.parameters(pluginName).defaultBattleMessageFontSize);
	let Viodow_defaultNumberInputFontSize = Number(PluginManager.parameters(pluginName).defaultNumberInputFontSize);
	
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
			this.contents.fontFace = $gameSystem.mainFontFace();
			if (Viodow_defaultMessageFontSize > 0 && $gameMessage.isBusy() && !$gameTroop._inBattle && !$gameMessage.isNumberInput()) {
				this.contents.fontSize = Viodow_defaultMessageFontSize;
			} else if (Viodow_defaultBattleMessageFontSize > 0 && $gameMessage.isBusy() && $gameTroop._inBattle) {
				this.contents.fontSize = Viodow_defaultBattleMessageFontSize;
			} else if (Viodow_defaultNumberInputFontSize > 0 && $gameMessage.isNumberInput()) {
				this.contents.fontSize = Viodow_defaultNumberInputFontSize;
			} else {
				this.contents.fontSize = $gameSystem.mainFontSize();
			};
			this.resetTextColor();
		};
	};
	
	//Plugin Commands (MZ)
	PluginManager.registerCommand(pluginName, "change_FontSizeSettings", args => {
		if (parseInt(args.change_makeFontBigger) >= 0) {
			if (Number(args.change_makeFontBigger) > 0) Viodow_makeFontBigger = Number(args.change_makeFontBigger);
		} else {
			Viodow_makeFontBigger = Number(PluginManager.parameters(pluginName).makeFontBigger);
		};
		
		if (parseInt(args.change_makeFontSmaller) >= 0) {
			if (Number(args.change_makeFontSmaller) > 0) Viodow_makeFontSmaller = Number(args.change_makeFontSmaller);
		} else {
			Viodow_makeFontSmaller = Number(PluginManager.parameters(pluginName).makeFontSmaller);
		};
		
		if (parseInt(args.change_maxFontSize) >= 0) {
			if (Number(args.change_maxFontSize) > 0) Viodow_maxFontSize = Number(args.change_maxFontSize);
		} else {
			Viodow_maxFontSize = Number(PluginManager.parameters(pluginName).maxFontSize);
		};
		
		if (parseInt(args.change_minFontSize) >= 0) {
			if (Number(args.change_minFontSize) > 0) Viodow_minFontSize = Number(args.change_minFontSize);
		} else {
			Viodow_minFontSize = Number(PluginManager.parameters(pluginName).minFontSize);
		};
		
		if (parseInt(args.change_defaultSystemFontSize) >= 0) {
			if (Number(args.change_defaultSystemFontSize) > 0) Viodow_defaultSystemFontSize = Number(args.change_defaultSystemFontSize);
		} else {
			Viodow_defaultSystemFontSize = 0;
		};
		
		if (parseInt(args.change_defaultMessageFontSize) >= 0) {
			if (Number(args.change_defaultMessageFontSize) > 0) Viodow_defaultMessageFontSize = Number(args.change_defaultMessageFontSize);
		} else {
			Viodow_defaultMessageFontSize = Number(PluginManager.parameters(pluginName).defaultMessageFontSize);
		};
		
		if (parseInt(args.change_defaultBattleMessageFontSize) >= 0) {
			if (Number(args.change_defaultBattleMessageFontSize) > 0) Viodow_defaultBattleMessageFontSize = Number(args.change_defaultBattleMessageFontSize);
		} else {
			Viodow_defaultBattleMessageFontSize = Number(PluginManager.parameters(pluginName).defaultBattleMessageFontSize);
		};
		
		if (parseInt(args.change_defaultNumberInputFontSize) >= 0) {
			if (Number(args.change_defaultNumberInputFontSize) > 0) Viodow_defaultNumberInputFontSize = Number(args.change_defaultNumberInputFontSize);
		} else {
			Viodow_defaultNumberInputFontSize = Number(PluginManager.parameters(pluginName).defaultNumberInputFontSize);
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
		
		if (Viodow_defaultSystemFontSize > 0 || Viodow_defaultMessageFontSize > 0 || Viodow_defaultBattleMessageFontSize > 0 || Viodow_defaultNumberInputFontSize > 0) {
			Window_Base.prototype.resetFontSettings = function() {
				this.contents.fontFace = $gameSystem.mainFontFace();
				if (Viodow_defaultMessageFontSize > 0 && $gameMessage.isBusy() && !$gameTroop._inBattle && !$gameMessage.isNumberInput()) {
					this.contents.fontSize = Viodow_defaultMessageFontSize;
				} else if (Viodow_defaultBattleMessageFontSize > 0 && $gameMessage.isBusy() && $gameTroop._inBattle) {
					this.contents.fontSize = Viodow_defaultBattleMessageFontSize;
				} else if (Viodow_defaultNumberInputFontSize > 0 && $gameMessage.isNumberInput()) {
					this.contents.fontSize = Viodow_defaultNumberInputFontSize;
				} else if (Viodow_defaultSystemFontSize > 0) {
					this.contents.fontSize = Viodow_defaultSystemFontSize;
				} else {
					this.contents.fontSize = $gameSystem.mainFontSize();
				};
				this.resetTextColor();
			};
		};
	});
})();