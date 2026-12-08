// =====================================================
//  "FIND YOUR PC" QUIZ  (How it works page)
//  10 questions, one at a time.
//
//  How the result is worked out:
//  1) "points" from the answers decide the TYPE of PC: gaming / creator / office
//  2) the BUDGET answer picks the matching ready-made spec from "builds" below,
//     so the parts always fit the money (parts prices are for December 2026)
//  3) a few answers (storage, cooling, case, look) fine-tune the spec,
//     but only if the budget can pay for it
//
//  To change a question or answer, edit quizQuestions.
//  To change the suggested parts or prices, edit builds.
// =====================================================

var quizQuestions = [
    {   // 1
        question: "What will you mostly use your PC for?",
        answers: [
            { text: "🎮 Gaming",                    points: { gaming: 3 } },
            { text: "🎬 Video, photo or 3D work",  points: { creator: 3 } },
            { text: "💼 Work, study and browsing",  points: { office: 3 } },
            { text: "📡 Gaming and streaming",     points: { gaming: 2, creator: 2 } }
        ]
    },
    {   // 2
        question: "Which of these sounds most like you?",
        answers: [
            { text: "Fortnite, Valorant, CS2 at high fps",     points: { gaming: 2 } },
            { text: "Big new games at max settings",           points: { gaming: 3 } },
            { text: "Premiere, Photoshop or Blender",          points: { creator: 3 } },
            { text: "Teams, Office and lots of browser tabs",  points: { office: 3 } }
        ]
    },
    {   // 3
        question: "What screen will you use it with?",
        answers: [
            { text: "1080p (Full HD)",   points: { office: 1 },             screen: 1 },
            { text: "1440p (2K)",        points: { gaming: 1, creator: 1 }, screen: 2 },
            { text: "4K",                points: { gaming: 1, creator: 2 }, screen: 3 },
            { text: "Not sure yet",      points: {},                        screen: 1 }
        ]
    },
    {   // 4
        question: "How much do you do at once?",
        answers: [
            { text: "One thing at a time",                     points: { office: 1 } },
            { text: "Lots of tabs, music and chat open",       points: { office: 1, gaming: 1 } },
            { text: "Editing or rendering while browsing",     points: { creator: 2 } },
            { text: "Gaming + streaming + Discord together",   points: { gaming: 1, creator: 1 } }
        ]
    },
    {   // 5
        question: "How much storage do you need?",
        answers: [
            { text: "Just a few apps and documents",       points: { office: 2 },   storage: 1 },
            { text: "A handful of games or projects",      points: {},              storage: 1 },
            { text: "A big game library",                  points: { gaming: 1 },   storage: 2 },
            { text: "Huge video and photo files",          points: { creator: 2 },  storage: 3 }
        ]
    },
    {   // 6
        question: "How quiet does it need to be?",
        answers: [
            { text: "I don't mind a bit of fan noise",   points: { gaming: 1 },              quiet: 1 },
            { text: "Fairly quiet, please",              points: {},                         quiet: 2 },
            { text: "As silent as possible",             points: { creator: 1, office: 1 },  quiet: 3 }
        ]
    },
    {   // 7
        question: "How big can the PC be?",
        answers: [
            { text: "Small – it sits on my desk",         points: { office: 1 },             pcCase: "Compact mini tower" },
            { text: "Normal size is fine",                points: {},                        pcCase: "Mid tower with good airflow" },
            { text: "Big – I want room to upgrade later", points: { gaming: 1, creator: 1 }, pcCase: "Full tower with space for upgrades", caseLevel: 2 }
        ]
    },
    {   // 8
        question: "How should it look?",
        answers: [
            { text: "Plain and simple",        points: { office: 1 },   style: "Clean, no lighting" },
            { text: "A little bit of RGB",     points: {},              style: "Glass side panel with soft RGB" },
            { text: "Full RGB, show it off",   points: { gaming: 1 },   style: "Glass panels and full RGB fans", styleLevel: 2 },
            { text: "All-white build",         points: {},              style: "All-white parts and case",       styleLevel: 2 }
        ]
    },
    {   // 9
        question: "What is your budget?",
        answers: [
            { text: "Under £1,200",      points: { office: 1 },             budget: 1 },
            { text: "£1,200 – £2,000",  points: {},                        budget: 2 },
            { text: "£2,000 – £3,500",  points: { gaming: 1, creator: 1 }, budget: 3 },
            { text: "£3,500 or more",   points: { gaming: 1, creator: 1 }, budget: 4 }
        ]
    },
    {   // 10
        question: "Do you want to pick every part yourself?",
        answers: [
            { text: "Yes, I want to choose each part",  build: true },
            { text: "No, give me a ready-made PC",      build: false }
        ]
    }
];

