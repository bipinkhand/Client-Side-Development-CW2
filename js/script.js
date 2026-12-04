
document.getElementById("buildsGrid").innerHTML = pickPcs(recommendedNames).map(cardHTML).join("");
document.getElementById("trendGrid").innerHTML  = pickPcs(trendingNames).map(cardHTML).join("");
document.getElementById("partsList").innerHTML  = partsListHTML();
