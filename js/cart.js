// =====================================================
//  CART  (load this on every page)
//  1) reads and saves the cart in the browser
//  2) keeps the 🛒 number in the header up to date
//  3) "Add to cart" on any PC card adds that PC
//  4) on cart.html it draws the items and the order summary
//  5) + / − / Remove / Clear cart / Checkout buttons
//     (each item's quantity stays between 1 and 10)
// =====================================================

var CART_KEY = "pcCartItems";   // the same name workstation.js uses
var MIN_QTY = 1;                 // the smallest quantity for one item
var MAX_QTY = 10;                // the biggest quantity for one item


// ---------- 1) Reading and saving the cart ----------

function getCart() {
  var saved = localStorage.getItem(CART_KEY);
  if (!saved) {
    return [];
  }
  var cart = JSON.parse(saved);

  // keep every quantity between 1 and 10 (fixes carts saved before the limit)
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].qty > MAX_QTY) cart[i].qty = MAX_QTY;
    if (cart[i].qty < MIN_QTY) cart[i].qty = MIN_QTY;
  }
  return cart;
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCount();
}

// 1299 -> "£1,299"
function money(number) {
  return "£" + number.toLocaleString("en-GB");
}


// ---------- 2) The 🛒 number in the header ----------

function updateCount() {
  var countBox = document.getElementById("cartCount");
  if (countBox) {
    var cart = getCart();
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
      total = total + cart[i].qty;
    }
    countBox.textContent = total;
  }
}


// ---------- 3) Adding a PC ----------

// returns false if this PC is already at the maximum quantity
function addToCart(name, price) {
  var cart = getCart();
  var found = false;

  // already in the cart? then add one more, up to the maximum
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name && !cart[i].parts) {
      found = true;
      if (cart[i].qty >= MAX_QTY) {
        return false;
      }
      cart[i].qty = cart[i].qty + 1;
    }
  }

  // not in the cart yet? add it
  if (found === false) {
    cart.push({ id: Date.now(), name: name, price: price, qty: 1 });
  }

  saveCart(cart);
  return true;
}

// "Add to cart" button on any PC card (prebuilt, recommended, trending, home page)
document.addEventListener("click", function (event) {
  var button = event.target.closest(".add-btn");
  if (!button) {
    return;
  }

  var card = button.closest(".card");
  if (!card) {
    return;
  }

  var name  = "";
  var price = 0;

  if (button.dataset.name) {
    // trending top 4: <button class="add-btn" data-name="..." data-price="...">
    name  = button.dataset.name;
    price = Number(button.dataset.price);
  } else {
    // normal cards made by data.js
    var spans = card.querySelectorAll(".card-title span");
    name  = spans[0].textContent.trim();
    price = Number(spans[1].textContent.replace(/[^0-9]/g, ""));   // "£1,199" -> 1199
  }

  var added = addToCart(name, price);

  button.textContent = added ? "✓ Added" : "Max " + MAX_QTY + " in cart";
  setTimeout(function () {
    button.textContent = "Add to cart";
  }, 1200);
});


// ---------- 4) The cart page (cart.html) ----------

// the small grey text under each item's name
function itemDetails(item) {
  var details = "";

  if (item.detail) {
    // older items saved with a "detail" text
    details = item.detail;
  } else if (item.parts) {
    // a custom build from the Workstation page: list its parts
    for (var j = 0; j < item.parts.length; j++) {
      details = details + item.parts[j][0] + ": " + item.parts[j][1];
      if (j < item.parts.length - 1) {
        details = details + " · ";
      }
    }
  } else {
    details = "Pre-built PC · assembled and tested";
  }

  return details;
}

