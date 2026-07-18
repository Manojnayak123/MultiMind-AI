from app.graph.builder import graph


class AgentManager:
    def run(
        self,
        user_input: str,
        history: str,
    ):
        return graph.invoke(
            {
                "user_input": user_input,
                "response": "",
                "next_agent": "",
                "reasoning": "",
                "conversation_history": history,
            }
        )


agent_manager = AgentManager()