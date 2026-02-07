# 🌿 Wellness Assistant – Explorer Challenge 2

A multi-modal **well-being screening assistant** that analyzes user text using sentiment analysis and retrieves relevant wellness guidance using a Retrieval-Augmented Generation (RAG) approach.

> ⚠️ Important Disclaimer  
> This application is **not a medical or diagnostic tool**. It is designed for educational purposes and early well-being awareness only. It does not replace professional mental health care.

---

## 🚀 Project Overview

Emotional stress and mental fatigue often go unnoticed until they begin to affect daily life. This project explores how AI can be used responsibly to promote **early emotional awareness** through:

- Text sentiment understanding  
- Context-aware wellness guidance  
- Ethical, non-clinical recommendations  

The system focuses on **support and awareness**, not diagnosis or treatment.

---

## ✨ Features

- 💬 **Sentiment Analysis**  
  Detects emotional tone in user text (positive, negative, neutral).

- 🧠 **Wellness Recommendations**  
  Provides personalized, context-aware wellness suggestions based on user input.

- 📚 **Retrieval-Augmented Generation (RAG)**  
  Retrieves relevant information from curated wellness documents such as stress management and sleep improvement resources.

- 🎤 **Voice Analysis (Future Enhancement)**  
  Planned feature to analyze voice tone for emotional cues.

- 📱 **Responsive UI**  
  Clean, modern interface compatible with multiple devices.

---

## 🏗️ Project Structure

```text
EXPLORER/
├── CHALLENGE 2/
│   ├── backend/
│   │   ├── data/wellness_docs/
│   │   │   ├── mental_health_tips.txt
│   │   │   ├── sleep_improvement.txt
│   │   │   └── stress_management.txt
│   │   ├── models/
│   │   │   ├── rag_system.py
│   │   │   ├── sentiment_analyzer.py
│   │   │   └── voice_analyzer.py
│   │   ├── app.py
│   │   └── requirements.txt
│   ├── frontend/
│   │   ├── script.js
│   │   ├── style.css
│   │   └── wellbeing_assistant.html
│   └── README.md
🚀 Quick Start
Prerequisites
Python 3.8+

pip package manager

Backend Setup
cd CHALLENGE 2/backend
pip install -r requirements.txt
python app.py
Backend runs at:
👉 http://localhost:5000

Frontend Setup
Open the following file directly in your browser:

frontend/wellbeing_assistant.html
No additional setup required.

🔧 API Endpoint
POST /analyze
Analyzes user text and returns sentiment insights and wellness guidance.

Request Body:

{
  "text": "User input text here",
  "analysis_type": "wellness"
}
Response:

{
  "sentiment": "negative",
  "confidence": 0.85,
  "recommendations": ["Tip 1", "Tip 2"],
  "response": "Supportive wellness guidance"
}
🌟 Wellness Capabilities
Emotional tone awareness

Context-based self-care suggestions

Curated wellness knowledge retrieval

Safe, non-judgmental outputs

🛡️ Ethical Considerations
No diagnosis or disorder labeling

No medication or clinical advice

Encourages professional support when needed

Designed strictly for awareness and education

🔮 Future Enhancements
Voice-based emotion analysis

Mood tracking dashboard

Conversational chatbot interface

Mobile application version

Multilingual support

👤 Author
Aathishree R S
Student | Aspiring AI & Software Developer

📄 License
This project is developed for educational purposes as part of the Explorer Challenge.