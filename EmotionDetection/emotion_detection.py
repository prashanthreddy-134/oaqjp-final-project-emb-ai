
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

    # Validate input
    if not isinstance(text_to_analyze, str) or not text_to_analyze.strip():
        return empty_result

    payload = {
        "raw_document": {
            "text": text_to_analyze.strip()
        }
    }

    try:
        response = requests.post(
            url=URL,
            headers=HEADERS,
            json=payload,
            timeout=30
        )

        # Handle invalid input
        if response.status_code == 400:
            return empty_result

        response.raise_for_status()

        data = response.json()
        predictions = data.get("emotionPredictions", [])

        if not predictions:
            return empty_result

        emotions = predictions[0].get("emotion", {})

        scores = {
            "anger": emotions.get("anger"),
            "disgust": emotions.get("disgust"),
            "fear": emotions.get("fear"),
            "joy": emotions.get("joy"),
            "sadness": emotions.get("sadness")
        }

        # Validate returned emotion scores
        if any(value is None for value in scores.values()):
            return empty_result

        scores["dominant_emotion"] = max(
            scores,
            key=scores.get
        )

        return scores

    except requests.exceptions.RequestException:
        return empty_result

    except (ValueError, KeyError, TypeError):
        return empty_result
