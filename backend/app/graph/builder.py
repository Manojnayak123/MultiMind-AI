from langgraph.graph import END, StateGraph

from .nodes import (
    supervisor,
    research_agent,
    coding_agent,
    database_agent,
)
from .router import router
from .state import GraphState

builder = StateGraph(GraphState)

builder.add_node("supervisor", supervisor)
builder.add_node("research", research_agent)
builder.add_node("coding", coding_agent)
builder.add_node("database", database_agent)

builder.set_entry_point("supervisor")

builder.add_conditional_edges(
    "supervisor",
    router,
    {
        "research": "research",
        "coding": "coding",
        "database": "database",
    },
)

builder.add_edge("research", END)
builder.add_edge("coding", END)
builder.add_edge("database", END)

graph = builder.compile()