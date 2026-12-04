// ===== CONTACT FORM =====
// This is a demo: it checks the fields and shows a thank-you message.
// Works on contact.html and on the home page form.

var form = document.getElementById("contactForm");
var msg  = document.getElementById("formMsg");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // the fields that must be filled in
    // (subject only exists on contact.html, so we check it is there)
    var ids = ["name", "email", "subject", "message"];
    var fields = [];
    for (var i = 0; i < ids.length; i++) {
      var box = document.getElementById(ids[i]);
      if (box) {
        fields.push(box);
      }
    }

    // clear old red borders and messages
    for (var j = 0; j < fields.length; j++) {
      fields[j].classList.remove("field-error");
    }
    msg.className = "";
    msg.textContent = "";

    // 1) all fields filled?
    var emptyCount = 0;
    for (var k = 0; k < fields.length; k++) {
      if (fields[k].value.trim() === "") {
        fields[k].classList.add("field-error");
        emptyCount++;
      }
    }
    if (emptyCount > 0) {
      msg.className = "err";
      msg.textContent = "Please fill in all the fields marked *.";
      return;
    }

    // 2) email looks valid? (has @ and a dot after it)
    var email = document.getElementById("email");
    var value = email.value.trim();
    var at  = value.indexOf("@");
    var dot = value.lastIndexOf(".");
    if (at < 1 || dot < at + 2 || dot === value.length - 1 || value.indexOf(" ") !== -1) {
      email.classList.add("field-error");
      msg.className = "err";
      msg.textContent = "Please enter a valid email address.";
      return;
    }

    // 3) success
    var name = document.getElementById("name").value.trim();
    msg.className = "ok";
    msg.textContent = "Thanks " + name + "! A technician will reply within one working day.";
    form.reset();
  });
}