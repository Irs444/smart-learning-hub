
/* =========================================
   SMART LEARNING HUB - JAVASCRIPT
========================================= */


/* =========================================
   1. ELEMENTS
========================================= */

const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("appShell");
const loginForm = document.getElementById("loginForm");
const studentNameInput = document.getElementById("studentName");
const studentPasswordInput = document.getElementById("studentPassword");
const loginError = document.getElementById("loginError");
const loggedStudent = document.getElementById("loggedStudent");
const logoutBtn = document.getElementById("logoutBtn");

let currentStudent = null;


/* =========================================
   2. STUDENT STORAGE
========================================= */

function getStudentKey(type) {
    if (!currentStudent) return null;

    const safeName = encodeURIComponent(currentStudent);

    return `smartHub_${type}_${safeName}`;
}

function loadStudentData(type, fallback) {
    const key = getStudentKey(type);

    if (!key) return fallback;

    try {
        const savedData = localStorage.getItem(key);
        return savedData ? JSON.parse(savedData) : fallback;
    } catch (error) {
        console.error("Unable to read saved data:", error);
        return fallback;
    }
}

function saveStudentData(type, data) {
    const key = getStudentKey(type);

    if (!key) return;

    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error("Unable to save data:", error);
    }
}


/* =========================================
   3. LOGIN
========================================= */

const DEMO_PASSWORD = "student123";

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const selectedStudent = studentNameInput.value;
        const enteredPassword = studentPasswordInput.value;

        if (!selectedStudent || enteredPassword !== DEMO_PASSWORD) {
            loginError.hidden = false;
            return;
        }

        currentStudent = selectedStudent;

        loginError.hidden = true;
        studentPasswordInput.value = "";

        openDashboard();
    });
}

// function openDashboard() {
//   if (!currentStudent) return;

//   loginScreen.hidden = true;
//   appShell.hidden = false;

//   if (loggedStudent) {
//     loggedStudent.textContent = currentStudent;
//   }

//   updateDashboard();
//   updateAttendance();
//   updateProgress();
// }

function openDashboard() {
    if (!currentStudent) return;

    // Save the active student session
    localStorage.setItem("smartHubCurrentStudent", currentStudent);

    loginScreen.hidden = true;
    appShell.hidden = false;

    if (loggedStudent) {
        loggedStudent.textContent = currentStudent;
    }

    updateDashboard();
    updateAttendance();
    updateProgress();
}

// function logout() {
//   currentStudent = null;

//   if (appShell) {
//     appShell.hidden = true;
//   }

//   if (loginScreen) {
//     loginScreen.hidden = false;
//   }

//   if (loginForm) {
//     loginForm.reset();
//   }

//   if (loginError) {
//     loginError.hidden = true;
//   }

//   if (subjectSelection) {
//     subjectSelection.hidden = false;
//   }

//   if (quizContent) {
//     quizContent.hidden = true;
//   }

//   if (quizResult) {
//     quizResult.hidden = true;
//   }

//   if (menuToggle && navLinks) {
//     navLinks.classList.remove("active");
//   }

//   window.scrollTo({
//     top: 0,
//     behavior: "smooth"
//   });
// }


