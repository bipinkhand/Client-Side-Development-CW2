
function readStore(key, fallback){
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch(e){ return fallback; }
}
function writeStore(key, value){
  try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){}
}

// Accounts verfification
function currentUser(){ return readStore("pcb_user", null); }

function signUp(name, email, password){
  const users = readStore("pcb_users", {});
  email = email.trim().toLowerCase();
  if(users[email]) return "An account with this email already exists. Please log in.";
  users[email] = { name: name.trim(), email, password };
  writeStore("pcb_users", users);
  writeStore("pcb_user", { name: name.trim(), email });
  return "";   // empty text = no error
}

function logIn(email, password){
  const users = readStore("pcb_users", {});
  const u = users[email.trim().toLowerCase()];
  if(!u || u.password !== password) return "Wrong email or password.";
  writeStore("pcb_user", { name: u.name, email: u.email });
  return "";
}

function logOut(){
  try { localStorage.removeItem("pcb_user"); } catch(e){}
}

//Saved builds (one list per account) 
function buildsKey(){ const u = currentUser(); return u ? "pcb_builds_" + u.email : null; }
function getSavedBuilds(){ const k = buildsKey(); return k ? readStore(k, []) : []; }
function saveBuild(build){
  const k = buildsKey(); if(!k) return;
  const list = getSavedBuilds(); list.push(build); writeStore(k, list);
}
function deleteBuild(i){
  const k = buildsKey(); if(!k) return;
  const list = getSavedBuilds(); list.splice(i, 1); writeStore(k, list);
}

//Navbar button: "Log In" 
function updateLoginButton(){
  const u = currentUser();
  document.querySelectorAll("#loginBtn").forEach(btn => {
    btn.textContent = u ? "Hi, " + u.name.split(" ")[0] : "Log In";
    btn.title = u ? "My account" : "Log in or create an account";
  });
}
window.addEventListener("storage", updateLoginButton);
updateLoginButton();

// ☰ menu: open/close on click
var burger = document.getElementById("burger");
var menu = document.getElementById("menu");
if (burger && menu) {
  burger.addEventListener("click", function () {
    menu.classList.toggle("open");
  });
}