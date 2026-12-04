// Wrapped in a function so its names ($, gbp, selected...) can't clash with script.js / cart.js
(function () {

// =====================================================
//  1) EDIT YOUR PARTS HERE
//  Fields: brand, name, price, chips (small tags), trending (true/false)
//  CPU & motherboard have "socket" (must match)
//  CPU, GPU have "watts" (power use). PSU has "watts" (capacity)
// =====================================================
const categories = [
  { key:"cpu", short:"CPU", title:"Processor", parts:[
    { brand:"AMD",   name:"Ryzen 5 7600",    price:189, socket:"AM5",     watts:65,  chips:["6 cores / 12 threads","5.1 GHz boost"] },
    { brand:"INTEL", name:"Core i5-14600K",  price:279, socket:"LGA1700", watts:125, chips:["14 cores / 20 threads","5.3 GHz boost"] },
    { brand:"AMD",   name:"Ryzen 7 7800X3D", price:349, socket:"AM5",     watts:120, chips:["8 cores / 16 threads","96MB 3D V-Cache"], trending:true },
    { brand:"AMD",   name:"Ryzen 9 7950X",   price:459, socket:"AM5",     watts:170, chips:["16 cores / 32 threads","5.7 GHz boost"] },
    { brand:"INTEL", name:"Core i9-14900K",  price:539, socket:"LGA1700", watts:253, chips:["24 cores / 32 threads","6.0 GHz boost"], trending:true }
  ]},
  { key:"gpu", short:"GPU", title:"Graphics card", parts:[
    { brand:"NVIDIA", name:"GeForce RTX 4060",       price:299,  watts:115, chips:["8GB GDDR6","1080p gaming"] },
    { brand:"AMD",    name:"Radeon RX 7800 XT",      price:479,  watts:263, chips:["16GB GDDR6","1440p gaming"] },
    { brand:"NVIDIA", name:"GeForce RTX 4070 Super", price:579,  watts:220, chips:["12GB GDDR6X","1440p gaming"], trending:true },
    { brand:"NVIDIA", name:"GeForce RTX 4080 Super", price:999,  watts:320, chips:["16GB GDDR6X","4K gaming"] },
    { brand:"NVIDIA", name:"GeForce RTX 4090",       price:1749, watts:450, chips:["24GB GDDR6X","4K flagship"], trending:true }
  ]},
  { key:"mobo", short:"MOBO", title:"Motherboard", parts:[
    { brand:"MSI",      name:"B650 Tomahawk", price:159, socket:"AM5",     chips:["AM5","DDR5","ATX"] },
    { brand:"ASUS",     name:"ROG X670E",     price:289, socket:"AM5",     chips:["AM5","DDR5","PCIe 5.0"] },
    { brand:"GIGABYTE", name:"B760 Aorus",    price:139, socket:"LGA1700", chips:["LGA1700","DDR5","ATX"] },
    { brand:"ASUS",     name:"ROG Z790",      price:259, socket:"LGA1700", chips:["LGA1700","DDR5","WiFi 6E"] }
  ]},
  { key:"ram", short:"RAM", title:"Memory", parts:[
    { brand:"CORSAIR", name:"16GB DDR5-5600", price:59,  chips:["2 x 8GB","CL36"] },
    { brand:"G.SKILL", name:"32GB DDR5-6000", price:109, chips:["2 x 16GB","CL30"], trending:true },
    { brand:"G.SKILL", name:"32GB DDR5-6400", price:139, chips:["2 x 16GB","CL32"] },
    { brand:"CORSAIR", name:"64GB DDR5-6000", price:209, chips:["2 x 32GB","CL30"] }
  ]},
  { key:"ssd", short:"SSD", title:"Storage", parts:[
    { brand:"CRUCIAL",  name:"1TB NVMe",      price:69,  chips:["1TB","PCIe 4.0"] },
    { brand:"SAMSUNG",  name:"2TB NVMe",      price:119, chips:["2TB","PCIe 4.0"] },
    { brand:"WD BLACK", name:"SN850X 2TB",    price:149, chips:["2TB","7,300MB/s"], trending:true },
    { brand:"SAMSUNG",  name:"4TB NVMe Gen4", price:289, chips:["4TB","PCIe 4.0"] }
  ]},
  { key:"psu", short:"PSU", title:"Power supply", parts:[
    { brand:"CORSAIR", name:"RM650 650W",  price:79,  watts:650,  chips:["650W","80+ Gold"] },
    { brand:"SEASONIC",name:"750W Focus",  price:99,  watts:750,  chips:["750W","80+ Gold"] },
    { brand:"CORSAIR", name:"RM850x 850W", price:139, watts:850,  chips:["850W","80+ Gold"], trending:true },
    { brand:"CORSAIR", name:"RM1000x",     price:189, watts:1000, chips:["1000W","80+ Gold"] },
    { brand:"SEASONIC",name:"1200W Prime", price:249, watts:1200, chips:["1200W","80+ Platinum"] }
  ]},
  { key:"case", short:"CASE", title:"Case", parts:[
    { brand:"FRACTAL", name:"Compact Mesh", price:89,  chips:["Mini tower","Black"] },
    { brand:"NZXT",    name:"H6 Flow",      price:119, chips:["Mid tower","Black"], trending:true },
    { brand:"FRACTAL", name:"North White",  price:139, chips:["Mid tower","White"] },
    { brand:"LIAN LI", name:"O11 Full",     price:169, chips:["Full tower","Glass"] },
    { brand:"NZXT", name:"thermalright",    price:200, chips:["Full tower","ARGB"],trending:true  }
]},
  { key:"cool", short:"COOL", title:"Cooling", parts:[
    { brand:"NOCTUA", name:"NH-D15 Air",             price:39, chips:["Air tower","Very quiet"] },
    { brand:"ARCTIC", name:"Liquid Freezer III 240", price:79, chips:["240mm AIO"] },
    { brand:"ARCTIC", name:"Liquid Freezer III 360", price:99, chips:["360mm AIO"], trending:true }
  ]}
];
const gbp = n => "£" + n.toLocaleString("en-GB");
const $ = id => document.getElementById(id);
const selected = {};          // e.g. { cpu: partObject, gpu: partObject }
let current = 0;              // which step is open

// --- Save / load the build in the browser ---
function saveBuild(){
  const names = {};
  Object.keys(selected).forEach(k => names[k] = selected[k].name);
  try { localStorage.setItem("pcBuild", JSON.stringify(names)); } catch(e){}
}
function loadBuild(){
  try {
    const names = JSON.parse(localStorage.getItem("pcBuild") || "{}");
    categories.forEach(c => {
      const part = c.parts.find(p => p.name === names[c.key]);
      if(part) selected[c.key] = part;
    });
  } catch(e){}
}
function getProblems(){
  const problems = [];
  const { cpu, mobo, gpu, psu } = selected;
  if(cpu && mobo && cpu.socket !== mobo.socket){
    problems.push(`Socket mismatch: ${cpu.name} is ${cpu.socket} but ${mobo.name} is ${mobo.socket}.`);
  }
  if(psu && (cpu || gpu)){
    const load = (cpu ? cpu.watts : 0) + (gpu ? gpu.watts : 0) + 100;  // +100W for other parts
    if(psu.watts < load + 100){
      problems.push(`Power: estimated ${load}W load. Pick a PSU of at least ${load + 100}W.`);
    }
  }
  return problems;
}

// --- Draw the step tabs ---
function renderTabs(){
  $("tabs").innerHTML = categories.map((c,i) =>
    `<button class="${i===current?"active":""} ${selected[c.key]?"done":""}" data-i="${i}">
       <small>0${i+1}</small>${c.title}</button>`).join("");
}

// --- Draw the options of the current step ---
function renderOptions(){
  const cat = categories[current];
  $("catTitle").textContent = cat.title;
  $("catCount").textContent = cat.parts.length + " OPTIONS";
  $("options").innerHTML = cat.parts.map((p,i) => {
    const isSel = selected[cat.key] === p;
    let bad = false;   // flag parts that don't fit what is already chosen
    if(cat.key==="cpu"  && selected.mobo && p.socket !== selected.mobo.socket) bad = true;
    if(cat.key==="mobo" && selected.cpu  && p.socket !== selected.cpu.socket)  bad = true;
    return `
    <div class="option ${isSel?"selected":""} ${bad?"bad":""}" data-i="${i}">
      <div class="check"></div>
      <div>
        <div class="brand">${p.brand}</div>
        <h3>${p.name}</h3>
        <div class="chips">
          ${p.chips.map(c=>`<span class="chip">${c}</span>`).join("")}
          ${p.trending ? `<span class="chip trend">TRENDING</span>` : ""}
          ${bad ? `<span class="chip warn">NOT COMPATIBLE</span>` : ""}
        </div>
      </div>
      <div class="price">${gbp(p.price)}</div>
    </div>`;
  }).join("") + `
    <div class="next-row">
      <button class="btn btn-outline" id="prevBtn" ${current===0?"disabled":""}>← Back</button>
      <button class="btn btn-dark" id="nextBtn" ${current===categories.length-1?"disabled":""}>
        Next: ${categories[current+1] ? categories[current+1].title : "Done"} →</button>
    </div>`;
}

// --- Draw the summary box ---
function renderSummary(){
  let total = 0, count = 0;
  $("sumList").innerHTML = categories.map((c,i) => {
    const p = selected[c.key];
    if(p){ total += p.price; count++; }
    return `<div class="sum-row ${p?"filled":""}" data-i="${i}">
      <span>${c.short}</span><span>${p ? p.name : "Not selected"}</span><span>${p ? gbp(p.price) : "–"}</span></div>`;
  }).join("");
  $("total").textContent = gbp(total);
  $("partsCount").textContent = `${count} / ${categories.length} parts · inc. VAT · free assembly`;

  const problems = getProblems();
  let html = problems.map(t => `<div class="alert">⚠ ${t}</div>`).join("");
  if(!problems.length && count === categories.length) html = `<div class="ok">✓ All parts are compatible.</div>`;
  $("messages").innerHTML = html;
  $("addBtn").disabled = !(count === categories.length && !problems.length);
}

function renderAll(){ renderTabs(); renderOptions(); renderSummary(); }

// --- Clicks ---
$("tabs").addEventListener("click", e => {
  const b = e.target.closest("button"); if(!b) return;
  current = +b.dataset.i; renderAll();
});

$("sumList").addEventListener("click", e => {
  const r = e.target.closest(".sum-row"); if(!r) return;
  current = +r.dataset.i; renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

$("options").addEventListener("click", e => {
  // Back / Next buttons
  if(e.target.id === "prevBtn" && current > 0){ current--; renderAll(); return; }
  if(e.target.id === "nextBtn" && current < categories.length - 1){ current++; renderAll(); return; }

  // Choosing a part
  const o = e.target.closest(".option"); if(!o) return;
  const cat = categories[current];
  const part = cat.parts[+o.dataset.i];
  if(selected[cat.key] === part){
    delete selected[cat.key];                       // click again = unselect
  } else {
    selected[cat.key] = part;
    if(current < categories.length - 1) current++;  // jump to next step
  }
  saveBuild(); renderAll();
});

$("resetBtn").addEventListener("click", () => {
  Object.keys(selected).forEach(k => delete selected[k]);
  current = 0; saveBuild(); renderAll();
});

// Add the finished build to the cart (stored in the browser; a cart page can read "pcCartItems")
$("addBtn").addEventListener("click", () => {
  const parts = categories.map(c => [c.short, selected[c.key].name]);
  const price = categories.reduce((n,c) => n + selected[c.key].price, 0);
  try {
    const items = JSON.parse(localStorage.getItem("pcCartItems") || "[]");
    items.push({ id: Date.now(), name: "Custom Build", price, qty: 1, parts });
    localStorage.setItem("pcCartItems", JSON.stringify(items));
  } catch(e){}
  const badge = $("cartCount");                      // optional: only if your page has a cart badge
  if(badge) badge.textContent = (+badge.textContent || 0) + 1;
  $("messages").innerHTML = `<div class="ok">✓ Build added to cart.</div>`;
});

loadBuild();
renderAll();
// Save button: keeps the build in the browser and confirms
if ($("saveBtn")) {
  $("saveBtn").addEventListener("click", () => {
    saveBuild();
    $("messages").innerHTML = `<div class="ok">✓ Build saved. It will still be here next time you visit.</div>`;
  });
}

})();
