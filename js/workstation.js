// Wrapped in a function so its names ($, gbp, selected...) can't clash with script.js / cart.js
(function () {

// =====================================================
//  1) EDIT YOUR PARTS HERE
//  Fields: brand, name, price, chips (small tags), trending (true/false)
//  CPU & motherboard have "socket" (must match)
//  CPU, GPU have "watts" (power use). PSU has "watts" (capacity)
// =====================================================
var categories = [
  { key:"cpu", short:"CPU", title:"Processor", parts:[
    { brand:"AMD",   name:"Ryzen 5 7600",    price:159, socket:"AM5",     watts:65,  chips:["6 cores / 12 threads","5.1 GHz boost"] },
    { brand:"INTEL", name:"Core i5-14600K",  price:229, socket:"LGA1700", watts:125, chips:["14 cores / 20 threads","5.3 GHz boost"] },
    { brand:"AMD",   name:"Ryzen 7 7800X3D", price:269, socket:"AM5",     watts:120, chips:["8 cores / 16 threads","96MB 3D V-Cache"], trending:true },
    { brand:"AMD",   name:"Ryzen 9 7950X",   price:429, socket:"AM5",     watts:170, chips:["16 cores / 32 threads","5.7 GHz boost"] },
    { brand:"INTEL", name:"Core i9-14900K",  price:399, socket:"LGA1700", watts:253, chips:["24 cores / 32 threads","6.0 GHz boost"], trending:true }
  ]},
  { key:"gpu", short:"GPU", title:"Graphics card", parts:[
    { brand:"NVIDIA", name:"GeForce RTX 5060",       price:419,  watts:145, chips:["8GB GDDR7","1080p gaming"] },
    { brand:"AMD",    name:"Radeon RX 9070",         price:699,  watts:220, chips:["16GB GDDR6","1440p gaming"] },
    { brand:"NVIDIA", name:"GeForce RTX 5070",       price:769,  watts:250, chips:["12GB GDDR7","1440p gaming"], trending:true },
    { brand:"NVIDIA", name:"GeForce RTX 5080",       price:1659, watts:360, chips:["16GB GDDR7","4K gaming"] },
    { brand:"NVIDIA", name:"GeForce RTX 5090",       price:6799, watts:575, chips:["32GB GDDR7","4K flagship"], trending:true }
  ]},
  { key:"mobo", short:"MOBO", title:"Motherboard", parts:[
    { brand:"MSI",      name:"B650 Tomahawk", price:209, socket:"AM5",     chips:["AM5","DDR5","ATX"] },
    { brand:"ASUS",     name:"ROG X670E",     price:379, socket:"AM5",     chips:["AM5","DDR5","PCIe 5.0"] },
    { brand:"GIGABYTE", name:"B760 Aorus",    price:179, socket:"LGA1700", chips:["LGA1700","DDR5","ATX"] },
    { brand:"ASUS",     name:"ROG Z790",      price:339, socket:"LGA1700", chips:["LGA1700","DDR5","WiFi 6E"] }
  ]},
  { key:"ram", short:"RAM", title:"Memory", parts:[
    { brand:"CORSAIR", name:"16GB DDR5-5600", price:239, chips:["2 x 8GB","CL36"] },
    { brand:"G.SKILL", name:"32GB DDR5-6000", price:469, chips:["2 x 16GB","CL30"], trending:true },
    { brand:"G.SKILL", name:"32GB DDR5-6400", price:499, chips:["2 x 16GB","CL32"] },
    { brand:"CORSAIR", name:"64GB DDR5-6000", price:929, chips:["2 x 32GB","CL30"] }
  ]},
  { key:"ssd", short:"SSD", title:"Storage", parts:[
    { brand:"CRUCIAL",  name:"1TB NVMe",      price:139, chips:["1TB","PCIe 4.0"] },
    { brand:"SAMSUNG",  name:"2TB NVMe",      price:289, chips:["2TB","PCIe 4.0"] },
    { brand:"WD BLACK", name:"SN850X 2TB",    price:299, chips:["2TB","7,300MB/s"], trending:true },
    { brand:"SAMSUNG",  name:"4TB NVMe Gen4", price:469, chips:["4TB","PCIe 4.0"] }
  ]},
  { key:"psu", short:"PSU", title:"Power supply", parts:[
    { brand:"CORSAIR", name:"RM650 650W",  price:89,  watts:650,  chips:["650W","80+ Gold"] },
    { brand:"SEASONIC",name:"750W Focus",  price:109, watts:750,  chips:["750W","80+ Gold"] },
    { brand:"CORSAIR", name:"RM850x 850W", price:149, watts:850,  chips:["850W","80+ Gold"], trending:true },
    { brand:"CORSAIR", name:"RM1000x",     price:209, watts:1000, chips:["1000W","80+ Gold"] },
    { brand:"SEASONIC",name:"1200W Prime", price:279, watts:1200, chips:["1200W","80+ Platinum"] }
  ]},
  { key:"case", short:"CASE", title:"Case", parts:[
    { brand:"FRACTAL", name:"Compact Mesh", price:99,  chips:["Mini tower","Black"] },
    { brand:"NZXT",    name:"H6 Flow",      price:129, chips:["Mid tower","Black"], trending:true },
    { brand:"FRACTAL", name:"North White",  price:149, chips:["Mid tower","White"] },
    { brand:"LIAN LI", name:"O11 Full",     price:189, chips:["Full tower","Glass"] },
    { brand:"NZXT", name:"thermalright",    price:219, chips:["Full tower","ARGB"],trending:true  }
]},
  { key:"cool", short:"COOL", title:"Cooling", parts:[
    { brand:"NOCTUA", name:"NH-D15 Air",             price:119, chips:["Air tower","Very quiet"] },
    { brand:"ARCTIC", name:"Liquid Freezer III 240", price:89, chips:["240mm AIO"] },
    { brand:"ARCTIC", name:"Liquid Freezer III 360", price:109, chips:["360mm AIO"], trending:true }
  ]}
];

// =====================================================
//  2) HELPERS
// =====================================================

// Shows a price as £1,299
function gbp(n) {
  return "£" + n.toLocaleString("en-GB");
}

// Short way to write document.getElementById
function $(id) {
  return document.getElementById(id);
}

var selected = {};    // the chosen part for each step, e.g. { cpu: partObject, gpu: partObject }
var current = 0;      // which step is open


// --- Save / load the build in the browser ---
function saveBuild() {
  var names = {};
  for (var key in selected) {
    names[key] = selected[key].name;
  }
  try {
    localStorage.setItem("pcBuild", JSON.stringify(names));
  } catch (e) {
    // the browser won't save (e.g. private mode), so just carry on
  }
}

function loadBuild() {
  try {
    var names = JSON.parse(localStorage.getItem("pcBuild") || "{}");
    for (var i = 0; i < categories.length; i++) {
      var c = categories[i];
      for (var j = 0; j < c.parts.length; j++) {
        if (c.parts[j].name === names[c.key]) {
          selected[c.key] = c.parts[j];
        }
      }
    }
  } catch (e) {
    // nothing saved, or it couldn't be read
  }
}


// --- Check the chosen parts work together ---
function getProblems() {
  var problems = [];
  var cpu  = selected.cpu;
  var mobo = selected.mobo;
  var gpu  = selected.gpu;
  var psu  = selected.psu;

  // CPU and motherboard must have the same socket
  if (cpu && mobo && cpu.socket !== mobo.socket) {
    problems.push("Socket mismatch: " + cpu.name + " is " + cpu.socket + " but " + mobo.name + " is " + mobo.socket + ".");
  }

  // the power supply must be big enough (with 100W to spare)
  if (psu && (cpu || gpu)) {
    var load = 100;                 // +100W for the other parts
    if (cpu) { load = load + cpu.watts; }
    if (gpu) { load = load + gpu.watts; }

    if (psu.watts < load + 100) {
      problems.push("Power: estimated " + load + "W load. Pick a PSU of at least " + (load + 100) + "W.");
    }
  }

  return problems;
}


// =====================================================
//  3) DRAW THE PAGE
// =====================================================

// --- The step tabs ---
function renderTabs() {
  var html = "";
  for (var i = 0; i < categories.length; i++) {
    var c = categories[i];

    var classes = "";
    if (i === current)     { classes += "active "; }
    if (selected[c.key])   { classes += "done"; }

    html += '<button class="' + classes + '" data-i="' + i + '">' +
              '<small>0' + (i + 1) + '</small>' + c.title +
            '</button>';
  }
  $("tabs").innerHTML = html;
}

// --- The options of the current step ---
function renderOptions() {
  var cat = categories[current];
  $("catTitle").textContent = cat.title;
  $("catCount").textContent = cat.parts.length + " OPTIONS";

  var html = "";
  for (var i = 0; i < cat.parts.length; i++) {
    var p = cat.parts[i];
    var isSel = (selected[cat.key] === p);

    // flag parts that don't fit what is already chosen
    var bad = false;
    if (cat.key === "cpu" && selected.mobo && p.socket !== selected.mobo.socket) {
      bad = true;
    }
    if (cat.key === "mobo" && selected.cpu && p.socket !== selected.cpu.socket) {
      bad = true;
    }

    var classes = "option";
    if (isSel) { classes += " selected"; }
    if (bad)   { classes += " bad"; }

    var chips = "";
    for (var k = 0; k < p.chips.length; k++) {
      chips += '<span class="chip">' + p.chips[k] + '</span>';
    }
    if (p.trending) {
      chips += '<span class="chip trend">TRENDING</span>';
    }
    if (bad) {
      chips += '<span class="chip warn">NOT COMPATIBLE</span>';
    }

    html += '<div class="' + classes + '" data-i="' + i + '">' +
              '<div class="check"></div>' +
              '<div>' +
                '<div class="brand">' + p.brand + '</div>' +
                '<h3>' + p.name + '</h3>' +
                '<div class="chips">' + chips + '</div>' +
              '</div>' +
              '<div class="price">' + gbp(p.price) + '</div>' +
            '</div>';
  }

  // Back / Next buttons
  var backDisabled = "";
  if (current === 0) {
    backDisabled = "disabled";
  }

  var nextDisabled = "";
  var nextName = "Done";
  if (current === categories.length - 1) {
    nextDisabled = "disabled";
  } else {
    nextName = categories[current + 1].title;
  }

  html += '<div class="next-row">' +
            '<button class="btn btn-outline" id="prevBtn" ' + backDisabled + '>← Back</button>' +
            '<button class="btn btn-dark" id="nextBtn" ' + nextDisabled + '>Next: ' + nextName + ' →</button>' +
          '</div>';

  $("options").innerHTML = html;
}

// --- The summary box ---
function renderSummary() {
  var total = 0;
  var count = 0;
  var html = "";

  for (var i = 0; i < categories.length; i++) {
    var c = categories[i];
    var p = selected[c.key];

    if (p) {
      total = total + p.price;
      count++;
      html += '<div class="sum-row filled" data-i="' + i + '">' +
                '<span>' + c.short + '</span><span>' + p.name + '</span><span>' + gbp(p.price) + '</span>' +
              '</div>';
    } else {
      html += '<div class="sum-row" data-i="' + i + '">' +
                '<span>' + c.short + '</span><span>Not selected</span><span>–</span>' +
              '</div>';
    }
  }

  $("sumList").innerHTML = html;
  $("total").textContent = gbp(total);
  $("partsCount").textContent = count + " / " + categories.length + " parts · inc. VAT · free assembly";

  // warnings, or a tick when everything is chosen and fits
  var problems = getProblems();
  var messages = "";
  for (var j = 0; j < problems.length; j++) {
    messages += '<div class="alert">⚠ ' + problems[j] + '</div>';
  }

  var allChosen = (count === categories.length);
  if (problems.length === 0 && allChosen) {
    messages = '<div class="ok">✓ All parts are compatible.</div>';
  }
  $("messages").innerHTML = messages;

  // "Add to cart" only works when every part is chosen and there are no problems
  if (allChosen && problems.length === 0) {
    $("addBtn").disabled = false;
  } else {
    $("addBtn").disabled = true;
  }
}

function renderAll() {
  renderTabs();
  renderOptions();
  renderSummary();
}


// =====================================================
//  4) CLICKS
// =====================================================

// Click a step tab -> open that step
$("tabs").addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) {
    return;
  }
  current = Number(b.dataset.i);
  renderAll();
});

