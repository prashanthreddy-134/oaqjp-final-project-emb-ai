##### \# EmotionAI – NLP Emotion Detection


##### An AI-powered Natural Language Processing application that analyzes text and identifies human emotions using machine learning and deep learning.


##### \## Overview


##### EmotionAI detects emotions expressed in written text and identifies the dominant emotion.


##### The project provides two implementations:


##### 1\. \*\*IBM Watson NLP:\*\* Original IBM Skills Network emotion detection integration.

##### 2\. \*\*Local AI Model:\*\* A Hugging Face DistilRoBERTa model that performs emotion classification locally.


##### The local implementation provides an alternative when the IBM Watson service is unavailable.


##### \## Features


##### \- Text-based emotion detection.

##### \- Seven emotion categories in the local model.

##### \- Dominant emotion identification.

##### \- Emotion probability visualization.

##### \- Interactive and responsive web interface.

##### \- Flask REST API.

##### \- Input validation and error handling.

##### \- Unit testing.


##### \## Technologies Used


##### | Technology | Purpose |

##### |---|---|

##### | Python | Backend development |

##### | Flask | Web application and REST API |

##### | PyTorch | Deep learning inference |

##### | Hugging Face Transformers | Pretrained NLP model |

##### | DistilRoBERTa | Emotion classification |

##### | HTML5 | Web structure |

##### | CSS3 | User interface |

##### | JavaScript | Frontend interactions |

##### | Requests | IBM Watson API communication |


##### \## Emotion Categories


##### The local AI model identifies:


##### \- Anger

##### \- Disgust

##### \- Fear

##### \- Joy

##### \- Sadness

##### \- Surprise

##### \- Neutral


##### \## Project Structure


##### ```text

##### oaqjp-final-project-emb-ai/

##### │

##### ├── EmotionDetection/

##### │   └── emotion\_detection.py

##### │

##### ├── static/

##### │   └── mywebscript.js

##### │

##### ├── templates/

##### │   └── index.html

##### │

##### ├── local\_emotion\_detection.py

##### ├── server.py

##### ├── test\_emotion\_detection.py

##### ├── test\_server.py

##### ├── requirements.txt

##### ├── README.md

##### └── .gitignore

##### ```


##### \## Installation


##### \### 1. Clone the repository


##### ```bash

##### git clone https://github.com/prashanthreddy-134/oaqjp-final-project-emb-ai.git

##### ```


##### \### 2. Enter the project directory


##### ```bash

##### cd oaqjp-final-project-emb-ai

##### ```


##### \### 3. Create a virtual environment


##### ```bash

##### python -m venv .venv

##### ```


##### \### 4. Activate the environment


##### Windows PowerShell:


##### ```powershell

##### .\\.venv\\Scripts\\Activate.ps1

##### ```


##### \### 5. Install dependencies


##### ```bash

##### python -m pip install --upgrade pip

##### python -m pip install -r requirements.txt

##### ```


##### The local AI model is downloaded from Hugging Face when it is first loaded. Internet access is required for the initial download.


##### \## Run the Application


##### Start the Flask server:


##### ```bash

##### python server.py

##### ```


##### Open your browser:


##### ```text

##### http://127.0.0.1:5000

##### ```


##### Enter a sentence and click \*\*Analyze Emotions\*\*.


##### \## API Endpoints


##### | Method | Endpoint | Description |

##### |---|---|---|

##### | GET | `/` | Application homepage |

##### | GET | `/health` | Application health check |

##### | GET | `/emotionDetector` | IBM Watson emotion detection |

##### | GET | `/localEmotionDetector` | Local AI emotion detection |


##### \### Example: Local AI API


##### ```text

##### http://127.0.0.1:5000/localEmotionDetector?textToAnalyze=I%20am%20happy

##### ```


##### Example response structure:


##### ```json

##### {

##### &#x20; "message": "Local AI emotion detection completed.",

##### &#x20; "result": {

##### &#x20;   "dominant\_emotion": "joy",

##### &#x20;   "emotions": {

##### &#x20;     "anger": 0.001,

##### &#x20;     "disgust": 0.001,

##### &#x20;     "fear": 0.001,

##### &#x20;     "joy": 0.97,

##### &#x20;     "sadness": 0.01,

##### &#x20;     "surprise": 0.01,

##### &#x20;     "neutral": 0.007

##### &#x20;   }

##### &#x20; }

##### }

##### ```


##### Values above are illustrative.


##### \## Run Unit Tests


##### Execute:


##### ```bash

##### python -m unittest discover -s . -p "test\*.py" -v

##### ```


##### The current development environment has successfully passed all seven existing unit tests.


##### \## IBM Watson Integration


##### The project retains the original IBM Watson NLP integration through the `EmotionDetection` package.


##### The IBM endpoint may be unavailable depending on the service status and network accessibility.


##### The local Hugging Face implementation is maintained separately and does not replace the original IBM integration.


##### \## Limitations


##### \- The IBM Watson endpoint requires external service availability.

##### \- The local model requires an initial model download.

##### \- Emotion predictions are model estimates and should not be treated as definitive interpretations of human feelings.

##### \- The current local application is configured for development, not production deployment.


##### \## Future Improvements


##### \- Deploy the application to a public hosting platform.

##### \- Add additional NLP models.

##### \- Improve multilingual emotion detection.

##### \- Add emotion analysis history.

##### \- Introduce downloadable analysis reports.

##### \- Improve automated testing and monitoring.


##### \## Author


##### \*\*Prashanth Reddy S\*\*


##### Information Science and Engineering Student


##### GitHub: https://github.com/prashanthreddy-134


##### \---


##### \*Developed as an NLP Emotion Detection final project, with an additional local AI implementation.\*
