
const emotionNames = [
    "joy",
    "sadness",
    "anger",
    "fear",
    "disgust",
    "surprise",
    "neutral"
];

const emotionColors = {
    joy: "#16a34a",
    sadness: "#3b82f6",
    anger: "#ef4444",
    fear: "#9333ea",
    disgust: "#0d9488",
    surprise: "#f59e0b",
    neutral: "#64748b"
};

async function RunSentimentAnalysis() {

    const input = document.getElementById("textToAnalyze");
    const button = document.getElementById("analyzeButton");
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");
    const resultCard = document.getElementById("resultCard");

    const text = input.value.trim();

    error.style.display = "none";
    resultCard.style.display = "none";

    if (!text) {
        error.textContent = "Please enter some text to analyze.";
        error.style.display = "block";
        return;
    }

    button.disabled = true;
    loading.style.display = "block";

    try {

        const params = new URLSearchParams({
            textToAnalyze: text
        });

        const response = await fetch("/api/emotion", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Emotion detection failed.");
        }

        const result = data.result;

        if (!result || !result.emotions) {
            throw new Error("Invalid emotion detection response.");
        }

        displayResults(result);

        resultCard.style.display = "block";

    } catch (err) {

        error.textContent = err.message;
        error.style.display = "block";

    } finally {

        button.disabled = false;
        loading.style.display = "none";

    }
}

function displayResults(result) {

    const dominant = document.getElementById("dominantEmotion");
    const emotionList = document.getElementById("emotionList");

    dominant.textContent = result.dominant_emotion.toUpperCase();

    emotionList.replaceChildren();

    emotionNames.forEach(name => {

        const score = Number(result.emotions[name]);

        if (!Number.isFinite(score)) {
            return;
        }

        const percentage = Math.max(0, Math.min(100, score * 100));

        const item = document.createElement("div");

        const info = document.createElement("div");
        info.className = "emotion-info";

        const label = document.createElement("span");
        label.textContent = name.charAt(0).toUpperCase() + name.slice(1);

        const value = document.createElement("span");
        value.textContent = percentage.toFixed(2) + "%";

        info.append(label, value);

        const bar = document.createElement("div");
        bar.className = "bar";

        const fill = document.createElement("div");
        fill.className = "bar-fill";
        fill.style.backgroundColor = emotionColors[name];
        fill.style.width = percentage + "%";

        bar.appendChild(fill);

        item.append(info, bar);

        emotionList.appendChild(item);

    });
}

function clearResults() {

    document.getElementById("textToAnalyze").value = "";

    document.getElementById("charCount").textContent = "0 / 5000";

    document.getElementById("resultCard").style.display = "none";

    document.getElementById("error").style.display = "none";

    document.getElementById("loading").style.display = "none";

    document.getElementById("textToAnalyze").focus();
}

document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("textToAnalyze");

    input.addEventListener("input", () => {

        document.getElementById("charCount").textContent =
            `${input.value.length} / 5000`;

    });

});
