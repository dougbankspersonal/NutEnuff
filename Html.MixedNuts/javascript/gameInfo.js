// For stuff like rules variants, etc.
define(["dojo/domReady!"], function () {
  const gMaxPlayers = 5;
  const gMinPlayers = 2;

  // Nut colors: alphabetical.
  const almondBackgroundColor = "#ff6363";
  const brazilBackgroundColor = "#ffc977";
  const cashewBackgroundColor = "#edff7b";
  const hazelnutBackgroundColor = "#afff69";
  const macadamiaBackgroundColor = "#65ffdb";
  const peanutBackgroundColor = "#7c94ff";
  const pistachioBackgroundColor = "#865eff";
  const walnutBackgroundColor = "#ff60c7";

  const badNutBackgroundColor = "#9e9e9e";

  // Nut types: alphabetical.
  const gNutTypes = {
    Almond: "almond",
    DoubleAlmond: "double-almond",
    Brazil: "brazil",
    Cashew: "cashew",
    DoubleCashew: "double-cashew",
    Hazelnut: "hazelnut",
    Macadamia: "macadamia",
    DoubleMacadamia: "double-macadamia",
    Peanut: "peanut",
    DoublePeanut: "double-peanut",
    Pistachio: "pistachio",
    Walnut: "walnut",

    BadNut: "bad-nut",
  };

  const gNutNames = {
    [gNutTypes.Almond]: "Almond",
    [gNutTypes.DoubleAlmond]: "Double<br>Almond",
    [gNutTypes.Brazil]: "Brazil Nut",
    [gNutTypes.Cashew]: "Cashew",
    [gNutTypes.DoubleCashew]: "Double<br>Cashew",
    [gNutTypes.Hazelnut]: "Hazelnut",
    [gNutTypes.Macadamia]: "Macadamia",
    [gNutTypes.DoubleMacadamia]: "Double<br>Macadamia",
    [gNutTypes.Peanut]: "Peanut",
    [gNutTypes.DoublePeanut]: "Double<br>Peanut",
    [gNutTypes.Pistachio]: "Pistachio",
    [gNutTypes.Walnut]: "Walnut",
    [gNutTypes.BadNut]: "Bad Nut",
  };

  const gNutColors = {
    [gNutTypes.Almond]: almondBackgroundColor,
    [gNutTypes.Brazil]: brazilBackgroundColor,
    [gNutTypes.Cashew]: cashewBackgroundColor,
    [gNutTypes.Hazelnut]: hazelnutBackgroundColor,
    [gNutTypes.Macadamia]: macadamiaBackgroundColor,
    [gNutTypes.Peanut]: peanutBackgroundColor,
    [gNutTypes.DoubleAlmond]: almondBackgroundColor,
    [gNutTypes.DoubleCashew]: cashewBackgroundColor,
    [gNutTypes.DoubleMacadamia]: macadamiaBackgroundColor,
    [gNutTypes.DoublePeanut]: peanutBackgroundColor,
    [gNutTypes.Pistachio]: pistachioBackgroundColor,
    [gNutTypes.Walnut]: walnutBackgroundColor,
    [gNutTypes.BadNut]: badNutBackgroundColor,
  };

  const gNutTypesArray = [
    gNutTypes.Peanut,
    gNutTypes.Almond,
    gNutTypes.Cashew,
    gNutTypes.Macadamia,
    gNutTypes.Walnut,
    gNutTypes.Pistachio,
    gNutTypes.Hazelnut,
  ];

  const gCoinString = "🪙";
  const gPackageString = "📦";

  function getCraftNumber(nutType) {
    if (
      nutType == gNutTypes.Macadamia ||
      nutType == gNutTypes.DoubleMacadamia
    ) {
      return 4;
    }
    if (nutType == gNutTypes.Walnut) {
      return 2;
    }
    return 3;
  }

  function getKingPoints(nutType) {
    if (nutType == gNutTypes.Peanut) {
      return 7;
    }
    if (nutType == gNutTypes.Almond) {
      return 6;
    }
    if (nutType == gNutTypes.Cashew) {
      return 5;
    }
    return 4;
  }

  function getCraftPoints(nutType) {
    if (
      nutType == gNutTypes.Macadamia ||
      nutType == gNutTypes.DoubleMacadamia
    ) {
      return 7;
    }

    if (nutType == gNutTypes.Peanut || nutType == gNutTypes.DoublePeanut) {
      return 2;
    }
    if (
      nutType == gNutTypes.Almond ||
      nutType == gNutTypes.Walnut ||
      nutType == gNutTypes.DoubleAlmond
    ) {
      return 3;
    }
    if (nutType == gNutTypes.Cashew || nutType == gNutTypes.DoubleCashew) {
      return 4;
    }
    return 0;
  }

  return {
    maxPlayers: gMaxPlayers,
    minPlayers: gMinPlayers,

    nutTypes: gNutTypes,
    nutTypesArray: gNutTypesArray,
    nutNames: gNutNames,
    nutColors: gNutColors,

    coinString: gCoinString,
    packageString: gPackageString,

    getCraftNumber: getCraftNumber,
    getCraftPoints: getCraftPoints,
    getKingPoints: getKingPoints,
  };
});
