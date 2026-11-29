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
    if (nutType == gameInfo.nutTypes.Peanut) {
      return 24;
    }
    if (nutType == gameInfo.nutTypes.DoublePeanut) {
      return 3;
    }
    if (nutType == gameInfo.nutTypes.Almond) {
      return 19;
    }
    if (nutType == gameInfo.nutTypes.DoubleAlmond) {
      return 3;
    }
    if (nutType == gameInfo.nutTypes.Cashew) {
      return 15;
    }
    if (nutType == gameInfo.nutTypes.DoubleCashew) {
      return 3;
    }

    if (nutType == gameInfo.nutTypes.Macadamia) {
      return 13;
    }
    if (nutType == gameInfo.nutTypes.DoubleMacadamia) {
      return 2;
    }
    if (nutType == gameInfo.nutTypes.Walnut) {
      return 10;
    }
    if (nutType == gameInfo.nutTypes.BadNut) {
      return 8;
    }

    console.assert(false, "Unknown nut type: " + nutType);
    return 0;
  }

  function getCardText(nutType) {
    if (
      nutType == gameInfo.nutTypes.DoublePeanut ||
      nutType == gameInfo.nutTypes.DoubleAlmond ||
      nutType == gameInfo.nutTypes.DoubleCashew ||
      nutType == gameInfo.nutTypes.DoubleMacadamia
    ) {
      return "2 Nuts: Can't be split";
    }

    if (nutType == gameInfo.nutTypes.BadNut) {
      return "Must be discarded.";
    }

    return null;
  }

  function getBasicConfigForNutType(nutType) {
    var config = {
      title: gameInfo.nutNames[nutType],
      craft: {
        number: gameInfo.getCraftNumber(nutType),
        points: gameInfo.getCraftPoints(nutType),
      },
      color: gameInfo.nutColors[nutType],
      nutType: nutType,
      imageClass: getImageClass(nutType),
      imageCount: getImageCount(nutType),
      text: getCardText(nutType),
      classes: ["nuts", "card"],
    };
    return config;
  }

  var gCardConfigs = null;

  const gSpecialCount = 5;
  const gNormalBaseCount = 12;
  const gBottomTwiddleCount = 12;
  const gTopTwiddleCount = 12;
  const gSquirrelCount = 2;

  function addConstantConfig(classes, value, count) {
    var config = {
      classes: classes,
      value: value,
      count: count,
    };
    gCardConfigs.push(config);
  }

  function addNormalConfig(classes, values, count) {
    console.assert(values, "values is null");
    console.assert(values.length == 3, "values should have 3 elements");
    var config = {
      classes: classes,
      values: values,
      count: count,
    };
    gCardConfigs.push(config);
  }

  function generateCardConfigs() {
    if (gCardConfigs) {
      return gCardConfigs;
    }

    gCardConfigs = [];

    // 10.
    addConstantConfig(["special", "good"], 3, gSpecialCount);
    addConstantConfig(["special", "bad"], -2, gSpecialCount);

    // 24
    addNormalConfig(["normal"], [0, 1, 2], gNormalBaseCount);
    addNormalConfig(["normal"], [1, 2, 3], gNormalBaseCount);

    // 24
    addNormalConfig(["twiddle", "bottom"], [1, 0, 2], gBottomTwiddleCount);
    addNormalConfig(["twiddle", "bottom"], [2, 1, 3], gBottomTwiddleCount);

    // 24
    addNormalConfig(["twiddle", "top"], [0, 2, 1], gTopTwiddleCount);
    addNormalConfig(["twiddle", "top"], [1, 3, 2], gTopTwiddleCount);

    // 18
    addNormalConfig(["squirrel"], [-1, 1, 1], gSquirrelCount);
    addNormalConfig(["squirrel"], [-1, 2, 2], gSquirrelCount);
    addNormalConfig(["squirrel"], [0, 1, 3], gSquirrelCount);
    addNormalConfig(["squirrel"], [0, 2, 2], gSquirrelCount);
    addNormalConfig(["squirrel"], [0, 0, 2], gSquirrelCount);
    addNormalConfig(["squirrel"], [0, 2, 0], gSquirrelCount);
    addNormalConfig(["squirrel"], [2, 0, 0], gSquirrelCount);
    addNormalConfig(["squirrel"], [-1, 2, 2], gSquirrelCount);
    addNormalConfig(["squirrel"], [0, -1, 2], gSquirrelCount);

    // Sum all the values.
    var values = [0, 0, 0];
    for (var i = 0; i < gCardConfigs.length; i++) {
      var config = gCardConfigs[i];
      if (config.values) {
        for (var j = 0; j < values.length; j++) {
          values[j] += config.values[j] * config.count;
        }
      } else {
        for (var j = 0; j < values.length; j++) {
          values[j] += config.value * config.count;
        }
      }
    }

    debugLog("generateCardConfigs", "Total values = " + JSON.stringify(values));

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
