from fastapi import APIRouter
from pydantic import BaseModel
from app.agents.hcp_agent import run_hcp_agent

router = APIRouter()

class InteractionRequest(BaseModel):
    hcp_name: str
    notes: str

@router.post("/log")
def log_hcp_interaction(payload: InteractionRequest):
    """
    Logs an HCP interaction using LangGraph AI agent
    """
    result = run_hcp_agent({
        "hcp_name": payload.hcp_name,
        "notes": payload.notes
    })

    return {
        "message": "Interaction processed successfully",
        "data": result
    }
