
import unittest
from unittest.mock import patch
import requests

from server import app


class TestFlaskApplication(unittest.TestCase):

    def setUp(self):
        app.config["TESTING"] = True  # nosemgrep: python.flask.security.audit.hardcoded-config.avoid_hardcoded_config_TESTING
        self.client = app.test_client()

    def test_home_page(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)

    def test_empty_input(self):
        response = self.client.get("/emotionDetector")
        self.assertEqual(response.status_code, 400)

    @patch("server.emotion_detector")
    def test_successful_detection(self, mock_detector):
        mock_detector.return_value = {
            "anger": 0.01,
            "disgust": 0.01,
            "fear": 0.01,
            "joy": 0.95,
            "sadness": 0.02,
            "dominant_emotion": "joy"
        }

        response = self.client.get(
            "/emotionDetector",
            query_string={"textToAnalyze": "I am happy"}
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.get_json()["result"]["dominant_emotion"],
            "joy"
        )

    @patch("server.emotion_detector")
    def test_service_unavailable(self, mock_detector):
        mock_detector.side_effect = requests.ConnectionError(
            "Connection failed"
        )

        response = self.client.get(
            "/emotionDetector",
            query_string={"textToAnalyze": "Test"}
        )

        self.assertEqual(response.status_code, 503)


if __name__ == "__main__":
    unittest.main()
