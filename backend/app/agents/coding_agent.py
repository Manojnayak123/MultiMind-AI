from app.agents.base_agent import BaseAgent
from app.prompts.coding import CODING_PROMPT


class CodingAgent(BaseAgent):
    def __init__(self):
        super().__init__(CODING_PROMPT)