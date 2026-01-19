from langchain_groq import ChatGroq
from app.config import GROQ_API_KEY, LLM_MODEL


def log_interaction(state: dict):
    try:
        llm = ChatGroq(
            api_key=GROQ_API_KEY,
            model=LLM_MODEL  
        )

        notes = state.get("notes", "")

        response = llm.invoke(
            f"Summarize the following healthcare professional interaction:\n{notes}"
        )

        state["summary"] = response.content
        return state

    except Exception as e:
        state["summary"] = "AI summarization temporarily unavailable"
        state["llm_error"] = str(e)
        return state
