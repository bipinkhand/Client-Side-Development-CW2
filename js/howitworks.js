// Hide all the steps when the page loads
var steps = document.querySelectorAll("#how .step");
var nextBtn = document.getElementById("next-btn");

for (var i = 0; i < steps.length; i++) {
    steps[i].classList.add("hidden");
}

// This function shows the next hidden step
function showNextStep() {
    var hiddenSteps = document.querySelectorAll("#how .step.hidden");

    if (hiddenSteps.length > 0) {
        hiddenSteps[0].classList.remove("hidden");
        hiddenSteps[0].classList.add("show");
    }

    // When every step is showing, hide the button
    if (hiddenSteps.length <= 1) {
        nextBtn.style.display = "none";
    }
}

// Run the function when the button is clicked
if (nextBtn) {
    nextBtn.addEventListener("click", showNextStep);
}