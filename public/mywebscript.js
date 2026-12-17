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

// Load the model only once per browser session.
let classifierPromise = null;

async function getEmotionClassifier() {
    if (!classifierPromise) {
        classifierPromise = (async () => {
            const { pipeline, env } = await import(
                "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2"
            );

            env.allowLocalModels = false;
            env.useBrowserCache = true;

            return await pipeline(
                "text-classification",
                "nicky48/emotion-english-distilroberta-base-ONNX",
                { dtype: "q8" }
            );
        })().catch(error => {
            classifierPromise = null;
            throw error;
        });
    }

    return classifierPromise;
}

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

    if (text.length > 5000) {
        error.textContent = "Text must not exceed 5000 characters.";
        error.style.display = "block";
        return;
    }

    button.disabled = true;
    loading.textContent = "Loading AI model... This may take a few minutes on first use.";
    loading.style.display = "block";

    try {
        const classifier = await getEmotionClassifier();

        loading.textContent = "Analyzing emotions...";

        const output = await classifier(text, { top_k: null });

        const predictions = Array.isArray(output?.[0])
            ? output[0]
            : output;

        if (!Array.isArray(predictions) || predictions.length === 0) {
            throw new Error("The AI model returned an invalid response.");
        }

        const emotions = Object.fromEntries(
            emotionNames.map(name => [name, 0])
        );

        for (const item of predictions) {
            const label = String(item.label || "").toLowerCase();
            const score = Number(item.score);

            if (
                Object.hasOwn(emotions, label) &&
                Number.isFinite(score)
            ) {
                emotions[label] = score;
            }
        }

        const dominant_emotion = Object.entries(emotions)
            .sort((a, b) => b[1] - a[1])[0][0];

        displayResults({
            dominant_emotion,
            emotions
        });

        resultCard.style.display = "block";

    } catch (err) {
        console.error("Emotion detection error:", err);

        error.textContent =
            "Unable to analyze text. Check your internet connection and try again. " +
            (err.message || "");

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

    // Start loading the AI model immediately.
    getEmotionClassifier().catch(error => {
        console.error("AI model preload failed:", error);
    });
});