# AI-First CRM – HCP Interaction Module

This project is an AI-first Customer Relationship Management (CRM) module designed for logging Healthcare Professional (HCP) interactions. The system follows a modern, agent-based AI architecture using LangGraph and Groq LLMs.

---

## 🚀 Features
- Log HCP interactions via:
  - Structured Form
  - Conversational AI Chat
- AI-powered summarization using Groq (gemma2-9b-it)
- Multi-step AI agent orchestration using LangGraph
- Redux-based frontend state management
- Clean enterprise-style UI using Google Inter font

---

## 🧠 AI Architecture
The backend uses a LangGraph-based AI agent where each business capability is implemented as an independent tool:
1. Log Interaction
2. Edit Interaction
3. Sentiment Analysis
4. Follow-up Suggestion
5. Material Recommendation

The agent orchestrates these tools sequentially based on the interaction context.

---

## 🛠 Tech Stack
### Frontend
- React (Vite)
- Redux Toolkit
- Axios
- Google Inter Font

### Backend
- Python
- FastAPI
- LangGraph
- Groq LLM (gemma2-9b-it)

---

## ⚙️ Setup Instructions

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
