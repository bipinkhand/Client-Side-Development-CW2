var forms = document.querySelectorAll(".auth-form");

// small helper: write text into an element
function say(id, text) {
    document.getElementById(id).textContent = text;
}

// show one form and hide the others
function showForm(name) {
    for (var i = 0; i < forms.length; i++) {
        forms[i].classList.add("hidden");
    }
    document.getElementById(name + "-form").classList.remove("hidden");
}

document.getElementById("link-forgot").addEventListener("click", function () { showForm("forgot"); });
document.getElementById("link-signup").addEventListener("click", function () { showForm("signup"); });
document.getElementById("link-signin").addEventListener("click", function () { showForm("signin"); });
document.getElementById("link-back").addEventListener("click", function () { showForm("signin"); });

// the Google button is just for show
document.getElementById("google-btn").addEventListener("click", function () {
    say("signin-message", "Demo only: Google sign-in is not connected.");
});