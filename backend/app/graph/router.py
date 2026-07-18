from .state import GraphState


def router(state: GraphState):

    return state["next_agent"]