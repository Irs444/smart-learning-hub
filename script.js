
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
// const logoutBtn = document.getElementById("logoutBtn");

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

// if (logoutBtn) {
//     logoutBtn.addEventListener("click", logout);
// }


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

// const questionBank = {
//     Mathematics: [
//         {
//             question: "What is 12 × 8?",
//             options: ["84", "96", "108", "88"],
//             answer: 1
//         },
//         {
//             question: "What is the square of 9?",
//             options: ["18", "72", "81", "99"],
//             answer: 2
//         },
//         {
//             question: "How many sides does a hexagon have?",
//             options: ["5", "6", "7", "8"],
//             answer: 1
//         },
//         {
//             question: "What is 144 ÷ 12?",
//             options: ["10", "11", "12", "14"],
//             answer: 2
//         },
//         {
//             question: "Which is the smallest prime number?",
//             options: ["0", "1", "2", "3"],
//             answer: 2
//         }
//     ],

//     Science: [
//         {
//             question: "Which planet is known as the Red Planet?",
//             options: ["Earth", "Mars", "Venus", "Jupiter"],
//             answer: 1
//         },
//         {
//             question: "What gas do plants absorb from the atmosphere?",
//             options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
//             answer: 2
//         },
//         {
//             question: "What is the boiling point of water at sea level?",
//             options: ["50°C", "75°C", "100°C", "150°C"],
//             answer: 2
//         },
//         {
//             question: "Which organ pumps blood in the human body?",
//             options: ["Brain", "Heart", "Lungs", "Kidney"],
//             answer: 1
//         },
//         {
//             question: "Which force pulls objects toward Earth?",
//             options: ["Friction", "Magnetism", "Gravity", "Pressure"],
//             answer: 2
//         }
//     ],

//     English: [
//         {
//             question: "Which word is a noun?",
//             options: ["Quickly", "Beautiful", "School", "Run"],
//             answer: 2
//         },
//         {
//             question: "What is the plural of 'Child'?",
//             options: ["Childs", "Children", "Childes", "Childrens"],
//             answer: 1
//         },
//         {
//             question: "Choose the correct spelling.",
//             options: ["Beautifull", "Beutiful", "Beautiful", "Butiful"],
//             answer: 2
//         },
//         {
//             question: "Which is an adjective?",
//             options: ["Happiness", "Beautiful", "Run", "Slowly"],
//             answer: 1
//         },
//         {
//             question: "What is the opposite of 'Ancient'?",
//             options: ["Old", "Modern", "Historic", "Past"],
//             answer: 1
//         }
//     ],

//     "General Knowledge": [
//         {
//             question: "What is the capital of India?",
//             options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
//             answer: 1
//         },
//         {
//             question: "Which is the largest ocean in the world?",
//             options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
//             answer: 2
//         },
//         {
//             question: "Who is known as the Father of the Nation in India?",
//             options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Subhas Chandra Bose"],
//             answer: 1
//         },
//         {
//             question: "How many colours are there in a rainbow?",
//             options: ["5", "6", "7", "8"],
//             answer: 2
//         },
//         {
//             question: "Which is the largest continent?",
//             options: ["Africa", "Europe", "Asia", "Australia"],
//             answer: 2
//         }
//     ],