function logout() {
    // Remove only the active session
    localStorage.removeItem("smartHubCurrentStudent");

    currentStudent = null;

    appShell.hidden = true;
    loginScreen.hidden = false;

    loginForm.reset();
    loginError.hidden = true;

    resetQuizToSubjectSelection();

    if (navLinks) {
        navLinks.classList.remove("active");
    }

    if (menuToggle) {
        menuToggle.textContent = "☰";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
}


/* =========================================
   4. DASHBOARD PROGRESS DATA
========================================= */

function getProgress() {
    return loadStudentData("progress", {
        completedQuizzes: 0,
        totalCorrect: 0,
        totalQuestions: 0,
        scores: []
    });
}

function saveProgress(progress) {
    saveStudentData("progress", progress);
}

function updateDashboard() {
    const progress = getProgress();

    const completedQuizzes = document.getElementById("completedQuizzes");
    const totalCorrect = document.getElementById("totalCorrect");

    if (completedQuizzes) {
        completedQuizzes.textContent = progress.completedQuizzes;
    }

    if (totalCorrect) {
        totalCorrect.textContent = progress.totalCorrect;
    }

    updateProgress();
}


/* =========================================
   5. SUBJECT SEARCH
========================================= */

const subjectSearch = document.getElementById("subjectSearch");
const subjectCards = document.getElementById("subjectCards");
const emptySubjects = document.getElementById("emptySubjects");

if (subjectSearch && subjectCards) {
    subjectSearch.addEventListener("input", function () {
        const searchText = this.value.toLowerCase().trim();

        const cards = subjectCards.querySelectorAll(".subject-card");
        let visibleCount = 0;

        cards.forEach(function (card) {
            const cardText = card.textContent.toLowerCase();
            const isVisible = cardText.includes(searchText);

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        if (emptySubjects) {
            emptySubjects.hidden = visibleCount !== 0;
        }
    });
}


/* =========================================
   6. QUIZ QUESTION BANK
========================================= */

const questionBank = {
    Mathematics: [
        {
            question: "What is 12 × 8?",
            options: ["84", "96", "108", "88"],
            answer: 1
        },
        {
            question: "What is the square of 9?",
            options: ["18", "72", "81", "99"],
            answer: 2
        },
        {
            question: "How many sides does a hexagon have?",
            options: ["5", "6", "7", "8"],
            answer: 1
        },
        {
            question: "What is 144 ÷ 12?",
            options: ["10", "11", "12", "14"],
            answer: 2
        },
        {
            question: "Which is the smallest prime number?",
            options: ["0", "1", "2", "3"],
            answer: 2
        }
    ],

    Science: [
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Mars", "Venus", "Jupiter"],
            answer: 1
        },
        {
            question: "What gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
            answer: 2
        },
        {
            question: "What is the boiling point of water at sea level?",
            options: ["50°C", "75°C", "100°C", "150°C"],
            answer: 2
        },
        {
            question: "Which organ pumps blood in the human body?",
            options: ["Brain", "Heart", "Lungs", "Kidney"],
            answer: 1
        },
        {
            question: "Which force pulls objects toward Earth?",
            options: ["Friction", "Magnetism", "Gravity", "Pressure"],
            answer: 2
        }
    ],

    English: [
        {
            question: "Which word is a noun?",
            options: ["Quickly", "Beautiful", "School", "Run"],
            answer: 2
        },
        {
            question: "What is the plural of 'Child'?",
            options: ["Childs", "Children", "Childes", "Childrens"],
            answer: 1
        },
        {
            question: "Choose the correct spelling.",
            options: ["Beautifull", "Beutiful", "Beautiful", "Butiful"],
            answer: 2
        },
        {
            question: "Which is an adjective?",
            options: ["Happiness", "Beautiful", "Run", "Slowly"],
            answer: 1
        },
        {
            question: "What is the opposite of 'Ancient'?",
            options: ["Old", "Modern", "Historic", "Past"],
            answer: 1
        }
    ],

    "General Knowledge": [
        {
            question: "What is the capital of India?",
            options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
            answer: 1
        },
        {
            question: "Which is the largest ocean in the world?",
            options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
            answer: 2
        },
        {
            question: "Who is known as the Father of the Nation in India?",
            options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Subhas Chandra Bose"],
            answer: 1
        },
        {
            question: "How many colours are there in a rainbow?",
            options: ["5", "6", "7", "8"],
            answer: 2
        },
        {
            question: "Which is the largest continent?",
            options: ["Africa", "Europe", "Asia", "Australia"],
            answer: 2
        }
    ]
};


/* =========================================
   7. QUIZ ELEMENTS AND STATE
========================================= */

const subjectSelection = document.getElementById("subjectSelection");
const quizContent = document.getElementById("quizContent");
const quizResult = document.getElementById("quizResult");

const quizSubjectName = document.getElementById("quizSubjectName");
const questionCounter = document.getElementById("questionCounter");
const quizProgressBar = document.getElementById("quizProgressBar");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");

const nextQuestionBtn = document.getElementById("nextQuestion");
const changeQuizSubjectBtn = document.getElementById("changeQuizSubject");
const restartQuizBtn = document.getElementById("restartQuiz");

const resultMessage = document.getElementById("resultMessage");
const finalScore = document.getElementById("finalScore");

let selectedSubject = "";
let currentQuestionIndex = 0;
let currentScore = 0;
let answerSelected = false;
let quizFinished = false;

let currentQuestions = [];


/* =========================================
   8. START QUIZ
========================================= */

function selectQuizSubject(subject) {
    if (!questionBank[subject]) return;

    selectedSubject = subject;
    currentQuestions = questionBank[subject];

    currentQuestionIndex = 0;
    currentScore = 0;
    answerSelected = false;
    quizFinished = false;

    if (subjectSelection) subjectSelection.hidden = true;
    if (quizContent) quizContent.hidden = false;
    if (quizResult) quizResult.hidden = true;

    if (quizSubjectName) {
        quizSubjectName.textContent = subject;
    }

    showQuestion();
}

document.querySelectorAll(".quiz-subject-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        selectQuizSubject(this.dataset.subject);
    });
});


