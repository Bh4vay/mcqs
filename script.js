

const questions = [
  // Part A: Sangam Literature

  {
    question: "The traditionally accepted period of the Sangam Age is:",
    options: ["600 BCE to 300 BCE", "300 BCE to 300 CE", "100 CE to 500 CE", "200 BCE to 600 CE"],
    answer: 1,
  },
  {
    question: "The oldest extant Tamil literary work is:",
    options: ["Silappadikaram", "Tirukkural", "Tolkappiyam", "Manimekalai"],
    answer: 2,
  },
  {
    question: "Which of the following is NOT in the Ettuthokai (Eight Anthologies)?",
    options: ["Purananuru", "Akananuru", "Kalittokai", "Mullaippattu"],
    answer: 3,
  },
  {
    question:
      "Consider the following statements:\n\n1. Tolkappiyam is a work on grammar.\n2. Tirukkural is part of the Pattuppattu.\n3. Padirruppattu deals with Chera kings.\n4. Paripadal contains poems on Vishnu and Murugan.\n\nHow many statements are correct?",
    options: ["Only one", "Only two", "Only three", "All four"],
    answer: 2,
  },
  {
    question:
      "Consider the following statements:\n\n1. Purananuru and Padirruppattu are Puram works.\n2. Kuruntokai, Natrinai and Akananuru are Akam works.\n3. Kalittokai is a Puram work.\n\nWhich are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 0,
  },
  {
    question:
      "Match the Pattuppattu poem with its author:\n\nA. Pattinappalai\nB. Thirumurugarruppadai\nC. Maduraikkanji\nD. Porunararruppadai\n\n1. Uruttirangannanar\n2. Nakkirar\n3. Mangudi Maruthanar\n4. Mudathamakkanniyar",
    options: [
      "A-1, B-2, C-3, D-4",
      "A-2, B-1, C-3, D-4",
      "A-1, B-2, C-4, D-3",
      "A-3, B-4, C-1, D-2",
    ],
    answer: 0,
  },
  {
    question: "Which statement about the Tirukkural is INCORRECT?",
    options: [
      "It has three parts: Aram, Porul and Inbam.",
      "It has 1330 couplets.",
      "It belongs to the Padinenkilkanakku.",
      "It is composed in the Akaval metre.",
    ],
    answer: 3,
  },
  {
    question:
      "Consider the following about Tamil epics:\n\n1. Silappadikaram was written by Ilango Adigal, traditionally the brother of the Chera king Senguttuvan.\n2. Manimekalai is a Buddhist epic by Sittalai Sattanar.\n3. Silappadikaram has three sections: Puhar, Madurai and Vanji Kandam.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "Assertion (A): Sangam literature is largely secular in character.\n\nReason (R): It deals mainly with the Akam (love) and Puram (war, kingship, charity) themes.\n\nChoose the correct answer:",
    options: [
      "Both true, R explains A",
      "Both true, R does not explain A",
      "A true, R false",
      "A false, R true",
    ],
    answer: 0,
  },
  {
    question: "Which of the following was NOT a woman poet of the Sangam Age?",
    options: ["Avvaiyar", "Kakkaipadiniyar Nachchellaiyar", "Velliveethiyar", "Nakkirar"],
    answer: 3,
  },
  {
    question: "Which is NOT one of the Five Great Tamil Epics?",
    options: ["Valayapathi", "Kundalakesi", "Sivaka Chintamani", "Tolkappiyam"],
    answer: 3,
  },

  // Part B: Tradition and Archaeology

  {
    question:
      "Consider the following statements:\n\n1. Tradition places the First Sangam at Then Madurai, presided over by Agastya.\n2. The Second Sangam is said to have been held at Kapatapuram.\n3. The Three Sangam account appears in later commentaries such as that on Iraiyanar Agapporul.\n4. Contemporary inscriptions fully confirm the existence of all three Sangams.\n\nWhich of the statements given above are correct?",
    options: [
      "1, 2 and 3 only",
      "1 and 4 only",
      "2, 3 and 4 only",
      "1, 2, 3 and 4",
    ],
    answer: 0,
  },
  {
    question: "Adichanallur, famous for urn burials, lies on the river:",
    options: ["Kaveri", "Vaigai", "Tamiraparani", "Palar"],
    answer: 2,
  },
  {
    question:
      "Match the site with its district or region:\n\nA. Keezhadi\nB. Kodumanal\nC. Arikamedu\nD. Adichanallur\n\n1. Sivaganga\n2. Erode\n3. Puducherry\n4. Thoothukudi",
    options: [
      "A-1, B-2, C-3, D-4",
      "A-2, B-1, C-3, D-4",
      "A-1, B-2, C-4, D-3",
      "A-4, B-3, C-2, D-1",
    ],
    answer: 0,
  },
  {
    question:
      "Consider the following about Tamil-Brahmi inscriptions:\n\n1. They are found in cave sites such as Mangulam and Arittapatti.\n2. The Pugalur inscription mentions Chera rulers.\n3. Tamil-Brahmi adapted the Brahmi script for the Tamil language.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "Consider the following about Arikamedu:\n\n1. Mortimer Wheeler excavated it in 1945.\n2. It is identified with \"Poduke\" of the Periplus.\n3. Roman pottery such as Arretine ware was found there.\n4. It lies in the Kaveri delta near Puhar.\n\nWhich of the statements given above are correct?",
    options: [
      "1, 2 and 3 only",
      "1 and 4 only",
      "2, 3 and 4 only",
      "1, 2, 3 and 4",
    ],
    answer: 0,
  },
  {
    question: "Which of the following is INCORRECTLY matched?",
    options: [
      "Kodumanal: Noyyal valley, beads and gems",
      "Alagankulam: Ramanathapuram, ancient port",
      "Pattanam: Kerala, proposed Muziris site",
      "Adichanallur: Madurai, Vaigai valley",
    ],
    answer: 3,
  },

  // Part C: Political History

  {
    question: "Emblems of the Sangam kingdoms:",
    options: [
      "Chera: bow, Chola: tiger, Pandya: fish",
      "Chera: tiger, Chola: bow, Pandya: fish",
      "Chera: fish, Chola: tiger, Pandya: bow",
      "Chera: bow, Chola: fish, Pandya: tiger",
    ],
    answer: 0,
  },
  {
    question:
      "Consider the following capital and port pairs:\n\n1. Chera: Vanji; Muziris and Tondi\n2. Chola: Uraiyur; Puhar\n3. Pandya: Madurai; Korkai\n\nWhich of the pairs given above are correctly matched?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question: "Ashoka's Rock Edicts II and XIII mention which southern powers?",
    options: [
      "Cholas, Pandyas, Satiyaputras, Keralaputras",
      "Only Pallavas",
      "Cholas and Cheras only",
      "Satavahanas and Pallavas",
    ],
    answer: 0,
  },
  {
    question: "The Hathigumpha inscription of Kharavela refers to a confederacy of:",
    options: ["Greek kings", "Tamil states", "Saka satraps", "Gupta chiefs"],
    answer: 1,
  },
  {
    question:
      "Consider the following about Karikala:\n\n1. He won the Battle of Venni against a Chera-Pandya confederacy.\n2. He is the subject of Pattinappalai and Porunararruppadai.\n3. He is traditionally credited with building the Kallanai.\n4. He shifted the Chola capital to Madurai.\n\nWhich of the statements given above are correct?",
    options: [
      "1, 2 and 3 only",
      "1 and 4 only",
      "2, 3 and 4 only",
      "1, 2, 3 and 4",
    ],
    answer: 0,
  },
  {
    question:
      "Consider the following about the Cheras:\n\n1. Nedunjeral Adan bore the title Imayavaramban.\n2. Senguttuvan introduced the Pattini (Kannagi) cult.\n3. Udiyan Cheralatan is traditionally remembered for feeding armies in a great war.\n4. The Chera capital was Uraiyur.\n\nWhich of the statements given above are correct?",
    options: [
      "1, 2 and 3 only",
      "1 and 4 only",
      "2 and 4 only",
      "1, 2, 3 and 4",
    ],
    answer: 0,
  },
  {
    question: "Which of the following statements about the Pandyas is INCORRECT?",
    options: [
      "Nedunchezhiyan won the battle of Talaialanganam.",
      "Mudukudumi Peruvaluthi is associated with Vedic sacrifices.",
      "A Pandya embassy was sent to Emperor Augustus.",
      "Their early capital was Uraiyur.",
    ],
    answer: 3,
  },
  {
    question:
      "Consider the following regarding dating of the Sangam Age:\n\n1. The Gajabahu-Senguttuvan synchronism is used to date the period.\n2. Silappadikaram mentions Gajabahu of Sri Lanka attending the consecration of Kannagi's shrine.\n3. This synchronism points to roughly the 2nd century CE.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question: "Which of these was NOT a Sangam-age Chola ruler?",
    options: ["Karikala", "Nalankilli", "Killivalavan", "Nedunjeral Adan"],
    answer: 3,
  },
  {
    question:
      "Assertion (A): The Pandya kingdom was famed for pearls.\n\nReason (R): Korkai on the Gulf of Mannar was a major pearl-fishery centre.\n\nChoose the correct answer:",
    options: [
      "Both true, R explains A",
      "Both true, R does not explain A",
      "A true, R false",
      "A false, R true",
    ],
    answer: 0,
  },

  // Part D: Economy and Trade

  {
    question: "The Periplus of the Erythraean Sea is:",
    options: [
      "A Latin work of the 5th century CE",
      "A Greek mariner's guide of the 1st century CE",
      "A Tamil poem",
      "A Chinese chronicle",
    ],
    answer: 1,
  },
  {
    question:
      "Consider the following statements:\n\n1. Pliny the Elder complained about the drain of Roman gold to India.\n2. The Peutinger Table shows a Templum Augusti at Muziris.\n3. Hippalus is credited with using the monsoon winds for direct voyages to India.\n4. The Periplus describes Muziris and Nelcynda.\n\nWhich of the statements given above are correct?",
    options: [
      "1 and 2 only",
      "3 and 4 only",
      "1, 3 and 4 only",
      "1, 2, 3 and 4",
    ],
    answer: 3,
  },
  {
    question:
      "Consider the following about Sangam-age trade:\n\n1. Pepper was called \"Yavanapriya\".\n2. Roman wine amphorae were found at Arikamedu.\n3. Horses were imported.\n4. Tea was exported to Rome.\n\nWhich of the statements given above are correct?",
    options: [
      "1, 2 and 3 only",
      "1 and 4 only",
      "2, 3 and 4 only",
      "1, 2, 3 and 4",
    ],
    answer: 0,
  },
  {
    question:
      "Consider the following about the Muziris Papyrus:\n\n1. It is a Greek document of about the 2nd century CE.\n2. It records a loan contract for cargo from Muziris to Alexandria.\n3. Muziris was a Chera port.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "Consider the following about the Sangam economy:\n\n1. Uraiyur was known for cotton textiles.\n2. Korkai was a pearl-fishery centre.\n3. Kodumanal produced beads and gems.\n4. Kodumanal also shows evidence of iron and steel working.\n\nWhich of the statements given above are correct?",
    options: [
      "1 and 2 only",
      "3 and 4 only",
      "1, 2 and 3 only",
      "1, 2, 3 and 4",
    ],
    answer: 3,
  },
  {
    question:
      "Consider the following about Yavanas in Sangam literature:\n\n1. Akam poetry mentions Yavana ships bringing gold and carrying away pepper.\n2. Mullaippattu mentions Yavana soldiers as royal bodyguards.\n3. Pattinappalai mentions foreign merchants at Puhar.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },

  // Part E: Society, Religion and Administration

  {
    question:
      "Match the Tinai with its landscape and deity:\n\n1. Kurinji: hills, Murugan\n2. Mullai: forest, Mayon\n3. Marutam: plains, Indra\n4. Neithal: coast, Varuna\n5. Palai: arid tract, Korravai\n\nWhich of the above are correctly matched?",
    options: ["1 and 2 only", "3 and 4 only", "1, 2 and 3 only", "All five"],
    answer: 3,
  },
  {
    question:
      "Consider the Akam themes:\n\n1. Mullai: patient waiting\n2. Neithal: anxious pining\n3. Marutam: lovers' quarrel\n4. Palai: separation\n5. Kaikkilai: one-sided love; Perundinai: mismatched love\n\nWhich of the above are correctly matched?",
    options: [
      "1 and 2 only",
      "3 and 4 only",
      "1, 2, 3 and 4 only",
      "All five",
    ],
    answer: 3,
  },
  {
    question:
      "Consider the Puram tinais:\n\n1. Vetchi: cattle raid\n2. Vanji: invasion\n3. Ulinai: siege\n4. Thumbai: battle\n\nWhich of the above are correctly matched?",
    options: ["1 and 2 only", "3 and 4 only", "1, 2 and 3 only", "1, 2, 3 and 4"],
    answer: 3,
  },
  {
    question:
      "Consider the Kadai Ezhu Vallalgal (Seven Great Patrons):\n\n1. Pari, Ori and Adiyaman were among them.\n2. Kapilar was a poet-friend of Pari.\n3. Avvaiyar was patronised by Adiyaman.\n4. Karikala was one of them.\n\nWhich of the statements given above are correct?",
    options: [
      "1, 2 and 3 only",
      "1 and 4 only",
      "2, 3 and 4 only",
      "1, 2, 3 and 4",
    ],
    answer: 0,
  },
  {
    question:
      "Consider the social groups of the Sangam Age:\n\n1. Paratavar were fishermen of the coast.\n2. Vellalar were cultivators.\n3. Panar and Viraliyar were bards and singers.\n4. Kuravar were hill people of the Kurinji tract.\n\nWhich of the statements given above are correct?",
    options: [
      "1 and 2 only",
      "3 and 4 only",
      "1, 2 and 3 only",
      "1, 2, 3 and 4",
    ],
    answer: 3,
  },
  {
    question:
      "Consider the Sangam administration:\n\n1. Kings were assisted by the Aimperunkulu (five-member council).\n2. The Enperayam was a group of eight officials.\n3. Taxes were known by terms such as Irai and Kadamai.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "Assertion (A): The Sangam Age shows religious pluralism.\n\nReason (R): Murugan, Mayon, Indra and Korravai were worshipped, while Jain and Buddhist influences were also present.\n\nChoose the correct answer:",
    options: [
      "Both true, R explains A",
      "Both true, R does not explain A",
      "A true, R false",
      "A false, R true",
    ],
    answer: 0,
  },
];



let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");

const questionNumberElement = document.getElementById("question-number");

const scoreDisplay = document.getElementById("score-display");

const progressBar = document.getElementById("progress-bar");

const nextButton = document.getElementById("next-btn");

const quizBox = document.getElementById("quiz-box");

const resultBox = document.getElementById("result-box");

const finalScore = document.getElementById("final-score");

const percentage = document.getElementById("percentage");

const review = document.getElementById("review");

let userAnswers = [];

// Load question
function loadQuestion() {
  selectedAnswer = null;

  const q = questions[currentQuestion];

  questionElement.textContent = q.question;

  questionNumberElement.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  scoreDisplay.textContent = `Score: ${score}`;

  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  optionsElement.innerHTML = "";

  q.options.forEach((option, index) => {
    const div = document.createElement("div");

    div.classList.add("option");

    div.textContent = option;

    div.addEventListener("click", () => {
      selectedAnswer = index;

      document
        .querySelectorAll(".option")
        .forEach((opt) => opt.classList.remove("selected"));

      div.classList.add("selected");
    });

    optionsElement.appendChild(div);
  });

  if (currentQuestion === questions.length - 1) {
    nextButton.textContent = "Submit Quiz";
  }
}

// Next question
nextButton.addEventListener("click", () => {
  if (selectedAnswer === null) {
    alert("Please select an answer.");
    return;
  }

  const correctAnswer = questions[currentQuestion].answer;

  userAnswers[currentQuestion] = selectedAnswer;

  if (selectedAnswer === correctAnswer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// Show result
function showResult() {
  quizBox.classList.add("hidden");

  resultBox.classList.remove("hidden");

  finalScore.textContent = `${score}/${questions.length}`;

  const percentageValue = Math.round((score / questions.length) * 100);

  percentage.textContent = `You scored ${percentageValue}%`;

  review.innerHTML = "";

  questions.forEach((q, index) => {
    const item = document.createElement("div");

    item.classList.add("review-item");

    const userAnswer = q.options[userAnswers[index]];

    const correctAnswer = q.options[q.answer];

    const isCorrect = userAnswers[index] === q.answer;

    item.innerHTML = `
            <div class="review-question">
                ${index + 1}. ${q.question}
            </div>

            <div class="${isCorrect ? "correct-answer" : "wrong-answer"}">
                Your answer: ${userAnswer}
            </div>

            <div class="correct-answer">
                Correct answer: ${correctAnswer}
            </div>
        `;

    review.appendChild(item);
  });
}

// Restart
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];

  resultBox.classList.add("hidden");

  quizBox.classList.remove("hidden");

  nextButton.textContent = "Next";

  loadQuestion();
}

// Start
loadQuestion();