// The budget ranges, shown in the result
var budgetNames = { 1: "Under £1,200", 2: "£1,200 – £2,000", 3: "£2,000 – £3,500", 4: "£3,500 or more" };

// =====================================================
//  SUGGESTED BUILDS  (UK prices, December 2026)
//  One build for each type of PC at each budget.
//  Memory (RAM) prices are very high in 2026, so cheaper builds
//  use 16GB and only the bigger budgets move up to 32GB or 64GB.
//  "screen" = the biggest screen the graphics card handles well (1 = 1080p, 2 = 1440p, 3 = 4K)
// =====================================================
var builds = {
    gaming: {
        1: { price: 1150,  screen: 1,
             cpu: "AMD Ryzen 5 5500 (6 cores)",           gpu: "RTX 5050 8GB – 1080p gaming",
             ram: "16GB DDR4",                             storage: "1TB NVMe SSD",
             cooling: "Tower air cooler",                  psu: "650W 80+ Bronze" },
        2: { price: 1850, screen: 2,
             cpu: "AMD Ryzen 5 7600X (6 cores)",          gpu: "RTX 5060 Ti 16GB – high-fps 1080p and 1440p",
             ram: "16GB DDR5-6000",                        storage: "1TB NVMe SSD",
             cooling: "Tower air cooler",                  psu: "750W 80+ Gold" },
        3: { price: 3100, screen: 2,
             cpu: "AMD Ryzen 7 7700X (8 cores)",          gpu: "RTX 5070 Ti 16GB – the 1440p sweet spot",
             ram: "32GB DDR5-6000",                        storage: "2TB NVMe SSD",
             cooling: "240mm liquid cooler",               psu: "850W 80+ Gold" },
        4: { price: 3750, screen: 3,
             cpu: "AMD Ryzen 7 9800X3D (best for gaming)", gpu: "RTX 5080 16GB – built for 4K",
             ram: "32GB DDR5-6000",                        storage: "2TB NVMe SSD",
             cooling: "360mm liquid cooler",               psu: "1000W 80+ Gold" }
    },
    creator: {
        1: { price: 1200,  screen: 1,
             cpu: "AMD Ryzen 5 5600 (6 cores)",           gpu: "RTX 5050 8GB – light editing",
             ram: "16GB DDR4",                             storage: "1TB NVMe SSD",
             cooling: "Tower air cooler",                  psu: "650W 80+ Bronze" },
        2: { price: 1900, screen: 2,
             cpu: "AMD Ryzen 7 7700 (8 cores)",           gpu: "RTX 5060 8GB – smooth 1080p and 1440p editing",
             ram: "32GB DDR5-5600",                        storage: "1TB NVMe SSD",
             cooling: "Tower air cooler",                  psu: "750W 80+ Gold" },
        3: { price: 2650, screen: 2,
             cpu: "AMD Ryzen 9 9900X (12 cores)",         gpu: "RTX 5070 12GB – fast renders",
             ram: "32GB DDR5-6000",                        storage: "2TB NVMe SSD",
             cooling: "240mm liquid cooler",               psu: "850W 80+ Gold" },
        4: { price: 4600, screen: 3,
             cpu: "AMD Ryzen 9 9950X (16 cores)",         gpu: "RTX 5080 16GB – 4K timelines and 3D",
             ram: "64GB DDR5-6000",                        storage: "4TB NVMe SSD",
             cooling: "360mm liquid cooler",               psu: "1000W 80+ Gold" }
    },
    office: {
        1: { price: 1000,  screen: 2,
             cpu: "AMD Ryzen 5 8600G (6 cores)",          gpu: "Built-in Radeon 760M – no extra card needed",
             ram: "16GB DDR5-5600",                        storage: "512GB NVMe SSD",
             cooling: "Quiet stock cooler",                psu: "550W 80+ Bronze" },
        2: { price: 1350,  screen: 3,
             cpu: "Intel Core Ultra 5 245 (14 cores)",    gpu: "Built-in Intel graphics – runs 4K screens",
             ram: "32GB DDR5-5600",                        storage: "1TB NVMe SSD",
             cooling: "Quiet tower air cooler",            psu: "550W 80+ Gold" },
        3: { price: 2100, screen: 3,
             cpu: "Intel Core Ultra 7 265 (20 cores)",    gpu: "RTX 5050 8GB – extra screens and light 3D",
             ram: "32GB DDR5-5600",                        storage: "2TB NVMe SSD",
             cooling: "Quiet tower air cooler",            psu: "650W 80+ Gold" },
        4: { price: 3150, screen: 3,
             cpu: "Intel Core Ultra 9 285 (24 cores)",    gpu: "RTX 5060 8GB – multi-screen setups",
             ram: "64GB DDR5-5600",                        storage: "4TB NVMe SSD",
             cooling: "240mm liquid cooler – very quiet",  psu: "750W 80+ Gold" }
    }
};

