let selectedMood = null;

const moodButtons = document.querySelectorAll(".mood");
const saveBtn = document.getElementById("saveBtn");
const historyDiv = document.getElementById("history");

// Mood selection
moodButtons.forEach(button => {
    button.addEventListener("click", () => {
        moodButtons.forEach(b => b.classList.remove("selected"));
        button.classList.add("selected");
        selectedMood = button.dataset.mood;
    });
});

// Save mood
saveBtn.addEventListener("click", () => {
    if (!selectedMood) {
        alert("Zgjidh një gjendje shpirtërore, zemër ❤️");
        return;
    }

    const note = document.getElementById("note").value;
    const date = new Date().toLocaleDateString("sq-AL");

    const entry = {
        mood: selectedMood,
        note: note,
        date: date
    };

    let history = JSON.parse(localStorage.getItem("moodHistory")) || [];
    history.unshift(entry);

    localStorage.setItem("moodHistory", JSON.stringify(history));

    loadHistory();
    document.getElementById("note").value = "";
});

// Load history
function loadHistory() {
    const history = JSON.parse(localStorage.getItem("moodHistory")) || [];
    historyDiv.innerHTML = "";

    history.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("entry");

        div.innerHTML = `
            <strong>${item.mood}</strong> — ${item.date}
            <small>${item.note || "(pa shënim)"}</small>
        `;

        historyDiv.appendChild(div);
    });
}

loadHistory();