from langgraph.graph import StateGraph
from app.tools.log_interaction import log_interaction
from app.tools.edit_interaction import edit_interaction
from app.tools.sentiment_tool import analyze_sentiment
from app.tools.followup_tool import suggest_followups
from app.tools.recommendation_tool import recommend_material


def run_hcp_agent(input_data: dict):
    try:
        graph = StateGraph(dict)

        graph.add_node("log_interaction", log_interaction)
        graph.add_node("edit_interaction", edit_interaction)
        graph.add_node("sentiment_analysis", analyze_sentiment)
        graph.add_node("followup_suggestion", suggest_followups)
        graph.add_node("material_recommendation", recommend_material)

        graph.set_entry_point("log_interaction")

        # Conditional routing
        def route_action(state):
            return "edit_interaction" if state.get("edit") else "sentiment_analysis"

        graph.add_conditional_edges(
            "log_interaction",
            route_action,
            {
                "edit_interaction": "edit_interaction",
                "sentiment_analysis": "sentiment_analysis"
            }
        )

        graph.add_edge("edit_interaction", "sentiment_analysis")
        graph.add_edge("sentiment_analysis", "followup_suggestion")
        graph.add_edge("followup_suggestion", "material_recommendation")

        app = graph.compile()
        return app.invoke(input_data)

    except Exception as e:
        return {"error": str(e)}
