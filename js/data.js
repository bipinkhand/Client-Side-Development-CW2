var pcs = [
  //OFFICE
  { name:"EdaCore ExpertBook", price:629, tag:"OFFICE", desc:"Email, browsing and documents on a budget.", img:"../images/expertbook.webp", light:true,
    cpu:"Core i3-14100", gpu:"Integrated Intel UHD 730", ram:"8GB DDR4-3200", storage:"256GB NVMe", mobo:"MSI PRO H610M-E DDR4" },

  { name:"EdaCore Surface", price:799, tag:"OFFICE", desc:"Reliable all-rounder for daily work.", img:"../images/surface.webp", light:true,
    cpu:"Ryzen 5 5600G", gpu:"Integrated Radeon", ram:"16GB DDR4-3200", storage:"512GB NVMe", mobo:"MSI B550M PRO-VDH WiFi" },

  { name:"EdaCore ZenBook", price:969, tag:"OFFICE", desc:"Fast multitasking with plenty of tabs open.", img:"../images/zenbook.webp", light:true,
    cpu:"Core i5-14400", gpu:"Integrated Intel UHD 730", ram:"16GB DDR5-5600", storage:"512GB NVMe", mobo:"MSI PRO B760M-A" },

  { name:"EdaCore Office Lite", price:1099, tag:"OFFICE", desc:"Everyday basics, done right.", img:"../images/officelite.webp", light:true,
    cpu:"Ryzen 5 7600", gpu:"Integrated Radeon", ram:"16GB DDR5-5600", storage:"1TB NVMe", mobo:"MSI B650 Tomahawk" },

  { name:"EdaCore FrameDesk", price:1139, tag:"OFFICE", desc:"Built for teams, easy to manage and support.", img:"../images/framedesk.webp", light:true,
    cpu:"Core i5-14500", gpu:"Integrated Intel UHD 770", ram:"16GB DDR5-5600", storage:"1TB NVMe", mobo:"ASUS Pro B760M-CT-CSM" },

  { name:"EdaCore Swift Pro", price:1409, tag:"OFFICE", desc:"Strong integrated graphics, no extra card needed.", img:"../images/swiftpro.webp", light:true,
    cpu:"Ryzen 7 8700G", gpu:"Integrated Radeon 780M", ram:"32GB DDR5-5600", storage:"1TB NVMe", mobo:"ASUS Prime B650M-A WiFi" },

  { name:"EdaCore Business Pro", price:1419, tag:"OFFICE", desc:"Power for spreadsheets, calls and heavy multitasking.", img:"../images/businesspro.webp", light:true,
    cpu:"Core i7-14700", gpu:"Integrated Intel UHD 770", ram:"32GB DDR5-5600", storage:"1TB NVMe", mobo:"Gigabyte B760M DS3H" },

  { name:"EdaCore Jumpluff", price:3629, tag:"OFFICE", desc:"Top-tier power for professional workloads.", img:"../images/jumpluff.webp", light:false,
    cpu:"Ryzen 9 9950X", gpu:"GeForce RTX 5070 12GB", ram:"64GB DDR5-6000", storage:"2TB NVMe", mobo:"ASUS ProArt X870E-Creator WiFi" },


  //GAMING 
  { name:"EdaCore Spark", price:1129, tag:"GAMING", desc:"1080p esports, ready out of the box.", img:"../images/spark.webp", light:false,
    cpu:"Ryzen 5 5500", gpu:"GeForce RTX 5050 8GB", ram:"16GB DDR4-3200", storage:"512GB NVMe", mobo:"MSI B550 Gaming Plus" },

  { name:"EdaCore Pulse", price:1539, tag:"GAMING", desc:"Smooth 1080p at high settings.", img:"../images/pulse.webp", light:false,
    cpu:"Core i5-14400F", gpu:"GeForce RTX 5060 8GB", ram:"16GB DDR5-5600", storage:"1TB NVMe", mobo:"MSI PRO B760M-A" },

  { name:"EdaCore Vortex", price:1889, tag:"GAMING", desc:"The sweet spot for 1080p to 1440p.", img:"../images/vortex.webp", light:false,
    cpu:"Ryzen 5 7600", gpu:"GeForce RTX 5060 Ti 16GB", ram:"16GB DDR5-5600", storage:"1TB NVMe", mobo:"MSI MAG B650M Mortar WiFi" },

  { name:"EdaCore Nova", price:2219, tag:"GAMING", desc:"Next-gen platform built for 1440p.", img:"../images/nova.webp", light:false,
    cpu:"Core Ultra 5 245K", gpu:"GeForce RTX 5060 Ti 16GB", ram:"32GB DDR5-6000", storage:"1TB NVMe", mobo:"MSI MAG B860 Tomahawk WiFi" },

  { name:"EdaCore Titan", price:2399, tag:"GAMING", desc:"1440p high settings, no compromise.", img:"../images/titan.webp", light:false,
    cpu:"Ryzen 7 7700", gpu:"GeForce RTX 5070 12GB", ram:"32GB DDR5-6000", storage:"1TB NVMe", mobo:"MSI B650 Tomahawk" },

  { name:"EdaCore Phantom", price:2729, tag:"GAMING", desc:"Play, stream and create at once.", img:"../images/phantom.webp", light:false,
    cpu:"Core i7-14700K", gpu:"GeForce RTX 5070 12GB", ram:"32GB DDR5-6000", storage:"2TB NVMe", mobo:"ASUS TUF Gaming Z790-Plus WiFi" },

  { name:"EdaCore Infernape", price:3249, tag:"GAMING", desc:"High-fps 1440p with ray tracing.", img:"../images/infernape.png", light:false,
    cpu:"Ryzen 7 7800X3D", gpu:"GeForce RTX 5070 Ti 16GB", ram:"32GB DDR5-6000", storage:"2TB NVMe", mobo:"MSI MAG X670E Tomahawk WiFi" },

  { name:"EdaCore Apex", price:4019, tag:"GAMING", desc:"4K gaming without breaking a sweat.", img:"../images/apex.png", light:false,
    cpu:"Core Ultra 7 265K", gpu:"GeForce RTX 5080 16GB", ram:"32GB DDR5-6400", storage:"2TB NVMe", mobo:"ASUS ROG Strix Z890-E Gaming WiFi" },

  { name:"EdaCore Arceus", price:4509, tag:"GAMING", desc:"4K gaming plus serious creator power.", img:"../images/arceus.webp", light:false,
    cpu:"Ryzen 9 9900X", gpu:"GeForce RTX 5080 16GB", ram:"64GB DDR5-6000", storage:"2TB NVMe", mobo:"ASUS ROG Strix X870E-E Gaming WiFi" },

  { name:"EdaCore Slakoth", price:5199, tag:"GAMING", desc:"Maxed-out 4K and ray tracing, no limits.", img:"../images/slakoth.webp", light:false,
    cpu:"Ryzen 9 9950X3D", gpu:"GeForce RTX 5080 16GB", ram:"64GB DDR5-6400", storage:"4TB NVMe", mobo:"ASUS ROG Crosshair X870E Hero" },

  // CREATOR 
  { name:"EdaCore ProCreate Audio", price:1529, tag:"CREATOR", desc:"Quiet and fast for music production.", img:"../images/procreateaudio.webp", light:true,
    cpu:"Ryzen 7 7700", gpu:"Integrated Radeon", ram:"32GB DDR5-5600", storage:"2TB NVMe", mobo:"ASUS Prime B650M-A WiFi" },

  { name:"EdaCore ProArt", price:1699, tag:"CREATOR", desc:"Your first step into editing and design.", img:"../images/proart.webp", light:false,
    cpu:"Ryzen 5 7600", gpu:"GeForce RTX 5050 8GB", ram:"32GB DDR5-5600", storage:"1TB NVMe", mobo:"MSI PRO B650M-A WiFi" },

  { name:"EdaCore Creator Studio", price:1839, tag:"CREATOR", desc:"Photo, video and design work made smooth.", img:"../images/creator.webp", light:false,
    cpu:"Ryzen 7 7700", gpu:"GeForce RTX 5050 8GB", ram:"32GB DDR5-6000", storage:"1TB NVMe", mobo:"MSI B650 Tomahawk" },

  { name:"EdaCore Workplace", price:1939, tag:"CREATOR", desc:"Fast RAW editing and batch exports.", img:"../images/workplace.webp", light:false,
    cpu:"Core i5-14600K", gpu:"GeForce RTX 5060 8GB", ram:"32GB DDR5-5600", storage:"1TB NVMe", mobo:"MSI PRO Z790-P WiFi" },

  { name:"EdaCore Stream", price:2389, tag:"CREATOR", desc:"Play, stream and record without lag.", img:"../images/stream.webp", light:false,
    cpu:"Ryzen 7 7700X", gpu:"GeForce RTX 5060 Ti 16GB", ram:"32GB DDR5-6000", storage:"2TB NVMe", mobo:"ASUS TUF Gaming B650-Plus WiFi" },

  { name:"EdaCore Hitmonchan", price:3099, tag:"CREATOR", desc:"Rendering, CAD and large projects.", img:"../images/hitmonchan.jpg", light:false,
    cpu:"Ryzen 9 7900", gpu:"GeForce RTX 5060 Ti 16GB", ram:"64GB DDR5-5600", storage:"2TB NVMe", mobo:"ASUS ProArt B650-Creator" },

  { name:"EdaCore ProCreate", price:3409, tag:"CREATOR", desc:"Smooth 4K timelines and quick renders.", img:"../images/procreate.webp", light:false,
    cpu:"Core i7-14700K", gpu:"GeForce RTX 5070 12GB", ram:"64GB DDR5-5600", storage:"2TB NVMe", mobo:"ASUS ProArt Z790-Creator WiFi" },

  { name:"EdaCore Cerelac", price:3849, tag:"CREATOR", desc:"Modeling, animation and GPU rendering.", img:"../images/cerelac.webp", light:false,
    cpu:"Ryzen 9 7900X", gpu:"GeForce RTX 5070 Ti 16GB", ram:"64GB DDR5-6000", storage:"2TB NVMe", mobo:"ASUS ProArt B650-Creator" },

  { name:"EdaCore Snorlax", price:4669, tag:"CREATOR", desc:"Pro-grade power for demanding projects.", img:"../images/snorlax.webp", light:false,
    cpu:"Core Ultra 9 285K", gpu:"GeForce RTX 5080 16GB", ram:"64GB DDR5-6400", storage:"2TB NVMe", mobo:"ASUS ProArt Z890-Creator WiFi" },

  { name:"EdaCore Articuno", price:5389, tag:"CREATOR", desc:"Heavy 8K edits and big scenes, handled.", img:"../images/articuno.webp", light:false,
    cpu:"Ryzen 9 9950X", gpu:"GeForce RTX 5080 16GB", ram:"96GB DDR5-6000", storage:"4TB NVMe", mobo:"ASUS ProArt X870E-Creator WiFi" },

  { name:"EdaCore ArkBok", price:11999, tag:"CREATOR", desc:"The ultimate creative machine.", img:"../images/arkbok.webp", light:false,
    cpu:"Ryzen 9 9950X3D", gpu:"GeForce RTX 5090 32GB", ram:"128GB DDR5-5600", storage:"4TB NVMe", mobo:"ASUS ProArt X870E-Creator WiFi" }
]; 