function showCart() {
  var area = document.getElementById("cartArea");
  if (!area) {
    return;   // not on the cart page
  }

  var cart = getCart();

  // ----- Empty cart -----
  if (cart.length === 0) {
    area.innerHTML =
      '<div class="cart-empty">' +
        '<div class="big-cart">🛒</div>' +
        '<p>Your cart is empty.</p>' +
        '<div class="btn-row" style="margin-top:0">' +
          '<a href="prebuilt.html" class="btn btn-dark" style="padding:18px 30px">Browse pre-built</a>' +
          '<a href="workstation.html" class="btn btn-outline" style="padding:18px 30px">Build it yourself</a>' +
        '</div>' +
      '</div>';
    return;
  }

  // ----- One row for each item -----
  var rows = "";
  var total = 0;
  var count = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var lineTotal = item.price * item.qty;
    total = total + lineTotal;
    count = count + item.qty;

    rows = rows +
      '<div class="cart-item">' +
        '<div>' +
          '<h3>' + item.name + '</h3>' +
          '<small>' + itemDetails(item) + '</small>' +
          '<button class="remove" data-act="remove" data-i="' + i + '">Remove</button>' +
        '</div>' +
        '<div class="qty-box">' +
          '<div class="qty">' +
            '<button data-act="minus" data-i="' + i + '" aria-label="One less"' + (item.qty <= MIN_QTY ? ' disabled' : '') + '>−</button>' +
            '<span aria-live="polite">' + item.qty + '</span>' +
            '<button data-act="plus" data-i="' + i + '" aria-label="One more"' + (item.qty >= MAX_QTY ? ' disabled' : '') + '>+</button>' +
          '</div>' +
          (item.qty >= MAX_QTY ? '<small class="qty-max">Max ' + MAX_QTY + '</small>' : '') +
        '</div>' +
        '<div class="price">' + money(lineTotal) + '</div>' +
      '</div>';
  }

  // ----- Order summary box -----
  var summary =
    '<aside class="order-box">' +
      '<div class="top"><p class="label">ORDER SUMMARY</p><strong>' + money(total) + '</strong></div>' +
      '<div class="rows">' +
        '<div><span>Items</span><span>' + count + '</span></div>' +
        '<div><span>Assembly &amp; 24h testing</span><span>Free</span></div>' +
        '<div><span>Delivery (5 working days)</span><span>Free</span></div>' +
      '</div>' +
      '<div class="actions">' +
        '<div id="orderMsg"></div>' +
        '<button class="btn btn-dark" data-act="checkout">Checkout →</button>' +
        '<button class="btn btn-outline" data-act="clear">Clear cart</button>' +
        '<a href="workstation.html" class="btn btn-outline" style="text-align:center">Build another PC</a>' +
      '</div>' +
    '</aside>';

  area.innerHTML = '<div class="cart-layout"><div>' + rows + '</div>' + summary + '</div>';
}


// ---------- 5) Buttons on the cart page ----------

document.addEventListener("click", function (event) {
  var button = event.target.closest("[data-act]");
  if (!button) {
    return;
  }

  var action = button.getAttribute("data-act");
  var i = Number(button.getAttribute("data-i"));
  var cart = getCart();

  if (action === "plus") {
    if (cart[i].qty < MAX_QTY) {
      cart[i].qty = cart[i].qty + 1;
    }

  } else if (action === "minus") {
    if (cart[i].qty > MIN_QTY) {   // stops at 1 – use "Remove" to delete the item
      cart[i].qty = cart[i].qty - 1;
    }

  } else if (action === "remove") {
    cart.splice(i, 1);

  } else if (action === "clear") {
    cart = [];

  } else if (action === "checkout") {
    // Demo only – connect to a payment service later
    document.getElementById("orderMsg").innerHTML =
      '<div class="ok">✓ Demo checkout – payments aren\'t connected yet.</div>';
    return;

  } else {
    return;
  }

  saveCart(cart);
  showCart();
});


// ---------- Start ----------
updateCount();
showCart();


// ---------- Header: make the link for this page green ----------
var navLinks = document.querySelectorAll(".nav nav a");
var thisPage = location.pathname.split("/").pop();   // e.g. "trending.html"
if (thisPage === "") {
  thisPage = "index.html";
}
for (var n = 0; n < navLinks.length; n++) {
  if (navLinks[n].getAttribute("href") === thisPage) {
    navLinks[n].classList.add("active");
  }
}