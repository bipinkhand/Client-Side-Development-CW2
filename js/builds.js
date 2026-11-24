// Hide all the steps when the page loads
var steps = document.querySelectorAll(".step");
for (var i = 0; i < steps.length; i++) {
    steps[i].classList.add("hidden");
}

// This function shows the next hidden step
function showNextStep() {
    var hiddenSteps = document.querySelectorAll(".step.hidden");

    if (hiddenSteps.length > 0) {
        hiddenSteps[0].classList.remove("hidden");
        hiddenSteps[0].classList.add("show");
    }
}

// Run the function when the button is clicked
document.getElementById("next-btn").addEventListener("click", showNextStep);