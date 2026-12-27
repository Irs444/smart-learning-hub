const scienceExperiments = [
    {
        id: "circuit",
        title: "Electric Circuit",
        category: "Physics",
        icon: "💡",
        description: "Discover how electricity flows through a circuit.",
        instruction: "Select the switch position and circuit material, then run the experiment.",
        controls: [
            {
                label: "Switch",
                options: ["Open", "Closed"]
            },
            {
                label: "Material",
                options: ["Copper", "Plastic", "Rubber"]
            }
        ],
        simulate: ([sw, material]) => {
            const on = sw === "Closed" && material === "Copper";

            return {
                visual: on ? "🔋 ━━━ 💡" : "🔋 ━╳━ 💡",
                observation: on
                    ? "The bulb glows!"
                    : "The bulb does not glow.",
                explanation: on
                    ? "Copper is a conductor. A closed circuit allows electric current to flow."
                    : "An open switch or insulating material prevents current from flowing."
            };
        }
    },

    {
        id: "volcano",
        title: "Volcano Reaction",
        category: "Chemistry",
        icon: "🌋",
        description: "Explore an acid-base reaction that produces gas.",
        instruction: "Choose a liquid to combine with baking soda in this virtual model.",
        controls: [
            {
                label: "Liquid",
                options: ["Vinegar", "Water"]
            }
        ],
        simulate: ([liquid]) => ({
            visual: liquid === "Vinegar" ? "🌋💨" : "🧪",
            observation: liquid === "Vinegar"
                ? "Bubbles form and the volcano erupts!"
                : "No significant bubbling occurs.",
            explanation: liquid === "Vinegar"
                ? "Vinegar reacts with baking soda and releases carbon dioxide gas."
                : "Water can dissolve some baking soda but does not produce the same acid-base reaction."
        })
    },

    {
        id: "photosynthesis",
        title: "Photosynthesis",
        category: "Biology",
        icon: "🌱",
        description: "Learn how plants use sunlight to make food.",
        instruction: "Choose the amount of sunlight and water available to the plant.",
        controls: [
            {
                label: "Sunlight",
                options: ["Available", "Not available"]
            },
            {
                label: "Water",
                options: ["Available", "Not available"]
            }
        ],
        simulate: ([sun, water]) => {
            const active = sun === "Available" && water === "Available";

            return {
                visual: active ? "☀️ 🌱 💧" : "🌱",
                observation: active
                    ? "The plant can perform photosynthesis."
                    : "Photosynthesis is limited.",
                explanation: active
                    ? "Plants use light, water and carbon dioxide to produce glucose and oxygen."
                    : "Plants need light and water for normal photosynthesis."
            };
        }
    },

    {
        id: "litmus",
        title: "Acid and Base",
        category: "Chemistry",
        icon: "🧪",
        description: "Test substances using virtual litmus paper.",
        instruction: "Select a substance and litmus paper to observe the color change.",
        controls: [
            {
                label: "Substance",
                options: ["Lemon Juice", "Soap Solution", "Pure Water"]
            },
            {
                label: "Litmus Paper",
                options: ["Blue", "Red"]
            }
        ],
        simulate: ([substance, paper]) => {
            let result = paper;

            if (substance === "Lemon Juice") result = "Red";
            if (substance === "Soap Solution") result = "Blue";

            return {
                visual: result === "Red" ? "🧪 🟥" : "🧪 🟦",
                observation: `The ${paper.toLowerCase()} litmus paper is now ${result.toLowerCase()}.`,
                explanation:
                    substance === "Lemon Juice"
                        ? "Lemon juice is acidic and turns blue litmus red."
                        : substance === "Soap Solution"
                            ? "Soap solution is basic and turns red litmus blue."
                            : "Pure water is neutral and does not change litmus color."
            };
        }
    },

    {
        id: "refraction",
        title: "Light Refraction",
        category: "Physics",
        icon: "🌈",
        description: "Explore how light bends between materials.",
        instruction: "Select the material and angle of incoming light.",
        controls: [
            {
                label: "Material",
                options: ["Water", "Glass"]
            },
            {
                label: "Angle",
                options: ["Straight", "Angled"]
            }
        ],
        simulate: ([material, angle]) => ({
            visual: angle === "Straight" ? "⬇️ 🧊" : "↘️ 🧊",
            observation: angle === "Straight"
                ? "Light continues without changing direction."
                : `Light bends as it enters ${material.toLowerCase()}.`,
            explanation: "Refraction occurs when light changes speed between materials. At normal incidence, its direction does not change."
        })
    },

    {
        id: "filtration",
        title: "Water Filtration",
        category: "Biology",
        icon: "💧",
        description: "Understand how filtration separates solid particles.",
        instruction: "Choose a mixture and pass it through a simple filter.",
        controls: [
            {
                label: "Mixture",
                options: ["Sand and Water", "Salt and Water"]
            }
        ],
        simulate: ([mixture]) => ({
            visual: "🧪 ⬇️ 💧",
            observation: mixture === "Sand and Water"
                ? "Sand is trapped by the filter."
                : "Dissolved salt passes through the filter.",
            explanation: mixture === "Sand and Water"
                ? "Filtration separates insoluble solid particles from a liquid."
                : "Ordinary filtration cannot remove dissolved salt."
        })
    }
];