//     "Computer": [
//         {
//             question: "Which component is commonly called the brain of a computer?",
//             options: ["RAM", "CPU", "Hard Disk", "Monitor"],
//             answer: 1
//         },
//         {
//             question: "Which memory loses its contents when the computer is switched off?",
//             options: ["ROM", "Hard Disk", "RAM", "SSD"],
//             answer: 2
//         },
//         {
//             question: "What is the decimal equivalent of binary number 1010?",
//             options: ["8", "9", "10", "12"],
//             answer: 2
//         },
//         {
//             question: "Which of these is an example of an operating system?",
//             options: ["Google Chrome", "Windows", "MS Word", "PowerPoint"],
//             answer: 1
//         },
//         {
//             question: "Which protocol is commonly used to transfer web pages securely?",
//             options: ["HTTP", "FTP", "HTTPS", "SMTP"],
//             answer: 2
//         },
//         {
//             question: "What is the main purpose of an algorithm?",
//             options: [
//                 "To decorate a computer",
//                 "To provide step-by-step instructions for solving a problem",
//                 "To increase screen brightness",
//                 "To store pictures only"
//             ],
//             answer: 1
//         },
//         {
//             question: "Which device converts digital signals into a form suitable for transmission over certain communication lines?",
//             options: ["Printer", "Modem", "Scanner", "Speaker"],
//             answer: 1
//         },
//         {
//             question: "Which of the following is an input device?",
//             options: ["Monitor", "Printer", "Keyboard", "Projector"],
//             answer: 2
//         },
//         {
//             question: "What does URL stand for?",
//             options: [
//                 "Universal Record Link",
//                 "Uniform Resource Locator",
//                 "United Resource Language",
//                 "Universal Reference Location"
//             ],
//             answer: 1
//         },
//         {
//             question: "Which number system uses only the digits 0 and 1?",
//             options: ["Decimal", "Octal", "Binary", "Hexadecimal"],
//             answer: 2
//         },
//         {
//             question: "Which software is mainly used to create and manage spreadsheets?",
//             options: ["MS Excel", "MS Paint", "Notepad", "PowerPoint"],
//             answer: 0
//         },
//         {
//             question: "What is phishing in computer security?",
//             options: [
//                 "A method of improving internet speed",
//                 "A fraudulent attempt to steal sensitive information",
//                 "A way to repair hardware",
//                 "A programming language"
//             ],
//             answer: 1
//         },
//         {
//             question: "Which type of network generally covers a small geographical area, such as a school building?",
//             options: ["WAN", "MAN", "LAN", "GAN"],
//             answer: 2
//         },
//         {
//             question: "What is the primary function of an operating system?",
//             options: [
//                 "Only to browse the internet",
//                 "To manage computer hardware and software resources",
//                 "Only to create documents",
//                 "To replace the CPU"
//             ],
//             answer: 1
//         },
//         {
//             question: "Which of these is an example of an open-source operating system?",
//             options: ["Linux", "Microsoft Word", "Adobe Photoshop", "PowerPoint"],
//             answer: 0
//         }
//     ],

//     "Hindi": [
//         {
//             question: "निम्नलिखित में से 'विद्यालय' का सही संधि-विच्छेद कौन-सा है?",
//             options: ["विद्या + आलय", "विद्य + आलय", "विद्या + लय", "विद + यालय"],
//             answer: 0
//         },
//         {
//             question: "'नीलकंठ' शब्द में कौन-सा समास है?",
//             options: ["द्वंद्व समास", "बहुव्रीहि समास", "अव्ययीभाव समास", "द्विगु समास"],
//             answer: 1
//         },
//         {
//             question: "'आकाश' का पर्यायवाची शब्द कौन-सा है?",
//             options: ["पवन", "गगन", "अनल", "नीर"],
//             answer: 1
//         },
//         {
//             question: "'उन्नति' का विलोम शब्द क्या है?",
//             options: ["प्रगति", "विकास", "अवनति", "सफलता"],
//             answer: 2
//         },
//         {
//             question: "निम्नलिखित में से कौन-सा शब्द तत्सम है?",
//             options: ["आग", "दूध", "अग्नि", "आँख"],
//             answer: 2
//         },
//         {
//             question: "'जो कभी न मरे' के लिए एक शब्द क्या है?",
//             options: ["अजर", "अमर", "अटल", "अभेद्य"],
//             answer: 1
//         },
//         {
//             question: "'दाँत खट्टे करना' मुहावरे का सही अर्थ क्या है?",
//             options: ["भोजन करना", "बुरी तरह पराजित करना", "डर जाना", "बीमार होना"],
//             answer: 1
//         },
//         {
//             question: "'राम ने फल खाया।' इस वाक्य में कौन-सा कारक है?",
//             options: ["अपादान कारक", "करण कारक", "कर्म कारक", "सम्प्रदान कारक"],
//             answer: 2
//         },
//         {
//             question: "निम्नलिखित में से कौन-सा शब्द भाववाचक संज्ञा है?",
//             options: ["लड़का", "ईमानदारी", "दिल्ली", "पुस्तक"],
//             answer: 1
//         },
//         {
//             question: "'चरण-कमल' में कौन-सा अलंकार है?",
//             options: ["उपमा", "रूपक", "अनुप्रास", "यमक"],
//             answer: 1
//         },
//         {
//             question: "'वह धीरे-धीरे चलता है।' इसमें 'धीरे-धीरे' कौन-सा शब्द भेद है?",
//             options: ["संज्ञा", "सर्वनाम", "क्रिया-विशेषण", "विशेषण"],
//             answer: 2
//         },
//         {
//             question: "'निराशा' शब्द में उपसर्ग कौन-सा है?",
//             options: ["नि", "निर्", "आ", "शा"],
//             answer: 1
//         },
//         {
//             question: "'कमल' का सही पर्यायवाची शब्द कौन-सा है?",
//             options: ["पंकज", "पर्वत", "पावक", "पवन"],
//             answer: 0
//         },
//         {
//             question: "'जो दूसरों का भला करता हो' उसके लिए एक शब्द क्या है?",
//             options: ["स्वार्थी", "परोपकारी", "अहंकारी", "निराशावादी"],
//             answer: 1
//         },
//         {
//             question: "'सूर्य उदय हुआ और पक्षी चहचहाने लगे।' यह किस प्रकार का वाक्य है?",
//             options: ["सरल वाक्य", "संयुक्त वाक्य", "मिश्र वाक्य", "प्रश्नवाचक वाक्य"],
//             answer: 1
//         }
//     ],
// };



