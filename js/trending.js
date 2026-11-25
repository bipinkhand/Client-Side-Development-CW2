// 1. Find the things on the page
var buttons = document.querySelectorAll(".view-btn");
var modal = document.getElementById("modal");
var closeButton = document.getElementById("modal-close");

// 2. A function that opens the pop-up
function openModal(event) {
    var card = event.target.parentElement;

    document.getElementById("modal-img").src = card.querySelector("img").src;
    document.getElementById("modal-img").alt = card.querySelector("img").alt;
    document.getElementById("modal-title").textContent = card.querySelector("h2").textContent;
    document.getElementById("modal-price").textContent = card.querySelector(".price").textContent;
    document.getElementById("modal-specs").innerHTML = card.querySelector(".full-specs").innerHTML;

    modal.style.display = "block";
}

// 3. A function that closes the pop-up
function closeModal() {
    modal.style.display = "none";
}

// 4. Connect the buttons to the functions
for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", openModal);
}

closeButton.addEventListener("click", closeModal);