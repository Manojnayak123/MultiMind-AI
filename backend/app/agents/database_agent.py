from app.agents.base_agent import BaseAgent
from app.prompts.database import DATABASE_PROMPT


class DatabaseAgent(BaseAgent):
    def __init__(self):
        super().__init__(DATABASE_PROMPT)