var recommendedNames = ["EdaCore Titan", "EdaCore Creator Studio", "EdaCore Infernape", "EdaCore Business Pro", "EdaCore Apex"];
var trendingNames    = ["EdaCore Office Lite", "EdaCore Stream", "EdaCore Spark"];

// Top parts this week: name, "BRAND · TYPE", price
var topParts = [
  ["Liquid Freezer III 360",    "ARCTIC · COOLER", 109],
  ["H6 Flow",                   "NZXT · CASE",     129],
  ["RM850x 850W",               "CORSAIR · PSU",   149],
  ["Ryzen 7 7800X3D",           "AMD · CPU",       269],
  ["SN850X 2TB NVMe",           "WD BLACK · SSD",  299],
  ["Core i9-14900K",            "INTEL · CPU",     399],
  ["Trident Z5 32GB DDR5-6000", "G.SKILL · RAM",   499],
  ["GeForce RTX 5070",          "NVIDIA · GPU",    769],
  ["GeForce RTX 5090",          "NVIDIA · GPU",   6799]
];

// ===== HELPERS =====

// Finds the PCs with these names (capitals and extra spaces don't matter)
function pickPcs(names) {
  var list = [];
  for (var i = 0; i < names.length; i++) {
    var wanted = names[i].trim().toLowerCase();
    for (var j = 0; j < pcs.length; j++) {
      if (pcs[j].name.trim().toLowerCase() === wanted) {
        list.push(pcs[j]);
        break;
      }
    }
  }
  return list;
}

