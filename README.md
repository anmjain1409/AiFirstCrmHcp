🧠 AI-First CRM – HCP Interaction Module

An AI-first Customer Relationship Management (CRM) system focused on Healthcare Professional (HCP) interactions, designed for Life Sciences field representatives.
This project is built as part of Round-1 Assignment and follows all given technical requirements.

🚀 Project Overview

The system allows field representatives to log interactions with HCPs using:

✅ A structured form

✅ An AI-powered conversational chat assistant

An LLM-powered LangGraph agent processes interactions, extracts insights, and assists users with summaries, sentiment analysis, follow-ups, and recommendations.

🏗️ Tech Stack
Frontend

React (Vite)

Redux Toolkit – State management

JavaScript

Google Font: Inter

Backend

Python

FastAPI

LangGraph – AI agent orchestration

LLM:

gemma2-9b-it (via Groq API)

Optional: llama-3.3-70b-versatile

Database

PostgreSQL / MySQL (configurable)

📁 Project Structure
AIFIRSTCRMHCP/
│
├── backend/
│   └── app/
│       ├── agents/              # LangGraph AI agent
│       │   └── hcp_agent.py
│       ├── api/                 # FastAPI routes
│       │   └── interaction_routes.py
│       ├── tools/               # LangGraph tools
│       │   ├── log_interaction.py
│       │   ├── edit_interaction.py
│       │   ├── followup_tool.py
│       │   ├── recommendation_tool.py
│       │   └── sentiment_tool.py
│       ├── database/
│       ├── models/
│       ├── schemas/
│       ├── config.py
│       └── main.py
│   ├── requirements.txt
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── app/store.js
│   │   ├── components/
│   │   │   ├── LogInteractionForm.jsx
│   │   │   └── ChatAssistant.jsx
│   │   ├── features/interaction/
│   │   │   ├── interactionSlice.js
│   │   │   └── interactionAPI.js
│   │   └── pages/LogInteraction.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md

🤖 LangGraph AI Agent

The LangGraph agent acts as an intelligent assistant that:

Manages conversation flow

Chooses appropriate tools

Interacts with the LLM

Ensures structured & AI-assisted logging

🔧 Implemented LangGraph Tools (5)

Log Interaction Tool

Logs raw or conversational HCP interaction data

Uses LLM for:

Summarization

Entity extraction

Structuring notes

Edit Interaction Tool

Allows modification of previously logged interactions

Ensures data consistency

Follow-up Tool

Suggests next actions based on interaction outcome

Recommendation Tool

Recommends content, samples, or actions for future visits

Sentiment Analysis Tool

Identifies HCP sentiment (Positive / Neutral / Negative)

🖥️ Frontend Features

📋 Structured Interaction Form

💬 Conversational AI Assistant

🔄 Redux-based state management

🔗 Backend API integration

📱 Responsive UI

⚙️ Setup Instructions
Backend
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload

Frontend
cd frontend
npm install
npm run dev


🧠 Key Learnings

Designing AI-first workflows for Life Sciences CRM
LangGraph agent orchestration
LLM-powered interaction intelligence
Real-world CRM system thinking