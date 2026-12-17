# Final project

# EmotionAI – NLP Emotion Detection

An AI-powered Natural Language Processing application that analyzes text and identifies human emotions using a pre-trained machine learning model.

## 1. Project Overview

EmotionAI is a web-based emotion detection application developed as part of the IBM Skills Network Final Project on Coursera.

The application accepts text from users and analyzes its emotional content using Natural Language Processing (NLP) and Artificial Intelligence.

It identifies seven emotions and displays their probability scores along with the dominant emotion.

## 2. Project Objectives

- Develop an NLP-based emotion detection application.
- Analyze user-provided text using a pre-trained AI model.
- Identify the dominant emotion in a sentence or paragraph.
- Display emotion probability scores in a user-friendly interface.
- Implement input validation and error handling.
- Deploy the application using Cloudflare Pages.

## 3. Features

- Text-based emotion detection.
- Seven emotion categories:
  - Joy
  - Sadness
  - Anger
  - Fear
  - Disgust
  - Surprise
  - Neutral
- Dominant emotion identification.
- Emotion probability distribution.
- Visual probability bars.
- Input character counter.
- Clear input functionality.
- Empty input validation.
- Responsive user interface.
- Browser-based AI inference.
- Model caching to improve subsequent analysis speed.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend development and AI implementation |
| Flask | Web application framework |
| JavaScript | Frontend functionality |
| HTML5 | Web page structure |
| CSS3 | User interface styling |
| Hugging Face Transformers | Browser-based AI inference |
| ONNX | Optimized model inference |
| Git | Version control |
| GitHub | Source code hosting |
| Cloudflare Pages | Application deployment |
| IBM Watson NLP | Original Watson emotion detection implementation |

## 5. AI Model

The browser-based implementation uses the following model:

`nicky48/emotion-english-distilroberta-base-ONNX`

The model is loaded using the Hugging Face Transformers.js library.

The application performs inference directly in the browser, avoiding the need for a paid inference API.

The model predicts seven emotion categories and returns confidence scores for each category.

## 6. Project Structure

```text
oaqjp-final-project-emb-ai/
│
├── EmotionDetection/
│   ├── __init__.py
│   └── emotion_detection.py
│
├── public/
│   ├── index.html
│   └── mywebscript.js
│
├── static/
│   └── mywebscript.js
│
├── templates/
│   └── index.html
│
├── functions/
│   └── api/
│       └── emotion.js
│
├── local_emotion_detection.py
├── server.py
├── test_emotion_detection.py
├── test_server.py
├── requirements.txt
├── .gitignore
└── README.md
```

## 7. Running the Application Locally

### Prerequisites

- Python 3.11 or later
- Git
- Modern web browser
- Internet connection for the initial AI model download

### Step 1: Clone the repository

```bash
git clone https://github.com/prashanthreddy-134/oaqjp-final-project-emb-ai.git
```

### Step 2: Navigate to the project

```bash
cd oaqjp-final-project-emb-ai
```

### Step 3: Run the browser-based application

```bash
python -m http.server 8000 --directory public
```

### Step 4: Open the application

Visit:

```text
http://localhost:8000
```

Enter a sentence and select **Analyze Emotions**.

Note: The first analysis may take longer because the AI model must be downloaded and initialized. Subsequent analysis can be faster because the model is cached.

## 8. Testing

The project includes Python unit tests for the emotion detection and Flask application components.

Run the tests using:

```bash
python -m unittest discover -s . -p "test*.py" -v
```

The recorded test run completed with seven passing tests.

Static code analysis was also performed using Semgrep.

## 9. Deployment

The application frontend is deployed using Cloudflare Pages.

**Live application:**

https://oaqjp-final-project-emb-ai.pages.dev/

**GitHub repository:**

https://github.com/prashanthreddy-134/oaqjp-final-project-emb-ai

## 10. Expected Output

For an input sentence such as:

```text
I am extremely happy because I achieved my dream.
```

The application identifies:

- Dominant emotion: Joy
- Joy: 99.11%
- Sadness: 0.31%
- Anger: 0.10%
- Fear: 0.05%
- Disgust: 0.04%
- Surprise: 0.31%
- Neutral: 0.08%

*Scores shown are an example of a recorded application result.*

## 11. Future Enhancements

- Multilingual emotion detection.
- Emotion analysis for longer documents.
- Sentiment analysis integration.
- Downloadable analysis reports.
- Emotion trend visualization.
- Improved model performance and optimization.

## 12. Author

**Project:** EmotionAI – NLP Emotion Detection

**Repository:** [oaqjp-final-project-emb-ai](https://github.com/prashanthreddy-134/oaqjp-final-project-emb-ai)

**Platform:** IBM Skills Network / Coursera Final Project

---

**Final project – NLP Emotion Detection using Artificial Intelligence and Machine Learning.**
