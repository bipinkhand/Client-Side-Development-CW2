// Cart page: draws the items saved by cart.js
const area = document.getElementById("cartArea");

function draw(){
  const items = getCart();

  // ----- Empty cart -----
  if(!items.length){
    area.innerHTML = `
      <div class="cart-empty">
        <div class="big-cart">🛒</div>
        <p>Your cart is empty.</p>
        <div class="btn-row" style="margin-top:0">
          <a href="prebuilt.html" class="btn btn-dark" style="padding:18px 30px">Browse pre-built</a>
          <a href="configurator.html" class="btn btn-outline" style="padding:18px 30px">Build it yourself</a>
        </div>
      </div>`;
    return;
  }

  // ----- Items + summary -----
  const total = items.reduce((t,i) => t + i.price * i.qty, 0);
  const count = items.reduce((t,i) => t + i.qty, 0);

  area.innerHTML = `
  <div class="cart-layout">
    <div>
      ${items.map((it,idx) => `
        <div class="cart-item">
          <div>
            <h3>${it.name}</h3>
            <small>${it.detail}</small>
            <button class="remove" data-act="remove" data-i="${idx}">Remove</button>
          </div>
          <div class="qty">
            <button data-act="minus" data-i="${idx}">−</button><span>${it.qty}</span><button data-act="plus" data-i="${idx}">+</button>
          </div>
          <div class="price">${gbp(it.price * it.qty)}</div>
        </div>`).join("")}
    </div>

    <aside class="order-box">
      <div class="top"><p class="label">ORDER SUMMARY</p><strong>${gbp(total)}</strong></div>
      <div class="rows">
        <div><span>Items</span><span>${count}</span></div>
        <div><span>Assembly &amp; 24h testing</span><span>Free</span></div>
        <div><span>Delivery (5 working days)</span><span>Free</span></div>
      </div>
      <div class="actions">
        <div id="orderMsg"></div>
        <button class="btn btn-dark" data-act="checkout">Checkout →</button>
        <button class="btn btn-outline" data-act="clear">Clear cart</button>
      </div>
    </aside>
  </div>`;
}

area.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if(!b) return;
  const items = getCart();
  const i = +b.dataset.i;
  switch(b.dataset.act){
    case "plus":   items[i].qty++; break;
    case "minus":  items[i].qty--; if(items[i].qty < 1) items.splice(i,1); break;
    case "remove": items.splice(i,1); break;
    case "clear":  items.length = 0; break;
    case "checkout":
      // Demo only – connect to a payment service later
      document.getElementById("orderMsg").innerHTML = `<div class="ok">✓ Demo checkout – payments aren't connected yet.</div>`;
      return;
  }
  saveCart(items);
  draw();
});

draw();
