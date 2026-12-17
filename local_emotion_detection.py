
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

MODEL_NAME = "j-hartmann/emotion-english-distilroberta-base"

tokenizer = None
model = None


def load_model():
    global tokenizer, model

    if tokenizer is None or model is None:
        tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
        model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME)
        model.eval()


def local_emotion_detector(text):
    if not isinstance(text, str) or not text.strip():
        raise ValueError("Please enter some text.")

    load_model()

    inputs = tokenizer(
        text.strip(),
        return_tensors="pt",
        truncation=True,
        max_length=512
    )

    with torch.inference_mode():
        outputs = model(**inputs)
        probabilities = torch.softmax(outputs.logits, dim=-1)[0]

    emotions = {}

    for index, score in enumerate(probabilities.tolist()):
        label = model.config.id2label[index].lower()
        emotions[label] = round(score, 6)

    dominant_emotion = max(emotions, key=emotions.get)

    return {
        "emotions": emotions,
        "dominant_emotion": dominant_emotion
    }
