/* =====================================
   SMART LEARNING HUB - 2D GAMES
===================================== */

(() => {

    const gamePanel =
        document.getElementById("gamePanel");

    const gameArea =
        document.getElementById("gameArea");

    const gameTitle =
        document.getElementById("activeGameTitle");

    const gameMessage =
        document.getElementById("gameMessage");

    const closeGame =
        document.getElementById("closeGame");

    const restartGame =
        document.getElementById("restartGame");

    const playButtons =
        document.querySelectorAll(".game-play-btn");

    if (!gamePanel || !gameArea) return;

    let activeGame = "";
    let gameTimer = null;

    const gameNames = {
        memory: "🧠 Memory Match",
        math: "🫧 Math Bubble Pop",
        word: "🔤 Word Scramble"
    };


    /* =====================================
       SHUFFLE ARRAY
    ===================================== */

    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }


    /* =====================================
       START GAME
    ===================================== */

    function startGame(game) {

        clearTimeout(gameTimer);

        activeGame = game;

        gamePanel.hidden = false;

        gameTitle.textContent = gameNames[game];

        gameArea.innerHTML = "";

        gameMessage.textContent = "";

        if (game === "memory") {
            startMemoryGame();
        }

        if (game === "math") {
            startMathGame();
        }

        if (game === "word") {
            startWordGame();
        }

        gamePanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    /* =====================================
       GAME 1 - MEMORY MATCH
    ===================================== */

    function startMemoryGame() {

        const symbols = [
            "📚", "⭐", "🚀", "🎨",
            "🌍", "🎵", "🧪", "🏆"
        ];

        const cards = shuffleArray([
            ...symbols,
            ...symbols
        ]);

        let firstCard = null;
        let secondCard = null;

        let matchedPairs = 0;
        let moves = 0;
        let locked = false;

        gameArea.innerHTML = `
            <div class="game-score" id="memoryScore">
                Moves: 0 | Matched: 0 / 8
            </div>

            <div class="memory-board" id="memoryBoard"></div>
        `;

        const board =
            document.getElementById("memoryBoard");

        const score =
            document.getElementById("memoryScore");

        cards.forEach((symbol) => {

            const tile = document.createElement("button");

            tile.type = "button";
            tile.className = "memory-tile";
            tile.textContent = "?";

            tile.setAttribute(
                "aria-label",
                "Reveal hidden card"
            );

            tile.addEventListener("click", () => {

                if (
                    locked ||
                    tile.classList.contains("flipped") ||
                    tile.classList.contains("matched")
                ) {
                    return;
                }

                tile.textContent = symbol;
                tile.classList.add("flipped");

                tile.setAttribute(
                    "aria-label",
                    symbol
                );

                if (!firstCard) {

                    firstCard = { tile, symbol };
                    return;
                }

                secondCard = { tile, symbol };

                moves++;
                locked = true;

                score.textContent =
                    `Moves: ${moves} | Matched: ${matchedPairs} / 8`;

                if (firstCard.symbol === secondCard.symbol) {

                    firstCard.tile.classList.add("matched");
                    secondCard.tile.classList.add("matched");

                    firstCard.tile.disabled = true;
                    secondCard.tile.disabled = true;

                    matchedPairs++;

                    score.textContent =
                        `Moves: ${moves} | Matched: ${matchedPairs} / 8`;

                    firstCard = null;
                    secondCard = null;
                    locked = false;

                    if (matchedPairs === symbols.length) {

                        gameMessage.textContent =
                            `🏆 Excellent! You matched all pairs in ${moves} moves!`;

                    } else {

                        gameMessage.textContent =
                            "✨ Correct match!";

                    }

                } else {

                    gameMessage.textContent =
                        "Try again!";

                    gameTimer = setTimeout(() => {

                        firstCard.tile.textContent = "?";
                        secondCard.tile.textContent = "?";

                        firstCard.tile.classList.remove("flipped");
                        secondCard.tile.classList.remove("flipped");

                        firstCard.tile.setAttribute(
                            "aria-label",
                            "Reveal hidden card"
                        );

                        secondCard.tile.setAttribute(
                            "aria-label",
                            "Reveal hidden card"
                        );

                        firstCard = null;
                        secondCard = null;

                        locked = false;

                    }, 800);

                }

            });

            board.appendChild(tile);

        });

        gameMessage.textContent =
            "Flip two cards to find a matching pair.";

    }


    /* =====================================
       GAME 2 - MATH BUBBLE POP
    ===================================== */

    // function startMathGame() {

    //     let score = 0;
    //     let round = 1;

    //     const totalRounds = 10;

    //     function nextMathQuestion() {

    //         if (round > totalRounds) {

    //             gameArea.innerHTML = `
    //                 <div class="game-question">
    //                     🏆 Game Completed!
    //                 </div>

    //                 <div class="game-score">
    //                     Final Score: ${score} / ${totalRounds}
    //                 </div>
    //             `;

    //             gameMessage.textContent =
    //                 "Great work! Restart to play again.";

    //             return;
    //         }

    //         const a =
    //             Math.floor(Math.random() * 12) + 2;

    //         const b =
    //             Math.floor(Math.random() * 10) + 2;

    //         const operations = ["+", "-", "×"];

    //         const operation =
    //             operations[
    //                 Math.floor(Math.random() * operations.length)
    //             ];

    //         let correctAnswer;

    //         let firstNumber = a;
    //         let secondNumber = b;

    //         if (operation === "+") {
    //             correctAnswer = a + b;
    //         }

    //         if (operation === "-") {

    //             firstNumber = Math.max(a, b);
    //             secondNumber = Math.min(a, b);

    //             correctAnswer =
    //                 firstNumber - secondNumber;
    //         }

    //         if (operation === "×") {
    //             correctAnswer = a * b;
    //         }

    //         const answers = new Set([correctAnswer]);

    //         while (answers.size < 4) {

    //             const offset =
    //                 Math.floor(Math.random() * 15) - 7;

    //             const wrongAnswer =
    //                 correctAnswer + offset;

    //             if (wrongAnswer >= 0) {
    //                 answers.add(wrongAnswer);
    //             }

    //         }

    //         const shuffledAnswers =
    //             shuffleArray([...answers]);

    //         gameArea.innerHTML = `
    //             <div class="game-score">
    //                 Round: ${round} / ${totalRounds}
    //                 | Score: ${score}
    //             </div>

    //             <div class="game-question">
    //                 ${firstNumber} ${operation} ${secondNumber} = ?
    //             </div>

    //             <div class="bubble-board" id="bubbleBoard"></div>
    //         `;

    //         const bubbleBoard =
    //             document.getElementById("bubbleBoard");

    //         gameMessage.textContent =
    //             "Pop the bubble with the correct answer.";

    //         shuffledAnswers.forEach((answer) => {

    //             const bubble =
    //                 document.createElement("button");

    //             bubble.type = "button";
    //             bubble.className = "answer-bubble";
    //             bubble.textContent = answer;

    //             bubble.addEventListener("click", () => {

    //                 if (answer === correctAnswer) {

    //                     score++;

    //                     gameMessage.textContent =
    //                         "🎉 Correct answer!";

    //                 } else {

    //                     gameMessage.textContent =
    //                         `Correct answer was ${correctAnswer}.`;

    //                 }

    //                 bubbleBoard.querySelectorAll("button")
    //                     .forEach(btn => {
    //                         btn.disabled = true;
    //                     });

    //                 round++;

    //                 gameTimer = setTimeout(
    //                     nextMathQuestion,
    //                     900
    //                 );

    //             });

    //             bubbleBoard.appendChild(bubble);

    //         });

    //     }

    //     nextMathQuestion();

    // }


    /* =====================================
       GAME 3 - WORD SCRAMBLE
    ===================================== */

    // function startWordGame() {

    //     const words = [

    //         {
    //             word: "PLANET",
    //             hint: "A celestial body that orbits a star."
    //         },

    //         {
    //             word: "ENERGY",
    //             hint: "The ability to do work."
    //         },

    //         {
    //             word: "SCIENCE",
    //             hint: "The study of the natural world."
    //         },

    //         {
    //             word: "COMPUTER",
    //             hint: "An electronic device that processes data."
    //         },

    //         {
    //             word: "GRAVITY",
    //             hint: "The force that attracts objects."
    //         },

    //         {
    //             word: "GEOGRAPHY",
    //             hint: "The study of Earth's places and features."
    //         },

    //         {
    //             word: "FRACTION",
    //             hint: "A number representing part of a whole."
    //         },

    //         {
    //             word: "OXYGEN",
    //             hint: "A gas needed by humans for breathing."
    //         },

    //         {
    //             word: "LANGUAGE",
    //             hint: "A system of communication."
    //         },

    //         {
    //             word: "ELECTRIC",
    //             hint: "Related to electricity."
    //         }

    //     ];

    //     const shuffledWords =
    //         shuffleArray(words);

    //     let currentWord = 0;
    //     let score = 0;

    //     function showWord() {

    //         if (currentWord >= shuffledWords.length) {

    //             gameArea.innerHTML = `
    //                 <div class="game-question">
    //                     🏆 Word Challenge Completed!
    //                 </div>

    //                 <div class="game-score">
    //                     Final Score: ${score} / ${shuffledWords.length}
    //                 </div>
    //             `;

    //             gameMessage.textContent =
    //                 "Excellent! You completed the challenge.";

    //             return;
    //         }

    //         const item =
    //             shuffledWords[currentWord];

    //         let scrambled = item.word;

    //         while (scrambled === item.word) {

    //             scrambled =
    //                 shuffleArray(
    //                     item.word.split("")
    //                 ).join("");

    //         }

    //         gameArea.innerHTML = `
    //             <div class="game-score">
    //                 Word: ${currentWord + 1} / ${shuffledWords.length}
    //                 | Score: ${score}
    //             </div>

    //             <div class="scrambled-word" id="letterTiles"></div>

    //             <p class="word-hint">
    //                 💡 Hint: ${item.hint}
    //             </p>

    //             <form class="word-form" id="wordForm">

    //                 <input
    //                     type="text"
    //                     class="word-input"
    //                     id="wordAnswer"
    //                     placeholder="Enter your answer"
    //                     autocomplete="off"
    //                     required
    //                 >

    //                 <button
    //                     type="submit"
    //                     class="game-play-btn"
    //                 >
    //                     Check Answer
    //                 </button>

    //             </form>
    //         `;

    //         const letterTiles =
    //             document.getElementById("letterTiles");

    //         scrambled.split("").forEach(letter => {

    //             const tile =
    //                 document.createElement("span");

    //             tile.className = "letter-tile";
    //             tile.textContent = letter;

    //             letterTiles.appendChild(tile);

    //         });

    //         const form =
    //             document.getElementById("wordForm");

    //         const input =
    //             document.getElementById("wordAnswer");

    //         gameMessage.textContent =
    //             "Arrange the letters to form a word.";

    //         form.addEventListener("submit", (event) => {

    //             event.preventDefault();

    //             const answer =
    //                 input.value.trim().toUpperCase();

    //             if (answer === item.word) {

    //                 score++;

    //                 gameMessage.textContent =
    //                     "🎉 Correct! Well done!";

    //                 currentWord++;

    //                 input.disabled = true;

    //                 form.querySelector("button").disabled = true;

    //                 gameTimer = setTimeout(
    //                     showWord,
    //                     800
    //                 );

    //             } else {

    //                 gameMessage.textContent =
    //                     "❌ Incorrect answer. Try again!";

    //                 input.value = "";
    //                 input.focus();

    //             }

    //         });

    //     }

    //     showWord();

    // }

    function startWordGame() {
        const gameArea = document.getElementById("gameArea");
        const gameMessage = document.getElementById("gameMessage");

        const words = [
            "APPLE",
            "SCHOOL",
            "PLANET",
            "COMPUTER",
            "SCIENCE",
            "GARDEN",
            "TEACHER",
            "FLOWER",
            "MONKEY",
            "PYTHON",
            "RIVER",
            "MOUNTAIN",
            "BASKET",
            "PENCIL",
            "WINDOW",
            "GUITAR",
            "ROCKET",
            "RAINBOW",
            "ELEPHANT",
            "LIBRARY",
            "OCEAN",
            "BUTTERFLY",
            "KEYBOARD",
            "FOOTBALL",
            "LEARNING"
        ];

        let currentQuestion = 0;
        let score = 0;

        // Shuffle the questions
        const shuffledWords = [...words].sort(
            () => Math.random() - 0.5
        );

        gameMessage.textContent = "";

        function shuffleLetters(word) {
            let shuffled;

            do {
                shuffled = word
                    .split("")
                    .sort(() => Math.random() - 0.5)
                    .join("");
            } while (shuffled === word);

            return shuffled;
        }

        function showWordQuestion() {
            if (currentQuestion >= shuffledWords.length) {
                gameArea.innerHTML = `
        <div class="game-result">
          <h2>🏆 Word Scramble Completed!</h2>

          <p>Your Score: ${score} / ${shuffledWords.length}</p>

          <p>Great job! Keep practicing.</p>

          <button class="game-action-btn" id="playWordAgain">
            Play Again
          </button>
        </div>
      `;

                gameMessage.textContent = "";

                document
                    .getElementById("playWordAgain")
                    .addEventListener("click", startWordGame);

                return;
            }

            const correctWord = shuffledWords[currentQuestion];
            const scrambledWord = shuffleLetters(correctWord);

            gameArea.innerHTML = `
      <div class="word-game-container">

        <div class="game-info">
          <p>
            Question ${currentQuestion + 1}
            / ${shuffledWords.length}
          </p>

          <p>Score: ${score}</p>
        </div>

        <div class="game-progress">
          <div class="game-progress-fill"
            style="width: ${(currentQuestion / shuffledWords.length) * 100
                }%">
          </div>
        </div>

        <h3>Unscramble the word</h3>

        <div class="scrambled-word">
          ${scrambledWord}
        </div>

        <form class="word-form">
          <input
            type="text"
            id="wordAnswer"
            placeholder="Enter your answer"
            autocomplete="off"
            required
          />

          <button type="submit" class="game-action-btn">
            Check Answer
          </button>
        </form>

        <p id="wordFeedback"></p>

      </div>
    `;

            const form = gameArea.querySelector(".word-form");
            const input = document.getElementById("wordAnswer");
            const feedback = document.getElementById("wordFeedback");

            let answered = false;

            form.addEventListener("submit", function (event) {
                event.preventDefault();

                if (answered) return;

                const answer = input.value.trim().toUpperCase();

                if (!answer) return;

                answered = true;

                input.disabled = true;
                form.querySelector("button").disabled = true;

                if (answer === correctWord) {
                    score++;

                    feedback.textContent = "🎉 Correct Answer!";
                    feedback.className = "correct-feedback";
                } else {
                    feedback.textContent =
                        `❌ Wrong! Correct answer: ${correctWord}`;

                    feedback.className = "wrong-feedback";
                }

                currentQuestion++;

                setTimeout(showWordQuestion, 1500);
            });

            input.focus();
        }

        showWordQuestion();
    }

    function startMathGame() {
        const gameArea = document.getElementById("gameArea");
        const gameMessage = document.getElementById("gameMessage");

        const mathQuestions = [
            { question: "5 + 3", answer: 8 },
            { question: "12 - 4", answer: 8 },
            { question: "6 × 4", answer: 24 },
            { question: "20 ÷ 5", answer: 4 },
            { question: "15 + 7", answer: 22 },
            { question: "18 - 9", answer: 9 },
            { question: "7 × 8", answer: 56 },
            { question: "36 ÷ 6", answer: 6 },
            { question: "25 + 16", answer: 41 },
            { question: "40 - 15", answer: 25 },
            { question: "9 × 5", answer: 45 },
            { question: "48 ÷ 8", answer: 6 },
            { question: "32 + 18", answer: 50 },
            { question: "60 - 24", answer: 36 },
            { question: "12 × 3", answer: 36 },
            { question: "72 ÷ 9", answer: 8 },
            { question: "45 + 27", answer: 72 },
            { question: "80 - 35", answer: 45 },
            { question: "11 × 6", answer: 66 },
            { question: "100 ÷ 10", answer: 10 },
            { question: "56 + 34", answer: 90 },
            { question: "95 - 28", answer: 67 },
            { question: "8 × 12", answer: 96 },
            { question: "81 ÷ 9", answer: 9 },
            { question: "75 + 25", answer: 100 }
        ];

        let currentQuestion = 0;
        let score = 0;
        let answered = false;

        const shuffledQuestions = [...mathQuestions].sort(
            () => Math.random() - 0.5
        );

        gameMessage.textContent = "";

        function generateOptions(correctAnswer) {
            const options = new Set([correctAnswer]);

            while (options.size < 4) {
                const randomAnswer =
                    correctAnswer + Math.floor(Math.random() * 19) - 9;

                if (randomAnswer >= 0) {
                    options.add(randomAnswer);
                }
            }

            return [...options].sort(() => Math.random() - 0.5);
        }

        function showMathQuestion() {
            answered = false;

            if (currentQuestion >= shuffledQuestions.length) {
                gameArea.innerHTML = `
        <div class="game-result">
          <h2>🏆 Math Bubble Pop Completed!</h2>

          <p>Your Score: ${score} / ${shuffledQuestions.length}</p>

          <p>
            Accuracy:
            ${Math.round((score / shuffledQuestions.length) * 100)}%
          </p>

          <button class="game-action-btn" id="playMathAgain">
            Play Again
          </button>
        </div>
      `;

                gameMessage.textContent = "";

                document
                    .getElementById("playMathAgain")
                    .addEventListener("click", startMathGame);

                return;
            }

            const current = shuffledQuestions[currentQuestion];
            const options = generateOptions(current.answer);

            gameArea.innerHTML = `
      <div class="math-game-container">

        <div class="game-info">
          <p>
            Question ${currentQuestion + 1}
            / ${shuffledQuestions.length}
          </p>

          <p>Score: ${score}</p>
        </div>

        <div class="game-progress">
          <div class="game-progress-fill"
            style="width: ${(currentQuestion / shuffledQuestions.length) * 100
                }%">
          </div>
        </div>

        <h2 class="math-question">
          ${current.question} = ?
        </h2>

        <p>Pop the bubble with the correct answer!</p>

        <div class="bubble-container"></div>

        <p id="mathFeedback"></p>

      </div>
    `;

            const bubbleContainer =
                gameArea.querySelector(".bubble-container");

            const feedback =
                document.getElementById("mathFeedback");

            options.forEach(function (option) {
                const bubble = document.createElement("button");

                bubble.className = "answer-bubble";
                bubble.textContent = option;
                bubble.type = "button";

                bubble.addEventListener("click", function () {
                    if (answered) return;

                    answered = true;

                    const bubbles =
                        bubbleContainer.querySelectorAll(".answer-bubble");

                    bubbles.forEach(function (item) {
                        item.disabled = true;
                    });

                    if (option === current.answer) {
                        score++;

                        // Correct bubble pop animation
                        bubble.classList.add("bubble-correct");

                        feedback.textContent = "🎉 Correct! Bubble Popped!";
                        feedback.className = "correct-feedback";

                        createBubbleParticles(bubble);
                    } else {
                        // Wrong bubble shake animation
                        bubble.classList.add("bubble-wrong");

                        feedback.textContent =
                            `❌ Wrong! Correct answer: ${current.answer}`;

                        feedback.className = "wrong-feedback";

                        bubbles.forEach(function (item) {
                            if (Number(item.textContent) === current.answer) {
                                item.classList.add("bubble-highlight");
                            }
                        });
                    }

                    currentQuestion++;

                    setTimeout(showMathQuestion, 1800);
                });

                bubbleContainer.appendChild(bubble);
            });
        }

        showMathQuestion();
    }

    function createBubbleParticles(bubble) {
        const rect = bubble.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 14; i++) {
            const particle = document.createElement("span");

            particle.className = "bubble-particle";

            const angle = (Math.PI * 2 * i) / 14;
            const distance = 45 + Math.random() * 55;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;

            particle.style.setProperty("--particle-x", `${x}px`);
            particle.style.setProperty("--particle-y", `${y}px`);

            document.body.appendChild(particle);

            particle.addEventListener("animationend", function () {
                particle.remove();
            }, { once: true });
        }
    }


    /* =====================================
       PLAY BUTTONS
    ===================================== */

    playButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const game =
                button.dataset.game;

            startGame(game);

        });

    });


    /* =====================================
       RESTART GAME
    ===================================== */

    restartGame.addEventListener("click", () => {

        if (activeGame) {
            startGame(activeGame);
        }

    });


    /* =====================================
       CLOSE GAME
    ===================================== */

    closeGame.addEventListener("click", () => {

        clearTimeout(gameTimer);

        gamePanel.hidden = true;

        gameArea.innerHTML = "";

        gameMessage.textContent = "";

        activeGame = "";

        document.getElementById("games").scrollIntoView({
            behavior: "smooth"
        });

    });

})();