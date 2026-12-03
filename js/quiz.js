// =====================================================
//  "FIND YOUR PC" QUIZ  (How it works page)
//  10 questions, one at a time.
//  - "points" decide the type of PC: gaming / creator / office
//  - "spec" fills in the suggested parts shown in the result
//  To change a question or answer, only edit the list below.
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
            { text: "1080p (Full HD)",   points: { office: 1 },             spec: { gpu: "RTX 5060 class – great for 1080p" } },
            { text: "1440p (2K)",        points: { gaming: 1, creator: 1 }, spec: { gpu: "RTX 5070 class – the 1440p sweet spot" } },
            { text: "4K",                points: { gaming: 1, creator: 2 }, spec: { gpu: "RTX 5080 class or higher – built for 4K" } },
            { text: "Not sure yet",      points: {},                        spec: { gpu: "RTX 5060 Ti class – a safe all-rounder" } }
        ]
    },
    {   // 4
        question: "How much do you do at once?",
        answers: [
            { text: "One thing at a time",                     points: { office: 1 },              spec: { ram: "16GB – plenty for everyday use" } },
            { text: "Lots of tabs, music and chat open",       points: { office: 1, gaming: 1 },   spec: { ram: "32GB – smooth multitasking" } },
            { text: "Editing or rendering while browsing",     points: { creator: 2 },             spec: { ram: "64GB – for big projects" } },
            { text: "Gaming + streaming + Discord together",   points: { gaming: 1, creator: 1 },  spec: { ram: "32GB – smooth multitasking" } }
        ]
    },
    {   // 5
        question: "How much storage do you need?",
        answers: [
            { text: "Just a few apps and documents",       points: { office: 2 },   spec: { storage: "512GB NVMe SSD" } },
            { text: "A handful of games or projects",      points: {},              spec: { storage: "1TB NVMe SSD" } },
            { text: "A big game library",                  points: { gaming: 1 },   spec: { storage: "2TB NVMe SSD" } },
            { text: "Huge video and photo files",          points: { creator: 2 },  spec: { storage: "4TB NVMe SSD" } }
        ]
    },
    {   // 6
        question: "How quiet does it need to be?",
        answers: [
            { text: "I don't mind a bit of fan noise",   points: { gaming: 1 },   spec: { cooling: "Tower air cooler – simple and strong" } },
            { text: "Fairly quiet, please",              points: {},              spec: { cooling: "240mm liquid cooler – cool and quiet" } },
            { text: "As silent as possible",             points: { creator: 1, office: 1 }, spec: { cooling: "360mm liquid cooler with slow, quiet fans" } }
        ]
    },
    {   // 7
        question: "How big can the PC be?",
        answers: [
            { text: "Small – it sits on my desk",         points: { office: 1 },   spec: { pcCase: "Compact mini tower" } },
            { text: "Normal size is fine",                points: {},              spec: { pcCase: "Mid tower with good airflow" } },
            { text: "Big – I want room to upgrade later", points: { gaming: 1, creator: 1 }, spec: { pcCase: "Full tower with space for upgrades" } }
        ]
    },
    {   // 8
        question: "How should it look?",
        answers: [
            { text: "Plain and simple",        points: { office: 1 },   spec: { style: "Clean, no lighting" } },
            { text: "A little bit of RGB",     points: {},              spec: { style: "Glass side panel with soft RGB" } },
            { text: "Full RGB, show it off",   points: { gaming: 1 },   spec: { style: "Glass panels and full RGB fans" } },
            { text: "All-white build",         points: {},              spec: { style: "All-white parts and case" } }
        ]
    },
    {   // 9
        question: "What is your budget?",
        answers: [
            { text: "Under £800",       points: { office: 1 },             budget: "under £800" },
            { text: "£800 – £1,500",    points: {},                        budget: "£800 – £1,500" },
            { text: "£1,500 – £2,500",  points: { gaming: 1, creator: 1 }, budget: "£1,500 – £2,500" },
            { text: "£2,500 or more",   points: { gaming: 1, creator: 1 }, budget: "£2,500 or more" }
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

// What each type of PC says and where it links to
var quizResults = {
    gaming:  { title: "Gaming PC",  filter: "gaming",
               text: "A strong graphics card and a fast processor for smooth, high-fps games." },
    creator: { title: "Creator PC", filter: "creator",
               text: "Lots of memory, a powerful processor and fast storage for editing and rendering." },
    office:  { title: "Office PC",  filter: "office",
               text: "Quiet, reliable and fast for work, study and everyday use." }
};

// Names shown next to each suggested part in the result
var specLabels = [
    ["gpu",     "Graphics"],
    ["ram",     "Memory"],
    ["storage", "Storage"],
    ["cooling", "Cooling"],
    ["pcCase",  "Case"],
    ["style",   "Style"]
];


// ---------- Keeping track ----------
var quizArea = document.getElementById("quizArea");
var quizBar  = document.getElementById("quizBar");
var currentQuestion = 0;
var chosen = [];   // the answer picked for each question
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
    var spec = {};
    var budget = "";
    var wantsToBuild = false;

    // add up every answer that was picked
    for (var i = 0; i < chosen.length; i++) {
        var answer = quizQuestions[i].answers[chosen[i]];
        for (var type in answer.points) {
            score[type] = score[type] + answer.points[type];
        }
        for (var part in answer.spec) {
            spec[part] = answer.spec[part];
        }
        if (answer.budget) budget = answer.budget;
        if (answer.build !== undefined) wantsToBuild = answer.build;
    }

    // the type with the most points wins (gaming wins a tie, then creator)
    var winner = "gaming";
    if (score.creator > score[winner]) winner = "creator";
    if (score.office  > score[winner]) winner = "office";

    // an office PC doesn't need a graphics card unless it drives a 4K screen
    if (winner === "office" && spec.gpu && spec.gpu.indexOf("4K") === -1) {
        spec.gpu = "Built-in graphics – no extra card needed";
    }

    // the suggested parts, one row each
    var rows = "";
    for (var s = 0; s < specLabels.length; s++) {
        var key = specLabels[s][0];
        if (spec[key]) {
            rows += '<div class="quiz-spec-row"><span>' + specLabels[s][1] + '</span><span>' + spec[key] + '</span></div>';
        }
    }

    var result = quizResults[winner];
    var prebuiltLink = '<a href="prebuilt.html?filter=' + result.filter + '" class="btn ' + (wantsToBuild ? 'btn-outline' : 'btn-green') + '">See ' + result.title + 's →</a>';
    var buildLink    = '<a href="workstation.html" class="btn ' + (wantsToBuild ? 'btn-green' : 'btn-outline') + '">Build your own →</a>';

    quizArea.innerHTML =
        '<p class="quiz-count">YOUR MATCH</p>' +
        '<h3 class="quiz-result-title">' + result.title + '</h3>' +
        '<p class="quiz-result-text">' + result.text + '</p>' +
        '<p class="quiz-result-budget">Budget: <strong>' + budget + '</strong></p>' +
        '<div class="quiz-spec">' +
            '<p class="quiz-count">WHAT WE\'D PUT IN IT</p>' +
            rows +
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
