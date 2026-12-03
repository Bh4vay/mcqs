const questions = [
  {
    question:
      "With reference to the life of the Buddha, consider the following pairs (Event – Place):\n\n1. Birth – Lumbini\n2. Enlightenment – Bodh Gaya\n3. First sermon – Sarnath\n4. Mahaparinirvana – Vaishali\n\nHow many of the pairs given above are correctly matched?",
    options: ["Only one pair", "Only two pairs", "Only three pairs", "All four pairs"],
    answer: 2,
  },
  {
    question:
      "In early Buddhist (aniconic) art, which of the following events–symbol pairs is NOT correctly matched?",
    options: ["Enlightenment – Stupa", "Birth – Lotus", "Great Renunciation – Horse", "First sermon – Wheel"],
    answer: 0,
  },
  {
    question:
      "Which one of the following Buddhist Councils is correctly matched with its place and patron?",
    options: ["First – Vaishali – Kalasoka", "Second – Rajagriha – Ajatashatru", "Fourth – Pataliputra – Kanishka", "Third – Pataliputra – Ashoka"],
    answer: 3,
  },
  {
    question:
      "Consider the following statements about the Third Buddhist Council:\n\n1. It was presided over by Moggaliputta Tissa.\n2. The Kathavatthu (Abhidhamma) is associated with it.\n3. It decided to send missionaries to different regions.\n4. It was held under the patronage of Kanishka.\n\nWhich of the statements given above are correct?",
    options: ["1, 2 and 3 only", "2, 3 and 4 only", "1 and 4 only", "1, 2, 3 and 4"],
    answer: 0,
  },
  {
    question:
      "The division of the Buddhist Sangha into Sthaviravadins and Mahasanghikas is traditionally linked to which Council?",
    options: ["First Council", "Second Council", "Third Council", "Fourth Council"],
    answer: 1,
  },
  {
    question:
      "Which of the following is NOT a component of the Noble Eightfold Path?",
    options: ["Right effort", "Right mindfulness", "Right faith", "Right speech"],
    answer: 2,
  },
  {
    question:
      "With reference to Buddhist philosophy, consider the following statements:\n\n1. Anatta denies the existence of a permanent, unchanging self.\n2. Pratityasamutpada holds that phenomena arise depending on causes and conditions.\n3. Buddhism accepts the eternal Atman as the basis of rebirth.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 1,
  },
  {
    question:
      "Consider the following statements about the Tipitaka:\n\n1. The Vinaya Pitaka deals with rules of monastic discipline.\n2. The Jataka tales form part of the Sutta Pitaka.\n3. The Kathavatthu belongs to the Vinaya Pitaka.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 1,
  },
  {
    question:
      "The Dhammapada, a collection of ethical verses, is part of which Nikaya of the Sutta Pitaka?",
    options: ["Digha Nikaya", "Majjhima Nikaya", "Anguttara Nikaya", "Khuddaka Nikaya"],
    answer: 3,
  },
  {
    question:
      "The Milindapanha is a dialogue between:",
    options: ["Menander and Nagasena", "Ashoka and Upagupta", "Kanishka and Ashvaghosha", "Harsha and Hiuen Tsang"],
    answer: 0,
  },
  {
    question:
      "Which one of the following texts is correctly matched with its author?",
    options: ["Visuddhimagga – Nagarjuna", "Buddhacharita – Ashvaghosha", "Mahavamsa – Buddhaghosa", "Madhyamaka Karika – Vasubandhu"],
    answer: 1,
  },
  {
    question:
      "Consider the following statements:\n\n1. The Bodhisattva ideal is central to Mahayana Buddhism.\n2. Early Hinayana/Theravada tradition was aniconic.\n3. The core Mahayana scriptures were composed in Pali.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "2 only", "1 and 2 only", "1, 2 and 3"],
    answer: 2,
  },
  {
    question:
      "With reference to Vajrayana Buddhism, consider the following:\n\n1. It emerged around the 7th–8th centuries CE in eastern India.\n2. It uses mantras, mandalas and tantric practices.\n3. The Pala rulers patronised it.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "Which one of the following philosophical schools is correctly matched with its major thinker?",
    options: ["Shunyavada (Madhyamika) – Nagarjuna", "Vijnanavada (Yogachara) – Nagarjuna", "Sarvastivada – Asanga", "Buddhist logic – Buddhaghosa"],
    answer: 0,
  },
  {
    question:
      "Major Rock Edict XIII of Ashoka is primarily concerned with:",
    options: ["Ashoka’s visit to Lumbini", "The Kalinga war and his remorse; Dhamma Vijaya", "The Third Buddhist Council", "Schism in the Sangha"],
    answer: 1,
  },
  {
    question:
      "Which of the following Ashokan inscriptions explicitly mentions the Buddha, Dhamma and Sangha?",
    options: ["Major Rock Edict XII", "Rummindei Pillar Inscription", "Bhabru (Bairat) Minor Rock Edict", "Kandahar Bilingual Edict"],
    answer: 2,
  },
  {
    question:
      "Consider the following statements regarding Ashoka’s Dhamma:\n\n1. It was a sectarian Buddhist code meant only for Buddhists.\n2. Dhamma Mahamattas were appointed to promote it.\n3. Dhamma yatras replaced royal pleasure tours and hunting.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "1 and 2 only", "1 and 3 only", "2 and 3 only"],
    answer: 3,
  },
  {
    question:
      "The Rummindei (Lumbini) Pillar inscription records Ashoka’s visit to:",
    options: ["Lumbini, the birthplace of the Buddha", "Bodh Gaya, the place of Enlightenment", "Sarnath, the place of the First Sermon", "Kushinagar, the place of Mahaparinirvana"],
    answer: 0,
  },
  {
    question:
      "Mahendra and Sanghamitra, the children of Ashoka, were sent to propagate Buddhism in:",
    options: ["Myanmar", "Nepal", "Sri Lanka", "Central Asia"],
    answer: 2,
  },
  {
    question:
      "Which of the following are associated with Kanishka?\n\n1. The Fourth Buddhist Council\n2. Compilation of the Mahavibhasa\n3. The Kalinga war\n4. Ashvaghosha (court association)\n\nSelect the correct answer using the code given below:",
    options: ["1, 2 and 3 only", "1, 2 and 4 only", "2, 3 and 4 only", "1, 3 and 4 only"],
    answer: 1,
  },
  {
    question:
      "Which one of the following pairs of Chinese pilgrim and contemporary ruler is correct?",
    options: ["Fa-hien – Harsha", "Hiuen Tsang – Chandragupta II", "I-tsing – Ashoka", "Hiuen Tsang – Harsha"],
    answer: 3,
  },
  {
    question:
      "Consider the following about Nalanda Mahavihara:\n\n1. It was founded by Kumaragupta I (Gupta).\n2. It was inscribed as a UNESCO World Heritage Site in 2016.\n3. Hiuen Tsang studied there.\n\nWhich of the statements given above are correct?",
    options: ["1, 2 and 3", "1 and 2 only", "2 and 3 only", "1 and 3 only"],
    answer: 0,
  },
  {
    question:
      "Which of the following is correctly matched?",
    options: ["Vikramashila – Gopala", "Odantapuri – Dharmapala", "Vikramashila – Dharmapala", "Nalanda – Harsha"],
    answer: 2,
  },
  {
    question:
      "In a stupa, the ‘harmika’ is:",
    options: ["The circular base", "The square railing on top of the dome", "The gateway", "The circumambulatory path"],
    answer: 1,
  },
  {
    question:
      "Consider the following statements regarding Sanchi:\n\n1. It was inscribed as a UNESCO World Heritage Site in 1989.\n2. The Great Stupa was originally built in Ashoka’s time.\n3. The four toranas are generally dated to the Satavahana period.\n\nWhich of the statements given above are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "The Bharhut stupa, famed for Jataka reliefs on its railings, belongs to which period and region?",
    options: ["Shunga period, Madhya Pradesh", "Satavahana period, Andhra Pradesh", "Kushan period, Gandhara", "Mauryan period, Bihar"],
    answer: 0,
  },
  {
    question:
      "Sculptures of the Amaravati school are typically made of:",
    options: ["Spotted red sandstone", "Grey schist", "White marble", "Chunar sandstone"],
    answer: 2,
  },
  {
    question:
      "Consider the following pairs (School – Material/Feature):\n\n1. Gandhara – grey schist with Hellenistic influence\n2. Mathura – spotted red sandstone\n3. Amaravati – red sandstone\n4. Sarnath (Gupta) – Chunar sandstone\n\nHow many of the pairs given above are correctly matched?",
    options: ["Only two pairs", "Only three pairs", "All four pairs", "Only one pair"],
    answer: 1,
  },
  {
    question:
      "Which of the following mudra–meaning pairs is correct?",
    options: ["Bhumisparsha – Enlightenment", "Dhyana – First sermon", "Abhaya – Charity", "Varada – Fearlessness"],
    answer: 0,
  },
  {
    question:
      "Consider the following about the Ajanta caves:\n\n1. They are located in the Waghora gorge in Maharashtra.\n2. They have both Hinayana and Mahayana phases.\n3. They include Jain and Hindu caves.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "2 only", "1 and 3 only", "1 and 2 only"],
    answer: 3,
  },
  {
    question:
      "The Barabar caves in Bihar were:",
    options: ["Built for Buddhist monks by Kanishka", "Built for Jain monks by Kharavela", "Donated to the Ajivikas by Ashoka and Dasharatha", "Built as Hindu temples by the Guptas"],
    answer: 2,
  },
  {
    question:
      "The largest and best-preserved rock-cut chaitya hall in India is at:",
    options: ["Bhaja", "Karle", "Bedsa", "Kanheri"],
    answer: 1,
  },
  {
    question:
      "Which statement correctly describes the Ellora caves?",
    options: ["Caves 1–12 Buddhist, 13–29 Hindu, 30–34 Jain", "Caves 1–12 Hindu, 13–29 Buddhist, 30–34 Jain", "All 34 caves are Buddhist", "Caves 1–12 Jain, 13–29 Hindu, 30–34 Buddhist"],
    answer: 0,
  },
  {
    question:
      "The Lion Capital of Ashoka at Sarnath, adopted as the National Emblem of India, is:",
    options: ["A Kushan work in schist", "A Gupta work in Chunar sandstone", "A Mauryan work found at Vaishali", "A Mauryan work in polished sandstone found at Sarnath"],
    answer: 3,
  },
  {
    question:
      "Which one of the following is NOT a UNESCO World Heritage Site in India?",
    options: ["Sanchi Stupas", "Nalanda Mahavihara", "Sarnath", "Mahabodhi Temple Complex, Bodh Gaya"],
    answer: 2,
  },
  {
    question:
      "Which one of the following is NOT among the ‘eight great places’ (ashtamahasthana) of Buddhism?",
    options: ["Shravasti", "Mathura", "Rajgir", "Sankasya"],
    answer: 1,
  },
  {
    question:
      "Dr B. R. Ambedkar embraced Buddhism on 14 October 1956 at:",
    options: ["Nagpur", "Sarnath", "Mumbai", "Bodh Gaya"],
    answer: 0,
  },
  {
    question:
      "Consider the following statements:\n\n1. Buddhists were notified as a national minority in 1993.\n2. Explanation II to Article 25 includes Buddhists in the reference to Hindus for Article 25(2)(b).\n3. Jains were notified as a national minority in 2014.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "2 only", "1 and 2 only", "1, 2 and 3"],
    answer: 3,
  },
  {
    question:
      "Which of the following languages were granted classical language status in October 2024?\n\n1. Pali\n2. Prakrit\n3. Marathi\n4. Hindi\n\nSelect the correct answer using the code given below:",
    options: ["1 and 4 only", "2, 3 and 4 only", "1, 2 and 3 only", "1, 2, 3 and 4"],
    answer: 2,
  },
  {
    question:
      "With reference to Tibetan Buddhism, consider the following:\n\n1. The Gelug school was founded by Tsongkhapa.\n2. Padmasambhava played a key role in establishing Buddhism in Tibet.\n3. The Dalai Lama heads the Nyingma school.\n\nWhich of the statements given above are correct?",
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    answer: 1,
  },
  {
    question:
      "In Buddhist monastic practice, ‘Pavarana’ refers to:",
    options: ["The ceremony at the end of the rainy-season retreat where monks invite criticism", "The fortnightly recitation of the disciplinary code", "Higher ordination", "The annual robe-offering festival"],
    answer: 0,
  },
  {
    question:
      "Which of the following is true of both Buddhism and Jainism?\n\n1. Both rejected the authority of the Vedas.\n2. Both founders (Buddha, Mahavira) were Kshatriyas.\n3. Both believed in a permanent soul (jiva/atman).\n\nWhich of the statements given above are correct?",
    options: ["1 only", "2 only", "1 and 3 only", "1 and 2 only"],
    answer: 3,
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