const questionBank = {

    // ================================
    // MATHEMATICS - 15 QUESTIONS
    // ================================
    "Mathematics": [
        {
            question: "What is the value of 25% of 240?",
            options: ["40", "50", "60", "80"],
            answer: 2
        },
        {
            question: "What is the smallest prime number?",
            options: ["0", "1", "2", "3"],
            answer: 2
        },
        {
            question: "What is the value of (-8) + 15?",
            options: ["-23", "7", "23", "-7"],
            answer: 1
        },
        {
            question: "What is the square of 17?",
            options: ["279", "289", "299", "269"],
            answer: 1
        },
        {
            question: "What is the sum of the interior angles of a triangle?",
            options: ["90°", "180°", "270°", "360°"],
            answer: 1
        },
        {
            question: "What is the HCF of 24 and 36?",
            options: ["6", "8", "12", "18"],
            answer: 2
        },
        {
            question: "What is 3/4 expressed as a percentage?",
            options: ["25%", "50%", "75%", "80%"],
            answer: 2
        },
        {
            question: "Solve: 5x = 45. What is x?",
            options: ["5", "8", "9", "10"],
            answer: 2
        },
        {
            question: "What is the cube of 4?",
            options: ["16", "32", "64", "128"],
            answer: 2
        },
        {
            question: "What is the perimeter of a square with side 9 cm?",
            options: ["18 cm", "27 cm", "36 cm", "81 cm"],
            answer: 2
        },
        {
            question: "Which number is divisible by both 3 and 5?",
            options: ["25", "30", "32", "44"],
            answer: 1
        },
        {
            question: "What is the value of 2⁵?",
            options: ["16", "25", "32", "64"],
            answer: 2
        },
        {
            question: "What is the average of 10, 20, 30 and 40?",
            options: ["20", "25", "30", "35"],
            answer: 1
        },
        {
            question: "What is the area of a rectangle with length 12 cm and width 5 cm?",
            options: ["17 cm²", "34 cm²", "60 cm²", "120 cm²"],
            answer: 2
        },
        {
            question: "What is the least common multiple of 8 and 12?",
            options: ["12", "16", "24", "48"],
            answer: 2
        }
    ],

    // ================================
    // SCIENCE - 15 QUESTIONS
    // ================================
    "Science": [
        {
            question: "Which gas is released during photosynthesis?",
            options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            answer: 1
        },
        {
            question: "Which part of a plant absorbs water from the soil?",
            options: ["Leaves", "Flowers", "Roots", "Stem"],
            answer: 2
        },
        {
            question: "What is the SI unit of force?",
            options: ["Joule", "Newton", "Watt", "Pascal"],
            answer: 1
        },
        {
            question: "Which organ pumps blood throughout the human body?",
            options: ["Lungs", "Brain", "Heart", "Kidney"],
            answer: 2
        },
        {
            question: "Which vitamin is produced in the skin in response to sunlight?",
            options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
            answer: 3
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            answer: 1
        },
        {
            question: "What is the boiling point of water at normal atmospheric pressure?",
            options: ["50°C", "75°C", "100°C", "150°C"],
            answer: 2
        },
        {
            question: "Which blood cells help fight infections?",
            options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
            answer: 1
        },
        {
            question: "What is the process of changing liquid into gas called?",
            options: ["Freezing", "Condensation", "Evaporation", "Melting"],
            answer: 2
        },
        {
            question: "Which part of the human brain controls balance and coordination?",
            options: ["Cerebrum", "Cerebellum", "Medulla", "Spinal cord"],
            answer: 1
        },
        {
            question: "Which instrument measures atmospheric pressure?",
            options: ["Thermometer", "Barometer", "Hygrometer", "Ammeter"],
            answer: 1
        },
        {
            question: "Which of these is a non-renewable source of energy?",
            options: ["Solar energy", "Wind energy", "Coal", "Hydropower"],
            answer: 2
        },
        {
            question: "What is the main function of red blood cells?",
            options: ["Fight germs", "Carry oxygen", "Digest food", "Produce hormones"],
            answer: 1
        },
        {
            question: "Which phenomenon causes a rainbow to form?",
            options: ["Magnetism", "Dispersion of light", "Sound reflection", "Evaporation"],
            answer: 1
        },
        {
            question: "Which of these is a unicellular organism?",
            options: ["Earthworm", "Amoeba", "Human", "Mango tree"],
            answer: 1
        }
    ],

    // ================================
    // ENGLISH - 15 QUESTIONS
    // ================================
    "English": [
        {
            question: "Choose the correct synonym of 'Abundant'.",
            options: ["Scarce", "Plentiful", "Empty", "Limited"],
            answer: 1
        },
        {
            question: "Choose the antonym of 'Ancient'.",
            options: ["Old", "Historic", "Modern", "Traditional"],
            answer: 2
        },
        {
            question: "Which of these is a proper noun?",
            options: ["City", "School", "Delhi", "Country"],
            answer: 2
        },
        {
            question: "Choose the correct past tense of 'Go'.",
            options: ["Goed", "Gone", "Went", "Going"],
            answer: 2
        },
        {
            question: "Identify the adjective: 'She wore a beautiful dress.'",
            options: ["She", "Wore", "Beautiful", "Dress"],
            answer: 2
        },
        {
            question: "Choose the correct article: 'He is ___ honest man.'",
            options: ["A", "An", "The", "No article"],
            answer: 1
        },
        {
            question: "What is the plural of 'Criterion'?",
            options: ["Criterions", "Criteria", "Criterias", "Criterionies"],
            answer: 1
        },
        {
            question: "Identify the adverb: 'The boy ran quickly.'",
            options: ["Boy", "Ran", "Quickly", "The"],
            answer: 2
        },
        {
            question: "Which sentence is in the present perfect tense?",
            options: [
                "I eat food.",
                "I ate food.",
                "I have eaten food.",
                "I will eat food."
            ],
            answer: 2
        },
        {
            question: "Choose the correct preposition: 'The book is ___ the table.'",
            options: ["At", "On", "Into", "By"],
            answer: 1
        },
        {
            question: "Which of these is a conjunction?",
            options: ["Beautiful", "Although", "Quickly", "Garden"],
            answer: 1
        },
        {
            question: "Choose the correctly spelled word.",
            options: ["Accomodation", "Acommodation", "Accommodation", "Acomodation"],
            answer: 2
        },
        {
            question: "Identify the subject: 'The little girl is singing.'",
            options: ["Is singing", "The little girl", "Singing", "Girl is"],
            answer: 1
        },
        {
            question: "What is the comparative form of 'Good'?",
            options: ["Gooder", "Best", "Better", "More good"],
            answer: 2
        },
        {
            question: "Change into passive voice: 'The boy kicked the ball.'",
            options: [
                "The ball kicks the boy.",
                "The ball was kicked by the boy.",
                "The boy was kicked by the ball.",
                "The ball is kicking."
            ],
            answer: 1
        }
    ],

    // ================================
    // GENERAL KNOWLEDGE - 15 QUESTIONS
    // ================================
    "General Knowledge": [
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            answer: 2
        },
        {
            question: "Who wrote the Indian national anthem?",
            options: [
                "Bankim Chandra Chatterjee",
                "Rabindranath Tagore",
                "Sarojini Naidu",
                "Subhas Chandra Bose"
            ],
            answer: 1
        },
        {
            question: "Which is the largest ocean in the world?",
            options: ["Atlantic", "Indian", "Arctic", "Pacific"],
            answer: 3
        },
        {
            question: "Which Indian state is famous for the Kaziranga National Park?",
            options: ["Assam", "Gujarat", "Rajasthan", "Kerala"],
            answer: 0
        },
        {
            question: "Who was the first person to walk on the Moon?",
            options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Rakesh Sharma"],
            answer: 1
        },
        {
            question: "Which is the smallest continent by land area?",
            options: ["Europe", "Antarctica", "Australia", "South America"],
            answer: 2
        },
        {
            question: "What is the currency of Japan?",
            options: ["Won", "Yuan", "Yen", "Dollar"],
            answer: 2
        },
        {
            question: "Who is known as the Iron Man of India?",
            options: [
                "Mahatma Gandhi",
                "Sardar Vallabhbhai Patel",
                "Jawaharlal Nehru",
                "B. R. Ambedkar"
            ],
            answer: 1
        },
        {
            question: "Which country gifted the Statue of Liberty to the United States?",
            options: ["Germany", "France", "Italy", "Spain"],
            answer: 1
        },
        {
            question: "Which is the highest mountain above sea level?",
            options: ["K2", "Kangchenjunga", "Mount Everest", "Makalu"],
            answer: 2
        },
        {
            question: "Which Indian scientist is known as the Missile Man of India?",
            options: [
                "C. V. Raman",
                "Homi Bhabha",
                "A. P. J. Abdul Kalam",
                "Vikram Sarabhai"
            ],
            answer: 2
        },
        {
            question: "Where is the headquarters of the United Nations located?",
            options: ["London", "Paris", "New York", "Geneva"],
            answer: 2
        },
        {
            question: "Which is the largest hot desert in the world?",
            options: ["Gobi", "Sahara", "Thar", "Kalahari"],
            answer: 1
        },
        {
            question: "Which Indian city is known as the Pink City?",
            options: ["Udaipur", "Jodhpur", "Jaipur", "Bhopal"],
            answer: 2
        },
        {
            question: "How many rings are there in the Olympic symbol?",
            options: ["Four", "Five", "Six", "Seven"],
            answer: 1
        }
    ],

    // ================================
    // HINDI - 15 QUESTIONS
    // ================================
    "Hindi": [
        {
            question: "निम्नलिखित में से 'विद्यालय' का सही संधि-विच्छेद कौन-सा है?",
            options: ["विद्या + आलय", "विद्य + आलय", "विद्या + लय", "विद + यालय"],
            answer: 0
        },
        {
            question: "'नीलकंठ' शब्द में कौन-सा समास है?",
            options: ["द्वंद्व समास", "बहुव्रीहि समास", "अव्ययीभाव समास", "द्विगु समास"],
            answer: 1
        },
        {
            question: "'आकाश' का पर्यायवाची शब्द कौन-सा है?",
            options: ["पवन", "गगन", "अनल", "नीर"],
            answer: 1
        },
        {
            question: "'उन्नति' का विलोम शब्द क्या है?",
            options: ["प्रगति", "विकास", "अवनति", "सफलता"],
            answer: 2
        },
        {
            question: "निम्नलिखित में से कौन-सा शब्द तत्सम है?",
            options: ["आग", "दूध", "अग्नि", "आँख"],
            answer: 2
        },
        {
            question: "'जो कभी न मरे' के लिए एक शब्द क्या है?",
            options: ["अजर", "अमर", "अटल", "अभेद्य"],
            answer: 1
        },
        {
            question: "'दाँत खट्टे करना' मुहावरे का सही अर्थ क्या है?",
            options: ["भोजन करना", "बुरी तरह पराजित करना", "डर जाना", "बीमार होना"],
            answer: 1
        },
        {
            question: "'राम ने फल खाया।' इस वाक्य में 'फल' कौन-सा कारक है?",
            options: ["अपादान कारक", "करण कारक", "कर्म कारक", "सम्प्रदान कारक"],
            answer: 2
        },
        {
            question: "निम्नलिखित में से कौन-सा शब्द भाववाचक संज्ञा है?",
            options: ["लड़का", "ईमानदारी", "दिल्ली", "पुस्तक"],
            answer: 1
        },
        {
            question: "'चरण-कमल' में कौन-सा अलंकार है?",
            options: ["उपमा", "रूपक", "अनुप्रास", "यमक"],
            answer: 1
        },
        {
            question: "'वह धीरे-धीरे चलता है।' इसमें 'धीरे-धीरे' कौन-सा शब्द भेद है?",
            options: ["संज्ञा", "सर्वनाम", "क्रिया-विशेषण", "विशेषण"],
            answer: 2
        },
        {
            question: "'निराशा' शब्द में उपसर्ग कौन-सा है?",
            options: ["नि", "निर्", "आ", "शा"],
            answer: 1
        },
        {
            question: "'कमल' का पर्यायवाची शब्द कौन-सा है?",
            options: ["पंकज", "पर्वत", "पावक", "पवन"],
            answer: 0
        },
        {
            question: "'जो दूसरों का भला करता हो' उसके लिए एक शब्द क्या है?",
            options: ["स्वार्थी", "परोपकारी", "अहंकारी", "निराशावादी"],
            answer: 1
        },
        {
            question: "'सूर्य उदय हुआ और पक्षी चहचहाने लगे।' यह किस प्रकार का वाक्य है?",
            options: ["सरल वाक्य", "संयुक्त वाक्य", "मिश्र वाक्य", "प्रश्नवाचक वाक्य"],
            answer: 1
        }
    ],

    // ================================
    // COMPUTER - 15 QUESTIONS
    // ================================
    "Computer": [
        {
            question: "Which component is commonly called the brain of a computer?",
            options: ["RAM", "CPU", "Hard Disk", "Monitor"],
            answer: 1
        },
        {
            question: "Which memory loses its contents when the computer is switched off?",
            options: ["ROM", "Hard Disk", "RAM", "SSD"],
            answer: 2
        },
        {
            question: "What is the decimal equivalent of binary number 1010?",
            options: ["8", "9", "10", "12"],
            answer: 2
        },
        {
            question: "Which of these is an example of an operating system?",
            options: ["Google Chrome", "Windows", "MS Word", "PowerPoint"],
            answer: 1
        },
        {
            question: "Which protocol is commonly used to transfer web pages securely?",
            options: ["HTTP", "FTP", "HTTPS", "SMTP"],
            answer: 2
        },
        {
            question: "What is the main purpose of an algorithm?",
            options: [
                "To decorate a computer",
                "To provide step-by-step instructions for solving a problem",
                "To increase screen brightness",
                "To store pictures only"
            ],
            answer: 1
        },
        {
            question: "Which device converts digital signals into a form suitable for transmission over certain communication lines?",
            options: ["Printer", "Modem", "Scanner", "Speaker"],
            answer: 1
        },
        {
            question: "Which of the following is an input device?",
            options: ["Monitor", "Printer", "Keyboard", "Projector"],
            answer: 2
        },
        {
            question: "What does URL stand for?",
            options: [
                "Universal Record Link",
                "Uniform Resource Locator",
                "United Resource Language",
                "Universal Reference Location"
            ],
            answer: 1
        },
        {
            question: "Which number system uses only the digits 0 and 1?",
            options: ["Decimal", "Octal", "Binary", "Hexadecimal"],
            answer: 2
        },
        {
            question: "Which software is mainly used to create and manage spreadsheets?",
            options: ["MS Excel", "MS Paint", "Notepad", "PowerPoint"],
            answer: 0
        },
        {
            question: "What is phishing in computer security?",
            options: [
                "A method of improving internet speed",
                "A fraudulent attempt to steal sensitive information",
                "A way to repair hardware",
                "A programming language"
            ],
            answer: 1
        },
        {
            question: "Which type of network generally covers a small geographical area, such as a school building?",
            options: ["WAN", "MAN", "LAN", "GAN"],
            answer: 2
        },
        {
            question: "What is the primary function of an operating system?",
            options: [
                "Only to browse the internet",
                "To manage computer hardware and software resources",
                "Only to create documents",
                "To replace the CPU"
            ],
            answer: 1
        },
        {
            question: "Which of these is an example of an open-source operating system?",
            options: ["Linux", "Microsoft Word", "Adobe Photoshop", "PowerPoint"],
            answer: 0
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
        question: "Why does a metal spoon feel colder than a wooden spoon at the same room temperature?",
        answer: "Metal conducts heat away from your hand faster than wood."
    },
    {
        question: "Why do astronauts appear weightless while orbiting Earth?",
        answer: "They and their spacecraft are continuously falling around Earth together."
    },
    {
        question: "If the radius of a circle doubles, how does its area change?",
        answer: "Its area becomes four times larger because area depends on the square of the radius."
    },
    {
        question: "Why does a pencil appear bent when placed in a glass of water?",
        answer: "Light refracts, or changes direction, when it passes between water and air."
    },
    {
        question: "What would happen to a food chain if all decomposers disappeared?",
        answer: "Dead matter would accumulate and nutrient recycling would be severely disrupted."
    },
    {
        question: "Why is Venus hotter than Mercury despite being farther from the Sun?",
        answer: "Venus has a thick carbon dioxide atmosphere that traps heat through an intense greenhouse effect."
    },
    {
        question: "Why can sound not travel through outer space?",
        answer: "Sound needs particles in a medium to transmit vibrations, and space is nearly a vacuum."
    },
    {
        question: "A number is divisible by both 6 and 8. What is the smallest positive possibility?",
        answer: "24, because it is the least common multiple of 6 and 8."
    },
    {
        question: "Why do we see different phases of the Moon?",
        answer: "We see different portions of the Moon's sunlit half as it orbits Earth."
    },
    {
        question: "How can a plant lose water even when it does not rain?",
        answer: "Through transpiration, mainly from tiny openings called stomata in its leaves."
    },
    {
        question: "Why does a pressure cooker cook food faster than an open pot?",
        answer: "Higher pressure raises the boiling point of water, allowing food to cook at a higher temperature."
    },
    {
        question: "What is the difference between mass and weight?",
        answer: "Mass measures the amount of matter; weight is the gravitational force acting on that mass."
    },
    {
        question: "Why are parallel circuits commonly used in household electrical wiring?",
        answer: "Each appliance receives the same voltage and can operate independently."
    },
    {
        question: "If the perimeter of a square doubles, what happens to its area?",
        answer: "Its side doubles, so its area becomes four times the original area."
    },
    {
        question: "Why does a rainbow form after sunlight passes through water droplets?",
        answer: "Refraction, dispersion and internal reflection separate sunlight into different colours."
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
        icon: "🌌",
        text: "The observable universe contains billions of galaxies, each with billions of stars."
    },
    {
        icon: "🧠",
        text: "The human brain contains approximately 86 billion neurons."
    },
    {
        icon: "🌍",
        text: "Earth is the only known planet where liquid water exists abundantly on its surface."
    },
    {
        icon: "🪐",
        text: "Saturn's average density is lower than water, so it would theoretically float in a giant ocean."
    },
    {
        icon: "⚡",
        text: "Lightning can heat the surrounding air to temperatures hotter than the surface of the Sun."
    },
    {
        icon: "🐙",
        text: "An octopus has three hearts and blue blood."
    },
    {
        icon: "🌱",
        text: "Plants release oxygen during photosynthesis using energy from sunlight."
    },
    {
        icon: "🔬",
        text: "A teaspoon of healthy soil can contain billions of microorganisms."
    },
    {
        icon: "🌙",
        text: "The Moon moves approximately 3.8 centimetres farther away from Earth every year."
    },
    {
        icon: "🧬",
        text: "Humans share approximately 99.9% of their DNA with one another."
    },
    {
        icon: "💧",
        text: "Water expands when it freezes, which is why ice floats on liquid water."
    },
    {
        icon: "🚀",
        text: "Sound cannot travel through the vacuum of space because it needs a medium."
    },
    {
        icon: "🦒",
        text: "A giraffe has the same number of neck vertebrae as a human: seven."
    },
    {
        icon: "🌳",
        text: "Bamboo is one of the fastest-growing plants in the world."
    },
    {
        icon: "🧲",
        text: "Earth behaves approximately like a giant magnet because of processes in its outer core."
    },
    {
        icon: "🔢",
        text: "Zero is an even number because it is divisible by two without a remainder."
    },
    {
        icon: "🌊",
        text: "The Pacific Ocean is the largest and deepest ocean on Earth."
    },
    {
        icon: "🦋",
        text: "Butterflies taste using sensors located on their feet."
    },
    {
        icon: "☀️",
        text: "Sunlight takes approximately 8 minutes and 20 seconds to reach Earth."
    },
    {
        icon: "🧪",
        text: "The chemical symbol for gold is Au, derived from the Latin word aurum."
    },
    {
        icon: "🐬",
        text: "Dolphins use echolocation to locate objects and navigate underwater."
    },
    {
        icon: "🌡️",
        text: "The Kelvin scale begins at absolute zero, the lowest possible thermodynamic temperature."
    },
    {
        icon: "🪨",
        text: "Diamond and graphite are both made entirely of carbon atoms."
    },
    {
        icon: "🛰️",
        text: "Artificial satellites help with communication, navigation, weather forecasting and research."
    },
    {
        icon: "🫀",
        text: "The human heart has four chambers: two atria and two ventricles."
    },
    {
        icon: "📐",
        text: "The interior angles of every triangle add up to 180 degrees in Euclidean geometry."
    },
    {
        icon: "🐝",
        text: "Honeybees communicate the direction and distance of food through a waggle dance."
    },
    {
        icon: "🌋",
        text: "Volcanic rocks form when molten rock cools and solidifies."
    },
    {
        icon: "💻",
        text: "The binary number system uses only two digits: 0 and 1."
    },
    {
        icon: "🌿",
        text: "Fungi are not plants; they belong to a separate biological kingdom."
    },
    {
        icon: "🧊",
        text: "Pure water reaches its maximum density at approximately 4 degrees Celsius."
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

/* ==============================
   TEAM PAGE THEME MANAGEMENT
============================== */

// const teamThemeToggle = document.getElementById("themeToggle");

// function applyTeamTheme() {
//     const savedTheme = localStorage.getItem("smartHubTheme") || "light";

//     document.body.classList.toggle(
//         "dark-theme",
//         savedTheme === "dark"
//     );

//     if (teamThemeToggle) {
//         teamThemeToggle.textContent =
//             savedTheme === "dark" ? "☀️" : "🌙";
//     }
// }

// teamThemeToggle?.addEventListener("click", () => {
//     const isDark = document.body.classList.contains("dark-theme");

//     localStorage.setItem(
//         "smartHubTheme",
//         isDark ? "light" : "dark"
//     );

//     applyTeamTheme();
// });

// applyTeamTheme();


/* =========================
   THEME TOGGLE
========================= */


/* ==============================
   LOGGED-IN STUDENT
============================== */

// const teamLoggedStudent =
//     document.getElementById("loggedStudent");

// const teamProfileAvatar =
//     document.getElementById("profileAvatar");

// const teamCurrentStudent =
//     localStorage.getItem("smartHubCurrentStudent");

// if (teamCurrentStudent) {
//     teamLoggedStudent.textContent = teamCurrentStudent;

//     const teamInitials = teamCurrentStudent
//         .trim()
//         .split(/\s+/)
//         .slice(0, 2)
//         .map(word => word.charAt(0).toUpperCase())
//         .join("");

//     teamProfileAvatar.textContent = teamInitials;
// } else {
//     teamLoggedStudent.textContent = "Guest";
//     teamProfileAvatar.textContent = "G";
// }

/* LOGGED-IN STUDENT INFORMATION */

const teamLoggedStudent =
    document.getElementById("loggedStudent");

const teamProfileAvatar =
    document.getElementById("profileAvatar");

const teamCurrentStudent =
    localStorage.getItem("smartHubCurrentStudent");

if (teamCurrentStudent) {

    // Update student name only if element exists
    if (teamLoggedStudent) {
        teamLoggedStudent.textContent = teamCurrentStudent;
    }

    // Generate initials
    const teamInitials = teamCurrentStudent
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join("");

    // Update avatar only if element exists
    if (teamProfileAvatar) {
        teamProfileAvatar.textContent = teamInitials;
    }

} else {

    if (teamLoggedStudent) {
        teamLoggedStudent.textContent = "Guest";
    }

    if (teamProfileAvatar) {
        teamProfileAvatar.textContent = "G";
    }
}


/* ==============================
   LOGOUT
============================== */

// const teamLogoutBtn =
//     document.getElementById("logoutBtn");

// teamLogoutBtn?.addEventListener("click", () => {
//     const confirmTeamLogout =
//         confirm("Are you sure you want to logout?");

//     if (confirmTeamLogout) {
//         localStorage.removeItem("smartHubCurrentStudent");
//         window.location.href = "index.html";
//     }
// });


/* ==============================
   MOBILE NAVIGATION
============================== */

const teamMenuToggle =
    document.getElementById("menuToggle");

const teamNavLinks =
    document.getElementById("navLinks");

teamMenuToggle?.addEventListener("click", () => {
    teamNavLinks.classList.toggle("active");

    teamMenuToggle.textContent =
        teamNavLinks.classList.contains("active") ? "✕" : "☰";
});

teamNavLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        teamNavLinks.classList.remove("active");
        teamMenuToggle.textContent = "☰";
    });
});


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