// Shows a price as £1,299 (kept here so data.js doesn't need any other file)
function formatPrice(n) {
  return "£" + n.toLocaleString("en-GB");
}

// ===== PC PICTURES =====
// Each PC uses its own picture if you fill in  img:"../images/your-photo.jpg"
// Otherwise it uses its section's picture: images/gaming.svg,
// images/creator.svg or images/office.svg
// If a picture can't be found, the grey "PC IMAGE" box shows instead.
var sectionPictures = {
  GAMING:  "../images/gaming.svg",
  CREATOR: "../images/creator.svg",
  OFFICE:  "../images/office.svg"
};

function pictureOf(pc) {
  var img = "";
  if (pc.img) {
    img = pc.img.trim();
  }

  // If you only typed a file name (e.g. "pulse.webp"), look for it in images/
  if (img !== "" && img.indexOf("/") === -1) {
    img = "../images/" + img;
  }

  if (img !== "") {
    return img;
  }
  if (sectionPictures[pc.tag]) {
    return sectionPictures[pc.tag];
  }
  return "";
}

function pictureHTML(pc) {
  var src = pictureOf(pc);
  if (src === "") {
    return "";
  }

  var backup = "";
  if (sectionPictures[pc.tag]) {
    backup = sectionPictures[pc.tag];
  }

  // If the photo is missing, try the section picture; if that is missing too, show the grey box
  var onerr;
  if (backup !== "" && backup !== src) {
    onerr = "if(this.dataset.b){this.remove()}else{this.dataset.b=1;this.src='" + backup + "'}";
  } else {
    onerr = "this.remove()";
  }

  return '<img src="' + src + '" alt="' + pc.name + '" ' +
         'style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" ' +
         'onerror="' + onerr + '">';
}

