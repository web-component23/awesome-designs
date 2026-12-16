const models = [
    { id: "gpt-6", name: "GPT-6" },
    { id: "gpt-5.6", name: "GPT-5.6" },
    { id: "claude-sonnet", name: "Claude Sonnet" },
    { id: "gemini-pro", name: "Gemini Pro" },
    { id: "deepseek", name: "DeepSeek" }
];

let selectedModelId = "gpt-6";

const picker = document.getElementById("picker");
const button = document.getElementById("pickerButton");
const dropdown = document.getElementById("dropdown");
const selectedModelElement = document.getElementById("selectedModel");

function renderModels() {
    dropdown.innerHTML = "";

    models.forEach(model => {
        const option = document.createElement("button");

        option.type = "button";
        option.className = "model";
        option.dataset.modelId = model.id;

        const name = document.createElement("span");
        name.textContent = model.name;

        option.appendChild(name);

        if (model.id === selectedModelId) {
            option.classList.add("selected");

            const check = document.createElement("span");
            check.className = "check";
            check.textContent = "✓";

            option.appendChild(check);
        }

        option.addEventListener("click", () => selectModel(model.id));

        dropdown.appendChild(option);
    });
}

function selectModel(modelId) {
    const model = models.find(item => item.id === modelId);

    if (!model) return;

    selectedModelId = model.id;
    selectedModelElement.textContent = model.name;

    renderModels();
    picker.classList.remove("active");
}

button.addEventListener("click", () => {
    picker.classList.toggle("active");
});

document.addEventListener("click", event => {
    if (!picker.contains(event.target)) {
        picker.classList.remove("active");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        picker.classList.remove("active");
        button.focus();
    }
});

// Initialize component from data
selectModel(selectedModelId);