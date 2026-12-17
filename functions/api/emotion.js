export async function onRequestPost({ request, env }) {
    try {
        if (!env.HF_TOKEN) {
            return Response.json({ error: "Inference token not configured." }, { status: 500 });
        }

        const body = await request.json();
        const text = typeof body.text === "string" ? body.text.trim() : "";

        if (!text || text.length > 5000) {
            return Response.json({ error: "Enter text containing 1 to 5000 characters." }, { status: 400 });
        }

        const model = "j-hartmann/emotion-english-distilroberta-base";

        const response = await fetch(
            `https://router.huggingface.co/hf-inference/models/${model}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${env.HF_TOKEN}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: text,
                    parameters: { top_k: null }
                })
            }
        );

        if (!response.ok) {
            console.error("Inference provider returned:", response.status, await response.text());
            return Response.json({ error: "AI inference provider failed." }, { status: 502 });
        }

        const raw = await response.json();
        const predictions = Array.isArray(raw?.[0]) ? raw[0] : raw;

        const names = ["anger", "disgust", "fear", "joy", "neutral", "sadness", "surprise"];
        const emotions = Object.fromEntries(names.map(name => [name, 0]));

        if (!Array.isArray(predictions)) {
            throw new Error("Unexpected model response.");
        }

        for (const item of predictions) {
            const label = String(item.label || "").toLowerCase();
            const score = Number(item.score);

            if (Object.hasOwn(emotions, label) && Number.isFinite(score)) {
                emotions[label] = score;
            }
        }

        const dominant_emotion = Object.entries(emotions)
            .sort((a, b) => b[1] - a[1])[0][0];

        return Response.json({ result: { dominant_emotion, emotions } });
    } catch (error) {
        console.error("Emotion API error:", error);
        return Response.json({ error: "Unable to analyze the text." }, { status: 500 });
    }
}
