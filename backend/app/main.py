from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.interaction_routes import router

app = FastAPI(
    title="AI-First CRM - HCP Module",
    description="AI-first CRM system for Healthcare Professional interactions",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api/interactions")

@app.get("/")
def health_check():
    return {
        "status": "Backend running successfully",
        "module": "HCP Interaction",
        "ai_framework": "LangGraph"
    }
