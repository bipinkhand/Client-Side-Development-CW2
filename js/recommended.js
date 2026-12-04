// ===== RECOMMENDED PAGE =====
// Which PCs show here is set by "recommendedNames" in data.js.
// The click-for-details pop-up comes from data.js.
document.getElementById("recGrid").innerHTML = pickPcs(recommendedNames).map(cardHTML).join("");