// One product card
function cardHTML(b) {
  var lightClass = "";
  if (b.light) {
    lightClass = "light";
  }

  return '<article class="card">' +
           '<div class="img-box ' + lightClass + '">PC IMAGE' + pictureHTML(b) +
             '<span class="badge" style="z-index:1">' + b.tag + '</span>' +
           '</div>' +
           '<div class="card-body">' +
             '<div class="card-title"><span>' + b.name + '</span><span>' + formatPrice(b.price) + '</span></div>' +
             '<p class="card-desc">' + b.desc + '</p>' +
             '<div class="specs">' +
               '<div><small>CPU</small>' + b.cpu + '</div>' +
               '<div><small>GPU</small>' + b.gpu + '</div>' +
               '<div><small>RAM</small>' + b.ram + '</div>' +
               '<div><small>STORAGE</small>' + b.storage + '</div>' +
             '</div>' +
             '<button class="btn btn-outline small add-btn">Add to cart</button>' +
           '</div>' +
         '</article>';
}

// Lots of cards, one after another
function cardsHTML(list) {
  var html = "";
  for (var i = 0; i < list.length; i++) {
    html += cardHTML(list[i]);
  }
  return html;
}

// Ranked "top parts" list
function partsListHTML() {
  var html = "";
  for (var i = 0; i < topParts.length; i++) {
    var part = topParts[i];

    // 1 -> "01", 2 -> "02" ... 10 -> "10"
    var rank = String(i + 1);
    if (rank.length < 2) {
      rank = "0" + rank;
    }

    html += '<li>' +
              '<em>' + rank + '</em>' +
              '<div>' + part[0] + '<small>' + part[1] + '</small></div>' +
              '<span>' + formatPrice(part[2]) + '</span>' +
            '</li>';
  }
  return html;
}


