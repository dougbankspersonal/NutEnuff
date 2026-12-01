// For stuff like rules variants, etc.
define(["dojo/domReady!"], function () {
  const gMaxPlayers = 5;
  const gMinPlayers = 2;

  // Nut colors: alphabetical.
  const peanutThemeColor = "#B49AC8";
  const cashewThemeColor = "#518D88";
  const almondThemeColor = "#883747";
  const macadamiaThemeColor = "#E8DBBD";
  const walnutThemeColor = "#C16B39";

  const brazilThemeColor = "#ffc977";
  const hazelnutThemeColor = "#afff69";
  const pistachioThemeColor = "#865eff";
  const badNutThemeColor = "#9e9e9e";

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
    [gNutTypes.DoubleAlmond]: "2 x Almond",
    [gNutTypes.Brazil]: "Brazil Nut",
    [gNutTypes.Cashew]: "Cashew",
    [gNutTypes.DoubleCashew]: "2 x Cashew",
    [gNutTypes.Hazelnut]: "Hazelnut",
    [gNutTypes.Macadamia]: "Macadamia",
    [gNutTypes.DoubleMacadamia]: "2 x Macadamia",
    [gNutTypes.Peanut]: "Peanut",
    [gNutTypes.DoublePeanut]: "2 x Peanut",
    [gNutTypes.Pistachio]: "Pistachio",
    [gNutTypes.Walnut]: "Walnut",
    [gNutTypes.BadNut]: "Bad Nut",
  };

  const gNutColors = {
    [gNutTypes.Almond]: almondThemeColor,
    [gNutTypes.Brazil]: brazilThemeColor,
    [gNutTypes.Cashew]: cashewThemeColor,
    [gNutTypes.Hazelnut]: hazelnutThemeColor,
    [gNutTypes.Macadamia]: macadamiaThemeColor,
    [gNutTypes.Peanut]: peanutThemeColor,
    [gNutTypes.DoubleAlmond]: almondThemeColor,
    [gNutTypes.DoubleCashew]: cashewThemeColor,
    [gNutTypes.DoubleMacadamia]: macadamiaThemeColor,
    [gNutTypes.DoublePeanut]: peanutThemeColor,
    [gNutTypes.Pistachio]: pistachioThemeColor,
    [gNutTypes.Walnut]: walnutThemeColor,
    [gNutTypes.BadNut]: badNutThemeColor,
  };

  const gNutTypesArray = [
    gNutTypes.Peanut,
    gNutTypes.Almond,
    gNutTypes.Cashew,
    gNutTypes.Macadamia,
    gNutTypes.Walnut,
    gNutTypes.DoublePeanut,
    gNutTypes.DoubleAlmond,
    gNutTypes.DoubleCashew,
    gNutTypes.DoubleMacadamia,
    gNutTypes.BadNut,
  ];

  const gCoinString = "🪙";
  const gSpeedString = "⚡";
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
    if (nutType == gNutTypes.Almond || nutType == gNutTypes.DoubleAlmond) {
      return 3;
    }
    if (nutType == gNutTypes.Cashew || nutType == gNutTypes.DoubleCashew) {
      return 4;
    }
    return 0;
  }

  function getCraftObject(nutType) {
    if (nutType == gNutTypes.Walnut) {
      return "zoomies";
    }
    return null;
  }

  return {
    maxPlayers: gMaxPlayers,
    minPlayers: gMinPlayers,

    nutTypes: gNutTypes,
    nutTypesArray: gNutTypesArray,
    nutNames: gNutNames,
    nutColors: gNutColors,

    coinString: gCoinString,
    speedString: gSpeedString,
    packageString: gPackageString,

    getCraftNumber: getCraftNumber,
    getCraftPoints: getCraftPoints,
    getKingPoints: getKingPoints,
    getCraftObject: getCraftObject,
  };
});
