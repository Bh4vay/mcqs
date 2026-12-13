
const questions = [
  // A. Prehistory and Indus Valley Civilization

  {
    question:
      "Which of the following was NOT known to the Harappans?",
    options: ["Cotton", "Bronze", "Iron", "Copper"],
    answer: 2,
  },
  {
    question:
      "Consider the following statements:\n\n1. The Harappan script is still undeciphered.\n2. Most Harappan seals were made of steatite.\n3. Harappan weights followed a 16-based ratio.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "Rakhigarhi, the largest Harappan site in India, is located in:",
    options: ["Punjab", "Haryana", "Gujarat", "Rajasthan"],
    answer: 1,
  },
  {
    question:
      "Shortughai, a Harappan trading outpost, was linked with the trade in:",
    options: ["Tin", "Lapis lazuli", "Gold", "Cotton"],
    answer: 1,
  },
  {
    question:
      "In Mesopotamian records, the Indus region was called:",
    options: ["Dilmun", "Magan", "Meluhha", "Sumer"],
    answer: 2,
  },
  {
    question:
      "Which Harappan site has a large 'signboard' with big Harappan letters and a sophisticated water-harvesting system?",
    options: ["Lothal", "Dholavira", "Banawali", "Kalibangan"],
    answer: 1,
  },
  {
    question:
      "The Ahar-Banas culture (Chalcolithic) of Rajasthan was known for:",
    options: ["Iron smelting", "Copper working", "Rice cultivation", "Horse rearing"],
    answer: 1,
  },
  {
    question:
      "The Bhimbetka rock shelters, a UNESCO World Heritage Site, lie in:",
    options: ["Odisha", "Karnataka", "Madhya Pradesh", "Andhra Pradesh"],
    answer: 2,
  },

  // B. Vedic Period

  {
    question:
      "Sabha and Samiti are called the 'daughters of Prajapati' in which text?",
    options: ["Rig Veda", "Atharva Veda", "Yajur Veda", "Sama Veda"],
    answer: 1,
  },
  {
    question:
      "Which Vedic sacrifice was associated with a chariot race to assert the king's supremacy?",
    options: ["Rajasuya", "Ashvamedha", "Vajapeya", "Agnishtoma"],
    answer: 2,
  },
  {
    question:
      "Which pair of Rig Vedic river and modern name is INCORRECT?",
    options: ["Askini – Chenab", "Vitasta – Jhelum", "Parushni – Ravi", "Shutudri – Beas"],
    answer: 3,
  },
  {
    question:
      "The largest number of Rig Vedic hymns is dedicated to:",
    options: ["Agni", "Indra", "Varuna", "Soma"],
    answer: 1,
  },
  {
    question:
      "Indian classical music has its origins in the chants of which Veda?",
    options: ["Rig Veda", "Sama Veda", "Yajur Veda", "Atharva Veda"],
    answer: 1,
  },
  {
    question:
      "Iron (Shyama/Krishna Ayas) is first mentioned in India's literary sources of the:",
    options: ["Early Vedic period", "Later Vedic period", "Mauryan period", "Gupta period"],
    answer: 1,
  },
  {
    question:
      "Which Vedanga deals with phonetics and pronunciation?",
    options: ["Kalpa", "Nirukta", "Shiksha", "Chhanda"],
    answer: 2,
  },

  // C. Mahajanapadas, Jainism and Buddhism

  {
    question:
      "Identify the correct chronological order of Magadhan dynasties:",
    options: [
      "Haryanka – Shishunaga – Nanda – Maurya",
      "Shishunaga – Haryanka – Nanda – Maurya",
      "Haryanka – Nanda – Shishunaga – Maurya",
      "Nanda – Haryanka – Shishunaga – Maurya",
    ],
    answer: 0,
  },
  {
    question:
      "Which Mahajanapada–capital pair is INCORRECT?",
    options: [
      "Gandhara – Takshashila",
      "Vajji – Vaishali",
      "Chedi – Mathura",
      "Kuru – Indraprastha",
    ],
    answer: 2,
  },
  {
    question:
      "The First Buddhist Council at Rajagriha was held under the patronage of:",
    options: ["Bimbisara", "Ajatashatru", "Ashoka", "Kanishka"],
    answer: 1,
  },
  {
    question:
      "The Second Jain Council at Vallabhi (c. 512 CE) was presided over by:",
    options: [
      "Sthulabhadra",
      "Bhadrabahu",
      "Devardhi Kshamashramana",
      "Parshvanatha",
    ],
    answer: 2,
  },
  {
    question:
      "Shunyavada (Madhyamika school) of Mahayana Buddhism was propounded by:",
    options: ["Asanga", "Vasubandhu", "Nagarjuna", "Ashvaghosha"],
    answer: 2,
  },
  {
    question:
      "Mahavira attained Kaivalya (omniscience) at:",
    options: [
      "Pavapuri",
      "Jrimbhikagrama on the Rijupalika river",
      "Vaishali",
      "Rajagriha",
    ],
    answer: 1,
  },
  {
    question:
      "The Ajivika sect was founded by:",
    options: [
      "Makkhali Gosala",
      "Ajita Kesakambalin",
      "Pakudha Kaccayana",
      "Sanjaya Belatthiputta",
    ],
    answer: 0,
  },
  {
    question:
      "'Samyak Jnana' (Right Knowledge) is a part of:",
    options: [
      "Buddhist Eightfold Path",
      "Jain Triratna",
      "Four Noble Truths",
      "Panchasila",
    ],
    answer: 1,
  },

  // D. Mauryan Empire

  {
    question:
      "Who identified Sandrocottus of the Greek accounts with Chandragupta Maurya?",
    options: [
      "James Prinsep",
      "William Jones",
      "V.A. Smith",
      "Alexander Cunningham",
    ],
    answer: 1,
  },
  {
    question:
      "In the Arthashastra, the chief officer in charge of revenue collection was:",
    options: ["Sannidhata", "Samaharta", "Dandapala", "Pradeshtri"],
    answer: 1,
  },
  {
    question:
      "Which minor rock edict names the king as 'Ashoka' directly?",
    options: ["Maski", "Girnar", "Dhauli", "Kalsi"],
    answer: 0,
  },
  {
    question:
      "Ashoka's Shahbazgarhi and Mansehra edicts are written in:",
    options: ["Brahmi", "Kharosthi", "Greek", "Aramaic"],
    answer: 1,
  },
  {
    question:
      "The last Mauryan king, Brihadratha, was assassinated by:",
    options: ["Kanva", "Pushyamitra Shunga", "Agnimitra", "Vasudeva"],
    answer: 1,
  },
  {
    question:
      "The Barabar and Nagarjuni caves, the earliest Mauryan rock-cut caves, are located in:",
    options: ["Odisha", "Bihar", "Maharashtra", "Gujarat"],
    answer: 1,
  },
  {
    question:
      "The Sohgaura copper plate and Mahasthan inscription deal with:",
    options: [
      "Land grants",
      "Famine relief measures",
      "Trade guilds",
      "Religious tolerance",
    ],
    answer: 1,
  },
  {
    question:
      "Which Major Rock Edict appeals for tolerance among all sects?",
    options: ["Edict V", "Edict XII", "Edict XIII", "Edict I"],
    answer: 1,
  },

  // E. Post-Mauryan Period and Sangam Age

  {
    question:
      "Consider the following statements:\n\n1. Gandhara school used Greco-Roman techniques.\n2. Mathura school was an indigenous development.\n3. Amaravati school flourished in the Krishna-Godavari region.\n\nWhich of the statements given above are correct?",
    options: [
      "1 and 2 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3",
    ],
    answer: 3,
  },
  {
    question:
      "The Buddhacharita was composed by:",
    options: ["Nagarjuna", "Ashvaghosha", "Vasumitra", "Charaka"],
    answer: 1,
  },
  {
    question:
      "The Nasik Prashasti was issued by whom, in praise of Gautamiputra Satakarni?",
    options: [
      "His wife",
      "His mother Gautami Balashri",
      "His minister",
      "Rudradaman",
    ],
    answer: 1,
  },
  {
    question:
      "The Milindapanho records a dialogue between Menander and:",
    options: ["Nagarjuna", "Nagasena", "Ashvaghosha", "Vasumitra"],
    answer: 1,
  },
  {
    question:
      "Match the Sangam kingdoms with their capitals:\n\n1. Chera – Vanji\n2. Chola – Uraiyur\n3. Pandya – Madurai\n\nWhich of the pairs given above are correctly matched?",
    options: [
      "1 and 2 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3",
    ],
    answer: 3,
  },
  {
    question:
      "The Grand Anicut (Kallanai) on the Kaveri is traditionally attributed to:",
    options: [
      "Senguttuvan",
      "Karikala Chola",
      "Nedunchezhiyan",
      "Rajaraja I",
    ],
    answer: 1,
  },
  {
    question:
      "The Tirukkural belongs to which category of Tamil literature?",
    options: [
      "Pattuppattu",
      "Ettuthokai",
      "Pathinenkilkanakku",
      "Epics",
    ],
    answer: 2,
  },
  {
    question:
      "Arikamedu, a Roman trading station, is located near:",
    options: ["Chennai", "Pondicherry", "Madurai", "Kochi"],
    answer: 1,
  },
  {
    question:
      "The Great Stupa at Sanchi had its decorated gateways (toranas) added during the rule of:",
    options: ["Mauryas", "Satavahanas", "Guptas", "Kushanas"],
    answer: 1,
  },
  {
    question:
      "Gold coins in India were first issued in large numbers by:",
    options: ["Mauryas", "Indo-Greeks", "Kushanas", "Satavahanas"],
    answer: 2,
  },

  // F. Gupta and Post-Gupta Period

  {
    question:
      "The Gupta Era commenced in:",
    options: ["78 CE", "319–320 CE", "320 BCE", "606 CE"],
    answer: 1,
  },
  {
    question:
      "Samudragupta is called the 'Napoleon of India' by:",
    options: [
      "R.C. Majumdar",
      "V.A. Smith",
      "James Prinsep",
      "Fa-Hien",
    ],
    answer: 1,
  },
  {
    question:
      "Which Gupta ruler issued silver coins after defeating the Western Kshatrapas (Shakas)?",
    options: [
      "Samudragupta",
      "Chandragupta II",
      "Kumaragupta I",
      "Skandagupta",
    ],
    answer: 1,
  },
  {
    question:
      "Consider the following pairs:\n\n1. Nalanda Mahavihara – Kumaragupta I\n2. Bhitari Pillar inscription (fight against the Hunas) – Skandagupta\n\nWhich of the pairs given above are correctly matched?",
    options: [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither",
    ],
    answer: 2,
  },
  {
    question:
      "In Gupta administration, the head of a Bhukti (province) was called:",
    options: [
      "Vishayapati",
      "Uparika",
      "Kumaramatya",
      "Mahadandanayaka",
    ],
    answer: 1,
  },
  {
    question:
      "Which author–work pair is INCORRECT?",
    options: [
      "Aryabhata – Aryabhatiya",
      "Varahamihira – Brihat Samhita",
      "Amarasimha – Mricchakatika",
      "Vishakhadatta – Devichandraguptam",
    ],
    answer: 2,
  },
  {
    question:
      "Which pair is correctly matched?",
    options: [
      "Deogarh – Dashavatara temple",
      "Bhitargaon – rock-cut temple",
      "Ajanta – Karnataka",
      "Vidisha – Hathigumpha",
    ],
    answer: 0,
  },
  {
    question:
      "Which statement about Harshavardhana is INCORRECT?",
    options: [
      "His capital was Kanauj.",
      "He held a quinquennial assembly at Prayaga.",
      "He wrote Nagananda and Ratnavali.",
      "He was defeated by the Pallavas on the Narmada.",
    ],
    answer: 3,
  },
  {
    question:
      "The monolithic rathas of Mahabalipuram were built mainly under:",
    options: [
      "Mahendravarman I",
      "Narasimhavarman I",
      "Rajasimha",
      "Nandivarman II",
    ],
    answer: 1,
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
