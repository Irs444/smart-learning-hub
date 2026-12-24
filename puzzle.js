
/* ============================
   JIGSAW PUZZLE LOGIC
============================ */

(() => {
    const board = document.getElementById("puzzleBoard");
    if (!board) return;

    const difficulty = document.getElementById("puzzleDifficulty");
    const imageUpload = document.getElementById("puzzleImageUpload");
    const preview = document.getElementById("puzzlePreviewImage");

    const timerDisplay = document.getElementById("puzzleTimer");
    const movesDisplay = document.getElementById("puzzleMoves");
    const progressDisplay = document.getElementById("puzzleProgress");
    const message = document.getElementById("puzzleMessage");

    let size = 3;
    let pieces = [];
    let selected = null;
    let moves = 0;
    let seconds = 0;
    let timer = null;
    let started = false;
    let completed = false;
    let puzzleImage = "";

    // Default illustrated puzzle image
    const defaultSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stop-color="#7655f5"/>
          <stop offset="1" stop-color="#38d9f5"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#sky)"/>
      <circle cx="440" cy="130" r="65" fill="#ffe58a"/>
      <path d="M0 390 L160 180 L320 390 Z" fill="#5744a7"/>
      <path d="M170 390 L390 150 L600 390 Z" fill="#382d78"/>
      <path d="M0 390 Q160 320 300 410 T600 390 V600 H0Z" fill="#168e82"/>
      <path d="M0 480 Q200 400 350 500 T600 460 V600 H0Z" fill="#075d69"/>
      <rect x="265" y="340" width="95" height="130" rx="5" fill="#f5c66b"/>
      <path d="M245 350 L310 285 L380 350Z" fill="#c66d50"/>
      <rect x="285" y="390" width="25" height="80" fill="#5744a7"/>
      <rect x="325" y="370" width="20" height="20" fill="#38d9f5"/>
    </svg>`;

    puzzleImage = "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(defaultSVG);

    function formatTime(value) {
        const min = Math.floor(value / 60);
        const sec = value % 60;
        return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    }

    function stopTimer() {
        clearInterval(timer);
        timer = null;
    }

    function startTimer() {
        if (started || completed) return;

        started = true;
        timer = setInterval(() => {
            seconds++;
            timerDisplay.textContent = formatTime(seconds);
        }, 1000);
    }

    function updateStats() {
        movesDisplay.textContent = moves;

        const correct = pieces.filter(
            (piece, index) => piece === index
        ).length;

        progressDisplay.textContent =
            Math.round((correct / pieces.length) * 100) + "%";
    }

    function shufflePieces() {
        pieces = Array.from(
            { length: size * size },
            (_, index) => index
        );

        // Fisher-Yates shuffle
        for (let i = pieces.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
        }

        // Ensure the puzzle is not already solved
        if (pieces.every((piece, index) => piece === index)) {
            [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
        }
    }

    function renderPuzzle() {
        board.innerHTML = "";
        board.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

        pieces.forEach((piece, position) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "puzzle-piece";
            button.setAttribute("aria-label", `Puzzle piece ${position + 1}`);

            const row = Math.floor(piece / size);
            const col = piece % size;

            const percentage = (size - 1) * 100;

            button.style.backgroundImage = `url("${puzzleImage}")`;
            button.style.backgroundSize = `${size * 100}% ${size * 100}%`;
            button.style.backgroundPosition =
                `${(col / size) * 100 / (1 - 1 / size)}% ${ (row / size) * 100 / (1 - 1 / size)}%`;

            button.addEventListener("click", () => selectPiece(position));

            board.appendChild(button);
        });

        updateStats();
    }

    function selectPiece(position) {
        if (completed) return;

        startTimer();

        const buttons = board.querySelectorAll(".puzzle-piece");

        if (selected === null) {
            selected = position;
            buttons[position].classList.add("selected");
            message.textContent = "Now select another piece to swap.";
            return;
        }

        if (selected === position) {
            buttons[position].classList.remove("selected");
            selected = null;
            message.textContent = "Select two pieces to swap their positions.";
            return;
        }

        [pieces[selected], pieces[position]] =
            [pieces[position], pieces[selected]];

        selected = null;
        moves++;

        renderPuzzle();
        checkCompletion();
    }

    function checkCompletion() {
        const correct = pieces.filter(
            (piece, index) => piece === index
        ).length;

        if (correct === pieces.length) {
            completed = true;
            stopTimer();

            message.textContent =
                `🎉 Excellent! You solved the puzzle in ${moves} moves and ${formatTime(seconds)}.`;

            message.style.color = "#ffc857";
        } else {
            message.textContent =
                "Great! Keep arranging the pieces.";
            message.style.color = "#a9b4cf";
        }
    }

    function resetGame() {
        stopTimer();

        size = Number(difficulty.value);
        moves = 0;
        seconds = 0;
        selected = null;
        started = false;
        completed = false;

        timerDisplay.textContent = "00:00";
        message.textContent = "Select two pieces to swap their positions.";
        message.style.color = "#a9b4cf";

        shufflePieces();
        renderPuzzle();
    }

    function updateImage() {
        preview.style.backgroundImage = `url("${puzzleImage}")`;
        resetGame();
    }

    difficulty.addEventListener("change", resetGame);

    document.getElementById("shufflePuzzle")
        .addEventListener("click", resetGame);

    document.getElementById("resetPuzzle")
        .addEventListener("click", resetGame);

    imageUpload.addEventListener("change", event => {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            puzzleImage = reader.result;
            updateImage();
        };

        reader.readAsDataURL(file);
    });

    updateImage();
})();
