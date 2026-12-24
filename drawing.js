
/* ============================
   CREATIVE WHITEBOARD LOGIC
============================ */

(() => {
    const canvas = document.getElementById("drawingCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const penTool = document.getElementById("penTool");
    const eraserTool = document.getElementById("eraserTool");
    const undoBtn = document.getElementById("undoDrawing");
    const redoBtn = document.getElementById("redoDrawing");
    const clearBtn = document.getElementById("clearBoard");
    const downloadBtn = document.getElementById("downloadBoard");

    const colorInput = document.getElementById("penColor");
    const sizeInput = document.getElementById("brushSize");
    const sizeValue = document.getElementById("brushSizeValue");

    let drawing = false;
    let erasing = false;
    let lastX = 0;
    let lastY = 0;

    let undoStack = [];
    let redoStack = [];

    const MAX_HISTORY = 30;

    function resizeCanvas() {
        const saved = document.createElement("canvas");
        saved.width = canvas.width;
        saved.height = canvas.height;

        if (canvas.width && canvas.height) {
            saved.getContext("2d").drawImage(canvas, 0, 0);
        }

        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (saved.width && saved.height) {
            ctx.drawImage(
                saved,
                0,
                0,
                saved.width,
                saved.height,
                0,
                0,
                rect.width,
                rect.height
            );
        }

        saveState();
    }

    function saveState() {
        const state = document.createElement("canvas");
        state.width = canvas.width;
        state.height = canvas.height;

        state.getContext("2d").drawImage(canvas, 0, 0);

        undoStack.push(state);

        if (undoStack.length > MAX_HISTORY) {
            undoStack.shift();
        }

        redoStack = [];
    }

    function restoreState(state) {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(
            state,
            0,
            0,
            state.width,
            state.height,
            0,
            0,
            rect.width,
            rect.height
        );
    }

    function undo() {
        if (undoStack.length <= 1) return;

        redoStack.push(undoStack.pop());
        restoreState(undoStack[undoStack.length - 1]);
    }

    function redo() {
        if (!redoStack.length) return;

        const state = redoStack.pop();
        undoStack.push(state);
        restoreState(state);
    }

    function getPosition(event) {
        const rect = canvas.getBoundingClientRect();

        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };
    }

    function startDrawing(event) {
        drawing = true;

        const position = getPosition(event);
        lastX = position.x;
        lastY = position.y;

        canvas.setPointerCapture(event.pointerId);
    }

    function draw(event) {
        if (!drawing) return;

        const position = getPosition(event);

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(position.x, position.y);

        ctx.lineWidth = Number(sizeInput.value);

        if (erasing) {
            ctx.globalCompositeOperation = "destination-out";
            ctx.strokeStyle = "rgba(0,0,0,1)";
        } else {
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = colorInput.value;
        }

        ctx.stroke();

        lastX = position.x;
        lastY = position.y;
    }

    function stopDrawing() {
        if (!drawing) return;

        drawing = false;
        ctx.globalCompositeOperation = "source-over";
        saveState();
    }

    function setTool(isEraser) {
        erasing = isEraser;

        penTool.classList.toggle("active", !isEraser);
        eraserTool.classList.toggle("active", isEraser);

        canvas.style.cursor = isEraser ? "cell" : "crosshair";
    }

    penTool.addEventListener("click", () => setTool(false));
    eraserTool.addEventListener("click", () => setTool(true));

    undoBtn.addEventListener("click", undo);
    redoBtn.addEventListener("click", redo);

    sizeInput.addEventListener("input", () => {
        sizeValue.textContent = sizeInput.value;
    });

    canvas.addEventListener("pointerdown", startDrawing);
    canvas.addEventListener("pointermove", draw);
    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);
    canvas.addEventListener("lostpointercapture", stopDrawing);

    clearBtn.addEventListener("click", () => {
        if (!confirm("Are you sure you want to clear the whiteboard?")) {
            return;
        }

        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);

        saveState();
    });

    downloadBtn.addEventListener("click", () => {
        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height;

        const exportCtx = exportCanvas.getContext("2d");

        // White background for downloaded image
        exportCtx.fillStyle = "#ffffff";
        exportCtx.fillRect(
            0, 0, exportCanvas.width, exportCanvas.height
        );

        exportCtx.drawImage(canvas, 0, 0);

        const link = document.createElement("a");
        link.download = "smart-learning-whiteboard.png";
        link.href = exportCanvas.toDataURL("image/png");
        link.click();
    });

    // Initial setup
    resizeCanvas();

    // Preserve drawing on window resize
    let resizeTimeout;

    window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(resizeCanvas, 200);
    });
})();
