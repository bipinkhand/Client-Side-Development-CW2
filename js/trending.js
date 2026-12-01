// ===== TRENDING PAGE =====
// Top part (written in trending.html): the 4 ranked PCs with photos + "View full specs" pop-up
// Bottom part (drawn here from data.js): Gaming / Creator / Office groups with filter buttons


// ---------- 1) Grow the "popular parts" bars ----------
var bars = document.querySelectorAll(".bar-fill");

function fillBars() {
    for (var i = 0; i < bars.length; i++) {
        var percent = bars[i].getAttribute("data-percent");
        bars[i].style.width = percent + "%";
    }
}

setTimeout(fillBars, 300);


// ---------- 2) "View full specs" pop-up for the 4 ranked PCs ----------
var modal = document.getElementById("modal");
var modalImg = document.getElementById("modal-img");
var modalTitle = document.getElementById("modal-title");
var modalPrice = document.getElementById("modal-price");
var modalSpecs = document.getElementById("modal-specs");
var viewButtons = document.querySelectorAll(".view-btn");

// fill the pop-up with the details of the card that was clicked
function openModal(card) {
    var img = card.querySelector(".card-img img");
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalTitle.textContent = card.querySelector("h2").textContent;
    modalPrice.textContent = card.querySelector(".price").textContent;
    modalSpecs.innerHTML = card.querySelector(".full-specs").innerHTML;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";   // stop the page scrolling behind
}

function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
}

for (var j = 0; j < viewButtons.length; j++) {
    viewButtons[j].addEventListener("click", function () {
        openModal(this.closest(".card"));
    });
}

// close with the X, by clicking the dark area outside, or with the Esc key
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
});
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
});


// ---------- 3) "Add to cart" on the 4 ranked PCs ----------
// cart.js reads the name/price from ".card-title", which these cards don't have,
// so these buttons use their own data-name / data-price instead.
var rankedButtons = document.querySelectorAll("#trending .add-btn[data-name]");

for (var k = 0; k < rankedButtons.length; k++) {
    rankedButtons[k].addEventListener("click", function (e) {
        e.stopPropagation();   // don't let cart.js's general handler run as well
        var button = this;
        addToCart(button.getAttribute("data-name"), Number(button.getAttribute("data-price")));
        button.textContent = "✓ Added";
        setTimeout(function () {
            button.textContent = "Add to cart";
        }, 1200);
    });
}


// ---------- 4) Gaming / Creator / Office groups (from data.js) ----------
// 4 PCs per group. Change the names here; they must match names in data.js.
var trendingPicks = [
    { tag: "GAMING",  title: "Gaming",  names: ["EdaCore Phantom", "EdaCore Titan", "EdaCore Infernape", "EdaCore Apex"] },
    { tag: "CREATOR", title: "Creator", names: ["EdaCore ProCreate", "EdaCore Creator Studio", "EdaCore Stream", "EdaCore Snorlax"] },
    { tag: "OFFICE",  title: "Office",  names: ["EdaCore Office Lite", "EdaCore ZenBook", "EdaCore Swift Pro", "EdaCore Business Pro"] }
];

document.getElementById("trendSections").innerHTML = trendingPicks.map(function (s) {
    return `
    <div class="trend-block" id="trend-${s.tag.toLowerCase()}">
        <div class="section-head">
            <div>
                <p class="label">TRENDING · ${s.tag}</p>
                <h2 style="margin:0">${s.title}</h2>
            </div>
            <a href="prebuilt.html?filter=${s.tag.toLowerCase()}" class="btn btn-outline small">View all ${s.title.toLowerCase()} →</a>
        </div>
        <div class="grid-2">${pickPcs(s.names).map(cardHTML).join("")}</div>
    </div>`;
}).join("");

// Filter buttons: show one group, or all of them
document.getElementById("trendFilters").addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#trendFilters button").forEach(function (b) {
        b.classList.toggle("active", b === btn);
    });
    document.querySelectorAll(".trend-block").forEach(function (block) {
        block.style.display = (btn.dataset.go === "all" || btn.dataset.go === block.id) ? "" : "none";
    });
});