// The most each budget can spend (used to check extras still fit)
var budgetMax = { 1: 1200, 2: 2000, 3: 3500, 4: 99999 };

// Roughly what each extra adds to the price (December 2026)
var extraCost = {
    storageStep: 170,   // each size up: 1TB -> 2TB -> 4TB
    liquid240:   60,    // 240mm liquid cooler instead of an air cooler
    liquid360:   80,    // 360mm liquid cooler instead of an air cooler
    fullTower:   70,    // full tower instead of a mid tower
    fancyLook:   70     // full RGB fans or all-white parts
};

// Storage sizes, smallest to biggest
var storageSizes = ["512GB NVMe SSD", "1TB NVMe SSD", "2TB NVMe SSD", "4TB NVMe SSD"];
// storage the user asked for (from question 5)
var wantedStorage = { 1: "1TB NVMe SSD", 2: "2TB NVMe SSD", 3: "4TB NVMe SSD" };

// What each type of PC says and where it links to
var quizResults = {
    gaming:  { title: "Gaming PC",  filter: "gaming",
               text: "A strong graphics card and a fast processor for smooth, high-fps games." },
    creator: { title: "Creator PC", filter: "creator",
               text: "Lots of memory, a powerful processor and fast storage for editing and rendering." },
    office:  { title: "Office PC",  filter: "office",
               text: "Quiet, reliable and fast for work, study and everyday use." }
};

// Names shown next to each part in the result
var specLabels = [
    ["cpu",     "Processor"],
    ["gpu",     "Graphics"],
    ["ram",     "Memory"],
    ["storage", "Storage"],
    ["cooling", "Cooling"],
    ["psu",     "Power supply"],
    ["pcCase",  "Case"],
    ["style",   "Style"]
];


// ---------- Keeping track ----------
var quizArea = document.getElementById("quizArea");
var quizBar  = document.getElementById("quizBar");
var currentQuestion = 0;
var chosen = [];       // the answer picked for each question
var waiting = false;   // true for a moment after an answer is clicked


// ---------- Show one question ----------
function showQuestion() {
    var q = quizQuestions[currentQuestion];

    var buttons = "";
    for (var i = 0; i < q.answers.length; i++) {
        var picked = chosen[currentQuestion] === i ? " picked" : "";
        buttons += '<button class="quiz-answer' + picked + '" data-i="' + i + '">' + q.answers[i].text + '</button>';
    }

    quizArea.innerHTML =
        '<p class="quiz-count">QUESTION ' + (currentQuestion + 1) + ' / ' + quizQuestions.length + '</p>' +
        '<h3 class="quiz-question">' + q.question + '</h3>' +
        '<div class="quiz-answers">' + buttons + '</div>' +
        (currentQuestion > 0 ? '<button class="quiz-back" id="quizBack">← Back</button>' : '');

    quizBar.style.width = (currentQuestion / quizQuestions.length * 100) + "%";
}


