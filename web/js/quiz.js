// ===== QUIZ SYSTEM WITH OPEN TRIVIA API + INDONESIAN TRANSLATOR =====

let currentQuiz = [];
let currentQuestionIndex = 0;
let selectedAnswer = null;
let quizScore = 0;
let currentQuizPoints = 0;

// ===== FUNCTION BARU: TRANSLATE TEXT KE INDONESIA =====
async function translateToIndonesian(text) {
  try {
    // MyMemory Translation API (Free, no API key needed)
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|id`
    );
    
    const data = await response.json();
    
    // Cek apakah berhasil
    if (data.responseStatus === 200 && data.responseData.translatedText) {
      return data.responseData.translatedText;
    }
    
    // Fallback: return text asli jika gagal
    return text;
    
  } catch (error) {
    console.error('Translation error:', error);
    return text; // Return original text jika error
  }
}

// ===== FUNCTION BARU: TRANSLATE MULTIPLE TEXTS =====
async function translateMultiple(textArray) {
  const promises = textArray.map(text => translateToIndonesian(text));
  return await Promise.all(promises);
}

// ===== FUNCTION BARU: DECODE HTML ENTITIES =====
function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// ===== FETCH QUIZ DARI API + TRANSLATE KE INDONESIA =====
async function fetchQuizFromAPI() {
  try {
    showToast("Memuat soal dari server...", "info");

    // Fetch 5 soal dari Open Trivia Database
    const response = await fetch(
      "https://opentdb.com/api.php?amount=5&category=18&difficulty=easy&type=multiple"
    );

    if (!response.ok) throw new Error("API Error");

    const data = await response.json();

    if (data.response_code !== 0) {
      throw new Error("No questions available");
    }

    showToast("Menerjemahkan soal ke Bahasa Indonesia...", "info");

    // Convert format API ke format kita + Translate
    const questions = await Promise.all(
      data.results.map(async (q) => {
        // Gabungkan jawaban benar dan salah
        const allOptions = [...q.incorrect_answers, q.correct_answer];
        
        // Acak urutan jawaban
        const shuffled = allOptions.sort(() => Math.random() - 0.5);
        
        // Decode HTML entities
        const decodedQuestion = decodeHTML(q.question);
        const decodedOptions = shuffled.map(opt => decodeHTML(opt));
        
        // Translate pertanyaan
        const translatedQuestion = await translateToIndonesian(decodedQuestion);
        
        // Translate semua opsi jawaban
        const translatedOptions = await translateMultiple(decodedOptions);

        return {
          question: translatedQuestion,
          options: translatedOptions,
          correct: shuffled.indexOf(q.correct_answer),
          points: 10,
        };
      })
    );

    showToast("Soal berhasil dimuat!", "success");
    return questions;
    
  } catch (error) {
    console.error("API Error:", error);
    showToast("Menggunakan soal offline", "info");

    // Fallback: Gunakan soal lokal jika API gagal
    return [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 5);
  }
}

// ===== UPDATE INITIALIZE QUIZ (ASYNC) =====
async function initializeQuiz() {
  // Fetch soal dari API (sudah ter-translate)
  currentQuiz = await fetchQuizFromAPI();

  currentQuestionIndex = 0;
  selectedAnswer = null;
  quizScore = 0;
  currentQuizPoints = 0;

  document.getElementById("quiz-card").classList.remove("hidden");
  document.getElementById("quiz-complete").classList.add("hidden");

  loadQuestion();
}

// ===== FUNCTION LOAD QUESTION =====
function loadQuestion() {
  if (currentQuestionIndex >= currentQuiz.length) {
    completeQuiz();
    return;
  }

  const question = currentQuiz[currentQuestionIndex];
  selectedAnswer = null;

  document.getElementById("question-number").textContent =
    currentQuestionIndex + 1;
  document.getElementById("question-text").textContent = question.question;
  document.getElementById("question-points").textContent = question.points;
  document.getElementById("next-question").disabled = true;

  const optionsContainer = document.getElementById("quiz-options");
  optionsContainer.innerHTML = question.options
    .map(
      (option, index) => `
    <div class="quiz-option" data-index="${index}">
      <div class="option-content">
        <div class="option-letter">
          ${String.fromCharCode(65 + index)}
        </div>
        <span>${option}</span>
      </div>
    </div>
  `
    )
    .join("");

  // Add click handlers
  document.querySelectorAll(".quiz-option").forEach((option) => {
    option.addEventListener("click", function () {
      if (this.classList.contains("disabled")) return;

      selectedAnswer = parseInt(this.dataset.index);

      // Remove previous selection
      document.querySelectorAll(".quiz-option").forEach((opt) => {
        opt.classList.remove("correct", "wrong");
        opt.classList.add("disabled");
      });

      // Show result
      if (selectedAnswer === question.correct) {
        this.classList.add("correct");
        quizScore++;
        currentQuizPoints += question.points;
        quizStreak++;
        showConfetti();
      } else {
        this.classList.add("wrong");
        document
          .querySelectorAll(".quiz-option")
          [question.correct].classList.add("correct");
        quizStreak = 0;
      }

      document.getElementById("quiz-streak").textContent = quizStreak;
      document.getElementById("next-question").disabled = false;
    });
  });
}

// ===== FUNCTION COMPLETE QUIZ =====
function completeQuiz() {
  userPoints += currentQuizPoints;
  quizCompleted++;

  saveUserData();
  updatePointsDisplay();
  document.getElementById("quiz-completed").textContent = quizCompleted;

  document.getElementById("quiz-card").classList.add("hidden");
  document.getElementById("quiz-complete").classList.remove("hidden");
  document.getElementById("earned-points").textContent = currentQuizPoints;
  document.getElementById("quiz-score").textContent = quizScore;

  showToast(`Selamat! Anda mendapat ${currentQuizPoints} poin`, "success");
}

// ===== EVENT LISTENERS =====
document.getElementById("next-question").addEventListener("click", () => {
  currentQuestionIndex++;
  loadQuestion();
});

document.getElementById("skip-question").addEventListener("click", () => {
  quizStreak = 0;
  document.getElementById("quiz-streak").textContent = quizStreak;
  currentQuestionIndex++;
  loadQuestion();
});

document.getElementById("restart-quiz").addEventListener("click", () => {
  initializeQuiz();
});
