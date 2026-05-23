# 🚀 AI Data Analyst

An AI-powered Data Analytics Web Application that allows users to upload CSV/Excel datasets, generate automated insights, create interactive dashboards, chat with their data using AI, and export reports.

---

# 🌐 Live Demo

## Frontend
https://ai-data-analyst-tau.vercel.app/

## Backend API
https://ai-data-analyst-h6d2.onrender.com

---

# ✨ Features

- 📂 Upload CSV & Excel datasets
- 📊 Automatic dataset analytics
- 🤖 AI-generated dataset insights
- 📈 Smart dashboard generation
- 💬 Chat with your dataset using AI
- 📑 Export complete PDF reports
- 🎨 Modern responsive UI
- ⚡ FastAPI + React architecture
- ☁️ Fully deployed on Vercel & Render

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Tailwind CSS
- Axios
- Recharts

## Backend
- FastAPI
- Pandas
- Groq API (LLM)
- Python

## Deployment
- Vercel (Frontend)
- Render (Backend)

---

# 📸 Screenshots

## Upload Dataset
(Add screenshot here)

## AI Insights
(Add screenshot here)

## Smart Dashboard
(Add screenshot here)

## Chat With Dataset
(Add screenshot here)

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/aniket1920/ai-data-analyst.git
cd ai-data-analyst
```

---

# 🔥 Backend Setup

```bash
cd backend

python -m venv venv

# Activate virtual environment

# Windows
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

---

# 🎨 Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 🔑 Environment Variables

Create a `.env` file inside backend folder:

```env
GROQ_API_KEY=your_api_key_here
```

---

# 📊 API Endpoints

## Upload Dataset

```http
POST /upload/
```

## Generate AI Summary

```http
GET /ai/summary
```

## Chat With Dataset

```http
POST /chat/
```

## Generate Dashboard

```http
GET /dashboard/generate
```

---

# 🧠 AI Capabilities

The application uses Large Language Models via Groq API to:

- Analyze datasets
- Generate business insights
- Answer natural language questions
- Recommend charts
- Summarize trends

---

# 📁 Project Structure

```bash
ai-data-analyst/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── services/
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   └── App.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# 🚀 Future Improvements

- User Authentication
- Database Integration
- Saved Dashboard History
- Advanced AI Analytics
- Natural Language SQL Queries
- Download Charts as Images
- Real-time Collaboration
- Voice Assistant Integration

---

# 👨‍💻 Author

## Aniket Singh

- React Developer
- Data Analytics Enthusiast
- AI/ML Explorer

### GitHub
https://github.com/aniket1920

### LinkedIn
(Add your LinkedIn link here)

---

# ⭐ Support

If you like this project:

- Star the repository
- Fork the project
- Share feedback

---

# 📜 License

This project is licensed under the MIT License.
