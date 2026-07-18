from typing import TypedDict


class GraphState(TypedDict):
    user_input: str
    response: str
    next_agent: str
    reasoning: str
    conversation_history: str