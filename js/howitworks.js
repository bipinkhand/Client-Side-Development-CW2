// ===== HOW IT WORKS: show the steps one click at a time (jQuery) =====
// Step 1 shows when the page loads.
// Each click on the button reveals the next step with an animation.

$(function () {
  var $steps   = $("#how .step");
  var $nextBtn = $("#next-btn");
  var shown    = 1;                       // how many steps are showing

  // hide every step except the first one
  $steps.slice(1).hide();

  // button text shows progress, e.g. "Show next step (2 of 4)"
  function updateButton() {
    $nextBtn.text("Show next step (" + (shown + 1) + " of " + $steps.length + ")");
  }
  updateButton();

  $nextBtn.on("click", function () {
    var $next = $steps.eq(shown);
    if (!$next.length) return;

    // slide the step in from below while it fades in
    $next
      .css({ opacity: 0, position: "relative", top: "30px" })
      .show()
      .animate({ opacity: 1, top: 0 }, 600);

    shown++;

    if (shown >= $steps.length) {
      // every step is showing: fade the button away
      $nextBtn.fadeOut(400);
    } else {
      updateButton();
    }
  });
});
