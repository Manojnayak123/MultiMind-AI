from app.services.llm import base_llm
from app.prompts.supervisor import SUPERVISOR_PROMPT
from app.agents.research_agent import ResearchAgent
from app.agents.coding_agent import CodingAgent
from app.agents.database_agent import DatabaseAgent
from .state import GraphState

research = ResearchAgent()
coding = CodingAgent()
database = DatabaseAgent()


def supervisor(state: GraphState):
    print("Supervisor running...")

    prompt = f"""
{SUPERVISOR_PROMPT}

User Request:
{state["user_input"]}
"""

    response = base_llm.invoke(prompt)

    decision = response.content.strip().lower()

    print("Supervisor response:", repr(decision))

    if not decision:
        decision = "research"
    else:
        decision = decision.split()[0]

    if decision not in ["research", "coding", "database"]:
        decision = "research"

    state["next_agent"] = decision
    state["reasoning"] = f"Supervisor selected '{decision}' agent."

    print(state["reasoning"])

    return state


def research_agent(state):
    state["response"] = research.run(
        user_input=state["user_input"],
        history=state["conversation_history"],
    )
    return state


def coding_agent(state):
    state["response"] = coding.run(
        user_input=state["user_input"],
        history=state["conversation_history"],
    )
    return state


def database_agent(state):
    state["response"] = database.run(
        user_input=state["user_input"],
        history=state["conversation_history"],
    )
    return state