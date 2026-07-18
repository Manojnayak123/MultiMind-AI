from app.agents.base_agent import BaseAgent
from app.prompts.research import RESEARCH_PROMPT


class ResearchAgent(BaseAgent):
    def __init__(self):
        super().__init__(RESEARCH_PROMPT)