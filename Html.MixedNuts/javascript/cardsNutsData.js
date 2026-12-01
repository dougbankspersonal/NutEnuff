define([
  "sharedJavascript/cards",
  "sharedJavascript/debugLog",
  "javascript/gameInfo",
  "dojo/domReady!",
], function (cards, debugLogModule, gameInfo) {
  var debugLog = debugLogModule.debugLog;

  //-----------------------------------------
  //
  // Constants
  //
  //-----------------------------------------
  function getImageClass(nutType) {
    if (nutType == gameInfo.nutTypes.DoublePeanut) {
      return gameInfo.nutTypes.Peanut;
    }
    if (nutType == gameInfo.nutTypes.DoubleAlmond) {
      return gameInfo.nutTypes.Almond;
    }
    if (nutType == gameInfo.nutTypes.DoubleCashew) {
      return gameInfo.nutTypes.Cashew;
    }
    if (nutType == gameInfo.nutTypes.DoubleMacadamia) {
      return gameInfo.nutTypes.Macadamia;
    }
    return nutType;
  }

  function getImageCount(nutType) {
    if (
      nutType == gameInfo.nutTypes.DoublePeanut ||
      nutType == gameInfo.nutTypes.DoubleAlmond ||
      nutType == gameInfo.nutTypes.DoubleCashew ||
      nutType == gameInfo.nutTypes.DoubleMacadamia
    ) {
      return 2;
    }
    return 1;
  }

  function getCardCount(nutType) {
    const gNutTypeToCount = {
      [gameInfo.nutTypes.Peanut]: 24,
      [gameInfo.nutTypes.DoublePeanut]: 3,
      [gameInfo.nutTypes.Almond]: 19,
      [gameInfo.nutTypes.DoubleAlmond]: 3,
      [gameInfo.nutTypes.Cashew]: 15,
      [gameInfo.nutTypes.DoubleCashew]: 3,
      [gameInfo.nutTypes.Macadamia]: 13,
      [gameInfo.nutTypes.DoubleMacadamia]: 2,
      [gameInfo.nutTypes.Walnut]: 10,
      [gameInfo.nutTypes.BadNut]: 8,
    };
    console.assert(
      gNutTypeToCount[nutType] !== undefined,
      "Unknown nut type: " + nutType,
    );
    return gNutTypeToCount[nutType];
  }

  function getCardText(nutType) {
    if (
      nutType == gameInfo.nutTypes.DoublePeanut ||
      nutType == gameInfo.nutTypes.DoubleAlmond ||
      nutType == gameInfo.nutTypes.DoubleCashew ||
      nutType == gameInfo.nutTypes.DoubleMacadamia
    ) {
      return "Do not split";
    }

    if (nutType == gameInfo.nutTypes.BadNut) {
      return "Does not produce Fuel.<br>Can be held or discarded";
    }

    return null;
  }

  function getTitleFontAdjustment(nutType) {
    if (nutType == gameInfo.nutTypes.DoubleMacadamia) {
      return 0.8;
    }
    return 1;
  }

  function getBasicConfigsForNutType(nutType) {
    var singleConfig = {
      title: gameInfo.nutNames[nutType],
      craft: {
        number: gameInfo.getCraftNumber(nutType),
        points: gameInfo.getCraftPoints(nutType),
        object: gameInfo.getCraftObject(nutType),
      },
      color: gameInfo.nutColors[nutType],
      nutType: nutType,
      imageClass: getImageClass(nutType),
      imageCount: getImageCount(nutType),
      count: getCardCount(nutType),
      text: getCardText(nutType),
      classes: ["nuts", "card"],
      fontAdjustment: getTitleFontAdjustment(nutType),
    };
    return singleConfig;
  }

  var gCardConfigs = null;

  function generateCardConfigs() {
    if (gCardConfigs) {
      return gCardConfigs;
    }

    gCardConfigs = [];

    // Normal nut: "placed" side.
    for (var i = 0; i < gameInfo.nutTypesArray.length; i++) {
      var nutType = gameInfo.nutTypesArray[i];
      var cardConfigs = getBasicConfigsForNutType(nutType);
      gCardConfigs = gCardConfigs.concat(cardConfigs);
    }

    return gCardConfigs;
  }

  function getCardConfigs() {
    generateCardConfigs();
    return gCardConfigs;
  }

  function getNumCards() {
    generateCardConfigs();

    debugLog("getNumCards", "gCardConfigs = " + JSON.stringify(gCardConfigs));

    return cards.getNumCardsFromConfigs(gCardConfigs);
  }

  // This returned object becomes the defined value of this module
  return {
    getCardConfigs: getCardConfigs,
    getNumCards: getNumCards,
  };
});
