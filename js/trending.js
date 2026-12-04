// ===== TRENDING PAGE =====
// Needs (in this order): cart.js, auth.js, data.js, then this file.

// 4 trending PCs from each section.
// The names MUST be the same as the names in data.js.
// If a name is wrong, the page fills the gap with another PC from that section.
var trendingPicks = [
  { tag: "GAMING",  title: "Gaming",  names: ["EdaCore Phantom", "EdaCore Titan", "EdaCore Apex", "EdaCore Vortex"] },
  { tag: "CREATOR", title: "Creator", names: ["EdaCore Creator Studio", "EdaCore ProArt", "EdaCore Stream", "EdaCore ProCreate"] },
  { tag: "OFFICE",  title: "Office",  names: ["EdaCore Business Pro", "EdaCore Office Lite", "EdaCore Swift Pro", "EdaCore ZenBook"] }
];


// ---------- 1. Find 4 PCs for one section ----------
function findTrendPcs(tag, names) {
  var list = [];

  // first: the PCs you named
  for (var i = 0; i < names.length; i++) {
    for (var j = 0; j < pcs.length; j++) {
      if (pcs[j].name.trim().toLowerCase() === names[i].trim().toLowerCase()) {
        list.push(pcs[j]);
      }
    }
  }

  // then: if some names were wrong, add other PCs from the same section
  for (var k = 0; k < pcs.length; k++) {
    if (list.length >= 4) {
      break;
    }
    if (pcs[k].tag === tag && list.indexOf(pcs[k]) === -1) {
      list.push(pcs[k]);
    }
  }

  return list;
}


// ---------- 2. Build the "More trending" sections ----------
var trendSections = document.getElementById("trendSections");

if (typeof pcs === "undefined" || typeof cardHTML !== "function") {
  // data.js is missing or loaded in the wrong order
  trendSections.innerHTML = '<p class="empty">Could not load the PCs. Check that data.js is linked before trending.js.</p>';
} else {
  var html = "";

  for (var s = 0; s < trendingPicks.length; s++) {
    var sec = trendingPicks[s];
    var found = findTrendPcs(sec.tag, sec.names);

    var cards = "";
    for (var c = 0; c < found.length; c++) {
      cards += cardHTML(found[c]);
    }

    html += '<div class="trend-block" id="trend-' + sec.tag.toLowerCase() + '">' +
              '<div class="section-head">' +
                '<div>' +
                  '<p class="label">TRENDING · ' + sec.tag + '</p>' +
                  '<h2>' + sec.title + '</h2>' +
                '</div>' +
                '<a href="prebuilt.html" class="btn btn-outline small">View all ' + sec.title.toLowerCase() + ' →</a>' +
              '</div>' +
              '<div class="grid-2">' + cards + '</div>' +
            '</div>';
  }

  trendSections.innerHTML = html;
}


// ---------- 3. Filter buttons: show one section, or all ----------
var trendFilters = document.getElementById("trendFilters");

if (trendFilters) {
  trendFilters.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) {
      return;
    }

    // make the clicked button black, the others white
    var buttons = trendFilters.querySelectorAll("button");
    for (var b = 0; b < buttons.length; b++) {
      if (buttons[b] === btn) {
        buttons[b].classList.add("active");
      } else {
        buttons[b].classList.remove("active");
      }
    }

    // show or hide each section
    var blocks = document.querySelectorAll(".trend-block");
    for (var t = 0; t < blocks.length; t++) {
      if (btn.dataset.go === "all" || btn.dataset.go === blocks[t].id) {
        blocks[t].style.display = "";
      } else {
        blocks[t].style.display = "none";
      }
    }
  });
}


// ---------- 4. "Popular parts" bars grow in ----------
function fillBars() {
  var bars = document.querySelectorAll(".bar-fill");
  for (var i = 0; i < bars.length; i++) {
    bars[i].style.width = bars[i].dataset.percent + "%";
  }
}
setTimeout(fillBars, 300);


// ---------- 5. "View full specs" pop-up (top 4 PCs) ----------
var modal      = document.getElementById("modal");
var modalImg   = document.getElementById("modal-img");
var modalTitle = document.getElementById("modal-title");
var modalPrice = document.getElementById("modal-price");
var modalSpecs = document.getElementById("modal-specs");
var modalAdd   = document.getElementById("modal-add");
var modalClose = document.getElementById("modal-close");

var openCard = null;   // the card the pop-up is showing

function openModal(card) {
  var img = card.querySelector(".card-img img");
  if (img) {
    modalImg.src = img.src;
    modalImg.alt = img.alt;
  } else {
    modalImg.src = "";
    modalImg.alt = "";
  }
  modalTitle.textContent = card.querySelector("h2").textContent;
  modalPrice.textContent = card.querySelector(".price").textContent;
  modalSpecs.innerHTML   = card.querySelector(".full-specs").innerHTML;

  openCard = card;
  modal.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeModal() {
  modal.classList.remove("open");
  document.body.classList.remove("no-scroll");
  openCard = null;
}

if (modal) {
  // open: "View full specs" button or the picture
  var topCards = document.querySelector("#trending .cards");
  if (topCards) {
    topCards.addEventListener("click", function (e) {
      var card = e.target.closest(".card");
      if (card && (e.target.closest(".view-btn") || e.target.closest(".card-img"))) {
        openModal(card);
      }
    });
  }

  // close: × button, click outside the box, or Esc
  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // "Add to cart" in the pop-up clicks the card's own button
  modalAdd.addEventListener("click", function () {
    if (openCard) {
      openCard.querySelector(".add-btn").click();
    }
    closeModal();
  });
}