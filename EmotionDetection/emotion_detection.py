
import requests

URL = (
    "https://sn-watson-emotion.labs.skills.network/"
    "v1/watson.runtime.nlp.v1/NlpService/EmotionPredict"
)

HEADERS = {
    "grpc-metadata-mm-model-id":
        "emotion_aggregated-workflow_lang_en_stock"
}


def emotion_detector(text_to_analyze):
    """Analyze text using the IBM Watson NLP emotion model."""

    empty_result = {
        "anger": None,
        "disgust": None,
        "fear": None,
        "joy": None,
        "sadness": None,
        "dominant_emotion": None
    }

    if not isinstance(text_to_analyze, str) or not text_to_analyze.strip():
        return empty_result

    payload = {
        "raw_document": {
            "text": text_to_analyze.strip()
        }
    }

    response = requests.post(
        url=URL,
        headers=HEADERS,
        json=payload,
        timeout=30
    )

    if response.status_code == 400:
        return empty_result

    response.raise_for_status()

    data = response.json()
    predictions = data.get("emotionPredictions", [])

    if not predictions:
        raise ValueError("No emotion predictions returned by IBM Watson.")

    emotions = predictions[0].get("emotion", {})

    scores = {
        "anger": emotions["anger"],
        "disgust": emotions["disgust"],
        "fear": emotions["fear"],
        "joy": emotions["joy"],
        "sadness": emotions["sadness"]
    }

    scores["dominant_emotion"] = max(
        scores,
        key=scores.get
    )

    return scores
