
"""Flask application for IBM Watson and local AI emotion detection."""

import os

import requests
from flask import Flask, jsonify, render_template, request

from EmotionDetection import emotion_detector
from local_emotion_detection import local_emotion_detector

app = Flask(__name__)


# HOME PAGE

@app.route("/", methods=["GET"])
def home():
    """Render the emotion detection home page."""
    return render_template("index.html")


# IBM WATSON EMOTION DETECTION

@app.route("/emotionDetector", methods=["GET"])
def detect_emotion():
    """Analyze text using the IBM Watson emotion detection service."""

    text_to_analyze = request.args.get("textToAnalyze", "")

    if not text_to_analyze.strip():
        return jsonify({
            "error": "Please enter some text to analyze."
        }), 400

    try:
        result = emotion_detector(text_to_analyze)

        if not result or result["dominant_emotion"] is None:
            return jsonify({
                "error": "Unable to detect emotions from this text."
            }), 422

        return jsonify({
            "message": "For the given statement, the system response is:",
            "result": result
        }), 200

    except requests.RequestException:
        app.logger.exception("IBM Watson connection failed")

        return jsonify({
            "error": "IBM Watson service is currently unreachable."
        }), 503

    except (ValueError, KeyError, IndexError, TypeError):
        app.logger.exception("IBM emotion detection failed")

        return jsonify({
            "error": "Invalid response from IBM Watson."
        }), 502


# LOCAL AI EMOTION DETECTION

@app.route("/localEmotionDetector", methods=["GET"])
def local_detect_emotion():
    """Analyze text using the local Hugging Face emotion model."""

    text_to_analyze = request.args.get("textToAnalyze", "")

    if not text_to_analyze.strip():
        return jsonify({
            "error": "Please enter some text to analyze."
        }), 400

    try:
        result = local_emotion_detector(text_to_analyze)

        return jsonify({
            "message": "Local AI emotion detection completed.",
            "result": result
        }), 200

    except ValueError as error:
        return jsonify({
            "error": str(error)
        }), 400

    except (RuntimeError, OSError):
        app.logger.exception("Local emotion prediction failed")

        return jsonify({
            "error": (
                "Local AI model failed. Check the model "
                "installation and network connection."
            )
        }), 500


# HEALTH CHECK

@app.route("/health", methods=["GET"])
def health():
    """Return the application health status and available endpoints."""

    return jsonify({
        "status": "ok",
        "service": "NLP Emotion Detection",
        "ibm_endpoint": "/emotionDetector",
        "local_endpoint": "/localEmotionDetector"
    }), 200


# APPLICATION ENTRY POINT

if __name__ == "__main__":
    debug_mode = (
        os.getenv("FLASK_DEBUG", "false").lower() == "true"
    )

    app.run(
        host="127.0.0.1",
        port=int(os.getenv("PORT", "5000")),
        debug=debug_mode
    )
