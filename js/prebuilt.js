// PRE-BUILT PAGE
// The PCs are in data.js pcs. Their tag decides which filters they appear under.
var grid = document.getElementById("prebuiltGrid");
var filterButtons = document.querySelectorAll("#filters button");

// Show the PCs for one filter: "ALL", "GAMING", "CREATOR" or "OFFICE"
function render(filter) {
  var html = "";
  for (var i = 0; i < pcs.length; i++) {
    if (filter === "ALL" || pcs[i].tag === filter) {
      html += cardHTML(pcs[i]);
    }
  }

  if (html === "") {
    html = '<p class="empty">No PCs in this category yet.</p>';
  }
  grid.innerHTML = html;
}

// Make one filter button black, the others white
function setActiveButton(filter) {
  for (var i = 0; i < filterButtons.length; i++) {
    if (filterButtons[i].dataset.filter === filter) {
      filterButtons[i].classList.add("active");
    } else {
      filterButtons[i].classList.remove("active");
    }
  }
}

// Filter buttons
document.getElementById("filters").addEventListener("click", function (e) {
  var btn = e.target.closest("button");
  if (!btn) {
    return;
  }
  setActiveButton(btn.dataset.filter);
  render(btn.dataset.filter);
});

// Show the "All" view when opens prebuilt.html and filter = gaming also works
var start = new URLSearchParams(location.search).get("filter");
if (start) {
  start = start.toUpperCase();
} else {
  start = "ALL";
}
render(start);
setActiveButton(start);
