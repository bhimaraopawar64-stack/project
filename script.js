// --- Educational Content & Quiz Data ---
const studyData = {
  web: [
    {
      title: "HTML (Structure)",
      content: "HTML stands for HyperText Markup Language. It defines the structure of a webpage using tags like <h1>, <p>, and <div>."
    },
    {
      title: "CSS (Styling)",
      content: "CSS (Cascading Style Sheets) controls the layout, colors, fonts, and responsiveness of HTML elements."
    },
    {
      title: "JavaScript (Logic)",
      content: "JavaScript makes websites interactive by handling clicks, timers, animations, and dynamic content updates."
    }
  ],
  science: [
    {
      title: "Photosynthesis",
      content: "Plants convert sunlight, water, and carbon dioxide into glucose (energy) and oxygen using chlorophyll."
    },
    {
      title: "Newton's Second Law",
      content: "Force equals mass times acceleration (F = m × a). Greater force results in greater acceleration."
    },
    {
      title: "DNA",
      content: "Deoxyribonucleic acid carries the genetic instructions used in the growth and functioning of all living organisms."
    }
  ]
};

const quizData = {
  web: [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Hyperlink and Text Management",
        "Home Tool Markup Language"
      ],
      answer: 0,
      explanation: "HTML stands for HyperText Markup Language, used to structure web pages."
    },
    {
      question: "Which language is used to style a webpage?",
      options: ["Python", "SQL", "CSS", "C++"],
      answer: 2,
      explanation: "CSS (Cascading Style Sheets) is used to design and style web pages."
    },
    {
      question: "Which technology handles user clicks and logic in the browser?",
      options: ["HTML", "JavaScript", "Markdown", "JSON"],
      answer: 1,
      explanation: "JavaScript enables interactivity and logic directly inside the browser."
    }
  ],
  science: [
    {
      question: "Which gas do plants absorb during photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
      answer: 2,
      explanation: "Plants absorb carbon dioxide and release oxygen during photosynthesis."
    },
    {
      question: "What is the formula for Newton's Second Law of Motion?",
      options: ["E = mc²", "F = m × a", "V = I × R", "P = m × v"],
      answer: 1,
      explanation: "Force (F) equals mass (m) multiplied by acceleration (a)."
    },
    {
      question: "What molecule carries genetic information in living organisms?",
      options: ["ATP", "Glucose", "DNA", "Hemoglobin"],
      answer: 2,
      explanation: "DNA (Deoxyribonucleic acid) stores the genetic blueprint for life."
    }
  ]
};

// --- Navigation Logic ---
const navLearn = document.getElementById("nav-learn");
const navQuiz = document.getElementById("nav-quiz");
const learnSection = document.getElementById("learn-section");
const quizSection = document.getElementById("quiz-section");

navLearn.addEventListener("click", () => {
  clearInterval(timerInterval);
  navLearn.classList.add("active");
  navQuiz.classList.remove("active");
  learnSection.classList.add("active");
  quizSection.classList.remove("active");
});

navQuiz.addEventListener("click", () => {
  navQuiz.classList.add("active");
  navLearn.classList.remove("active");
  quizSection.classList.add("active");
  learnSection.classList.remove("active");
});

// --- Study Mode Logic ---
const topicSelect = document.getElementById("topic-select");
const lessonsContainer = document.getElementById("lessons-container");

function renderLessons(topic) {
  lessonsContainer.innerHTML = "";
  studyData[topic].forEach((lesson) => {
    const card = document.createElement("div");
    card.className = "card lesson-card";

    const heading = document.createElement("h3");
    heading.textContent = lesson.title;

    const body = document.createElement("p");
    body.textContent = lesson.content; // Safely displays <h1>, <p>, <div> as text

    card.appendChild(heading);
    card.appendChild(body);
    lessonsContainer.appendChild(card);
  });
}

topicSelect.addEventListener("change", (e) => renderLessons(e.target.value));
renderLessons("web");

// --- Quiz Mode Logic ---
const quizStart = document.getElementById("quiz-start");
const quizActive = document.getElementById("quiz-active");
const quizResult = document.getElementById("quiz-result");
const quizCategory = document.getElementById("quiz-category");
const startQuizBtn = document.getElementById("start-quiz-btn");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const questionProgress = document.getElementById("question-progress");
const timerEl = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const explanationText = document.getElementById("explanation-text");
const scoreText = document.getElementById("score-text");

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;

startQuizBtn.addEventListener("click", () => {
  const category = quizCategory.value;
  currentQuestions = quizData[category];
  currentIndex = 0;
  score = 0;
  quizStart.classList.add("hidden");
  quizResult.classList.add("hidden");
  quizActive.classList.remove("hidden");
  loadQuestion();
});

function loadQuestion() {
  clearInterval(timerInterval);
  timeLeft = 15;
  timerEl.textContent = `Time: ${timeLeft}s`;
  explanationText.classList.add("hidden");
  nextBtn.classList.add("hidden");

  const q = currentQuestions[currentIndex];
  questionProgress.textContent = `Question ${currentIndex + 1} of ${currentQuestions.length}`;
  questionText.textContent = q.question;
  optionsContainer.innerHTML = "";

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(idx, btn));
    optionsContainer.appendChild(btn);
  });

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      revealAnswer(-1);
    }
  }, 1000);
}

function selectAnswer(selectedIndex, selectedBtn) {
  clearInterval(timerInterval);
  const correctIndex = currentQuestions[currentIndex].answer;
  if (selectedIndex === correctIndex) {
    score++;
    selectedBtn.classList.add("correct");
  } else {
    selectedBtn.classList.add("wrong");
  }
  revealAnswer(selectedIndex);
}

function revealAnswer(selectedIndex) {
  const q = currentQuestions[currentIndex];
  const buttons = optionsContainer.querySelectorAll(".option-btn");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add("correct");
  });
  explanationText.textContent =
    selectedIndex === -1 ? `Time's up! ${q.explanation}` : q.explanation;
  explanationText.classList.remove("hidden");
  nextBtn.textContent =
    currentIndex < currentQuestions.length - 1 ? "Next Question" : "View Results";
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    loadQuestion();
  } else {
    quizActive.classList.add("hidden");
    quizResult.classList.remove("hidden");
    scoreText.textContent = `You scored ${score} / ${currentQuestions.length}`;
  }
});

restartBtn.addEventListener("click", () => {
  quizResult.classList.add("hidden");
  quizStart.classList.remove("hidden");
});