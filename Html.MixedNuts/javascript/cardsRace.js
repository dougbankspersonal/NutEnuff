define([
  "sharedJavascript/cards",
  "sharedJavascript/debugLog",
  "sharedJavascript/htmlUtils",
  "javascript/cardsRaceData",
  "dojo/domReady!",
], function (cards, debugLogModule, htmlUtils, cardsRaceData) {
  var debugLog = debugLogModule.debugLog;

  //-----------------------------------------
  //
  // Constants
  //
  //-----------------------------------------

  //-----------------------------------------
  //
  // Functions
  //
  //-----------------------------------------
  function getValueString(value) {
    if (value <= 0) {
      return value.toString();
    }
    return "+" + value.toString();
  }

  function getValueToClassSuffix(value) {
    var suffix = "-";
    if (value < 0) {
      value = -value;
      suffix += "neg-";
    }
    suffix += value.toString();
    return suffix;
  }

  function addFields(parent, cardConfig) {
    console.log("addFields is here");
    debugLog("addFields", "cardConfig = " + JSON.stringify(cardConfig));

    if (cardConfig.value) {
      var singleValueContainerNode = htmlUtils.addDiv(
        parent,
        ["single-value-container"],
        "single-value-container",
      );

      var imageNode = htmlUtils.addImage(
        singleValueContainerNode,
        ["vehicles-all"],
        "vehicles-all",
      );

      var valueNode = htmlUtils.addDiv(
        singleValueContainerNode,
        ["big", "value"],
        "value",
        getValueString(cardConfig.value),
      );

      return singleValueContainerNode;
    } else {
      console.assert(cardConfig.values, "cardConfig.values is null");
      console.assert(
        cardConfig.values.length == 3,
        "cardConfig.values should have 3 elements",
      );
      var valuesContainerNode = htmlUtils.addDiv(
        parent,
        ["values-container"],
        "values-container",
      );
      for (var i = 0; i < cardConfig.values.length; i++) {
        var valueClass = "value" + getValueToClassSuffix(cardConfig.values[i]);
        var valueContainerNode = htmlUtils.addDiv(
          valuesContainerNode,
          ["value-container", valueClass],
          "value-container",
        );
        var vehicleImage = htmlUtils.addImage(
          valueContainerNode,
          ["vehicle", "vehicle-" + i],
          "vehicle",
        );
        var valueNode = htmlUtils.addDiv(
          valueContainerNode,
          ["value", "small"],
          "value",
          getValueString(cardConfig.values[i]),
        );
      }
      return valuesContainerNode;
    }
  }

  function addCardBack(parent) {
    debugLog("addCardBack", "in addCardBack");
    var classes = ["back", "race"];
    var backNode = htmlUtils.addCard(parent, classes, "back");

    var insetNode = htmlUtils.addDiv(backNode, ["inset"], "inset");

    var imageNode = htmlUtils.addImage(
      insetNode,
      ["vehicles-all"],
      "vehicles-all",
    );

    htmlUtils.addDiv(insetNode, ["title", "small"], "title-small", "Road");
    htmlUtils.addDiv(insetNode, ["title", "big"], "title-big", "Rally");

    return backNode;
  }

  function addCardFront(parent, index) {
    debugLog(
      "addCardFrontAtIndex",
      "Doug: addCardFrontAtIndex: index = " + index,
    );
    var cardConfigs = cardsRaceData.getCardConfigs();
    debugLog(
      "addCardFrontAtIndex",
      "Doug: addCardFrontAtIndex: cardConfigs = " + JSON.stringify(cardConfigs),
    );

    console.assert(cardConfigs, "cardConfigs is null");
    console.assert(parent, "parent is null");
    var cardConfig = cards.getCardConfigAtIndex(cardConfigs, index);

    debugLog(
      "addCardFront",
      "normal nuts cardConfig = " + JSON.stringify(cardConfig),
    );

    var idElements = ["race", index.toString()];
    var id = idElements.join(".");

    var classArray = [];
    classArray.push("race");
    classArray = classArray.concat(cardConfig.classes);
    var cardFrontNode = cards.addCardFront(parent, classArray, id);

    addFields(cardFrontNode, cardConfig);
    return cardFrontNode;
  }

  // This returned object becomes the defined value of this module
  return {
    addCardFront: addCardFront,
    addCardBack: addCardBack,
  };
});
