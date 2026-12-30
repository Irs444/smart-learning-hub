
// /* ============================
//    CREATIVE WHITEBOARD LOGIC
// ============================ */

// (() => {
//     const canvas = document.getElementById("drawingCanvas");
//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");

//     const penTool = document.getElementById("penTool");
//     const eraserTool = document.getElementById("eraserTool");
//     const undoBtn = document.getElementById("undoDrawing");
//     const redoBtn = document.getElementById("redoDrawing");
//     const clearBtn = document.getElementById("clearBoard");
//     const downloadBtn = document.getElementById("downloadBoard");

//     const colorInput = document.getElementById("penColor");
//     const sizeInput = document.getElementById("brushSize");
//     const sizeValue = document.getElementById("brushSizeValue");

//     let drawing = false;
//     let erasing = false;
//     let lastX = 0;
//     let lastY = 0;

//     let undoStack = [];
//     let redoStack = [];

//     const MAX_HISTORY = 30;

//     function resizeCanvas() {
//         const saved = document.createElement("canvas");
//         saved.width = canvas.width;
//         saved.height = canvas.height;

//         if (canvas.width && canvas.height) {
//             saved.getContext("2d").drawImage(canvas, 0, 0);
//         }

//         const rect = canvas.getBoundingClientRect();
//         const dpr = window.devicePixelRatio || 1;

//         canvas.width = Math.round(rect.width * dpr);
//         canvas.height = Math.round(rect.height * dpr);

//         ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//         ctx.lineCap = "round";
//         ctx.lineJoin = "round";

//         if (saved.width && saved.height) {
//             ctx.drawImage(
//                 saved,
//                 0,
//                 0,
//                 saved.width,
//                 saved.height,
//                 0,
//                 0,
//                 rect.width,
//                 rect.height
//             );
//         }

//         saveState();
//     }

//     function saveState() {
//         const state = document.createElement("canvas");
//         state.width = canvas.width;
//         state.height = canvas.height;

//         state.getContext("2d").drawImage(canvas, 0, 0);

//         undoStack.push(state);

//         if (undoStack.length > MAX_HISTORY) {
//             undoStack.shift();
//         }

//         redoStack = [];
//     }

//     function restoreState(state) {
//         const rect = canvas.getBoundingClientRect();
//         const dpr = window.devicePixelRatio || 1;

//         ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//         ctx.clearRect(0, 0, rect.width, rect.height);
//         ctx.drawImage(
//             state,
//             0,
//             0,
//             state.width,
//             state.height,
//             0,
//             0,
//             rect.width,
//             rect.height
//         );
//     }

//     function undo() {
//         if (undoStack.length <= 1) return;

//         redoStack.push(undoStack.pop());
//         restoreState(undoStack[undoStack.length - 1]);
//     }

//     function redo() {
//         if (!redoStack.length) return;

//         const state = redoStack.pop();
//         undoStack.push(state);
//         restoreState(state);
//     }

//     function getPosition(event) {
//         const rect = canvas.getBoundingClientRect();

//         return {
//             x: event.clientX - rect.left,
//             y: event.clientY - rect.top
//         };
//     }

//     function startDrawing(event) {
//         drawing = true;

//         const position = getPosition(event);
//         lastX = position.x;
//         lastY = position.y;

//         canvas.setPointerCapture(event.pointerId);
//     }

//     function draw(event) {
//         if (!drawing) return;

//         const position = getPosition(event);

//         ctx.beginPath();
//         ctx.moveTo(lastX, lastY);
//         ctx.lineTo(position.x, position.y);

//         ctx.lineWidth = Number(sizeInput.value);

//         if (erasing) {
//             ctx.globalCompositeOperation = "destination-out";
//             ctx.strokeStyle = "rgba(0,0,0,1)";
//         } else {
//             ctx.globalCompositeOperation = "source-over";
//             ctx.strokeStyle = colorInput.value;
//         }

//         ctx.stroke();

//         lastX = position.x;
//         lastY = position.y;
//     }

//     function stopDrawing() {
//         if (!drawing) return;

//         drawing = false;
//         ctx.globalCompositeOperation = "source-over";
//         saveState();
//     }

//     function setTool(isEraser) {
//         erasing = isEraser;

//         penTool.classList.toggle("active", !isEraser);
//         eraserTool.classList.toggle("active", isEraser);

//         canvas.style.cursor = isEraser ? "cell" : "crosshair";
//     }

//     penTool.addEventListener("click", () => setTool(false));
//     eraserTool.addEventListener("click", () => setTool(true));

//     undoBtn.addEventListener("click", undo);
//     redoBtn.addEventListener("click", redo);

//     sizeInput.addEventListener("input", () => {
//         sizeValue.textContent = sizeInput.value;
//     });

//     canvas.addEventListener("pointerdown", startDrawing);
//     canvas.addEventListener("pointermove", draw);
//     canvas.addEventListener("pointerup", stopDrawing);
//     canvas.addEventListener("pointercancel", stopDrawing);
//     canvas.addEventListener("lostpointercapture", stopDrawing);

