var bars = document.querySelectorAll(".bar-fill");

function fillBars() {
    for (var i = 0; i < bars.length; i++) {
        var percent = bars[i].getAttribute("data-percent");
        bars[i].style.width = percent + "%";
    }
}

setTimeout(fillBars, 300);

// ===== "View full specs" pop-up =====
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