// ====== Quiz Questions ======
const questions = [
  {
    question: "JavaScript ka creator kaun hai?",
    options: ["Brendan Eich", "James Gosling", "Guido van Rossum", "Dennis Ritchie"],
    answer: 0
  },
  {
    question: "HTML ka full form kya hai?",
    options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "None"],
    answer: 1
  },
  {
    question: "CSS ka use kis liye hota hai?",
    options: ["Structure", "Styling", "Database", "Logic"],
    answer: 1
  }
];

// ====== App State ======
let currentQ = 0;
let score = 0;
let timer;
let timeLeft = 15;

// ====== DOM Elements ======
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const timerEl = document.getElementById("timer");
const progressText = document.getElementById("progressText");
const scoreView = document.getElementById("scoreView");
const quizView = document.getElementById("quizView");

// ====== Load Question ======
function loadQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  timerEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      lockOptions();
      nextBtn.disabled = false;
    }
  }, 1000);

  const q = questions[currentQ];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.className = "option-btn";
    btn.onclick = () => selectOption(index);
    optionsEl.appendChild(btn);
  });

  progressText.textContent = `${currentQ + 1} / ${questions.length}`;
  nextBtn.disabled = true;
}

// ====== Select Option ======
function selectOption(selected) {
  lockOptions();
  const correct = questions[currentQ].answer;
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn, i) => {
    if (i === correct) btn.classList.add("correct");
    else if (i === selected) btn.classList.add("wrong");
    btn.disabled = true;
  });
  if (selected === correct) score++;
  nextBtn.disabled = false;
  clearInterval(timer);
}

// ====== Lock Options ======
function lockOptions() {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(btn => btn.disabled = true);
}

// ====== Next Question ======
nextBtn.addEventListener("click", () => {
  currentQ++;
  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    showScore();
  }
});

// ====== Restart Quiz ======
document.getElementById("restart").addEventListener("click", restartQuiz);
document.getElementById("tryAgain").addEventListener("click", restartQuiz);

function restartQuiz() {
  currentQ = 0;
  score = 0;
  scoreView.style.display = "none";
  quizView.style.display = "block";
  loadQuestion();
}

// ====== Show Score ======
function showScore() {
  quizView.style.display = "none";
  scoreView.style.display = "block";
  document.getElementById("resultText").textContent = `You scored ${score} / ${questions.length}`;
  document.getElementById("detailText").textContent = score === questions.length ? "Excellent!" : score > 0 ? "Good try!" : "Better luck next time!";
}

// ====== Initial Load ======
loadQuestion();