// ---------- Work out and show the result ----------
function showResult() {
    var score = { gaming: 0, creator: 0, office: 0 };
    var a = {};            // the extra answers: screen, storage, quiet, case, style...
    var budget = 2;
    var wantsToBuild = false;

    // 1) add up the points and remember the other answers
    for (var i = 0; i < chosen.length; i++) {
        var answer = quizQuestions[i].answers[chosen[i]];
        for (var type in answer.points) {
            score[type] = score[type] + answer.points[type];
        }
        for (var key in answer) {
            if (key !== "text" && key !== "points") a[key] = answer[key];
        }
    }
    if (a.budget) budget = a.budget;
    if (a.build !== undefined) wantsToBuild = a.build;

    // the type with the most points wins (gaming wins a tie, then creator)
    var winner = "gaming";
    if (score.creator > score[winner]) winner = "creator";
    if (score.office  > score[winner]) winner = "office";

    // 2) start from the build that matches the type and the budget
    var base = builds[winner][budget];
    var spec = {};
    for (var part in base) spec[part] = base[part];

    var notes = [];
    var price = base.price;
    var skipped = [];      // extras that did not fit the budget

    // adds an extra only if the total still fits the budget
    function addExtra(cost, name, apply) {
        if (price + cost <= budgetMax[budget]) {
            price = price + cost;
            apply();
        } else {
            skipped.push(name);
        }
    }

    // 3) fine-tune with the other answers, only if the budget allows

    // storage: move up one size at a time towards what they asked for
    if (a.storage) {
        var want = storageSizes.indexOf(wantedStorage[a.storage]);
        var have = storageSizes.indexOf(spec.storage);
        while (have < want) {
            var next = storageSizes[have + 1];
            var before = spec.storage;
            addExtra(extraCost.storageStep, "more storage", function () { spec.storage = next; });
            if (spec.storage === before) break;   // did not fit, stop
            have++;
        }
    }

    // cooling: "as silent as possible" gets a liquid cooler if it fits
    if (a.quiet === 3 && spec.cooling.indexOf("liquid") === -1 && winner !== "office") {
        addExtra(extraCost.liquid240, "a liquid cooler", function () {
            spec.cooling = "240mm liquid cooler – cool and quiet";
        });
    } else if (a.quiet === 3 && spec.cooling.indexOf("240mm") === 0) {
        addExtra(extraCost.liquid360 - extraCost.liquid240, "a bigger liquid cooler", function () {
            spec.cooling = "360mm liquid cooler with slow, quiet fans";
        });
    }

    // case: a full tower costs a bit more
    spec.pcCase = a.pcCase || "Mid tower with good airflow";
    if (a.caseLevel) {
        spec.pcCase = "Mid tower with good airflow";
        addExtra(extraCost.fullTower, "a full tower case", function () { spec.pcCase = a.pcCase; });
    }

    // look: full RGB and all-white parts cost a bit more
    spec.style = a.style || "Glass side panel with soft RGB";
    if (a.styleLevel) {
        spec.style = "Glass side panel with soft RGB";
        addExtra(extraCost.fancyLook, "the full RGB or all-white look", function () { spec.style = a.style; });
    }

    if (skipped.length > 0) {
        notes.push("To stay within your budget we left out " + skipped.join(", ") + ". You can add these later.");
    }

    // screen: warn if the graphics card can't drive their screen well
    if (a.screen && a.screen > spec.screen && winner !== "office") {
        var screenName = a.screen === 3 ? "4K" : "1440p";
        notes.push("For smooth " + screenName + ", a bigger budget gets you a stronger graphics card.");
    }

    // the price of memory in 2026
    if (budget <= 2 && winner !== "office") {
        notes.push("Memory is very expensive in 2026, so this budget puts the money into the graphics card instead.");
    }

    // 4) build the result
    var rows = "";
    for (var s = 0; s < specLabels.length; s++) {
        var k = specLabels[s][0];
        if (spec[k]) {
            rows += '<div class="quiz-spec-row"><span>' + specLabels[s][1] + '</span><span>' + spec[k] + '</span></div>';
        }
    }

    var noteHTML = "";
    for (var n = 0; n < notes.length; n++) {
        noteHTML += '<p class="quiz-note">' + notes[n] + '</p>';
    }

    var result = quizResults[winner];
    var prebuiltLink = '<a href="prebuilt.html?filter=' + result.filter + '" class="btn ' + (wantsToBuild ? 'btn-outline' : 'btn-green') + '">See ' + result.title + 's →</a>';
    var buildLink    = '<a href="workstation.html" class="btn ' + (wantsToBuild ? 'btn-green' : 'btn-outline') + '">Build your own →</a>';

    quizArea.innerHTML =
        '<p class="quiz-count">YOUR MATCH</p>' +
        '<h3 class="quiz-result-title">' + result.title + '</h3>' +
        '<p class="quiz-result-text">' + result.text + '</p>' +
        '<p class="quiz-result-budget">Budget: <strong>' + budgetNames[budget] + '</strong> · Estimated price: <strong>about £' + price.toLocaleString("en-GB") + '</strong></p>' +
        '<div class="quiz-spec">' +
            '<p class="quiz-count">WHAT WE\'D PUT IN IT</p>' +
            rows +
            noteHTML +
        '</div>' +
        '<div class="btn-row">' +
            (wantsToBuild ? buildLink + prebuiltLink : prebuiltLink + buildLink) +
        '</div>' +
        '<button class="quiz-back" id="quizRestart">↺ Start again</button>';

    quizBar.style.width = "100%";
}


// ---------- Clicks ----------
quizArea.addEventListener("click", function (e) {

    // picked an answer -> remember it, then go to the next question (or the result)
    var answerBtn = e.target.closest(".quiz-answer");
    if (answerBtn) {
        if (waiting) return;              // stops a double-click skipping a question
        waiting = true;
        chosen[currentQuestion] = Number(answerBtn.getAttribute("data-i"));
        answerBtn.classList.add("picked");

        setTimeout(function () {          // short pause so you can see what you picked
            waiting = false;
            currentQuestion++;
            if (currentQuestion < quizQuestions.length) {
                showQuestion();
            } else {
                showResult();
            }
        }, 250);
        return;
    }

    // back one question
    if (e.target.id === "quizBack") {
        currentQuestion--;
        showQuestion();
        return;
    }

    // start again
    if (e.target.id === "quizRestart") {
        currentQuestion = 0;
        chosen = [];
        showQuestion();
    }
});


// ---------- Start ----------
showQuestion();
