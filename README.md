# 🤖 Social Media Sentiment Analyzer

A Machine Learning based web application that analyzes the sentiment of user-provided text and classifies it as **Positive**, **Negative**, or **Neutral**.

The project uses a trained **TF-IDF + Logistic Regression** model for fast and accurate sentiment prediction with confidence scores.

---

## 📌 Features

- Predicts Positive, Negative, and Neutral sentiments
- Machine Learning powered sentiment analysis
- Displays prediction confidence
- Simple and responsive web interface
- Flask REST API backend
- Trained using TF-IDF Vectorization and Logistic Regression
- Lightweight and fast inference

---

## 🛠 Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- Flask
- Flask-CORS

### Machine Learning
- Scikit-learn
- TF-IDF Vectorizer
- Logistic Regression
- Joblib

---

## 📂 Project Structure

```
Social-Media-Sentiment-Analyzer/
│
├── app.py
├── utils.py
├── train_basic_ml.py
├── requirements.txt
│
├── model/
│   ├── sentiment_ml_model.pkl
│   └── tfidf_vectorizer.pkl
│
├── dataset/
│   └── sentiment.csv
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/social-media-sentiment-analyzer.git

cd social-media-sentiment-analyzer
```

---

### Create Virtual Environment

Windows

```bash
python -m venv venv
venv\Scripts\activate
```

Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

---

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🧠 Train the Model

Before running the application, train the machine learning model.

```bash
python train_basic_ml.py
```

This will generate:

```
model/
│
├── sentiment_ml_model.pkl
└── tfidf_vectorizer.pkl
```

---

## ▶️ Run the Backend

```bash
python app.py
```

The Flask server starts at:

```
http://127.0.0.1:5000
```

---

## 🌐 Run the Frontend

Open the `frontend` folder using **VS Code Live Server** or any local web server.

```
frontend/
    index.html
```

The frontend communicates with:

```
http://127.0.0.1:5000/predict
```

---

## 📡 API Endpoint

### POST `/predict`

Request

```json
{
    "text": "I love this movie."
}
```

Response

```json
{
    "success": true,
    "sentiment": "positive",
    "confidence": 0.98
}
```

---

## ❤️ Health Check

```
GET /health
```

Response

```json
{
    "success": true,
    "status": "ok"
}
```

---

## 🧪 Example Predictions

| Input | Prediction |
|--------|------------|
| I love this product | Positive |
| This service is terrible | Negative |
| It is okay | Neutral |

---

## 📈 Machine Learning Pipeline

```
Dataset
     │
     ▼
Text Cleaning
     │
     ▼
TF-IDF Vectorization
     │
     ▼
Logistic Regression
     │
     ▼
Model Evaluation
     │
     ▼
Save Model (.pkl)
     │
     ▼
Flask API
     │
     ▼
Frontend
```

---

## 🚀 Future Improvements

- Deep Learning (LSTM/BERT)
- Emotion Detection
- Speech-to-Text Analysis
- Sentiment History
- User Authentication
- Database Integration
- Docker Deployment
- FastAPI Backend
- Cloud Deployment

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Pov**

B.Tech Data Science Student

Passionate about Machine Learning, AI, Python, and Full Stack Development.

GitHub: https://github.com/tharungowda03