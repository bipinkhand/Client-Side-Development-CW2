// Step 1 is showing when the page loads.
// The button then shows step 2, 3 and 4, one at a time.
var steps = document.querySelectorAll("#how .step");
var nextBtn = document.getElementById("next-btn");

// hide every step EXCEPT the first one (start the loop at 1, not 0)
for (var i = 1; i < steps.length; i++) {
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