// ===== CLICK A CARD -> BIG POP-UP WITH ALL THE PARTS =====
function initViewer() {

  // The look of the pop-up
  var css =
    '<style>' +
    '#viewer { display:none; position:fixed; inset:0; z-index:1000; background:rgba(0,0,0,.85); align-items:center; justify-content:center; padding:30px 100px; }' +
    '#viewer.open { display:flex; }' +
    '#viewer .box { position:relative; width:100%; max-width:1100px; max-height:100%; overflow:auto; display:grid; grid-template-columns:1fr 1fr; background:#fff; }' +
    '#viewer .pic { position:relative; min-height:420px; display:flex; align-items:center; justify-content:center; background:#222; color:#888; font-family:\'Space Mono\',monospace; }' +
    '#viewer .pic img { width:100%; height:100%; object-fit:cover; }' +
    '#viewer .info { padding:44px 40px; }' +
    '#viewer .info small { font-family:\'Space Mono\',monospace; color:#777; letter-spacing:.15em; }' +
    '#viewer .info h2 { font-size:34px; font-weight:700; margin:10px 0 6px; }' +
    '#viewer .info h3 { font-size:26px; font-weight:700; }' +
    '#viewer .row { display:flex; justify-content:space-between; gap:20px; padding:10px 0; border-top:1px solid #e4e4e4; }' +
    '#viewer .row span:first-child { font-size:14px; color:#444; white-space:nowrap; }' +
    '#viewer .row b { font-family:\'Space Mono\',monospace; font-weight:400; font-size:11px; color:#aaa; margin-right:6px; }' +
    '#viewer .row span:last-child { text-align:right; font-weight:500; }' +
    '#viewer .add { width:100%; margin-top:22px; padding:16px; font-size:16px; font-weight:500; background:#0a0a0a; color:#fff; border:1px solid #0a0a0a; cursor:pointer; }' +
    '#viewer .add:hover { background:#333; }' +
    '#viewer .close { position:absolute; top:12px; right:12px; width:40px; height:40px; background:#fff; border:1px solid #000; font-size:22px; cursor:pointer; }' +
    '#viewer .arrow { position:absolute; top:50%; transform:translateY(-50%); width:60px; height:60px; background:#fff; border:1px solid #000; font-size:32px; cursor:pointer; }' +
    '#viewer .arrow:hover { background:#c6ff00; }' +
    '#viewer .prev { left:20px; }' +
    '#viewer .next { right:20px; }' +
    '@media (max-width:900px) {' +
      '#viewer { padding:16px 16px 90px; }' +
      '#viewer .box { grid-template-columns:1fr; }' +
      '#viewer .pic { min-height:200px; }' +
      '#viewer .info { padding:25px; }' +
      '#viewer .arrow { top:auto; bottom:16px; transform:none; }' +
    '}' +
    '</style>';
  document.head.insertAdjacentHTML("beforeend", css);

  // The pop-up itself
  var popup =
    '<div id="viewer">' +
      '<button class="arrow prev">&lt;</button>' +
      '<div class="box">' +
        '<button class="close">×</button>' +
        '<div class="pic"></div>' +
        '<div class="info"></div>' +
      '</div>' +
      '<button class="arrow next">&gt;</button>' +
    '</div>';
  document.body.insertAdjacentHTML("beforeend", popup);

  var viewer = document.getElementById("viewer");
  var cardList = [];   // the cards you can flick through
  var current = 0;     // which one is showing

  // Finds the PC in "pcs" that a card is showing
  function findPc(card) {
    var title = card.querySelector(".card-title span");
    if (!title) {
      return null;
    }
    var name = title.textContent.trim();
    for (var i = 0; i < pcs.length; i++) {
      if (pcs[i].name.trim() === name) {
        return pcs[i];
      }
    }
    return null;
  }

  // Show one PC
  function showPc(i) {
    // wrap round: after the last card comes the first, before the first comes the last
    current = (i + cardList.length) % cardList.length;
    var pc = findPc(cardList[current]);

    var parts = [
      ["01", "Processor",     pc.cpu],
      ["02", "Graphics card", pc.gpu],
      ["03", "Motherboard",   pc.mobo],
      ["04", "Memory",        pc.ram],
      ["05", "Storage",       pc.storage]
    ];

    var rows = "";
    for (var p = 0; p < parts.length; p++) {
      var value = parts[p][2];
      if (!value) {
        value = "–";
      }
      rows += '<div class="row"><span><b>' + parts[p][0] + '</b>' + parts[p][1] + '</span><span>' + value + '</span></div>';
    }

    viewer.querySelector(".pic").innerHTML = "PC IMAGE" + pictureHTML(pc);
    viewer.querySelector(".info").innerHTML =
      '<small>' + pc.tag + ' · ' + (current + 1) + ' / ' + cardList.length + '</small>' +
      '<h2>' + pc.name + '</h2>' +
      '<h3>' + formatPrice(pc.price) + '</h3>' +
      '<p style="color:#777;margin:10px 0 20px">' + pc.desc + '</p>' +
      rows +
      '<button class="add">🛒 Add to cart</button>';

    // "Add to cart" in the pop-up clicks the card's own button
    var addButton = viewer.querySelector(".add");
    addButton.onclick = function () {
      var cardButton = cardList[current].querySelector(".add-btn");
      if (cardButton) {
        cardButton.click();
      }
      addButton.textContent = "✓ Added to cart";
    };
  }

  function closeViewer() {
    viewer.classList.remove("open");
  }

  // Click a card -> open
  document.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (!card || e.target.closest("button") || !findPc(card)) {
      return;
    }

    // only the cards you can see in that section
    cardList = [];
    var all = card.parentElement.querySelectorAll(".card");
    for (var i = 0; i < all.length; i++) {
      if (all[i].offsetParent !== null && findPc(all[i])) {
        cardList.push(all[i]);
      }
    }

    showPc(cardList.indexOf(card));
    viewer.classList.add("open");
  });

  // Buttons
  viewer.querySelector(".prev").onclick = function () { showPc(current - 1); };
  viewer.querySelector(".next").onclick = function () { showPc(current + 1); };
  viewer.querySelector(".close").onclick = closeViewer;

  // Click outside the box -> close
  viewer.onclick = function (e) {
    if (e.target === viewer) {
      closeViewer();
    }
  };

  // Keys: arrows to move, Esc to close
  document.addEventListener("keydown", function (e) {
    if (!viewer.classList.contains("open")) {
      return;
    }
    if (e.key === "ArrowLeft") {
      showPc(current - 1);
    } else if (e.key === "ArrowRight") {
      showPc(current + 1);
    } else if (e.key === "Escape") {
      closeViewer();
    }
  });
}

if (document.body) {
  initViewer();
} else {
  document.addEventListener("DOMContentLoaded", initViewer);
}