//     clearBtn.addEventListener("click", () => {
//         if (!confirm("Are you sure you want to clear the whiteboard?")) {
//             return;
//         }

//         const rect = canvas.getBoundingClientRect();
//         const dpr = window.devicePixelRatio || 1;

//         ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//         ctx.clearRect(0, 0, rect.width, rect.height);

//         saveState();
//     });

//     downloadBtn.addEventListener("click", () => {
//         const exportCanvas = document.createElement("canvas");
//         exportCanvas.width = canvas.width;
//         exportCanvas.height = canvas.height;

//         const exportCtx = exportCanvas.getContext("2d");

//         // White background for downloaded image
//         exportCtx.fillStyle = "#ffffff";
//         exportCtx.fillRect(
//             0, 0, exportCanvas.width, exportCanvas.height
//         );

//         exportCtx.drawImage(canvas, 0, 0);

//         const link = document.createElement("a");
//         link.download = "smart-learning-whiteboard.png";
//         link.href = exportCanvas.toDataURL("image/png");
//         link.click();
//     });

//     // Initial setup
//     resizeCanvas();

//     // Preserve drawing on window resize
//     let resizeTimeout;

//     window.addEventListener("resize", () => {
//         clearTimeout(resizeTimeout);
//         resizeTimeout = setTimeout(resizeCanvas, 200);
//     });
// })();



const cwQuestions = [

  // ================= SCIENCE =================

  {
    category: "🔬 Science",
    clue: "The smallest unit of a living organism.",
    answer: "CELL",
    hint: "It starts with C."
  },
  {
    category: "🔬 Science",
    clue: "The force that pulls objects towards Earth.",
    answer: "GRAVITY",
    hint: "It starts with G."
  },
  {
    category: "🔬 Science",
    clue: "The gas that humans need for breathing.",
    answer: "OXYGEN",
    hint: "It starts with O."
  },
  {
    category: "🔬 Science",
    clue: "The basic unit of an element.",
    answer: "ATOM",
    hint: "It starts with A."
  },
  {
    category: "🔬 Science",
    clue: "The organ that pumps blood throughout the body.",
    answer: "HEART",
    hint: "It starts with H."
  },

  // ================= NATURE =================

  {
    category: "🌿 Nature",
    clue: "A large area covered with trees.",
    answer: "FOREST",
    hint: "It starts with F."
  },
  {
    category: "🌿 Nature",
    clue: "A natural stream of flowing water.",
    answer: "RIVER",
    hint: "It starts with R."
  },
  {
    category: "🌿 Nature",
    clue: "A very large body of salt water.",
    answer: "OCEAN",
    hint: "It starts with O."
  },
  {
    category: "🌿 Nature",
    clue: "A mountain that can erupt with lava.",
    answer: "VOLCANO",
    hint: "It starts with V."
  },
  {
    category: "🌿 Nature",
    clue: "The green pigment found in plant leaves.",
    answer: "CHLOROPHYLL",
    hint: "It starts with C."
  },

  // ================= COMPUTERS =================

  {
    category: "💻 Computers",
    clue: "An electronic machine used to process data.",
    answer: "COMPUTER",
    hint: "It starts with C."
  },
  {
    category: "💻 Computers",
    clue: "A device used to type letters and numbers.",
    answer: "KEYBOARD",
    hint: "It starts with K."
  },
  {
    category: "💻 Computers",
    clue: "A device used to move the pointer on a screen.",
    answer: "MOUSE",
    hint: "It starts with M."
  },
  {
    category: "💻 Computers",
    clue: "A set of instructions written for a computer.",
    answer: "CODE",
    hint: "It starts with C."
  },
  {
    category: "💻 Computers",
    clue: "The main circuit board of a computer.",
    answer: "MOTHERBOARD",
    hint: "It starts with M."
  }

];



let cwIndex = 0;
let cwScore = 0;
let cwInput = "";
let cwSolved = false;
let cwHintUsed = false;

const cwEl = (id) => document.getElementById(id);

function cwLoadQuestion() {

  if (cwIndex >= cwQuestions.length) {
    cwShowResult();
    return;
  }

  const q = cwQuestions[cwIndex];

  cwInput = "";
  cwSolved = false;
  cwHintUsed = false;

  cwEl("cwCategory").textContent = q.category;
  cwEl("cwClue").textContent = q.clue;

  cwEl("cwCounter").textContent =
    `Question ${cwIndex + 1} of ${cwQuestions.length}`;

  cwEl("cwScore").textContent = `Score: ${cwScore}`;

  cwEl("cwProgressBar").style.width =
    `${((cwIndex + 1) / cwQuestions.length) * 100}%`;

  cwEl("cwFeedback").textContent = "";

  cwEl("cwNext").disabled = true;
  cwEl("cwCheck").disabled = false;
  cwEl("cwHint").disabled = false;

  cwEl("cwNext").textContent =
    cwIndex === cwQuestions.length - 1
      ? "Finish Challenge 🏆"
      : "Next Question ➜";

  cwRenderLetters();
  cwRenderKeyboard();
}


