let questions = [];
let current = 0;
let score = 0;
let answered = false;

fetch("questions.json")
  .then(res => res.json())
  .then(data => {
    questions = data;
    loadQuestion();
  });

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const inputEl = document.getElementById("numericalInput");
const progressEl = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const scoreText = document.getElementById("scoreText");

function loadQuestion() {
  const q = questions[current];
  answered = false;

  progressEl.textContent = `Question ${current + 1} / ${questions.length}`;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  inputEl.style.display = "none";
  inputEl.value = "";

  if (q.type === "mcq") {
    q.options.forEach((opt, idx) => {
      const div = document.createElement("div");
      div.className = "option";
      div.textContent = opt;
      div.onclick = () => handleMCQ(div, idx);
      optionsEl.appendChild(div);
    });
  } else {
    inputEl.style.display = "block";
  }
}

function handleMCQ(selectedDiv, selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[current];
  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach(opt => opt.classList.add("disabled"));

  if (selectedIndex === q.correct) {
    selectedDiv.classList.add("correct");
    score++;
  } else {
    selectedDiv.classList.add("wrong");
    allOptions[q.correct].classList.add("correct");
  }
}

nextBtn.onclick = () => {
  const q = questions[current];

  if (q.type === "numerical") {
    if (
      inputEl.value.trim().toLowerCase() ===
      q.answer.toLowerCase()
    ) {
      score++;
    }
  }

  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
};

function finishQuiz() {
  document.querySelector(".quiz-card").classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreText.textContent = `Your Score: ${score} / ${questions.length}`;
}