// Click a row in the summary -> open that step
$("sumList").addEventListener("click", function (e) {
  var r = e.target.closest(".sum-row");
  if (!r) {
    return;
  }
  current = Number(r.dataset.i);
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

$("options").addEventListener("click", function (e) {
  // Back / Next buttons
  if (e.target.id === "prevBtn" && current > 0) {
    current--;
    renderAll();
    return;
  }
  if (e.target.id === "nextBtn" && current < categories.length - 1) {
    current++;
    renderAll();
    return;
  }

  // Choosing a part
  var o = e.target.closest(".option");
  if (!o) {
    return;
  }
  var cat = categories[current];
  var part = cat.parts[Number(o.dataset.i)];

  if (selected[cat.key] === part) {
    delete selected[cat.key];            // click again = unselect
  } else {
    selected[cat.key] = part;
    if (current < categories.length - 1) {
      current++;                         // jump to the next step
    }
  }
  saveBuild();
  renderAll();
});

// Start again
$("resetBtn").addEventListener("click", function () {
  for (var key in selected) {
    delete selected[key];
  }
  current = 0;
  saveBuild();
  renderAll();
});

// Add the finished build to the cart (stored in the browser; a cart page can read "pcCartItems")
$("addBtn").addEventListener("click", function () {
  var parts = [];
  var price = 0;
  for (var i = 0; i < categories.length; i++) {
    var c = categories[i];
    parts.push([c.short, selected[c.key].name]);
    price = price + selected[c.key].price;
  }

  try {
    var items = JSON.parse(localStorage.getItem("pcCartItems") || "[]");
    items.push({ id: Date.now(), name: "Custom Build", price: price, qty: 1, parts: parts });
    localStorage.setItem("pcCartItems", JSON.stringify(items));
  } catch (e) {
    // the browser won't save, so just carry on
  }

  // optional: only if your page has a cart badge
  var badge = $("cartCount");
  if (badge) {
    var n = Number(badge.textContent) || 0;
    badge.textContent = n + 1;
  }
  $("messages").innerHTML = '<div class="ok">✓ Build added to cart.</div>';
});

// Save button: keeps the build in the browser and confirms
if ($("saveBtn")) {
  $("saveBtn").addEventListener("click", function () {
    saveBuild();
    $("messages").innerHTML = '<div class="ok">✓ Build saved. It will still be here next time you visit.</div>';
  });
}


// =====================================================
//  5) START
// =====================================================
loadBuild();
renderAll();

})();