/* =========================================
   9. SUBJECT CARD QUIZ LINKS
========================================= */

document.querySelectorAll(".subject-link").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const card = link.closest(".subject-card");
        const subjectName = card?.querySelector("h3")?.textContent.trim();

        if (questionBank[subjectName]) {
            selectQuizSubject(subjectName);

            const quizSection = document.getElementById("quiz");

            if (quizSection) {
                quizSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});


/* =========================================
   10. DISPLAY QUESTION
========================================= */

function showQuestion() {
    if (!currentQuestions.length) return;

    const question = currentQuestions[currentQuestionIndex];

    answerSelected = false;

    if (questionText) {
        questionText.textContent = question.question;
    }

    if (questionCounter) {
        questionCounter.textContent =
            `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    }

    if (quizProgressBar) {
        const progress =
            (currentQuestionIndex / currentQuestions.length) * 100;

        quizProgressBar.style.width = `${progress}%`;
    }

    if (answerOptions) {
        answerOptions.innerHTML = "";

        question.options.forEach(function (option, index) {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "answer-option";
            button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

            button.addEventListener("click", function () {
                checkAnswer(index);
            });

            answerOptions.appendChild(button);
        });
    }

    if (nextQuestionBtn) {
        nextQuestionBtn.disabled = true;
        nextQuestionBtn.textContent =
            currentQuestionIndex === currentQuestions.length - 1
                ? "Finish Quiz →"
                : "Next Question →";
    }
}


/* =========================================
   11. CHECK ANSWER
========================================= */

function checkAnswer(selectedAnswer) {
    if (answerSelected || quizFinished) return;

    answerSelected = true;

    const question = currentQuestions[currentQuestionIndex];
    const optionButtons = answerOptions.querySelectorAll(".answer-option");

    optionButtons.forEach(function (button, index) {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedAnswer && selectedAnswer !== question.answer) {
            button.classList.add("incorrect");
        }
    });

    if (selectedAnswer === question.answer) {
        currentScore++;
    }

    if (nextQuestionBtn) {
        nextQuestionBtn.disabled = false;
    }
}


/* =========================================
   12. NEXT QUESTION AND QUIZ RESULT
========================================= */

if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener("click", function () {
        if (!answerSelected) return;

        currentQuestionIndex++;

        if (currentQuestionIndex < currentQuestions.length) {
            showQuestion();
        } else {
            finishQuiz();
        }
    });
}

function finishQuiz() {
    if (quizFinished) return;

    quizFinished = true;

    if (quizContent) quizContent.hidden = true;
    if (quizResult) quizResult.hidden = false;

    const totalQuestions = currentQuestions.length;
    const percentage = Math.round((currentScore / totalQuestions) * 100);

    if (finalScore) {
        finalScore.textContent = `${currentScore} / ${totalQuestions}`;
    }

    if (resultMessage) {
        if (percentage === 100) {
            resultMessage.textContent = "Excellent! You answered every question correctly!";
        } else if (percentage >= 60) {
            resultMessage.textContent = "Great work! Keep practicing to improve further.";
        } else {
            resultMessage.textContent = "Good effort! Try again and improve your score.";
        }
    }

    const progress = getProgress();

    progress.completedQuizzes++;
    progress.totalCorrect += currentScore;
    progress.totalQuestions += totalQuestions;
    progress.scores.push(percentage);

    saveProgress(progress);

    updateDashboard();
    updateProgress();
}


/* =========================================
   13. CHANGE SUBJECT / RESTART QUIZ
========================================= */

function resetQuizToSubjectSelection() {
    selectedSubject = "";
    currentQuestionIndex = 0;
    currentScore = 0;
    answerSelected = false;
    quizFinished = false;

    if (subjectSelection) subjectSelection.hidden = false;
    if (quizContent) quizContent.hidden = true;
    if (quizResult) quizResult.hidden = true;

    if (quizProgressBar) {
        quizProgressBar.style.width = "0%";
    }
}

if (changeQuizSubjectBtn) {
    changeQuizSubjectBtn.addEventListener(
        "click",
        resetQuizToSubjectSelection
    );
}

if (restartQuizBtn) {
    restartQuizBtn.addEventListener(
        "click",
        resetQuizToSubjectSelection
    );
}


/* =========================================
   14. FLASHCARDS
========================================= */

const flashcards = [
    {
        question: "What is the largest planet?",
        answer: "Jupiter"
    },
    {
        question: "How many bones are in an adult human body?",
        answer: "206 bones"
    },
    {
        question: "What is the chemical formula of water?",
        answer: "H₂O"
    },
    {
        question: "Which planet is closest to the Sun?",
        answer: "Mercury"
    },
    {
        question: "What is the national animal of India?",
        answer: "Bengal Tiger"
    }
];

const flashcardContent = document.getElementById("flashcardContent");
const flashQuestion = document.getElementById("flashQuestion");
const flashAnswer = document.getElementById("flashAnswer");
const flipCardBtn = document.getElementById("flipCard");
const nextFlashcardBtn = document.getElementById("nextFlashcard");
const flashCounter = document.getElementById("flashCounter");

let flashcardIndex = 0;

function showFlashcard() {
    const card = flashcards[flashcardIndex];

    if (flashQuestion) {
        flashQuestion.textContent = card.question;
    }

    if (flashAnswer) {
        flashAnswer.textContent = card.answer;
    }

    if (flashCounter) {
        flashCounter.textContent =
            `Card ${flashcardIndex + 1} of ${flashcards.length}`;
    }

    if (flashcardContent) {
        flashcardContent.classList.remove("flipped");
    }
}

function flipFlashcard() {
    if (flashcardContent) {
        flashcardContent.classList.toggle("flipped");
    }
}

if (flashcardContent) {
    flashcardContent.addEventListener("click", flipFlashcard);
}

if (flipCardBtn) {
    flipCardBtn.addEventListener("click", flipFlashcard);
}

if (nextFlashcardBtn) {
    nextFlashcardBtn.addEventListener("click", function () {
        flashcardIndex = (flashcardIndex + 1) % flashcards.length;
        showFlashcard();
    });
}

showFlashcard();


/* =========================================
   15. DAILY FACTS
========================================= */

const dailyFacts = [
    {
        icon: "🐝",
        text: "Honey never spoils and can remain edible for thousands of years."
    },
    {
        icon: "🌍",
        text: "Earth is the only known planet with liquid water on its surface."
    },
    {
        icon: "🐙",
        text: "An octopus has three hearts and blue blood."
    },
    {
        icon: "🌞",
        text: "The Sun is a star at the centre of our solar system."
    },
    {
        icon: "🦒",
        text: "A giraffe has the same number of neck bones as a human: seven."
    },
    {
        icon: "🌱",
        text: "Plants use sunlight to make their own food through photosynthesis."
    },
    {
        icon: "🪐",
        text: "Saturn is famous for its beautiful ring system."
    },
    {
        icon: "🐬",
        text: "Dolphins use sounds and echoes to find objects underwater."
    }
];

const factIcon = document.getElementById("factIcon");
const factText = document.getElementById("factText");
const newFactBtn = document.getElementById("newFact");

let currentFactIndex = 0;

function showDailyFact() {
    const fact = dailyFacts[currentFactIndex];

    if (factIcon) factIcon.textContent = fact.icon;
    if (factText) factText.textContent = fact.text;
}

if (newFactBtn) {
    newFactBtn.addEventListener("click", function () {
        let nextIndex = currentFactIndex;

        if (dailyFacts.length > 1) {
            while (nextIndex === currentFactIndex) {
                nextIndex = Math.floor(Math.random() * dailyFacts.length);
            }
        }

        currentFactIndex = nextIndex;
        showDailyFact();
    });
}

showDailyFact();


/* =========================================
   16. ATTENDANCE SYSTEM
========================================= */

const markAttendanceBtn = document.getElementById("markAttendance");
const attendanceMessage = document.getElementById("attendanceMessage");
const attendanceDate = document.getElementById("attendanceDate");
const presentCount = document.getElementById("presentCount");
const attendanceRate = document.getElementById("attendanceRate");
const attendanceStreak = document.getElementById("attendanceStreak");
const attendanceStreakDetail = document.getElementById("attendanceStreakDetail");
const attendanceHistory = document.getElementById("attendanceHistory");

function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getAttendance() {
    return loadStudentData("attendance", []);
}

function saveAttendance(records) {
    saveStudentData("attendance", records);
}

function calculateAttendanceStreak(records) {
    if (!records.length) return 0;

    const dates = [...new Set(records)].sort().reverse();

    const today = new Date();
    const todayString = getLocalDateString(today);

    let checkDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    // If today is not marked, allow the streak to continue from yesterday.
    if (dates[0] !== todayString) {
        checkDate.setDate(checkDate.getDate() - 1);
    }

    let streak = 0;

    while (true) {
        const dateString = getLocalDateString(checkDate);

        if (dates.includes(dateString)) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

function updateAttendance() {
    if (!currentStudent) return;

    const records = getAttendance();
    const today = getLocalDateString();

    if (attendanceDate) {
        attendanceDate.textContent = new Date().toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
    }

    const isMarkedToday = records.includes(today);

    if (markAttendanceBtn) {
        markAttendanceBtn.disabled = isMarkedToday;
        markAttendanceBtn.textContent = isMarkedToday
            ? "✓ Attendance Marked Today"
            : "✓ Mark Today's Attendance";
    }

    if (attendanceMessage) {
        attendanceMessage.textContent = isMarkedToday
            ? "Great! Your attendance has been marked for today."
            : "You have not marked your attendance today.";
    }

    if (presentCount) {
        presentCount.textContent = records.length;
    }

    const streak = calculateAttendanceStreak(records);

    if (attendanceStreak) {
        attendanceStreak.textContent = streak;
    }

    if (attendanceStreakDetail) {
        attendanceStreakDetail.textContent = streak;
    }

    // Demo estimate: attendance days divided by elapsed calendar days
    // since the first attendance record.
    let rate = 0;

    if (records.length > 0) {
        const firstDate = new Date(`${records[0]}T00:00:00`);
        const todayDate = new Date(`${today}T00:00:00`);

        const elapsedDays =
            Math.floor((todayDate - firstDate) / 86400000) + 1;

        rate = Math.min(
            100,
            Math.round((records.length / Math.max(1, elapsedDays)) * 100)
        );
    }

    if (attendanceRate) {
        attendanceRate.textContent = `${rate}%`;
    }

    if (attendanceHistory) {
        if (records.length === 0) {
            attendanceHistory.innerHTML =
                "<p>No attendance records yet. Mark your first attendance!</p>";
        } else {
            const recentRecords = [...records].sort().reverse().slice(0, 7);

            attendanceHistory.innerHTML = recentRecords.map(function (date) {
                const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString(
                    "en-IN",
                    {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                    }
                );

                return `
          <div class="attendance-record">
            <span>${formattedDate}</span>
            <span class="attendance-present">✓ Present</span>
          </div>
        `;
            }).join("");
        }
    }
}

if (markAttendanceBtn) {
    markAttendanceBtn.addEventListener("click", function () {
        if (!currentStudent) return;

        const records = getAttendance();
        const today = getLocalDateString();

        if (records.includes(today)) {
            updateAttendance();
            return;
        }

        records.push(today);
        records.sort();

        saveAttendance(records);

        updateAttendance();
    });
}


/* =========================================
   17. PROGRESS TRACKER
========================================= */

const averageScoreElement = document.getElementById("averageScore");
const averageProgress = document.getElementById("averageProgress");
const learningLevel = document.getElementById("learningLevel");
const levelProgress = document.getElementById("levelProgress");

const progressQuizCount = document.getElementById("progressQuizCount");
const progressCorrectCount = document.getElementById("progressCorrectCount");

function updateProgress() {
    if (!currentStudent) return;

    const progress = getProgress();

    const average = progress.scores.length
        ? Math.round(
            progress.scores.reduce((total, score) => total + score, 0) /
            progress.scores.length
        )
        : 0;

    let level = "Beginner";
    let levelValue = 10;

    if (average >= 90) {
        level = "Expert";
        levelValue = 100;
    } else if (average >= 75) {
        level = "Advanced";
        levelValue = 80;
    } else if (average >= 50) {
        level = "Intermediate";
        levelValue = 60;
    } else if (average > 0) {
        level = "Learner";
        levelValue = 35;
    }

    if (averageScoreElement) {
        averageScoreElement.textContent = `${average}%`;
    }

    if (averageProgress) {
        averageProgress.style.width = `${average}%`;
    }

    if (learningLevel) {
        learningLevel.textContent = level;
    }

    if (levelProgress) {
        levelProgress.style.width = `${levelValue}%`;
    }

    if (progressQuizCount) {
        progressQuizCount.textContent = progress.completedQuizzes;
    }

    if (progressCorrectCount) {
        progressCorrectCount.textContent = progress.totalCorrect;
    }
}


/* =========================================
   18. DARK / LIGHT MODE
========================================= */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark-theme", theme === "dark");

    if (themeToggle) {
        themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
        themeToggle.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
    }
}

let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("smartHubTheme") || "light";
} catch (error) {
    console.warn("Theme preference could not be loaded.");
}

applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const isDark = document.body.classList.contains("dark-theme");
        const newTheme = isDark ? "light" : "dark";

        applyTheme(newTheme);

        try {
            localStorage.setItem("smartHubTheme", newTheme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }
    });
}


/* =========================================
   19. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        menuToggle.textContent = navLinks.classList.contains("active")
            ? "✕"
            : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });
}


/* =========================================
   20. FOOTER YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   21. INITIAL PAGE STATE
========================================= */

// Always ask for login when the page is freshly opened.
// Student progress and attendance remain saved in localStorage.

// if (appShell) {
//   appShell.hidden = true;
// }

// if (loginScreen) {
//   loginScreen.hidden = false;
// }

/* =========================================
   INITIAL PAGE STATE - SESSION RESTORE
========================================= */

function restoreSession() {
    const savedStudent = localStorage.getItem("smartHubCurrentStudent");

    if (savedStudent) {
        currentStudent = savedStudent;
        openDashboard();
    } else {
        currentStudent = null;

        appShell.hidden = true;
        loginScreen.hidden = false;
    }

    // Keep quiz hidden until a subject is selected.
    subjectSelection.hidden = false;
    quizContent.hidden = true;
    quizResult.hidden = true;
}

restoreSession();

// Keep the quiz hidden until a subject is selected.
if (subjectSelection) {
    subjectSelection.hidden = false;
}

if (quizContent) {
    quizContent.hidden = true;
}

if (quizResult) {
    quizResult.hidden = true;
}
