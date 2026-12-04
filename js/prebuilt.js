// ===== PRE-BUILT PAGE =====
// The PCs are in data.js ("pcs"). Their tag decides which filter they appear under.
const grid = document.getElementById("prebuiltGrid");

function render(filter){
  const list = filter === "ALL" ? pcs : pcs.filter(p => p.tag === filter);
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<p class="empty">No PCs in this category yet.</p>`;
}

// Filter buttons
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if(!btn) return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  render(btn.dataset.filter);
});


// Show the "All" view when the page opens; prebuilt.html?filter=gaming also works
const start = (new URLSearchParams(location.search).get("filter") || "ALL").toUpperCase();
render(start);
document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("active", b.dataset.filter === start));