const labGrid = document.getElementById("labGrid");
const labWorkspace = document.getElementById("labWorkspace");

let currentExperiment = null;

let completedLabs = JSON.parse(
    localStorage.getItem("smartHubCompletedLabs") || "[]"
);

function renderLabs(category = "All") {

    const experiments = scienceExperiments.filter(exp =>
        category === "All" || exp.category === category
    );

    labGrid.innerHTML = experiments.map(exp => `
        <div class="lab-card">

            <div class="lab-card-icon">${exp.icon}</div>

            <span class="lab-badge">${exp.category}</span>

            <h3>${exp.title}</h3>

            <p>${exp.description}</p>

            ${completedLabs.includes(exp.id)
                ? '<div class="lab-completed">✓ Completed</div>'
                : ''}

            <button class="lab-run" data-experiment="${exp.id}">
                Start Experiment
            </button>

        </div>
    `).join("");
}

/* Category Filter */

document.querySelectorAll(".lab-filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".lab-filter").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        labWorkspace.hidden = true;
        labGrid.hidden = false;

        renderLabs(button.dataset.category);
    });

});

/* Open Experiment */

labGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-experiment]");

    if (!button) return;

    openExperiment(button.dataset.experiment);
});

function openExperiment(id) {

    currentExperiment = scienceExperiments.find(
        exp => exp.id === id
    );

    if (!currentExperiment) return;

    document.getElementById("labTitle").textContent =
        currentExperiment.title;

    document.getElementById("labCategory").textContent =
        currentExperiment.category;

    document.getElementById("labInstruction").textContent =
        currentExperiment.instruction;

    document.getElementById("labControls").innerHTML =
        currentExperiment.controls.map((control, index) => `
            <div class="lab-control">

                <label for="labInput${index}">
                    ${control.label}
                </label>

                <select id="labInput${index}">
                    ${control.options.map(option => `
                        <option value="${option}">
                            ${option}
                        </option>
                    `).join("")}
                </select>

            </div>
        `).join("");

    resetLab();

    labGrid.hidden = true;
    labWorkspace.hidden = false;

    labWorkspace.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* Run Experiment */

document.getElementById("runExperiment")
    .addEventListener("click", () => {

        if (!currentExperiment) return;

        const values = currentExperiment.controls.map(
            (_, index) =>
                document.getElementById(`labInput${index}`).value
        );

        const result = currentExperiment.simulate(values);

        const stage = document.getElementById("labStage");

        stage.classList.add("running");

        stage.innerHTML = `
            <div class="lab-stage-visual">${result.visual}</div>
            <strong>Experiment Result</strong>
        `;

        document.getElementById("labObservation").textContent =
            result.observation;

        document.getElementById("labExplanation").textContent =
            result.explanation;

        document.getElementById("labResult").hidden = false;
        document.getElementById("completeExperiment").disabled = false;
        document.getElementById("completeExperiment").textContent =
            "✓ Complete Experiment";
    });

/* Reset Experiment */

function resetLab() {

    if (!currentExperiment) return;

    const stage = document.getElementById("labStage");

    stage.classList.remove("running");

    stage.innerHTML = `
        <div class="lab-stage-visual">
            ${currentExperiment.icon}
        </div>
        <strong>Ready to Experiment</strong>
        <span>Choose your settings and run the experiment.</span>
    `;

    document.getElementById("labResult").hidden = true;

    currentExperiment.controls.forEach((_, index) => {
        document.getElementById(`labInput${index}`).selectedIndex = 0;
    });
}

document.getElementById("resetExperiment")
    .addEventListener("click", resetLab);

/* Complete Experiment */

document.getElementById("completeExperiment")
    .addEventListener("click", () => {

        if (!currentExperiment) return;

        if (!completedLabs.includes(currentExperiment.id)) {

            completedLabs.push(currentExperiment.id);

            localStorage.setItem(
                "smartHubCompletedLabs",
                JSON.stringify(completedLabs)
            );
        }

        const button = document.getElementById("completeExperiment");

        button.textContent = "✓ Experiment Completed";
        button.disabled = true;
    });

/* Close Experiment */

document.getElementById("closeLab")
    .addEventListener("click", () => {

        labWorkspace.hidden = true;
        labGrid.hidden = false;

        currentExperiment = null;

        const activeCategory = document.querySelector(
            ".lab-filter.active"
        ).dataset.category;

        renderLabs(activeCategory);
    });

/* Initialize */

renderLabs();

function updateScienceLabProgress() {

    const element = document.getElementById(
        "completedScienceLabs"
    );

    if (!element) return;

    const completed = JSON.parse(
        localStorage.getItem("smartHubCompletedLabs") || "[]"
    );

    element.textContent = completed.length;
}

updateScienceLabProgress();