// function restoreSession() {
//     const savedStudent = localStorage.getItem("smartHubCurrentStudent");

//     if (savedStudent) {
//         currentStudent = savedStudent;
//         openDashboard();
//     } else {
//         currentStudent = null;

//         appShell.hidden = true;
//         loginScreen.hidden = false;
//     }

//     // Keep quiz hidden until a subject is selected.
//     subjectSelection.hidden = false;
//     quizContent.hidden = true;
//     quizResult.hidden = true;
// }

// function restoreSession() {

//     // Run dashboard restoration only on index.html
//     const loginScreen = document.getElementById("loginScreen");
//     const appShell = document.getElementById("appShell");

//     if (!loginScreen || !appShell) {
//         return;
//     }

//     const savedStudent =
//         localStorage.getItem("smartHubCurrentStudent");

//     if (savedStudent) {
//         openDashboard(savedStudent);
//     } else {
//         loginScreen.hidden = false;
//         appShell.hidden = true;
//     }
// }

function restoreSession() {

    // Check whether this is the dashboard page
    if (!loginScreen || !appShell) {
        return;
    }

    // Get previously logged-in student
    const savedStudent =
        localStorage.getItem("smartHubCurrentStudent");

    if (savedStudent) {

        // Restore global student variable
        currentStudent = savedStudent;

        // Open dashboard
        openDashboard();

    } else {

        loginScreen.hidden = false;
        appShell.hidden = true;
    }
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



/* =================================
   COMMON LOGOUT - BOTH PAGES
================================= */

(() => {
    const logoutButton = document.getElementById("logoutBtn");

    if (!logoutButton) return;

    // Prevent form submission
    logoutButton.setAttribute("type", "button");

    logoutButton.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        // Cancel: Stay on the current page
        if (!confirmLogout) {
            return;
        }

        // OK: Clear only the login session
        localStorage.removeItem("smartHubCurrentStudent");

        // Return to login page
        window.location.href = "index.html";
    }, true);
})();


/* =================================
   COMMON MOBILE NAVIGATION
================================= */

(() => {
    const menuButton = document.getElementById("menuToggle");
    const navigation = document.getElementById("navLinks");

    if (!menuButton || !navigation) return;

    menuButton.addEventListener("click", function (event) {
        event.preventDefault();

        const isOpen = navigation.classList.toggle("active");

        menuButton.textContent = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu after selecting a link
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");

            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
})();