// DISPLAY LETTER BOXES

function cwRenderLetters() {

  const q = cwQuestions[cwIndex];

  cwEl("cwLetters").innerHTML =
    q.answer.split("").map((letter, i) => `
      <div class="cw-letter ${cwSolved ? "correct" : ""}">
        ${cwInput[i] || ""}
      </div>
    `).join("");

}


// TOUCH KEYBOARD

function cwRenderKeyboard() {

  const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  cwEl("cwKeyboard").innerHTML = "";

  keys.split("").forEach(letter => {

    const btn = document.createElement("button");

    btn.type = "button";
    btn.textContent = letter;

    btn.onclick = () => cwTypeLetter(letter);

    cwEl("cwKeyboard").appendChild(btn);

  });

  const back = document.createElement("button");

  back.type = "button";
  back.textContent = "⌫";

  back.onclick = cwBackspace;

  cwEl("cwKeyboard").appendChild(back);

}


// ENTER LETTER

function cwTypeLetter(letter) {

  if (cwSolved) return;

  const q = cwQuestions[cwIndex];

  if (cwInput.length < q.answer.length) {

    cwInput += letter;

    cwRenderLetters();

  }

}


// BACKSPACE

function cwBackspace() {

  if (cwSolved) return;

  cwInput = cwInput.slice(0, -1);

  cwRenderLetters();

}


// CHECK ANSWER

function cwCheckAnswer() {

  if (cwSolved) return;

  const q = cwQuestions[cwIndex];

  const feedback = cwEl("cwFeedback");

  if (cwInput.length < q.answer.length) {

    feedback.style.color = "#ffc857";
    feedback.textContent = "Complete all letters first!";

    return;

  }

  if (cwInput === q.answer) {

    cwSolved = true;

    const points = cwHintUsed ? 5 : 10;

    cwScore += points;

    feedback.style.color = "#48e8bb";
    feedback.textContent =
      `🎉 Correct! +${points} points`;

    cwEl("cwScore").textContent = `Score: ${cwScore}`;

    cwEl("cwNext").disabled = false;
    cwEl("cwCheck").disabled = true;
    cwEl("cwHint").disabled = true;

    cwRenderLetters();

  } else {

    feedback.style.color = "#ff7373";
    feedback.textContent =
      "❌ Incorrect answer. Try again!";

    cwInput = "";

    cwRenderLetters();

  }

}


// HINT

function cwShowHint() {

  if (cwSolved) return;

  const q = cwQuestions[cwIndex];

  cwHintUsed = true;

  cwEl("cwFeedback").style.color = "#ffc857";

  cwEl("cwFeedback").textContent =
    `💡 ${q.hint}`;

  cwEl("cwHint").disabled = true;

}


// NEXT QUESTION

function cwNextQuestion() {

  if (!cwSolved) return;

  cwIndex++;

  cwLoadQuestion();

}


// FINAL RESULT

function cwShowResult() {

  const maxScore = cwQuestions.length * 10;

  const percentage = Math.round(
    (cwScore / maxScore) * 100
  );

  document.querySelector(".cw-game").innerHTML = `

    <div class="cw-result">

      <div style="font-size: 75px;">🏆</div>

      <h2>Challenge Completed!</h2>

      <p>Excellent! You completed all categories.</p>

      <h3>Final Score: ${cwScore} / ${maxScore}</h3>

      <p>Performance: ${percentage}%</p>

      <p>Questions Completed: ${cwQuestions.length}</p>

      <button class="cw-restart" id="cwRestart">
        🔄 Play Again
      </button>

    </div>

  `;

  cwEl("cwRestart").onclick = () => {
    location.reload();
  };

}


// PHYSICAL KEYBOARD SUPPORT

document.addEventListener("keydown", (e) => {

  const game = document.querySelector(".cw-game");

  if (!game || cwSolved) return;

  if (cwIndex >= cwQuestions.length) return;

  // Only handle keys while crossword is visible.
  if (game.getBoundingClientRect().bottom < 0 ||
      game.getBoundingClientRect().top > window.innerHeight) {
    return;
  }

  if (["INPUT", "TEXTAREA", "SELECT"].includes(
    document.activeElement.tagName
  )) {
    return;
  }

  if (/^[a-zA-Z]$/.test(e.key)) {

    cwTypeLetter(e.key.toUpperCase());

  } else if (e.key === "Backspace") {

    e.preventDefault();
    cwBackspace();

  }

});


// BUTTON EVENTS

cwEl("cwCheck").onclick = cwCheckAnswer;
cwEl("cwHint").onclick = cwShowHint;
cwEl("cwNext").onclick = cwNextQuestion;


// INITIALIZE GAME

cwLoadQuestion();